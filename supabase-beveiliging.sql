-- =====================================================================
-- Kana Master — echte login met wachtwoord + afscherming per gebruiker
-- =====================================================================
-- Uitvoeren in: Supabase Dashboard → SQL Editor → plak dit hele script → Run.
-- Het script mag vaker uitgevoerd worden (het is idempotent).
--
-- VOORAF in het dashboard aanzetten:
--   Authentication → Sign In / Providers → "Allow anonymous sign-ins" = AAN
--
-- Hoe het werkt:
--   • De app logt eerst anoniem in bij Supabase (geeft een veilige sessie, auth.uid()).
--   • kana_inloggen() / kana_registreren() controleren gebruikersnaam + wachtwoord
--     (bcrypt-hash, nooit leesbaar voor de app) en koppelen die sessie aan de gebruiker.
--   • Tabellen en alle bestaande RPC's met p_username accepteren daarna alleen nog
--     verzoeken van de sessie die bij die gebruikersnaam hoort.
--   • Bestaande accounts hebben nog geen wachtwoord: de eerste keer inloggen
--     stelt het wachtwoord in ("account claimen"). Laat iedereen dat snel doen.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
-- 1. Nieuwe tabellen: wachtwoorden en sessies (voor de app onleesbaar)
-- ---------------------------------------------------------------------
create table if not exists public.kana_wachtwoorden (
    username        text primary key,
    hash            text not null,
    mislukt         int  not null default 0,
    geblokkeerd_tot timestamptz,
    aangemaakt      timestamptz not null default now()
);
create table if not exists public.kana_sessies (
    auth_id    uuid primary key,
    username   text not null,
    aangemaakt timestamptz not null default now()
);
create index if not exists kana_sessies_username_idx on public.kana_sessies(username);

alter table public.kana_wachtwoorden enable row level security;
alter table public.kana_sessies      enable row level security;
revoke all on public.kana_wachtwoorden from anon, authenticated, public;
revoke all on public.kana_sessies      from anon, authenticated, public;

-- ---------------------------------------------------------------------
-- 2. Hulpfuncties
-- ---------------------------------------------------------------------
-- Welke gebruikersnaam hoort bij de huidige sessie?
create or replace function public.kana_ik() returns text
language sql stable security definer set search_path = public as $$
    select username from public.kana_sessies where auth_id = auth.uid()
$$;

-- Is deze gebruikersnaam van de huidige sessie? (gebruikt in RLS-policies)
create or replace function public.kana_is_eigen(p_username text) returns boolean
language sql stable security definer set search_path = public as $$
    select auth.uid() is not null and exists (
        select 1 from public.kana_sessies where auth_id = auth.uid() and username = p_username)
$$;

-- Gooit een fout als de huidige sessie niet bij p_username hoort.
create or replace function public.kana_eis_eigenaar(p_username text) returns void
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.kana_is_eigen(p_username) then
        raise exception 'Niet toegestaan: deze sessie hoort niet bij gebruiker %', p_username
            using errcode = '42501';
    end if;
end $$;

-- ---------------------------------------------------------------------
-- 3. Inloggen, registreren/claimen, uitloggen
-- ---------------------------------------------------------------------
-- Status van een gebruikersnaam: 'vrij' (bestaat niet), 'onbeveiligd' (bestaat, nog
-- geen wachtwoord) of 'beveiligd' (heeft wachtwoord).
create or replace function public.kana_naam_status(p_username text) returns text
language sql stable security definer set search_path = public as $$
    select case
        when not exists (select 1 from public.kana_users where username = lower(trim(p_username))) then 'vrij'
        when not exists (select 1 from public.kana_wachtwoorden where username = lower(trim(p_username))) then 'onbeveiligd'
        else 'beveiligd' end
$$;

create or replace function public.kana_inloggen(p_username text, p_wachtwoord text) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
    v_uid  uuid := auth.uid();
    v_naam text := lower(trim(p_username));
    w      public.kana_wachtwoorden%rowtype;
begin
    if v_uid is null then return json_build_object('ok', false, 'reden', 'geen_sessie'); end if;
    if not exists (select 1 from public.kana_users where username = v_naam) then
        return json_build_object('ok', false, 'reden', 'onbekend');
    end if;
    select * into w from public.kana_wachtwoorden where username = v_naam for update;
    if not found then return json_build_object('ok', false, 'reden', 'geen_wachtwoord'); end if;
    if w.geblokkeerd_tot is not null and w.geblokkeerd_tot > now() then
        return json_build_object('ok', false, 'reden', 'geblokkeerd',
            'minuten', ceil(extract(epoch from (w.geblokkeerd_tot - now())) / 60));
    end if;
    if w.hash = extensions.crypt(coalesce(p_wachtwoord, ''), w.hash) then
        update public.kana_wachtwoorden set mislukt = 0, geblokkeerd_tot = null where username = v_naam;
        insert into public.kana_sessies(auth_id, username) values (v_uid, v_naam)
            on conflict (auth_id) do update set username = excluded.username, aangemaakt = now();
        return json_build_object('ok', true, 'username', v_naam);
    end if;
    -- Fout wachtwoord: na 10 pogingen 15 minuten blokkeren (tegen raden)
    if w.mislukt + 1 >= 10 then
        update public.kana_wachtwoorden set mislukt = 0, geblokkeerd_tot = now() + interval '15 minutes' where username = v_naam;
    else
        update public.kana_wachtwoorden set mislukt = mislukt + 1 where username = v_naam;
    end if;
    return json_build_object('ok', false, 'reden', 'fout');
end $$;

-- Nieuw account aanmaken, of een bestaand account zonder wachtwoord claimen.
create or replace function public.kana_registreren(p_username text, p_wachtwoord text) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
    v_uid    uuid := auth.uid();
    v_naam   text := lower(trim(p_username));
    v_nieuw  boolean := false;
begin
    if v_uid is null then return json_build_object('ok', false, 'reden', 'geen_sessie'); end if;
    if length(coalesce(p_wachtwoord, '')) < 6 then return json_build_object('ok', false, 'reden', 'kort_wachtwoord'); end if;
    if exists (select 1 from public.kana_wachtwoorden where username = v_naam) then
        return json_build_object('ok', false, 'reden', 'bezet');
    end if;
    if not exists (select 1 from public.kana_users where username = v_naam) then
        if v_naam !~ '^[a-z0-9_]{3,20}$' then return json_build_object('ok', false, 'reden', 'ongeldige_naam'); end if;
        insert into public.kana_users(username) values (v_naam) on conflict do nothing;
        v_nieuw := true;
    end if;
    insert into public.kana_wachtwoorden(username, hash)
        values (v_naam, extensions.crypt(p_wachtwoord, extensions.gen_salt('bf', 10)))
        on conflict (username) do nothing;
    if not found then return json_build_object('ok', false, 'reden', 'bezet'); end if;
    insert into public.kana_sessies(auth_id, username) values (v_uid, v_naam)
        on conflict (auth_id) do update set username = excluded.username, aangemaakt = now();
    return json_build_object('ok', true, 'username', v_naam, 'nieuw', v_nieuw);
end $$;

-- Wachtwoord wijzigen (ingelogd, oud wachtwoord nodig)
create or replace function public.kana_wachtwoord_wijzigen(p_oud text, p_nieuw text) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare v_naam text := public.kana_ik(); w public.kana_wachtwoorden%rowtype;
begin
    if v_naam is null then return json_build_object('ok', false, 'reden', 'geen_sessie'); end if;
    if length(coalesce(p_nieuw, '')) < 6 then return json_build_object('ok', false, 'reden', 'kort_wachtwoord'); end if;
    select * into w from public.kana_wachtwoorden where username = v_naam for update;
    if not found or w.hash <> extensions.crypt(coalesce(p_oud, ''), w.hash) then
        return json_build_object('ok', false, 'reden', 'fout');
    end if;
    update public.kana_wachtwoorden set hash = extensions.crypt(p_nieuw, extensions.gen_salt('bf', 10)) where username = v_naam;
    -- Andere apparaten uitloggen
    delete from public.kana_sessies where username = v_naam and auth_id <> auth.uid();
    return json_build_object('ok', true);
end $$;

create or replace function public.kana_uitloggen() returns void
language sql volatile security definer set search_path = public as $$
    delete from public.kana_sessies where auth_id = auth.uid()
$$;

-- ---------------------------------------------------------------------
-- 4. Marktplaats: een aanbod accepteren gebeurt nu op de server
--    (de koper kon voorheen rechtstreeks het profiel van de verkoper wijzigen)
-- ---------------------------------------------------------------------
create or replace function public.kana_markt_accepteren(p_id bigint) returns json
language plpgsql volatile security definer set search_path = public as $$
declare
    v_koper text := public.kana_ik();
    r       public.kana_market%rowtype;
    v_sleut text;
begin
    if v_koper is null then raise exception 'Niet ingelogd' using errcode = '42501'; end if;
    delete from public.kana_market where id = p_id and username <> v_koper returning * into r;
    if not found then return json_build_object('ok', false, 'reden', 'weg'); end if;
    v_sleut := case r.demand_item when 'food' then 'foodKomkommer' when 'ants' then 'ants' end;
    if v_sleut is not null then
        update public.kana_users
           set eco_status = jsonb_set(coalesce(eco_status::jsonb, '{}'::jsonb), array[v_sleut],
                   to_jsonb(coalesce((eco_status::jsonb ->> v_sleut)::numeric, 0) + r.demand_amount))
         where username = r.username;
    end if;
    return json_build_object('ok', true, 'offer_item', r.offer_item, 'offer_amount', r.offer_amount,
                             'demand_item', r.demand_item, 'demand_amount', r.demand_amount);
end $$;

-- ---------------------------------------------------------------------
-- 5. Rechten op de nieuwe functies
-- ---------------------------------------------------------------------
revoke all on function public.kana_ik()                          from public, anon;
revoke all on function public.kana_is_eigen(text)                from public, anon;
revoke all on function public.kana_eis_eigenaar(text)            from public, anon, authenticated;
revoke all on function public.kana_naam_status(text)             from public, anon;
revoke all on function public.kana_inloggen(text, text)          from public, anon;
revoke all on function public.kana_registreren(text, text)       from public, anon;
revoke all on function public.kana_wachtwoord_wijzigen(text, text) from public, anon;
revoke all on function public.kana_uitloggen()                   from public, anon;
revoke all on function public.kana_markt_accepteren(bigint)      from public, anon;
grant execute on function public.kana_ik(), public.kana_is_eigen(text), public.kana_naam_status(text),
    public.kana_inloggen(text, text), public.kana_registreren(text, text),
    public.kana_wachtwoord_wijzigen(text, text), public.kana_uitloggen(),
    public.kana_markt_accepteren(bigint) to authenticated;

-- ---------------------------------------------------------------------
-- 6. Row Level Security op de bestaande tabellen
-- ---------------------------------------------------------------------
do $$
declare p record;
begin
    -- Oude (open) policies op deze tabellen opruimen
    for p in select schemaname, tablename, policyname from pg_policies
             where schemaname = 'public'
               and tablename in ('kana_users', 'kana_market', 'gacha_items', 'user_inventory') loop
        execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
    end loop;
end $$;

-- kana_users: iedereen (ingelogd) mag lezen (leaderboard, vrienden); alleen je eigen rij wijzigen.
alter table public.kana_users enable row level security;
create policy kana_users_lezen    on public.kana_users for select to authenticated using (true);
create policy kana_users_wijzigen on public.kana_users for update to authenticated
    using (public.kana_is_eigen(username)) with check (public.kana_is_eigen(username));
revoke insert, delete, truncate on public.kana_users from anon, authenticated;
revoke all on public.kana_users from anon;
-- Alleen deze kolommen mag de app zelf schrijven (munten/petals/pity alleen via de server-RPC's)
revoke update on public.kana_users from authenticated;
do $$
declare kol text; lijst text[] := array[]::text[];
begin
    foreach kol in array array['kana_progress','woorden_progress','zinnen_progress','kanji_progress',
                               'total_score','eco_status','majors','equipped_title','equipped_theme','equipped_capsule'] loop
        if exists (select 1 from information_schema.columns
                   where table_schema = 'public' and table_name = 'kana_users' and column_name = kol) then
            lijst := lijst || quote_ident(kol);
        end if;
    end loop;
    execute format('grant update (%s) on public.kana_users to authenticated', array_to_string(lijst, ', '));
end $$;

-- kana_market: lezen mag iedereen, plaatsen/intrekken alleen onder je eigen naam
alter table public.kana_market enable row level security;
create policy kana_market_lezen    on public.kana_market for select to authenticated using (true);
create policy kana_market_plaatsen on public.kana_market for insert to authenticated with check (public.kana_is_eigen(username));
create policy kana_market_intrekken on public.kana_market for delete to authenticated using (public.kana_is_eigen(username));
revoke update, truncate on public.kana_market from anon, authenticated;
revoke all on public.kana_market from anon;

-- gacha_items: alleen lezen (drop-kansen en items mag niemand meer via de app wijzigen)
alter table public.gacha_items enable row level security;
create policy gacha_items_lezen on public.gacha_items for select to authenticated using (true);
revoke insert, update, delete, truncate on public.gacha_items from anon, authenticated;

-- user_inventory: alleen lezen; items komen er via de gacha-RPC's in
alter table public.user_inventory enable row level security;
create policy user_inventory_lezen on public.user_inventory for select to authenticated using (true);
revoke insert, update, delete, truncate on public.user_inventory from anon, authenticated;

-- ---------------------------------------------------------------------
-- 7. Alle bestaande RPC's met een p_username-parameter afschermen
--    Elke functie X wordt hernoemd naar X_zonder_check (niet meer aanroepbaar door de app)
--    en vervangen door een nieuwe X met precies dezelfde parameters, die eerst controleert
--    of de sessie bij p_username hoort. De app hoeft dus niets aan die aanroepen te veranderen.
-- ---------------------------------------------------------------------
do $$
declare
    f        record;
    v_args   text;
    v_result text;
    v_call   text;
    v_intern text;
    i        int;
begin
    for f in
        select p.oid, p.proname, p.proargnames, p.proargmodes, p.provariadic
          from pg_proc p join pg_namespace n on n.oid = p.pronamespace
         where n.nspname = 'public'
           and p.prokind = 'f'
           and 'p_username' = any (p.proargnames)
           and p.proname not like 'kana\_%'
           and p.proname not like '%\_zonder\_check'
           and coalesce(obj_description(p.oid, 'pg_proc'), '') <> 'kana-wrapper'
    loop
        if f.provariadic <> 0 then
            raise notice 'Overgeslagen (variadic): %', f.proname; continue;
        end if;
        v_args   := pg_get_function_arguments(f.oid);
        v_result := pg_get_function_result(f.oid);
        v_intern := f.proname || '_zonder_check';

        -- Aanroep met benoemde parameters (alleen IN/INOUT)
        v_call := '';
        for i in 1 .. coalesce(array_length(f.proargnames, 1), 0) loop
            if f.proargmodes is null or f.proargmodes[i] in ('i', 'b') then
                v_call := v_call || case when v_call = '' then '' else ', ' end
                          || format('%1$I => %1$I', f.proargnames[i]);
            end if;
        end loop;

        execute format('alter function public.%I(%s) rename to %I',
                       f.proname, pg_get_function_identity_arguments(f.oid), v_intern);
        execute format('revoke all on function public.%I(%s) from public, anon, authenticated',
                       v_intern, pg_get_function_identity_arguments(f.oid));

        execute format($w$
            create function public.%1$I(%2$s) returns %3$s
            language sql volatile security definer set search_path = public as $body$
                select public.kana_eis_eigenaar(p_username);
                select %4$s public.%5$I(%6$s);
            $body$ $w$,
            f.proname, v_args, v_result,
            case when v_result = 'void' then '' else '* from' end,
            v_intern, v_call);

        execute format('comment on function public.%I(%s) is %L',
                       f.proname, pg_get_function_identity_arguments(f.oid), 'kana-wrapper');
        execute format('revoke all on function public.%I(%s) from public, anon',
                       f.proname, pg_get_function_identity_arguments(f.oid));
        execute format('grant execute on function public.%I(%s) to authenticated',
                       f.proname, pg_get_function_identity_arguments(f.oid));
        raise notice 'Afgeschermd: %(%)', f.proname, pg_get_function_identity_arguments(f.oid);
    end loop;
end $$;

-- ---------------------------------------------------------------------
-- 8. Controle: tabellen in 'public' zonder RLS (bijv. ninja- of koi-tabellen).
--    Staat hier iets in, laat het me weten: die tabel is nog voor iedereen te wijzigen.
-- ---------------------------------------------------------------------
select c.relname as tabel_zonder_rls
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity
 order by 1;

-- ---------------------------------------------------------------------
-- BEHEER (niet uitvoeren, alleen voor later):
-- Wachtwoord van een gebruiker resetten (bij de volgende login stelt hij een nieuw in):
--   delete from public.kana_sessies      where username = 'naam';
--   delete from public.kana_wachtwoorden where username = 'naam';
-- ---------------------------------------------------------------------
