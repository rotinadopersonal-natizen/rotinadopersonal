/* Modelo 19 · Natação */
MP.M[19]=function(d){ var e=MP.esc, nome=e(d.nome), N="#06283D", M="#0A4D68", Q="#0A3A50", C="#3CD3E6", W="#EAF8FB", G="#A7DDE6", BD="#2F6F88";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap");
  MP.css("m19css","body,html{background:#06283D!important;color:#EAF8FB}.m19{font-family:Sora,sans-serif;background:#06283D;color:#EAF8FB;min-height:100vh}"
    +".m19 h2{margin:0 0 6px;font-weight:800;font-size:30px;line-height:1.1;letter-spacing:-.5px}"
    +"@keyframes m19o{from{transform:translateX(0)}to{transform:translateX(-195px)}}.m19 .o1{animation:m19o 6s linear infinite}.m19 .o2{animation:m19o 9s linear infinite reverse}"
    +"@keyframes m19b{0%{transform:translateY(0);opacity:0}20%{opacity:.8}100%{transform:translateY(-140px);opacity:0}}.m19 .bh{animation:m19b 4s ease-in infinite}"
    +".m19 .es{min-height:52px;border-radius:16px;border:1.5px solid #2F6F88;background:transparent;color:#EAF8FB;font-family:Sora,sans-serif;font-weight:700;font-size:15px;cursor:pointer}.m19 .es.on{background:#3CD3E6;border-color:#3CD3E6;color:#06283D}"
    +".m19 .pq{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;padding:16px 18px;border-radius:20px;border:1.5px solid #2F6F88;background:#0A3A50;color:#EAF8FB;font-family:Sora,sans-serif;cursor:pointer}.m19 .pq.on{background:#EAF8FB;border-color:#EAF8FB;color:#06283D}"
    +".m19 .sb{width:44px;height:44px;border-radius:50%;border:1.5px solid #3CD3E6;background:transparent;color:#3CD3E6;font-size:18px;cursor:pointer}"
    +"@media (prefers-reduced-motion:reduce){.m19 .o1,.m19 .o2,.m19 .bh{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var ES=[{n:"Crawl",t:"Crawl: puxada e rotação",x:"Costas e ombros fortes para a puxada, rotação de tronco e mobilidade de ombro.",b:[90,70,60]},
    {n:"Costas",t:"Costas: ombro e quadril",x:"Mobilidade de ombro em amplitude grande, glúteo e core para manter o quadril alto.",b:[80,85,65]},
    {n:"Peito",t:"Peito: pernas e quadril",x:"Força de adutores e glúteo para a pernada, com atenção especial aos joelhos.",b:[50,70,95]},
    {n:"Borboleta",t:"Borboleta: potência total",x:"Ondulação com core forte, potência de ombros e pernas, e resistência.",b:[90,95,80]}];
  var NB=["Ombros e costas","Core","Pernas"];
  var OQ=[["Saída e virada","Potência de pernas para o impulso na parede."],["Ombros e escápula","Manguito rotador e escápula fortes para aguentar o volume de treino."],["Corpo alinhado","Core firme para manter a posição na água."]];
  var h='<div class="pg m19">';
  /* CAPA */
  h+='<section style="position:relative;padding:22px 22px 0;background:linear-gradient(180deg,'+M+' 0%,'+N+' 100%)">'
    +'<header style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div style="font-weight:800;font-size:17px">'+p1+'</div><div style="font-size:11.5px;font-weight:600;color:'+G+'">CREF '+e(d.cref)+'</div></header>'
    +'<div style="margin-top:28px;display:inline-block;padding:6px 12px;border-radius:999px;border:1.5px solid '+C+';color:'+C+';font-size:12px;font-weight:600">Treino fora da água para nadadores</div>'
    +'<h1 style="margin:14px 0 0;font-weight:800;font-size:46px;line-height:1.02;letter-spacing:-1.5px">Mais força na terra. <span style="color:'+C+'">Mais nado na água.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:'+G+'">Força, mobilidade de ombro e core para o seu nado'+(d.cidade?', em '+e(d.cidade):'')+'. Complementa o trabalho do seu técnico de natação.</p>'
    +'<div style="position:relative;margin-top:24px;height:360px;border-radius:28px 28px 0 0;overflow:hidden;background:'+Q+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 25%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(10,77,104,.85) 100%)"></div>'
    +'<span class="bh" style="position:absolute;left:40px;bottom:40px;width:12px;height:12px;border-radius:50%;border:2px solid '+W+'"></span><span class="bh" style="position:absolute;left:80px;bottom:20px;width:8px;height:8px;border-radius:50%;border:2px solid '+W+';animation-delay:1.5s"></span><span class="bh" style="position:absolute;right:60px;bottom:30px;width:10px;height:10px;border-radius:50%;border:2px solid '+W+';animation-delay:2.6s"></span></div>'
    +'<div style="position:relative;height:50px;margin:-40px -22px 0;overflow:hidden" aria-hidden="true"><svg class="o2" width="780" height="50" viewBox="0 0 780 50" style="position:absolute;left:0;top:0"><path d="M0 25 Q48.75 5 97.5 25 T195 25 T292.5 25 T390 25 T487.5 25 T585 25 T682.5 25 T780 25 V50 H0 Z" fill="'+M+'" opacity=".7"/></svg>'
    +'<svg class="o1" width="780" height="50" viewBox="0 0 780 50" style="position:absolute;left:0;top:8px"><path d="M0 25 Q48.75 45 97.5 25 T195 25 T292.5 25 T390 25 T487.5 25 T585 25 T682.5 25 T780 25 V50 H0 Z" fill="'+N+'"/></svg></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:34px 22px 0"><h2>Prazer, '+p1+'</h2><p style="margin:8px 0 0;font-size:15px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* ESTILO */
  h+='<section style="padding:40px 22px 0"><h2>Qual é o seu estilo?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque e veja o foco do treino.</p>'
    +'<div role="group" aria-label="Estilo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+ES.map(function(x,i){ return '<button type="button" class="es'+(i?'':' on')+'" data-m19e="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:20px;border-radius:24px;background:'+M+'"><div id="m19et" style="font-weight:800;font-size:21px"></div><p id="m19ex" style="margin:8px 0 0;font-size:14px;line-height:1.6;color:#CDEEF3"></p>'
    +'<div style="margin-top:14px;display:flex;flex-direction:column;gap:8px">'+NB.map(function(n,i){ return '<div><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600"><span>'+n+'</span><span id="m19bt'+i+'"></span></div><div style="margin-top:4px;height:8px;border-radius:999px;background:'+N+'"><div id="m19b'+i+'" style="width:0;height:100%;border-radius:999px;background:'+C+';transition:width .3s"></div></div></div>'; }).join("")+'</div></div></section>';
  /* O QUE TREINAMOS */
  h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:14px">O que treinamos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +OQ.map(function(x,i){ return '<div style="display:flex;gap:14px;padding:16px;border-radius:20px;background:'+Q+'"><div style="flex:0 0 40px;height:40px;border-radius:12px;background:'+C+';color:'+N+';display:flex;align-items:center;justify-content:center;font-weight:800">'+(i+1)+'</div><div><div style="font-weight:700;font-size:15px">'+x[0]+'</div><div style="margin-top:2px;font-size:13px;color:'+G+'">'+x[1]+'</div></div></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;border:1.5px solid '+BD+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+C+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,N,22)+'</div><div><div style="font-weight:700;font-size:15.5px">'+x.nome+'</div><div style="margin-top:2px;font-size:13px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:40px 22px 0"><h2>Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m19p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-weight:800;font-size:19px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:36px 22px 0"><div style="padding:22px;border-radius:24px;border:1.5px solid '+C+'"><p id="m19dt" style="margin:0;font-size:17px;line-height:1.5;font-weight:600"></p><div id="m19dn" style="margin-top:10px;font-size:13px;color:'+C+';font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m19d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m19d="1" aria-label="Próximo depoimento" style="background:'+C+';color:'+N+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:40px 22px 0"><h2 style="font-size:34px">Bora cair na <span style="color:'+C+'">água?</span></h2>'
    +'<a id="m19w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-align:center;margin-top:16px;min-height:60px;padding:0 18px;border-radius:999px;background:'+C+';color:'+N+';font-weight:800;font-size:16px;text-decoration:none"><span id="m19we"></span></a></section>';
  h+='<footer style="padding:30px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#7FB8C4">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#7FB8C4")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ei=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function est(){ var x=ES[ei]; $("m19et").textContent=x.t; $("m19ex").textContent=x.x;
    x.b.forEach(function(v,i){ $("m19b"+i).style.width=v+"%"; $("m19bt"+i).textContent=v>=85?"foco alto":v>=65?"foco médio":"manutenção"; }); cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m19w").href=MP.waLink(d,"Olá! Vi sua página. Nado "+ES[ei].n.toLowerCase()+" e quero treinar fora da água."+(p?" Plano: "+p.nome+".":"")); $("m19we").textContent=p?"Quero o plano "+p.nome:"Falar no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m19dt").textContent="“"+x.texto+"”"; $("m19dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  est(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m19e],[data-m19p],[data-m19d]"); if(!b) return;
    if(b.dataset.m19e!=null){ ei=+b.dataset.m19e; marca("m19e",b); est(); return; }
    if(b.dataset.m19d!=null){ di=(di+(+b.dataset.m19d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m19p; marca("m19p",b); cta(); });
};
