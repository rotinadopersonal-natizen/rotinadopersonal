/* Modelo 18 · Trilha e Montanha */
MP.M[18]=function(d){ var e=MP.esc, nome=e(d.nome), V="#1F3B2D", C="#F3EBDD", T="#A4502C", G="#4E6457", B="#E2D6C4", S="#E7D3BE";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Work+Sans:wght@400;500;600;700&display=swap");
  MP.css("m18css","body,html{background:#F3EBDD!important;color:#1F3B2D}.m18{font-family:'Work Sans',sans-serif;background:#F3EBDD;color:#1F3B2D;min-height:100vh}"
    +".m18 .as{font-family:'Alfa Slab One',serif;font-weight:400}.m18 h2{margin:0 0 6px;font-family:'Alfa Slab One',serif;font-weight:400;font-size:32px;line-height:1.05}"
    +"@keyframes m18n{from{transform:translateX(-120px)}to{transform:translateX(420px)}}.m18 .n1{animation:m18n 22s linear infinite}.m18 .n2{animation:m18n 30s linear infinite;animation-delay:-12s}"
    +".m18 .nv{flex:1;min-height:48px;border-radius:14px;border:2px solid #1F3B2D;background:#fff;color:#1F3B2D;font-family:'Work Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m18 .nv.on{background:#1F3B2D;color:#F3EBDD}"
    +".m18 .pq{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;padding:16px 18px;border-radius:20px;border:2px solid #E2D6C4;background:#fff;color:#1F3B2D;font-family:'Work Sans',sans-serif;cursor:pointer}.m18 .pq.on{background:#1F3B2D;border-color:#1F3B2D;color:#F3EBDD}"
    +".m18 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #1F3B2D;background:transparent;color:#1F3B2D;font-size:18px;cursor:pointer}"
    +"@media (prefers-reduced-motion:reduce){.m18 .n1,.m18 .n2{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var NV=[{n:"Leve",pts:[[0,130],[60,120],[120,110],[170,100],[220,105],[270,115],[320,125]],km:"6 km",sb:"200 m",hr:"2 h",fc:["Fôlego","Panturrilha","Equilíbrio"]},
    {n:"Moderada",pts:[[0,135],[50,115],[100,90],[150,70],[190,60],[230,85],[280,110],[320,130]],km:"12 km",sb:"700 m",hr:"5 h",fc:["Força de pernas","Descida controlada","Core","Fôlego"]},
    {n:"Pesada",pts:[[0,138],[40,110],[80,80],[120,60],[160,30],[190,18],[220,40],[260,80],[300,115],[320,135]],km:"20 km",sb:"1.500 m",hr:"9 h",fc:["Força unilateral","Excêntrico","Mochila com carga","Resistência longa"]}];
  var OQ=[["Subidas","Força de perna e glúteo para aguentar horas de aclive.",V,C,"#CFE0D7"],["Descidas","Força e controle para descer com firmeza.","#fff",T,V],["Mochila","Core e costas para carregar peso com postura.","#fff",T,V],["Fôlego","Condicionamento para trilhas longas.",T,"#fff","#fff"]];
  var h='<div class="pg m18">';
  /* CAPA */
  h+='<section style="position:relative;background:#BFD7CF;padding:22px 22px 0;overflow:hidden">'
    +'<svg class="n1" width="110" height="36" viewBox="0 0 110 36" aria-hidden="true" style="position:absolute;top:120px;left:0"><ellipse cx="55" cy="22" rx="52" ry="13" fill="#fff" opacity=".85"/><ellipse cx="40" cy="14" rx="22" ry="12" fill="#fff" opacity=".85"/></svg>'
    +'<svg class="n2" width="80" height="28" viewBox="0 0 80 28" aria-hidden="true" style="position:absolute;top:200px;left:0"><ellipse cx="40" cy="18" rx="38" ry="10" fill="#fff" opacity=".7"/></svg>'
    +'<header style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="as" style="font-size:18px">'+p1+'</div><div style="font-size:11.5px;font-weight:600">CREF '+e(d.cref)+'</div></header>'
    +'<div style="position:relative;margin-top:30px;display:inline-block;padding:6px 12px;border-radius:999px;background:'+V+';color:'+C+';font-size:12px;font-weight:600">Preparação para trilhas e montanhismo</div>'
    +'<h1 class="as" style="margin:14px 0 0;position:relative;font-size:48px;line-height:1">Chegue ao topo com mais fôlego.</h1>'
    +'<p style="position:relative;margin:12px 0 0;font-size:15px;line-height:1.55;color:'+V+'">Treino de força e condicionamento para quem faz trilha'+(d.cidade?', em '+e(d.cidade):'')+'.</p>'
    +'<svg width="390" height="190" viewBox="0 0 390 190" aria-hidden="true" style="display:block;margin:20px -22px 0;width:calc(100% + 44px)" preserveAspectRatio="none"><polygon points="0,190 70,80 120,130 190,30 260,120 310,70 390,150 390,190" fill="#6E8F7C"/><polygon points="190,30 172,58 182,54 190,64 200,52 210,58" fill="'+C+'"/><polygon points="0,190 50,140 110,170 170,110 240,165 300,125 390,175 390,190" fill="'+V+'"/></svg></section>';
  /* SOBRE + FOTO */
  h+='<section style="padding:36px 22px 0">'+(d.foto?'<div style="padding:8px;border-radius:26px;background:'+V+'"><img src="'+d.foto+'" alt="'+nome+'" style="display:block;width:100%;height:340px;object-fit:cover;object-position:50% 25%;border-radius:20px"></div>':'')
    +(d.sobre?'<h2 style="margin-top:24px">Prazer, '+p1+'</h2><p style="margin:8px 0 0;font-size:15px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p>':'')+'</section>';
  /* ALTIMETRIA */
  h+='<section style="padding:40px 22px 0"><h2>Qual é a sua próxima trilha?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Escolha o nível e veja o que o treino trabalha.</p>'
    +'<div role="group" aria-label="Nível da trilha" style="display:flex;gap:6px">'+NV.map(function(x,i){ return '<button type="button" class="nv'+(i===1?' on':'')+'" data-m18n="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:16px;border-radius:22px;background:#fff;border:2px solid '+V+'"><div style="display:flex;justify-content:flex-end"><span style="padding:3px 8px;border-radius:999px;background:'+S+';font-size:11px;font-weight:700">Exemplo</span></div>'
    +'<svg width="100%" height="150" viewBox="0 0 320 150" role="img" id="m18sv"><path id="m18ar" fill="'+S+'"/><path id="m18ln" fill="none" stroke="'+T+'" stroke-width="3" stroke-linejoin="round"/><line x1="0" y1="140" x2="320" y2="140" stroke="'+V+'" stroke-width="1"/><circle id="m18cu" r="6" fill="'+V+'"/></svg>'
    +'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px"><div><div style="font-size:11.5px;color:'+G+'">Distância</div><div class="as" id="m18km" style="font-size:20px"></div></div><div><div style="font-size:11.5px;color:'+G+'">Subida</div><div class="as" id="m18sb" style="font-size:20px"></div></div><div><div style="font-size:11.5px;color:'+G+'">Duração</div><div class="as" id="m18hr" style="font-size:20px"></div></div></div>'
    +'<div style="margin-top:14px;padding-top:14px;border-top:1px solid '+B+'"><div style="font-weight:700;font-size:14.5px">No treino, a gente foca em:</div><div id="m18fc" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"></div></div></div></section>';
  /* O QUE TREINAMOS */
  h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:14px">O que treinamos</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">'
    +OQ.map(function(x){ return '<div style="padding:16px;border-radius:20px;background:'+x[2]+'"><div class="as" style="font-size:19px;color:'+x[3]+'">'+x[0]+'</div><div style="margin-top:4px;font-size:13px;line-height:1.45;color:'+x[4]+'">'+x[1]+'</div></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#fff;border:2px solid '+B+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+V+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,C,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:40px 22px 0"><h2>Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m18p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16.5px">'+e(x.nome)+'</span>'+(x.preco?'<span class="as" style="font-size:20px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:36px 22px 0"><div style="padding:22px;border-radius:24px;background:'+S+'"><p id="m18dt" class="as" style="margin:0;font-size:19px;line-height:1.35"></p><div id="m18dn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m18d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m18d="1" aria-label="Próximo depoimento" style="background:'+V+';color:'+C+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:40px 22px 0"><h2 style="font-size:36px">Bora pra <span style="color:'+T+'">trilha?</span></h2>'
    +'<a id="m18w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-align:center;margin-top:16px;min-height:60px;padding:0 18px;border-radius:999px;background:'+T+';color:#fff;font-weight:700;font-size:16px;text-decoration:none"><span id="m18we"></span></a></section>';
  h+='<footer style="padding:30px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ni=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function perfil(){ var x=NV[ni], ln="M"+x.pts.map(function(p){ return p.join(" "); }).join(" L"), cu=x.pts.reduce(function(a,b){ return b[1]<a[1]?b:a; });
    $("m18ln").setAttribute("d",ln); $("m18ar").setAttribute("d",ln+" L320 140 L0 140 Z"); $("m18cu").setAttribute("cx",cu[0]); $("m18cu").setAttribute("cy",cu[1]); $("m18sv").setAttribute("aria-label","Perfil de altimetria da trilha "+x.n.toLowerCase());
    $("m18km").textContent=x.km; $("m18sb").textContent=x.sb; $("m18hr").textContent=x.hr;
    $("m18fc").innerHTML=x.fc.map(function(f){ return '<span style="padding:6px 10px;border-radius:999px;background:'+V+';color:'+C+';font-size:12.5px;font-weight:600">'+f+'</span>'; }).join(""); cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null, n=NV[ni].n.toLowerCase(); $("m18w").href=MP.waLink(d,"Olá! Vi sua página e quero me preparar para uma trilha "+n+"."+(p?" Plano: "+p.nome+".":"")); $("m18we").textContent=p?"Quero o plano "+p.nome:"Quero me preparar para a trilha "+n; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m18dt").textContent="“"+x.texto+"”"; $("m18dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  perfil(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m18n],[data-m18p],[data-m18d]"); if(!b) return;
    if(b.dataset.m18n!=null){ ni=+b.dataset.m18n; marca("m18n",b); perfil(); return; }
    if(b.dataset.m18d!=null){ di=(di+(+b.dataset.m18d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m18p; marca("m18p",b); cta(); });
};
