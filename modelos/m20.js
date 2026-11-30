/* Modelo 20 · Atendimento em casa */
MP.M[20]=function(d){ var e=MP.esc, nome=e(d.nome), K="#14183A", A="#2D5BFF", Y="#FFD84D", BG="#F6F7FB", G="#4C5275", L="#DDE4F7";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");
  MP.css("m20css","body,html{background:#F6F7FB!important;color:#14183A}.m20{font-family:'Plus Jakarta Sans',sans-serif;background:#F6F7FB;color:#14183A;min-height:100vh}"
    +".m20 h2{margin:0 0 6px;font-weight:800;font-size:30px;line-height:1.08;letter-spacing:-.8px}"
    +"@keyframes m20p{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.m20 .pn{animation:m20p 1.4s ease-in-out infinite}"
    +"@keyframes m20c{from{transform:translateX(-50px)}to{transform:translateX(420px)}}.m20 .cr{animation:m20c 7s linear infinite}"
    +".m20 .lc{flex:1;min-height:48px;border-radius:14px;border:2px solid #14183A;background:#fff;color:#14183A;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m20 .lc.on{background:#14183A;color:#fff}"
    +".m20 .pr{flex:1;min-height:76px;border-radius:14px;border:2px solid #2D5BFF;background:#fff;color:#14183A;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.m20 .pr.on{background:#2D5BFF;border-color:#14183A;color:#fff}"
    +".m20 .pq{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;padding:16px 18px;border-radius:20px;border:2px solid transparent;background:#fff;color:#14183A;font-family:'Plus Jakarta Sans',sans-serif;cursor:pointer}.m20 .pq.on{background:#2D5BFF;color:#fff}"
    +".m20 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #14183A;background:transparent;color:#14183A;font-size:18px;cursor:pointer}"
    +"@media (prefers-reduced-motion:reduce){.m20 .pn,.m20 .cr{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d), sr=d.serv||[], casa=sr.indexOf("Domicílio")>=0;
  var LC=[];
  if(casa){ LC.push({n:"Casa",w:"em casa",l:"Halteres, elásticos, kettlebell e colchonete.",p:"Um espaço livre de uns 2 × 2 metros."}); LC.push({n:"Condomínio",w:"no condomínio",l:"Elásticos, kettlebell e cones.",p:"Acesso à academia ou ao salão do prédio."}); }
  if(sr.indexOf("Empresas")>=0) LC.push({n:"Empresa",w:"na empresa",l:"Material para treinar em grupo.",p:"Uma sala livre e horário fixo."});
  if(sr.indexOf("Presencial")>=0) LC.push({n:"Academia",w:"na academia",l:"O treino montado e o acompanhamento na hora.",p:"Acesso a uma academia."});
  if(sr.indexOf("Online")>=0) LC.push({n:"Online",w:"online",l:"O treino no app e o acompanhamento à distância.",p:"Celular e um espaço para treinar."});
  LC=LC.slice(0,4);
  var PR=[["Manhã","M4 16a8 8 0 0 1 16 0M2 20h20M12 4v2M4.9 7.9l1.4 1.4M19.1 7.9l-1.4 1.4"],["Tarde","M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"],["Noite","M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"]];
  var h='<div class="pg m20">';
  /* TOPO */
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div style="font-weight:800;font-size:17px">'+p1+'</div><div style="font-size:11.5px;font-weight:600;color:'+G+'">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:4px 22px 0"><div style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:'+Y+';font-size:12px;font-weight:700">'+(casa?'Atendimento em casa e no condomínio':'Personal trainer'+(d.cidade?' em '+e(d.cidade):''))+'</div>'
    +'<h1 style="margin:14px 0 0;font-weight:800;font-size:48px;line-height:1.02;letter-spacing:-1.8px">'+(casa?'O personal vai <span style="color:'+A+'">até você.</span>':'Treino que cabe na <span style="color:'+A+'">sua rotina.</span>')+'</h1>'
    +'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.6;color:'+G+'">'+(casa?'Sem trânsito, sem academia cheia. Eu levo o material e monto o treino no espaço que você tem.':'Treino montado para você, no horário que funciona no seu dia.')+'</p>'
    +'<div style="position:relative;margin-top:22px;height:340px;border-radius:28px;overflow:hidden;background:'+L+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 25%">':'')
    +'<div style="position:absolute;left:0;right:0;bottom:0;height:40px;background:'+K+';overflow:hidden"><div style="position:absolute;left:0;right:0;top:19px;height:2px;background-image:repeating-linear-gradient(90deg,'+Y+' 0 18px,transparent 18px 34px)"></div>'
    +'<svg class="cr" width="44" height="26" viewBox="0 0 44 26" aria-hidden="true" style="position:absolute;top:7px"><rect x="2" y="9" width="40" height="11" rx="4" fill="'+A+'"/><path d="M10 9l5-6h14l5 6z" fill="'+A+'"/><circle cx="12" cy="21" r="4" fill="'+Y+'"/><circle cx="32" cy="21" r="4" fill="'+Y+'"/></svg></div></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:38px 22px 0"><h2>Prazer, '+p1+'</h2><p style="margin:8px 0 0;font-size:15px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* CIDADE + PERÍODO */
  h+='<section style="padding:38px 22px 0"><h2>Qual período é melhor para você?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque e eu já recebo isso na mensagem.</p>'
    +'<div style="position:relative;padding:12px;border-radius:24px;background:'+L+'">'
    +(d.cidade?'<div style="display:flex;align-items:center;gap:10px;margin:2px 4px 12px"><svg class="pn" width="22" height="22" viewBox="0 0 24 24" fill="'+Y+'" stroke="'+K+'" stroke-width="1.5" aria-hidden="true"><path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5" fill="'+K+'"/></svg><span style="font-weight:700;font-size:14.5px">Atendo em '+e(d.cidade)+'</span></div>':'')
    +'<div role="group" aria-label="Período" style="display:flex;gap:8px">'+PR.map(function(x,i){ return '<button type="button" class="pr" data-m20h="'+i+'" aria-pressed="false">'+MP.ic('<path d="'+x[1]+'"/>','currentColor',22)+x[0]+'</button>'; }).join("")+'</div></div></section>';
  /* ONDE */
  if(LC.length) h+='<section style="padding:38px 22px 0"><h2 style="margin-bottom:12px">Onde vai ser o treino?</h2><div role="group" aria-label="Local" style="display:flex;gap:6px">'
    +LC.map(function(x,i){ return '<button type="button" class="lc'+(i?'':' on')+'" data-m20l="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:18px;border-radius:22px;background:'+K+';color:'+BG+'"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:13px;color:#B9BFDD">Eu levo</span><span style="padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.12);font-size:11px;font-weight:700">Exemplo</span></div>'
    +'<div id="m20ll" style="margin-top:4px;font-weight:700;font-size:15.5px;line-height:1.5"></div><div style="margin-top:12px;font-size:13px;color:#B9BFDD">Você precisa de</div><div id="m20lp" style="margin-top:4px;font-weight:700;font-size:15.5px;line-height:1.5"></div></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:38px 22px 0"><h2 style="margin-bottom:12px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#fff"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+Y+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,K,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:38px 22px 0"><h2>Planos</h2><p style="margin:0 0 12px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m20p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-weight:800;font-size:19px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:36px 22px 0"><div style="padding:22px;border-radius:24px;background:'+Y+'"><p id="m20dt" style="margin:0;font-weight:700;font-size:17px;line-height:1.45"></p><div id="m20dn" style="margin-top:10px;font-size:13px;font-weight:600"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m20d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m20d="1" aria-label="Próximo depoimento" style="background:'+K+';color:'+Y+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:38px 22px 0"><h2 style="font-size:34px">Bora treinar <span style="color:'+A+'">'+(casa?'em casa?':'do seu jeito?')+'</span></h2>'
    +'<a id="m20w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-align:center;margin-top:16px;min-height:60px;padding:0 18px;border-radius:18px;background:'+K+';color:#fff;font-weight:800;font-size:16px;text-decoration:none"><span id="m20we"></span></a></section>';
  h+='<footer style="padding:30px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var li=0, hi=-1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function loc(){ if(!LC.length) return; var x=LC[li]; $("m20ll").textContent=x.l; $("m20lp").textContent=x.p; cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null, t="Olá! Vi sua página e quero treinar"+(LC.length?" "+LC[li].w:"")+"."+(hi>=0?" Melhor período: "+PR[hi][0].toLowerCase()+".":"")+(p?" Plano: "+p.nome+".":"");
    $("m20w").href=MP.waLink(d,t); $("m20we").textContent=p?"Quero o plano "+p.nome:"Falar no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m20dt").textContent="“"+x.texto+"”"; $("m20dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  loc(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m20l],[data-m20h],[data-m20p],[data-m20d]"); if(!b) return;
    if(b.dataset.m20l!=null){ li=+b.dataset.m20l; marca("m20l",b); loc(); return; }
    if(b.dataset.m20h!=null){ hi=+b.dataset.m20h; marca("m20h",b); cta(); return; }
    if(b.dataset.m20d!=null){ di=(di+(+b.dataset.m20d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m20p; marca("m20p",b); cta(); });
};
