/* Schaakengine: alfa-beta met iteratieve verdieping, quiescence, transpositietabel,
   killer/history-heuristiek en stukpositietabellen. Niveaus via diepte + ruis. */
(function (root) {
  const S = (typeof require!=='undefined' && typeof window==='undefined') ? require('./chesscore.js').Schaak : root.Schaak;
  const {P,N,B,R,Q,K,WIT,ZWART,soort,kleur,idx,rijVan,kolVan}=S;

  const WAARDE={[P]:100,[N]:320,[B]:330,[R]:500,[Q]:900,[K]:20000};

  // positietabellen vanuit wit gezien (rij 0 = achtste rij)
  const PST={
    [P]:[ 0,  0,  0,  0,  0,  0,  0,  0,
         50, 50, 50, 50, 50, 50, 50, 50,
         10, 10, 20, 30, 30, 20, 10, 10,
          5,  5, 10, 25, 25, 10,  5,  5,
          0,  0,  0, 20, 20,  0,  0,  0,
          5, -5,-10,  0,  0,-10, -5,  5,
          5, 10, 10,-20,-20, 10, 10,  5,
          0,  0,  0,  0,  0,  0,  0,  0],
    [N]:[-50,-40,-30,-30,-30,-30,-40,-50,
         -40,-20,  0,  0,  0,  0,-20,-40,
         -30,  0, 10, 15, 15, 10,  0,-30,
         -30,  5, 15, 20, 20, 15,  5,-30,
         -30,  0, 15, 20, 20, 15,  0,-30,
         -30,  5, 10, 15, 15, 10,  5,-30,
         -40,-20,  0,  5,  5,  0,-20,-40,
         -50,-40,-30,-30,-30,-30,-40,-50],
    [B]:[-20,-10,-10,-10,-10,-10,-10,-20,
         -10,  0,  0,  0,  0,  0,  0,-10,
         -10,  0,  5, 10, 10,  5,  0,-10,
         -10,  5,  5, 10, 10,  5,  5,-10,
         -10,  0, 10, 10, 10, 10,  0,-10,
         -10, 10, 10, 10, 10, 10, 10,-10,
         -10,  5,  0,  0,  0,  0,  5,-10,
         -20,-10,-10,-10,-10,-10,-10,-20],
    [R]:[  0,  0,  0,  0,  0,  0,  0,  0,
           5, 10, 10, 10, 10, 10, 10,  5,
          -5,  0,  0,  0,  0,  0,  0, -5,
          -5,  0,  0,  0,  0,  0,  0, -5,
          -5,  0,  0,  0,  0,  0,  0, -5,
          -5,  0,  0,  0,  0,  0,  0, -5,
          -5,  0,  0,  0,  0,  0,  0, -5,
           0,  0,  0,  5,  5,  0,  0,  0],
    [Q]:[-20,-10,-10, -5, -5,-10,-10,-20,
         -10,  0,  0,  0,  0,  0,  0,-10,
         -10,  0,  5,  5,  5,  5,  0,-10,
          -5,  0,  5,  5,  5,  5,  0, -5,
           0,  0,  5,  5,  5,  5,  0, -5,
         -10,  5,  5,  5,  5,  5,  0,-10,
         -10,  0,  5,  0,  0,  0,  0,-10,
         -20,-10,-10, -5, -5,-10,-10,-20],
    [K]:[-30,-40,-40,-50,-50,-40,-40,-30,
         -30,-40,-40,-50,-50,-40,-40,-30,
         -30,-40,-40,-50,-50,-40,-40,-30,
         -30,-40,-40,-50,-50,-40,-40,-30,
         -20,-30,-30,-40,-40,-30,-30,-20,
         -10,-20,-20,-20,-20,-20,-20,-10,
          20, 20,  0,  0,  0, 20, 20, 20,
          20, 30, 10,  0,  0, 10, 30, 20]
  };
  const KONING_EIND=[-50,-40,-30,-20,-20,-30,-40,-50,
                     -30,-20,-10,  0,  0,-10,-20,-30,
                     -30,-10, 20, 30, 30, 20,-10,-30,
                     -30,-10, 30, 40, 40, 30,-10,-30,
                     -30,-10, 30, 40, 40, 30,-10,-30,
                     -30,-10, 20, 30, 30, 20,-10,-30,
                     -30,-30,  0,  0,  0,  0,-30,-30,
                     -50,-30,-30,-30,-30,-30,-30,-50];

  const MAT=30000, ONEINDIG=99999;

  function materiaal(st){
    let m=0;
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){
      const p=st.bord[idx(k,r)];
      if(p&&soort(p)!==K&&soort(p)!==P)m+=WAARDE[soort(p)];
    }
    return m;
  }

  function evalueer(st){
    let score=0;
    const eindspel = materiaal(st) < 1800;
    const pionnen={[WIT]:Array(8).fill(0),[ZWART]:Array(8).fill(0)};
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){
      const i=idx(k,r), p=st.bord[i];
      if(!p)continue;
      const s=soort(p), kl=kleur(p);
      const tabelIdx = kl===WIT ? r*8+k : (7-r)*8+k;
      let w=WAARDE[s] + (s===K&&eindspel?KONING_EIND[tabelIdx]:PST[s][tabelIdx]);
      if(s===P)pionnen[kl][k]++;
      score += kl===WIT ? w : -w;
    }
    // dubbelpionnen en geïsoleerde pionnen
    for(let k=0;k<8;k++){
      for(const kl of [WIT,ZWART]){
        const n=pionnen[kl][k];
        if(n>1)score += (kl===WIT?-1:1)*(n-1)*18;
        if(n>0){
          const links=k>0?pionnen[kl][k-1]:0, rechts=k<7?pionnen[kl][k+1]:0;
          if(!links&&!rechts)score += (kl===WIT?-1:1)*16;
        }
      }
    }
    // mobiliteit (goedkope benadering)
    const beurt=st.aanZet;
    const mob=S.genereer(st).length;
    score += (beurt===WIT?1:-1)*mob*2;
    return st.aanZet===WIT?score:-score;
  }

  // MVV-LVA voor slagzetten
  function zetScore(st,z,tt,killers,diepte,history){
    if(tt&&z.van===tt.van&&z.naar===tt.naar&&(z.promo||0)===(tt.promo||0))return 1e7;
    if(z.slag){
      const slachtoffer=WAARDE[soort(z.slag)]||0;
      const aanvaller=WAARDE[soort(st.bord[z.van])]||0;
      return 1e6 + slachtoffer*10 - aanvaller;
    }
    if(z.promo)return 9e5+WAARDE[z.promo];
    const kk=killers[diepte];
    if(kk){
      if(kk[0]&&kk[0].van===z.van&&kk[0].naar===z.naar)return 8e5;
      if(kk[1]&&kk[1].van===z.van&&kk[1].naar===z.naar)return 7e5;
    }
    return history[z.van*128+z.naar]||0;
  }

  // ---- Zobrist-sleutel: veel sneller dan een FEN-string per knoop ----
  const ZOB=(function(){
    let x=0x2545F491;
    const rnd=()=>{x^=x<<13;x|=0;x^=x>>>17;x^=x<<5;x|=0;return x>>>0;};
    const stuk=new Array(2);
    for(let h=0;h<2;h++){stuk[h]=new Uint32Array(24*128);for(let i=0;i<24*128;i++)stuk[h][i]=rnd();}
    const beurt=[rnd(),rnd()], rok=[[rnd(),rnd()],[rnd(),rnd()],[rnd(),rnd()],[rnd(),rnd()]];
    const epv=new Uint32Array(8);for(let i=0;i<8;i++)epv[i]=rnd();
    return{stuk,beurt,rok,epv};
  })();

  function sleutelVan(st){
    let a=0,b=0;
    const bd=st.bord;
    for(let i=0;i<128;i++){
      if(i&0x88){i+=7;continue;}
      const p=bd[i];
      if(!p)continue;
      const k=p*128+i;
      a^=ZOB.stuk[0][k]; b^=ZOB.stuk[1][k];
    }
    a^=ZOB.beurt[st.aanZet===WIT?0:1];
    const r=st.rokade;
    a^=ZOB.rok[0][r.wK?1:0]; b^=ZOB.rok[1][r.wQ?1:0];
    a^=ZOB.rok[2][r.zK?1:0]; b^=ZOB.rok[3][r.zQ?1:0];
    if(st.ep>=0){const f=kolVan(st.ep)&7; a^=ZOB.epv[f]; b^=ZOB.epv[7-f];}
    // 53-bits sleutel in Ã©Ã©n Number, geen stringallocatie
    return (a>>>0)*2097152+(b>>>11);
  }

  function quiescence(st, alfa, beta, ctx){
    ctx.knopen++;
    const staand=evalueer(st);
    if(staand>=beta)return staand;          // fail-soft: echte waarde teruggeven
    let best=staand;
    if(staand>alfa)alfa=staand;
    const slagen=S.genereer(st,true)
      .map(z=>({z,s:(WAARDE[soort(z.slag||0)]||0)*10-(WAARDE[soort(st.bord[z.van])]||0)}))
      .sort((a,b)=>b.s-a.s).map(o=>o.z);
    for(const z of slagen){
      const mij=st.aanZet;
      S.doeZet(st,z);
      if(S.schaak(st,mij)){S.neemTerug(st);continue;}
      const sc=-quiescence(st,-beta,-alfa,ctx);
      S.neemTerug(st);
      if(sc>best)best=sc;
      if(sc>=beta)return best;
      if(sc>alfa)alfa=sc;
    }
    return best;
  }

  function zoek(st, diepte, alfa, beta, ctx, ply){
    if(ctx.stop||Date.now()>ctx.deadline){ctx.stop=true;return 0;}
    ctx.knopen++;
    const sleutel=sleutelVan(st);
    const tt=ctx.tt.get(sleutel);
    if(tt&&tt.diepte>=diepte&&ply>0){
      const ts=uitTt(tt.score,ply);
      if(tt.vlag===0)return ts;
      if(tt.vlag===1&&ts<=alfa)return ts;      // bovengrens
      if(tt.vlag===2&&ts>=beta)return ts;      // ondergrens
    }
    if(diepte<=0)return quiescence(st,alfa,beta,ctx);

    const inSchaak=S.schaak(st,st.aanZet);
    if(inSchaak)diepte++;               // schaakverlenging

    let zetten=S.genereer(st);
    zetten=zetten.map(z=>({z,s:zetScore(st,z,tt&&tt.beste,ctx.killers,ply,ctx.history)}))
                 .sort((a,b)=>b.s-a.s).map(o=>o.z);

    let beste=null, legaal=0, origAlfa=alfa, best=-ONEINDIG;
    for(const z of zetten){
      const mij=st.aanZet;
      S.doeZet(st,z);
      if(S.schaak(st,mij)){S.neemTerug(st);continue;}
      legaal++;
      let sc;
      if(legaal===1) sc=-zoek(st,diepte-1,-beta,-alfa,ctx,ply+1);
      else{
        sc=-zoek(st,diepte-1,-alfa-1,-alfa,ctx,ply+1);        // null-window
        if(sc>alfa&&sc<beta) sc=-zoek(st,diepte-1,-beta,-alfa,ctx,ply+1);
      }
      S.neemTerug(st);
      if(ctx.stop)return 0;
      if(sc>best){best=sc;beste=z;}
      if(sc>alfa){
        alfa=sc;
        if(!z.slag){
          ctx.history[z.van*128+z.naar]=(ctx.history[z.van*128+z.naar]||0)+diepte*diepte;
        }
        if(alfa>=beta){
          if(!z.slag){
            ctx.killers[ply]=ctx.killers[ply]||[];
            if(!ctx.killers[ply][0]||ctx.killers[ply][0].van!==z.van||ctx.killers[ply][0].naar!==z.naar){
              ctx.killers[ply][1]=ctx.killers[ply][0];ctx.killers[ply][0]=z;
            }
          }
          bewaar(ctx,sleutel,{diepte,score:inTt(best,ply),vlag:2,beste:z});
          return best;                        // fail-soft: echte score
        }
      }
    }
    if(legaal===0) return inSchaak ? -MAT+ply : 0;     // mat of pat
    bewaar(ctx,sleutel,{diepte,score:inTt(best,ply),vlag:best>origAlfa?0:1,beste});
    return best;
  }

  // matscores in de tabel zijn relatief aan de knoop, niet aan de wortel
  function inTt(sc,ply){ return sc>MAT-1000?sc+ply : (sc<-(MAT-1000)?sc-ply:sc); }
  function uitTt(sc,ply){ return sc>MAT-1000?sc-ply : (sc<-(MAT-1000)?sc+ply:sc); }
  function bewaar(ctx,sleutel,post){
    if(ctx.tt.size>350000)ctx.tt.clear();     // geheugenrem bij diepe zoektochten
    ctx.tt.set(sleutel,post);
  }

  // niveaus: diepte, denktijd (ms), ruis (fouten maken), kans op blunder
  const NIVEAUS={
    1:{diepte:1, tijd:150,  ruis:220, blunder:0.30},
    2:{diepte:2, tijd:300,  ruis:140, blunder:0.16},
    3:{diepte:3, tijd:500,  ruis:80,  blunder:0.07},
    4:{diepte:4, tijd:800,  ruis:45,  blunder:0.02},
    5:{diepte:5, tijd:1200, ruis:20,  blunder:0},
    6:{diepte:7, tijd:1800, ruis:0,   blunder:0},
    7:{diepte:9, tijd:3000, ruis:0,   blunder:0},
    8:{diepte:14,tijd:6000, ruis:0,   blunder:0}
  };

  function besteZet(st, niveau){
    const cfg=NIVEAUS[niveau]||NIVEAUS[4];
    const ctx={tt:new Map(),killers:[],history:new Int32Array(128*128),
               knopen:0,stop:false,deadline:Date.now()+cfg.tijd};
    const wortel=S.legaleZetten(st);
    if(!wortel.length)return null;
    if(wortel.length===1)return {zet:wortel[0],score:0,diepte:0,knopen:0};

    // marge: zetten binnen deze marge van de beste krijgen een EXACTE score,
    // zodat de ruis-selectie hieronder op echte waarden werkt en niet op afkapgrenzen.
    const marge=cfg.ruis>0?cfg.ruis+1:0;
    let beste=wortel[0], besteScore=-ONEINDIG, bereikt=0, gescoord=[];
    for(let d=1;d<=cfg.diepte;d++){
      let alfa=-ONEINDIG, lokaalBeste=null; const lijst=[];
      const geordend = gescoord.length
        ? gescoord.slice().sort((a,b)=>b.score-a.score).map(o=>o.zet)
        : wortel.map(z=>({z,s:zetScore(st,z,null,ctx.killers,0,ctx.history)}))
                .sort((a,b)=>b.s-a.s).map(o=>o.z);
      for(const z of geordend){
        const mij=st.aanZet;
        S.doeZet(st,z);
        if(S.schaak(st,mij)){S.neemTerug(st);continue;}
        const kindBeta = alfa===-ONEINDIG ? ONEINDIG : -(alfa-marge);
        const sc=-zoek(st,d-1,-ONEINDIG,kindBeta,ctx,1);
        S.neemTerug(st);
        if(ctx.stop)break;
        lijst.push({zet:z,score:sc});
        if(sc>alfa){alfa=sc;lokaalBeste=z;}
      }
      if(ctx.stop&&lijst.length<2)break;
      if(lokaalBeste){beste=lokaalBeste;besteScore=alfa;bereikt=d;gescoord=lijst;}
      if(ctx.stop)break;
      if(Math.abs(alfa)>MAT-100)break;      // mat gevonden
    }

    // speelsterkte beperken: soms een mindere zet kiezen
    if(cfg.ruis>0&&gescoord.length>1){
      const kandidaten=gescoord.filter(o=>o.score>=besteScore-cfg.ruis);
      if(Math.random()<cfg.blunder&&gescoord.length>2){
        // een echte fout: kies uit de zwakkere helft, maar nooit iets wat direct mat geeft
        const zwak=gescoord.slice().sort((a,b)=>a.score-b.score)
                           .filter(o=>o.score>-(MAT-1000))
                           .slice(0,Math.max(2,Math.floor(gescoord.length/3)));
        const keus=zwak[Math.floor(Math.random()*zwak.length)];
        if(keus)return {zet:keus.zet,score:keus.score,diepte:bereikt,knopen:ctx.knopen};
      }
      const keus=kandidaten[Math.floor(Math.random()*kandidaten.length)];
      if(keus)return {zet:keus.zet,score:keus.score,diepte:bereikt,knopen:ctx.knopen};
    }
    return {zet:beste,score:besteScore,diepte:bereikt,knopen:ctx.knopen};
  }

  // stellingbeoordeling in pionnen, altijd vanuit wit
  function beoordeel(st,diepte){
    const ctx={tt:new Map(),killers:[],history:new Int32Array(128*128),knopen:0,stop:false,deadline:Date.now()+800};
    const sc=zoek(st,diepte||3,-ONEINDIG,ONEINDIG,ctx,0);
    return (st.aanZet===WIT?sc:-sc)/100;
  }

  root.SchaakEngine={besteZet,evalueer,beoordeel,NIVEAUS,WAARDE,MAT};
})(typeof module!=='undefined'?module.exports:window);
