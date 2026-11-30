/* Modelo 17 · Militar TAF */
MP.M[17]=function(d){ var e=MP.esc, nome=e(d.nome), K="#1A1D16", A="#D9C78F", W="#EDE8D6", G="#C9C3AC", P="#23271D", BD="#3D4A2E", F="#A39D86";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Barlow:wght@400;500;600;700&display=swap");
  MP.css("m17css","body,html{background:#1A1D16!important;color:#EDE8D6}.m17{font-family:Barlow,sans-serif;background-color:#1A1D16;color:#EDE8D6;background-image:linear-gradient(rgba(217,199,143,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(217,199,143,.07) 1px,transparent 1px);background-size:26px 26px;min-height:100vh}"
    +".m17 .bo{font-family:'Black Ops One',sans-serif;font-weight:400}.m17 h2{margin:0 0 6px;font-family:'Black Ops One',sans-serif;font-weight:400;font-size:32px;line-height:1.05;letter-spacing:1px}"
    +"@keyframes m17r{from{transform:rotate(0)}to{transform:rotate(360deg)}}.m17 .rd{animation:m17r 4s linear infinite;transform-origin:45px 45px}"
    +".m17 .op{min-height:48px;border:2px solid #3D4A2E;background:transparent;color:#EDE8D6;font-family:Barlow,sans-serif;font-weight:700;font-size:14px;letter-spacing:.5px;cursor:pointer}.m17 .op.on{background:#D9C78F;border-color:#D9C78F;color:#1A1D16}"
    +".m17 .pz{flex:1;font-family:'Black Ops One',sans-serif;font-weight:400;font-size:17px}"
    +".m17 .mb{width:46px;height:46px;border:2px solid #EDE8D6;background:transparent;color:#EDE8D6;font-size:22px;cursor:pointer}.m17 .mb.ou{border-color:#D9C78F;background:#D9C78F;color:#1A1D16}"
    +".m17 .pq{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;padding:16px;border:2px solid #3D4A2E;background:#23271D;color:#EDE8D6;font-family:Barlow,sans-serif;cursor:pointer}.m17 .pq.on{border-color:#D9C78F;background:#2E3524}"
    +"@media (prefers-reduced-motion:reduce){.m17 .rd{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var PV=[{n:"Barra fixa",u:"repetições",p:1,a:3,m:8},{n:"Flexão de braço",u:"repetições",p:1,a:18,m:30},{n:"Abdominal",u:"repetições",p:1,a:30,m:40},{n:"Corrida 12 min",u:"metros",p:50,a:1900,m:2400}];
  var PZ=[8,12,16];
  var ET=[["Diagnóstico e base","Simulado inicial, técnica de cada prova e base de força."],["Volume","Mais repetições por semana e corrida contínua."],["Específico","Treinos no formato da prova e intervalados de corrida."],["Polimento","Menos volume, simulado final e descanso para o dia."]];
  var h='<div class="pg m17">';
  /* TOPO */
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:18px 22px;border-bottom:2px solid '+BD+'"><div class="bo" style="font-size:18px;letter-spacing:1px;color:'+A+'">'+e(p0.toUpperCase())+'</div><div style="font-size:12px;font-weight:600;letter-spacing:1px">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:26px 22px 0"><div style="display:inline-block;padding:5px 10px;border:2px solid '+A+';color:'+A+';font-size:12px;font-weight:700;letter-spacing:2px">MISSÃO: TAF</div>'
    +'<h1 class="bo" style="margin:14px 0 0;font-size:44px;line-height:1;letter-spacing:1px">PREPARAÇÃO PARA O <span style="color:'+A+'">TAF</span></h1>'
    +'<p style="margin:12px 0 0;font-size:16px;line-height:1.55;color:'+G+'">Treino específico para o teste físico de concursos militares, policiais e de bombeiros'+(d.cidade?', em '+e(d.cidade):'')+'. Foco no que o seu edital cobra.</p>'
    +'<div style="position:relative;margin-top:22px;height:380px;border:2px solid '+BD+';overflow:hidden;background:'+P+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 25%;filter:sepia(.35) saturate(.7) contrast(1.1)">':'')
    +'<svg width="90" height="90" viewBox="0 0 90 90" aria-hidden="true" style="position:absolute;right:12px;top:12px"><circle cx="45" cy="45" r="42" fill="rgba(26,29,22,.75)" stroke="'+A+'" stroke-width="2"/><circle cx="45" cy="45" r="26" fill="none" stroke="'+A+'" stroke-width="1" opacity=".5"/><g class="rd"><path d="M45 45 L45 3 A42 42 0 0 1 82 26 Z" fill="rgba(217,199,143,.35)"/></g><circle cx="45" cy="45" r="3" fill="'+A+'"/></svg>'
    +'<div style="position:absolute;left:0;right:0;bottom:0;padding:12px 14px;background:rgba(26,29,22,.88);display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;letter-spacing:1px"><span>FORÇA</span><span>RESISTÊNCIA</span><span>CORRIDA</span><span>TÉCNICA</span></div></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2>PRAZER, '+e(p0.toUpperCase())+'</h2><p style="margin:8px 0 0;font-size:15.5px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* SIMULADOR */
  h+='<section style="padding:40px 22px 0"><h2>SIMULADOR DE TAF</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Escolha a prova, coloque seu resultado e a meta do seu edital.</p>'
    +'<div role="group" aria-label="Prova" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px">'+PV.map(function(x,i){ return '<button type="button" class="op'+(i?'':' on')+'" data-m17v="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:18px;border:2px solid '+BD+';background:'+P+'">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><div style="font-size:12px;font-weight:700;letter-spacing:1px;color:'+G+'">SEU RESULTADO</div><div class="bo" style="font-size:38px"><span id="m17a"></span> <span class="m17u" style="font-family:Barlow,sans-serif;font-size:15px;font-weight:600"></span></div></div>'
    +'<div style="display:flex;gap:6px"><button type="button" class="mb" data-m17c="a" data-m17s="-1" aria-label="Diminuir resultado">−</button><button type="button" class="mb ou" data-m17c="a" data-m17s="1" aria-label="Aumentar resultado">+</button></div></div>'
    +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;padding-top:12px;border-top:1px dashed '+BD+'"><div><div style="font-size:12px;font-weight:700;letter-spacing:1px;color:'+G+'">META DO EDITAL</div><div class="bo" style="font-size:38px;color:'+A+'"><span id="m17m"></span> <span class="m17u" style="font-family:Barlow,sans-serif;font-size:15px;font-weight:600"></span></div></div>'
    +'<div style="display:flex;gap:6px"><button type="button" class="mb" data-m17c="m" data-m17s="-1" aria-label="Diminuir meta">−</button><button type="button" class="mb" data-m17c="m" data-m17s="1" aria-label="Aumentar meta">+</button></div></div>'
    +'<div style="margin-top:16px;height:14px;background:'+BD+'"><div id="m17b" style="width:0;height:100%;background:'+A+';transition:width .3s"></div></div><div id="m17st" style="margin-top:10px;font-weight:700;font-size:15px"></div></div></section>';
  /* CRONOGRAMA */
  h+='<section style="padding:40px 22px 0"><h2>QUANTO TEMPO ATÉ A PROVA?</h2><div style="display:inline-block;margin:4px 0 0;padding:3px 8px;border:1px solid '+F+';color:'+F+';font-size:11px;font-weight:700;letter-spacing:1px">EXEMPLO</div>'
    +'<div role="group" aria-label="Prazo" style="display:flex;gap:6px;margin:12px 0">'+PZ.map(function(x,i){ return '<button type="button" class="op pz'+(i===1?' on':'')+'" data-m17z="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x+' SEM</button>'; }).join("")+'</div>'
    +'<div style="display:flex;flex-direction:column;gap:8px">'+ET.map(function(x,i){ return '<div style="display:flex;gap:14px;padding:14px;border-left:4px solid '+A+';background:'+P+'"><div class="bo" id="m17e'+i+'" style="flex:0 0 78px;font-size:15px;color:'+A+'"></div><div><div style="font-weight:700;font-size:15.5px">'+x[0]+'</div><div style="margin-top:2px;font-size:13.5px;color:'+G+';line-height:1.45">'+x[1]+'</div></div></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:14px">COMO EU ATENDO</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border:2px solid '+BD+';background:'+P+'"><div style="flex:0 0 46px;height:46px;background:'+A+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,K,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:40px 22px 0"><h2>PLANOS</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m17p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:17px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bo" style="font-size:21px;color:'+A+';white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:36px 22px 0"><div style="padding:20px;border:2px dashed '+A+'"><div class="bo" style="font-size:22px;color:'+A+'">RELATO</div><p id="m17dt" style="margin:8px 0 0;font-size:16px;line-height:1.5"></p><div id="m17dn" style="margin-top:8px;font-size:13px;font-weight:700;color:'+G+'"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="mb" data-m17d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="mb ou" data-m17d="1" aria-label="Próximo depoimento">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:40px 22px 0"><h2 style="font-size:36px">BORA COMEÇAR A <span style="color:'+A+'">PREPARAÇÃO?</span></h2>'
    +'<a id="m17w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" class="bo" style="display:flex;align-items:center;justify-content:center;text-align:center;margin-top:16px;min-height:62px;padding:0 16px;background:'+A+';color:'+K+';font-size:19px;letter-spacing:1px;text-decoration:none"><span id="m17we">FALAR NO WHATSAPP</span></a>'
    +'<p style="margin:10px 0 0;font-size:12.5px;color:'+F+';text-align:center">Confira sempre os índices no edital oficial do seu concurso.</p></section>';
  h+='<footer style="padding:30px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+F+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(F)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var vi=0, zi=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function sim(){ var x=PV[vi], pct=Math.max(4,Math.min(100,Math.round(x.a/Math.max(1,x.m)*100))), f=x.m-x.a, ok=f<=0;
    $("m17a").textContent=x.a; $("m17m").textContent=x.m; [].forEach.call(MP.app.querySelectorAll(".m17u"),function(u){ u.textContent=x.u; });
    $("m17b").style.width=pct+"%"; $("m17b").style.background=ok?"#9BC46A":A; $("m17st").style.color=ok?"#9BC46A":A;
    $("m17st").textContent=ok?"Meta alcançada no simulador. Agora é manter e ganhar margem.":"Faltam "+f+" "+x.u+" para a meta."; }
  function cron(){ var q=PZ[zi]/4; ET.forEach(function(x,i){ $("m17e"+i).textContent="SEM "+(Math.round(q*i)+1)+"–"+Math.round(q*(i+1)); }); cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m17w").href=MP.waLink(d,"Olá! Vi sua página e quero me preparar para o TAF. Minha prova é em "+PZ[zi]+" semanas."+(p?" Plano: "+p.nome+".":"")); $("m17we").textContent=p?"QUERO O PLANO "+String(p.nome).toUpperCase():"FALAR NO WHATSAPP"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m17dt").textContent="“"+x.texto+"”"; $("m17dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  sim(); cron(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m17v],[data-m17c],[data-m17z],[data-m17p],[data-m17d]"); if(!b) return;
    if(b.dataset.m17v!=null){ vi=+b.dataset.m17v; marca("m17v",b); sim(); return; }
    if(b.dataset.m17c!=null){ var x=PV[vi], k=b.dataset.m17c; x[k]=Math.max(0,x[k]+(+b.dataset.m17s)*x.p); sim(); return; }
    if(b.dataset.m17z!=null){ zi=+b.dataset.m17z; marca("m17z",b); cron(); return; }
    if(b.dataset.m17d!=null){ di=(di+(+b.dataset.m17d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m17p; marca("m17p",b); cta(); });
};
