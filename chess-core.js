/* Schaakkern: 0x88-bordrepresentatie, volledige zetgeneratie, make/unmake.
   Wordt los getest met perft voordat de UI erop gebouwd wordt. */
(function (root) {
  const LEEG = 0;
  // stukken: kleur-bit 8 = wit, 16 = zwart
  const P=1,N=2,B=3,R=4,Q=5,K=6;
  const WIT=8, ZWART=16;
  const soort = p => p & 7;
  const kleur = p => p & 24;

  const OFF = {
    [N]: [-33,-31,-18,-14,14,18,31,33],
    [B]: [-17,-15,15,17],
    [R]: [-16,-1,1,16],
    [Q]: [-17,-16,-15,-1,1,15,16,17],
    [K]: [-17,-16,-15,-1,1,15,16,17]
  };
  const SCHUIF = {[B]:true,[R]:true,[Q]:true};

  const START_FEN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  function nieuwBord(){
    return {
      bord:new Int8Array(128),
      aanZet:WIT,
      rokade:{wK:true,wQ:true,zK:true,zQ:true},
      ep:-1,            // en-passant doelveld (0x88 index) of -1
      halve:0,          // 50-zettenteller
      zet:1,
      koning:{[WIT]:-1,[ZWART]:-1},
      geschiedenis:[],
      posTelling:new Map()
    };
  }
  const opBord = i => !(i & 0x88);
  const rijVan = i => i >> 4;
  const kolVan = i => i & 7;
  const idx = (kol,rij) => rij*16+kol;
  const naarVeld = i => 'abcdefgh'[kolVan(i)] + (8 - rijVan(i));
  function vanVeld(s){
    const k='abcdefgh'.indexOf(s[0]); const r=8-parseInt(s[1],10);
    return idx(k,r);
  }

  function laadFen(st, fen){
    const d=fen.trim().split(/\s+/);
    st.bord.fill(0);
    let rij=0, kol=0;
    for(const c of d[0]){
      if(c==='/'){ rij++; kol=0; continue; }
      if(c>='1'&&c<='8'){ kol+=parseInt(c,10); continue; }
      const kl = c===c.toUpperCase()?WIT:ZWART;
      const m={p:P,n:N,b:B,r:R,q:Q,k:K}[c.toLowerCase()];
      const i=idx(kol,rij);
      st.bord[i]=kl|m;
      if(m===K)st.koning[kl]=i;
      kol++;
    }
    st.aanZet = d[1]==='w'?WIT:ZWART;
    st.rokade={wK:d[2].includes('K'),wQ:d[2].includes('Q'),zK:d[2].includes('k'),zQ:d[2].includes('q')};
    st.ep = d[3]==='-'?-1:vanVeld(d[3]);
    st.halve = d[4]?parseInt(d[4],10):0;
    st.zet = d[5]?parseInt(d[5],10):1;
    st.geschiedenis=[]; st.posTelling=new Map();
    return st;
  }
  function naarFen(st){
    let s='';
    for(let r=0;r<8;r++){
      let leeg=0;
      for(let k=0;k<8;k++){
        const p=st.bord[idx(k,r)];
        if(!p){leeg++;continue;}
        if(leeg){s+=leeg;leeg=0;}
        const c={[P]:'p',[N]:'n',[B]:'b',[R]:'r',[Q]:'q',[K]:'k'}[soort(p)];
        s+= kleur(p)===WIT?c.toUpperCase():c;
      }
      if(leeg)s+=leeg;
      if(r<7)s+='/';
    }
    let ro=(st.rokade.wK?'K':'')+(st.rokade.wQ?'Q':'')+(st.rokade.zK?'k':'')+(st.rokade.zQ?'q':'');
    return `${s} ${st.aanZet===WIT?'w':'b'} ${ro||'-'} ${st.ep<0?'-':naarVeld(st.ep)} ${st.halve} ${st.zet}`;
  }

  // wordt veld aangevallen door kleur kl?
  function aangevallen(st, veld, kl){
    const b=st.bord;
    // pionnen
    const pRicht = kl===WIT ? [17,15] : [-17,-15];
    for(const d of pRicht){
      const f=veld+d;
      if(opBord(f)&&b[f]&&kleur(b[f])===kl&&soort(b[f])===P)return true;
    }
    // paard + koning
    for(const d of OFF[N]){const f=veld+d;if(opBord(f)&&b[f]&&kleur(b[f])===kl&&soort(b[f])===N)return true;}
    for(const d of OFF[K]){const f=veld+d;if(opBord(f)&&b[f]&&kleur(b[f])===kl&&soort(b[f])===K)return true;}
    // schuivers
    for(const d of OFF[R]){
      let f=veld+d;
      while(opBord(f)){
        if(b[f]){ if(kleur(b[f])===kl&&(soort(b[f])===R||soort(b[f])===Q))return true; break; }
        f+=d;
      }
    }
    for(const d of OFF[B]){
      let f=veld+d;
      while(opBord(f)){
        if(b[f]){ if(kleur(b[f])===kl&&(soort(b[f])===B||soort(b[f])===Q))return true; break; }
        f+=d;
      }
    }
    return false;
  }
  const schaak = (st, kl) => aangevallen(st, st.koning[kl], kl===WIT?ZWART:WIT);

  // pseudo-legale zetten; legaliteit wordt via make/unmake gecontroleerd
  function genereer(st, alleenSlag){
    const zetten=[];
    const b=st.bord, mij=st.aanZet, tegen=mij===WIT?ZWART:WIT;
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){
      const van=idx(k,r), p=b[van];
      if(!p||kleur(p)!==mij)continue;
      const s=soort(p);
      if(s===P){
        const dir = mij===WIT?-16:16;
        const startRij = mij===WIT?6:1;
        const promoRij = mij===WIT?0:7;
        const een=van+dir;
        if(!alleenSlag && opBord(een) && !b[een]){
          if(rijVan(een)===promoRij) for(const pr of [Q,R,B,N]) zetten.push({van,naar:een,promo:pr});
          else {
            zetten.push({van,naar:een});
            const twee=van+dir*2;
            if(r===startRij && !b[twee]) zetten.push({van,naar:twee,dubbel:true});
          }
        }
        for(const dd of [dir-1,dir+1]){
          const f=van+dd;
          if(!opBord(f))continue;
          if(b[f] && kleur(b[f])===tegen){
            if(rijVan(f)===promoRij) for(const pr of [Q,R,B,N]) zetten.push({van,naar:f,promo:pr,slag:b[f]});
            else zetten.push({van,naar:f,slag:b[f]});
          } else if(f===st.ep){
            zetten.push({van,naar:f,ep:true,slag:(tegen|P)});
          }
        }
        continue;
      }
      const offs=OFF[s];
      for(const d of offs){
        let f=van+d;
        while(opBord(f)){
          if(b[f]){
            if(kleur(b[f])===tegen) zetten.push({van,naar:f,slag:b[f]});
            break;
          }
          if(!alleenSlag) zetten.push({van,naar:f});
          if(!SCHUIF[s])break;
          f+=d;
        }
      }
      if(s===K && !alleenSlag){
        const thuis = mij===WIT?idx(4,7):idx(4,0);
        if(van===thuis && !schaak(st,mij)){
          const kKant = mij===WIT?st.rokade.wK:st.rokade.zK;
          const qKant = mij===WIT?st.rokade.wQ:st.rokade.zQ;
          if(kKant && !b[van+1] && !b[van+2] && b[van+3] && soort(b[van+3])===R && kleur(b[van+3])===mij
             && !aangevallen(st,van+1,tegen) && !aangevallen(st,van+2,tegen))
            zetten.push({van,naar:van+2,rokade:'K'});
          if(qKant && !b[van-1] && !b[van-2] && !b[van-3] && b[van-4] && soort(b[van-4])===R && kleur(b[van-4])===mij
             && !aangevallen(st,van-1,tegen) && !aangevallen(st,van-2,tegen))
            zetten.push({van,naar:van-2,rokade:'Q'});
        }
      }
    }
    return zetten;
  }

  function doeZet(st, z){
    const b=st.bord, mij=st.aanZet;
    const herstel={z, ep:st.ep, rokade:{...st.rokade}, halve:st.halve, zet:st.zet, geslagen:0, geslagenVeld:-1};
    const stuk=b[z.van];
    // slag
    if(z.ep){
      const slagVeld = z.naar + (mij===WIT?16:-16);
      herstel.geslagen=b[slagVeld]; herstel.geslagenVeld=slagVeld; b[slagVeld]=LEEG;
    } else if(b[z.naar]){
      herstel.geslagen=b[z.naar]; herstel.geslagenVeld=z.naar;
    }
    b[z.naar]= z.promo ? (mij|z.promo) : stuk;
    b[z.van]=LEEG;
    if(soort(stuk)===K){
      st.koning[mij]=z.naar;
      if(z.rokade==='K'){ b[z.naar-1]=b[z.naar+1]; b[z.naar+1]=LEEG; }
      if(z.rokade==='Q'){ b[z.naar+1]=b[z.naar-2]; b[z.naar-2]=LEEG; }
      if(mij===WIT){st.rokade.wK=false;st.rokade.wQ=false;} else {st.rokade.zK=false;st.rokade.zQ=false;}
    }
    // toren verplaatst of geslagen -> rokaderecht weg
    const hoek={[idx(0,7)]:'wQ',[idx(7,7)]:'wK',[idx(0,0)]:'zQ',[idx(7,0)]:'zK'};
    if(hoek[z.van])st.rokade[hoek[z.van]]=false;
    if(hoek[z.naar])st.rokade[hoek[z.naar]]=false;
    st.ep = z.dubbel ? (z.van + (mij===WIT?-16:16)) : -1;
    st.halve = (soort(stuk)===P || herstel.geslagen) ? 0 : st.halve+1;
    if(mij===ZWART)st.zet++;
    st.aanZet = mij===WIT?ZWART:WIT;
    st.geschiedenis.push(herstel);
    return herstel;
  }
  function neemTerug(st){
    const h=st.geschiedenis.pop();
    if(!h)return;
    const z=h.z, b=st.bord;
    st.aanZet = st.aanZet===WIT?ZWART:WIT;
    const mij=st.aanZet;
    const stuk = z.promo ? (mij|P) : b[z.naar];
    b[z.van]=stuk; b[z.naar]=LEEG;
    if(h.geslagen) b[h.geslagenVeld]=h.geslagen;
    if(soort(stuk)===K){
      st.koning[mij]=z.van;
      if(z.rokade==='K'){ b[z.naar+1]=b[z.naar-1]; b[z.naar-1]=LEEG; }
      if(z.rokade==='Q'){ b[z.naar-2]=b[z.naar+1]; b[z.naar+1]=LEEG; }
    }
    st.ep=h.ep; st.rokade=h.rokade; st.halve=h.halve; st.zet=h.zet;
  }

  function legaleZetten(st, alleenSlag){
    const uit=[];
    for(const z of genereer(st, alleenSlag)){
      const mij=st.aanZet;
      doeZet(st,z);
      if(!schaak(st,mij))uit.push(z);
      neemTerug(st);
    }
    return uit;
  }

  function perft(st, diepte){
    if(diepte===0)return 1;
    let n=0;
    for(const z of genereer(st)){
      const mij=st.aanZet;
      doeZet(st,z);
      if(!schaak(st,mij)) n += diepte===1 ? 1 : perft(st,diepte-1);
      neemTerug(st);
    }
    return n;
  }

  // SAN-notatie
  function naarSan(st, z){
    const b=st.bord, stuk=b[z.van], s=soort(stuk);
    if(z.rokade==='K')return afsluit(st,z,'O-O');
    if(z.rokade==='Q')return afsluit(st,z,'O-O-O');
    const letter={[P]:'',[N]:'N',[B]:'B',[R]:'R',[Q]:'Q',[K]:'K'}[s];
    let dis='';
    if(s!==P){
      const gelijk=legaleZetten(st).filter(o=>o.naar===z.naar&&o.van!==z.van&&soort(b[o.van])===s);
      if(gelijk.length){
        const zelfdeKol=gelijk.some(o=>kolVan(o.van)===kolVan(z.van));
        const zelfdeRij=gelijk.some(o=>rijVan(o.van)===rijVan(z.van));
        if(!zelfdeKol)dis='abcdefgh'[kolVan(z.van)];
        else if(!zelfdeRij)dis=String(8-rijVan(z.van));
        else dis=naarVeld(z.van);
      }
    }
    const slaat = z.slag || z.ep;
    let txt=letter+dis;
    if(slaat){ if(s===P)txt='abcdefgh'[kolVan(z.van)]; txt+='x'; }
    txt+=naarVeld(z.naar);
    if(z.promo)txt+='='+{[Q]:'Q',[R]:'R',[B]:'B',[N]:'N'}[z.promo];
    return afsluit(st,z,txt);
  }
  function afsluit(st,z,txt){
    doeZet(st,z);
    const tegen=st.aanZet;
    const inSchaak=schaak(st,tegen);
    const geenZet=legaleZetten(st).length===0;
    neemTerug(st);
    if(inSchaak&&geenZet)return txt+'#';
    if(inSchaak)return txt+'+';
    return txt;
  }

  function status(st){
    const zetten=legaleZetten(st);
    const inSchaak=schaak(st,st.aanZet);
    if(!zetten.length)return inSchaak?'mat':'pat';
    if(st.halve>=100)return '50zetten';
    if(onvoldoendeMateriaal(st))return 'materiaal';
    return inSchaak?'schaak':'normaal';
  }
  function onvoldoendeMateriaal(st){
    const stukken=[];
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){const p=st.bord[idx(k,r)];if(p&&soort(p)!==K)stukken.push(p);}
    if(stukken.length===0)return true;
    if(stukken.length===1&&(soort(stukken[0])===B||soort(stukken[0])===N))return true;
    if(stukken.length===2&&stukken.every(p=>soort(p)===B))return true;
    return false;
  }

  // SAN omzetten naar een zet in deze stelling (null als hij niet bestaat)
  function vanSan(st, san){
    const schoon=san.replace(/[+#!?]/g,'').trim();
    const zetten=legaleZetten(st);
    if(schoon==='O-O'||schoon==='0-0')   return zetten.find(z=>z.rokade==='K')||null;
    if(schoon==='O-O-O'||schoon==='0-0-0')return zetten.find(z=>z.rokade==='Q')||null;
    const m=schoon.match(/^([NBRQK])?([a-h])?([1-8])?x?([a-h][1-8])(?:=?([NBRQ]))?$/);
    if(!m)return null;
    const [,letter,disK,disR,doel,promoL]=m;
    const stukSoort={N:N,B:B,R:R,Q:Q,K:K}[letter||'']||P;
    const promo=promoL?{N:N,B:B,R:R,Q:Q}[promoL]:0;
    const doelIdx=vanVeld(doel);
    const kand=zetten.filter(z=>{
      if(z.naar!==doelIdx)return false;
      if(soort(st.bord[z.van])!==stukSoort)return false;
      if(promo&&z.promo!==promo)return false;
      if(!promo&&z.promo&&z.promo!==Q)return false;
      if(disK&&'abcdefgh'[kolVan(z.van)]!==disK)return false;
      if(disR&&String(8-rijVan(z.van))!==disR)return false;
      return true;
    });
    return kand.length?kand[0]:null;
  }

  root.Schaak={P,N,B,R,Q,K,WIT,ZWART,soort,kleur,opBord,rijVan,kolVan,idx,naarVeld,vanVeld,vanSan,
    nieuwBord,laadFen,naarFen,genereer,legaleZetten,doeZet,neemTerug,schaak,aangevallen,
    perft,naarSan,status,START_FEN};
})(typeof module!=='undefined'?module.exports:window);
