/* Modelo 32 · Kids */
MP.M[32]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#FFF6D9", TX="#14213D", A="#1E5EFF", V="#E2401C", Y="#FFC93C", BD="#F1E2B0", M="#3A4660";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap");
  MP.css("m32css","body,html{background:#FFF6D9!important;color:#14213D}.m32{font-family:Nunito,sans-serif;background:#FFF6D9;color:#14213D;min-height:100vh;overflow:hidden}"
    +".m32 .bl{font-family:'Baloo 2',sans-serif;font-weight:800}.m32 h2{margin:0 0 14px;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:32px;line-height:1.05}"
    +"@keyframes m32j{0%,100%{transform:translateY(0)}40%{transform:translateY(-14px)}}.m32 .pu{animation:m32j 1.4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.m32 .pu{animation:none}}"
    +".m32 .id{min-height:60px;border-radius:18px;border:3px solid #14213D;background:#FFFFFF;color:#14213D;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:20px;cursor:pointer}.m32 .id.on{background:#1E5EFF;color:#FFFFFF;box-shadow:4px 4px 0 #14213D}"
    +".m32 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:3px solid #F1E2B0;background:#FFFFFF;color:#14213D;font-family:Nunito,sans-serif;cursor:pointer}.m32 .pq.on{border-color:#1E5EFF}"
    +".m32 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var ID=[{n:"6–8",t:"6 a 8 anos",x:"Aprender a se mexer brincando: correr, pular, rolar, arremessar e equilibrar.",f:["Coordenação","Equilíbrio","Brincadeiras"]},
    {n:"9–11",t:"9 a 11 anos",x:"Mais desafios, jogos em equipe e os primeiros exercícios de força com o peso do corpo.",f:["Agilidade","Força leve","Trabalho em equipe"]},
    {n:"12–14",t:"12 a 14 anos",x:"Técnica de movimento, força com supervisão e preparação para os esportes que ele gosta.",f:["Técnica","Força","Postura"]}];
  var BR=[{n:"Pega-pega do cone",x:"Correr, desviar e mudar de direção rápido.",w:"agilidade"},{n:"Ponte sobre o rio",x:"Atravessar a linha sem cair, cada vez mais longe.",w:"equilíbrio"},
    {n:"Caça ao tesouro",x:"Circuito com pistas: rastejar, pular e carregar.",w:"força e coordenação"},{n:"Bola no alvo",x:"Arremessar a bola em alvos de distâncias diferentes.",w:"precisão"},
    {n:"Corrida dos bichos",x:"Andar como urso, sapo e caranguejo.",w:"força do corpo todo"}];
  var PA=["Turmas pequenas e por idade","Professor com registro no CREF","Relatório de evolução mensal","Ambiente seguro e acolhedor"];
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m32">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="bl" style="font-size:22px"><span style="color:'+A+'">Movimento</span> <span style="color:'+V+'">Kids</span></div><div style="font-size:12px;font-weight:700">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:4px 22px 0"><div style="position:relative;height:340px">'
    +'<div style="position:absolute;left:0;top:0;width:250px;height:320px;border-radius:32px;overflow:hidden;border:6px solid '+A+';transform:rotate(-3deg);background:#FFFFFF">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div>'
    +'<div class="pu" style="position:absolute;right:6px;top:40px;width:88px;height:88px;border-radius:50%;background:'+V+';display:flex;align-items:center;justify-content:center"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></div>'
    +'<div class="bl" style="position:absolute;right:12px;bottom:20px;padding:10px 14px;border-radius:16px;background:'+Y+';font-size:18px;transform:rotate(4deg)">6 a 14 anos</div></div>'
    +'<h1 class="bl" style="margin:22px 0 0;font-size:48px;line-height:.98">Criança que se mexe, <span style="color:'+A+'">cresce feliz.</span></h1>'
    +'<p style="margin:12px 0 0;font-size:17px;line-height:1.55;color:'+M+'">Aulas com brincadeira, coordenação e força na medida certa para cada idade. Longe da tela, perto dos amigos.<br><span style="font-size:15px;font-weight:800;color:'+TX+'">Com '+nome+(d.cidade?' · '+e(d.cidade):'')+'</span></p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2>Prazer, <span style="color:'+V+'">'+p1+'</span></h2><p style="margin:0;font-size:16px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* IDADE */
  h+='<section style="padding:40px 22px 0"><h2>Qual a idade do seu filho?</h2>'
    +'<div role="group" aria-label="Idade" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'+ID.map(function(x,i){ return '<button type="button" class="id'+(i?'':' on')+'" data-m32i="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:22px;border-radius:26px;background:#FFFFFF;border:3px solid '+TX+';box-shadow:6px 6px 0 '+TX+'"><div class="bl" id="m32it" style="font-size:26px;color:'+A+'"></div><p id="m32ix" style="margin:6px 0 0;font-size:15.5px;line-height:1.55"></p><div id="m32if" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px"></div></div></section>';
  /* ROLETA */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Roleta da aula</h2><p style="margin:0 0 14px;font-size:15px;color:'+M+'">Toque e descubra uma brincadeira. '+tag(M)+'</p>'
    +'<div style="padding:24px;border-radius:26px;background:'+A+';color:#FFFFFF;text-align:center"><div class="bl" id="m32bn" style="font-size:30px;line-height:1.1" aria-live="polite"></div><p id="m32bx" style="margin:8px 0 0;font-size:15px;line-height:1.5"></p><div style="margin-top:8px;font-size:13px;font-weight:800;color:'+Y+'">Trabalha: <span id="m32bw"></span></div>'
    +'<button type="button" class="bl" data-m32r="1" style="margin-top:16px;min-height:52px;padding:0 28px;border-radius:999px;border:0;background:'+Y+';color:'+TX+';font-size:18px;cursor:pointer">Girar a roleta</button></div></section>';
  /* PAIS */
  h+='<section style="padding:44px 22px 0"><h2>Para os pais</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
    +PA.map(function(p){ return '<div style="padding:16px;border-radius:18px;background:#FFFFFF;border:2px solid '+BD+';font-size:14.5px;font-weight:700;line-height:1.4">'+p+'</div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x,i){ var c=[A,V,TX][i%3]; return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:#FFFFFF;border:2px solid '+BD+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+Y+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,c,22)+'</div><div><div style="font-weight:800;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:14px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m32p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bl" style="font-size:22px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:24px;background:'+V+';color:#FFFFFF"><p id="m32tt" style="margin:0;font-size:17.5px;line-height:1.45;font-weight:700"></p><div id="m32tn" style="margin-top:10px;font-size:13.5px;font-weight:800"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m32d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m32d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+V+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0;text-align:center"><h2 style="margin:0;font-size:38px">Aula experimental <span style="color:'+V+'">grátis.</span></h2>'
    +'<a id="m32w" class="bl" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;margin-top:18px;min-height:62px;padding:0 22px;border-radius:999px;background:'+A+';color:#FFFFFF;font-size:19px;text-decoration:none;box-shadow:0 6px 0 '+TX+'"><span id="m32we"></span></a></section>';
  h+='<footer style="padding:36px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#5A6478">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#5A6478")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ii=0, bi=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function idade(){ var x=ID[ii]; $("m32it").textContent=x.t; $("m32ix").textContent=x.x; $("m32if").innerHTML=x.f.map(function(f){ return '<span style="padding:7px 12px;border-radius:999px;background:'+Y+';font-size:13.5px;font-weight:800">'+f+'</span>'; }).join(""); cta(); }
  function brinc(){ var x=BR[bi]; $("m32bn").textContent=x.n; $("m32bx").textContent=x.x; $("m32bw").textContent=x.w; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m32w").href=MP.waLink(d,"Olá! Vi sua página e quero agendar a aula experimental do Movimento Kids ("+ID[ii].t+")."+(p?" Plano: "+p.nome+".":"")); $("m32we").textContent=p?"Quero o plano "+p.nome:"Agendar pelo WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m32tt").textContent="“"+x.texto+"”"; $("m32tn").textContent=x.nome||"Família"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  idade(); brinc(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m32i],[data-m32r],[data-m32p],[data-m32d]"); if(!b) return;
    if(b.dataset.m32i!=null){ ii=+b.dataset.m32i; marca("m32i",b); idade(); return; }
    if(b.dataset.m32r!=null){ bi=(bi+1+Math.floor(Math.random()*(BR.length-1)))%BR.length; brinc(); return; }
    if(b.dataset.m32d!=null){ di=(di+(+b.dataset.m32d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m32p; marca("m32p",b); cta(); });
};
