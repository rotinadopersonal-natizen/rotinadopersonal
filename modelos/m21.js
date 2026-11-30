/* Modelo 21 · Spinning */
MP.M[21]=function(d){ var e=MP.esc, nome=e(d.nome), K="#0E0B14", R="#FF2E88", Y="#FFE14D", W="#F6F2FA", G="#A99FB8", P="#1A1424", BD="#2E2540", RS="#6E3A8F";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800;900&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m21css","body,html{background:#0E0B14!important;color:#F6F2FA}.m21{font-family:Inter,sans-serif;background:#0E0B14;color:#F6F2FA;min-height:100vh}"
    +".m21 .ub{font-family:Unbounded,sans-serif}.m21 h2{margin:0 0 6px;font-family:Unbounded,sans-serif;font-weight:800;font-size:28px;line-height:1.05;text-transform:uppercase}.m21 .ey{font-size:12px;font-weight:700;letter-spacing:2px;color:#FF2E88}"
    +"@keyframes m21q{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}.m21 .eq span{display:block;width:100%;height:100%;background:#FF2E88;transform-origin:bottom;animation:m21q 1.1s ease-in-out infinite;border-radius:3px}"
    +"@keyframes m21g{to{transform:rotate(360deg)}}.m21 .gr{animation:m21g 2.4s linear infinite;transform-origin:50% 50%}"
    +".m21 .bl{border:0;border-radius:8px 8px 0 0;cursor:pointer;padding:0}"
    +".m21 .dy{height:46px;border-radius:12px;border:2px solid #3A3050;background:transparent;color:#F6F2FA;font-family:Inter,sans-serif;font-weight:700;font-size:13px;cursor:pointer}.m21 .dy.on{background:#FF2E88;border-color:#FF2E88;color:#0E0B14}"
    +".m21 .pr{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:56px;padding:0 16px;border-radius:14px;border:2px solid #2E2540;background:#1A1424;color:#F6F2FA;font-family:Inter,sans-serif;cursor:pointer}.m21 .pr.on{border-color:#FFE14D;background:#2A1F3A}"
    +".m21 .pq{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #2E2540;background:#1A1424;color:#F6F2FA;font-family:Inter,sans-serif;cursor:pointer}.m21 .pq.on{border-color:#FF2E88;background:#2A1F3A}"
    +".m21 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #0E0B14;background:transparent;color:#0E0B14;font-size:18px;cursor:pointer}"
    +"@media (prefers-reduced-motion:reduce){.m21 .eq span,.m21 .gr{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var BL=[["Aquecimento","5 min","80–90 RPM","leve","Sentado",30,"Pedalada solta para preparar pernas e respiração."],["Estrada plana","6 min","90–100 RPM","moderada","Sentado",50,"Ritmo constante, acompanhando a batida da música."],
    ["Subida","6 min","60–70 RPM","alta","Sentado",75,"A carga sobe a cada minuto. Pedalada pesada e controlada."],["Sprints","6 × 30 s","100–110 RPM","moderada","Sentado",100,"Tiros curtos no seu máximo, com recuperação entre eles."],
    ["Recuperação","3 min","80 RPM","leve","Sentado",25,"Hora de baixar o ritmo e beber água."],["Subida em pé","5 min","60–70 RPM","alta","Em pé",85,"Sai do banco, mantém o tronco firme e sobe a montanha."],
    ["Intervalado","6 min","90–105 RPM","moderada","Sentado e em pé",70,"Alterna 1 minuto forte e 1 minuto leve."],["Volta à calma","5 min","70–80 RPM","leve","Sentado",20,"Pedalada leve e alongamento na bike para fechar a aula."]];
  var DS=["SEG","TER","QUA","QUI","SEX","SÁB"], DL=["segunda","terça","quarta","quinta","sexta","sábado"], PR=["Manhã","Tarde","Noite"];
  var AT=[0,.3,.6,.15,.45,.8,.2,.55,.05,.7,.35,.9,.1,.5,.25,.75,.4,.65,.12,.85,.3,.6,.18,.48];
  var h='<div class="pg m21">';
  /* CAPA */
  h+='<section style="position:relative;height:620px;overflow:hidden">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.15) brightness(.8)">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,11,20,.2) 0%,rgba(14,11,20,.35) 45%,#0E0B14 94%)"></div>'
    +'<header style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="ub" style="font-weight:900;font-size:18px">'+e(p0.toUpperCase())+' <span style="color:'+R+'">SPIN</span></div><div style="font-size:11.5px;font-weight:600">CREF '+e(d.cref)+'</div></header>'
    +'<div style="position:absolute;left:22px;right:22px;bottom:30px"><div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:'+Y+';color:'+K+';font-size:12px;font-weight:700;letter-spacing:.5px"><svg class="gr" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+K+'" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>CICLISMO INDOOR · SPINNING</div>'
    +'<h1 class="ub" style="margin:14px 0 0;font-weight:900;font-size:48px;line-height:.95;letter-spacing:-1px;text-transform:uppercase">45 minutos.<br>Luz baixa.<br><span style="color:'+R+'">Som alto.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15px;line-height:1.55;color:#D6CFE0">Aulas em turma com música, carga ajustada para você e acompanhamento o tempo todo'+(d.cidade?', em '+e(d.cidade):'')+'.</p></div></section>';
  /* EQUALIZADOR */
  h+='<div aria-hidden="true" style="display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:4px;height:46px;padding:0 22px;align-items:end">'+AT.map(function(a){ return '<div class="eq" style="height:46px"><span style="animation-delay:-'+a+'s"></span></div>'; }).join("")+'</div>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><div class="ey">SOBRE</div><h2 style="margin-top:8px">Prazer, '+p1+'</h2><p style="margin:8px 0 0;font-size:15px;line-height:1.65;color:#D6CFE0;white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* PERFIL DA AULA */
  h+='<section style="padding:40px 22px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="ey">COMO É UMA AULA</div><span style="padding:3px 8px;border-radius:999px;border:1px solid '+G+';color:'+G+';font-size:11px;font-weight:700">Exemplo</span></div>'
    +'<h2 style="margin-top:8px">Cada bloco, uma sensação</h2><p style="margin:0 0 16px;font-size:14px;color:'+G+'">Toque numa barra para ver o bloco.</p>'
    +'<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;height:170px;align-items:end;padding:14px 12px 0;border-radius:20px 20px 0 0;background:'+P+'">'
    +BL.map(function(b,i){ return '<button type="button" class="bl" data-m21b="'+i+'" aria-pressed="'+(i===2?'true':'false')+'" aria-label="'+b[0]+', '+b[1]+'" style="height:'+Math.round(b[5]*1.5)+'px"></button>'; }).join("")+'</div>'
    +'<div style="display:flex;justify-content:space-between;padding:8px 12px;border-radius:0 0 20px 20px;background:'+P+';border-top:1px solid '+BD+';font-size:11px;color:'+G+'"><span>0 min</span><span>Intensidade da aula</span><span>45 min</span></div>'
    +'<div style="margin-top:12px;padding:20px;border-radius:20px;background:'+W+';color:'+K+'"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><span id="m21bn" class="ub" style="font-weight:800;font-size:21px;text-transform:uppercase"></span><span id="m21bm" style="font-size:13px;font-weight:700;color:#B0125C;white-space:nowrap"></span></div>'
    +'<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><span id="m21br" style="padding:6px 10px;border-radius:999px;background:'+K+';color:'+Y+';font-size:12.5px;font-weight:700"></span><span id="m21bc" style="padding:6px 10px;border-radius:999px;background:#E8E1F0;font-size:12.5px;font-weight:600"></span><span id="m21bp" style="padding:6px 10px;border-radius:999px;background:#E8E1F0;font-size:12.5px;font-weight:600"></span></div>'
    +'<p id="m21bx" style="margin:12px 0 0;font-size:14.5px;line-height:1.55"></p></div></section>';
  /* AGENDA */
  h+='<section style="padding:44px 22px 0"><h2>Qual horário fica melhor?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Escolha o dia e o período. Eu confirmo pelo WhatsApp.</p>'
    +'<div role="group" aria-label="Dia" style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px">'+DS.map(function(x,i){ return '<button type="button" class="dy'+(i?'':' on')+'" data-m21y="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x+'</button>'; }).join("")+'</div>'
    +'<div role="group" aria-label="Período" style="display:flex;flex-direction:column;gap:8px;margin-top:10px">'+PR.map(function(x,i){ return '<button type="button" class="pr'+(i===2?' on':'')+'" data-m21h="'+i+'" aria-pressed="'+(i===2?'true':'false')+'"><span class="ub" style="font-weight:800;font-size:17px">'+x+'</span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',G,20)+'</button>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:'+P+';border:1px solid '+BD+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+R+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,K,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m21p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="ub" style="font-weight:800;font-size:18px;color:'+Y+';white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+R+';color:'+K+'"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="'+K+'" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6"/></svg>'
    +'<p id="m21dt" style="margin:8px 0 0;font-size:17px;line-height:1.45;font-weight:600"></p><div id="m21dn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m21d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m21d="1" aria-label="Próximo depoimento" style="background:'+K+';color:'+R+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 class="ub" style="font-weight:900;font-size:36px;line-height:1">Bora <span style="color:'+R+'">pedalar?</span></h2>'
    +'<div style="margin-top:14px;padding:14px 16px;border-radius:14px;background:'+P+';font-size:14px;color:#D6CFE0">Sua escolha: <strong id="m21rs" style="color:'+W+'"></strong></div>'
    +'<a id="m21w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;min-height:60px;padding:0 22px;border-radius:16px;background:'+Y+';color:'+K+';font-weight:700;font-size:16px;text-decoration:none"><span>Combinar pelo WhatsApp</span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',K,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#8C829B">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8C829B")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var bi=2, yi=0, hi=2, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function bloco(){ var b=BL[bi]; [].forEach.call(MP.app.querySelectorAll("[data-m21b]"),function(x,i){ x.style.background=i===bi?Y:(BL[i][5]>=70?R:RS); x.setAttribute("aria-pressed",i===bi?"true":"false"); });
    $("m21bn").textContent=b[0]; $("m21bm").textContent=b[1]; $("m21br").textContent=b[2]; $("m21bc").textContent="Carga: "+b[3]; $("m21bp").textContent=b[4]; $("m21bx").textContent=b[6]; }
  function cta(){ var p=pi>=0?pl[pi]:null, r=DS[yi]+" · "+PR[hi]+(p?" · "+p.nome:""); $("m21rs").textContent=r;
    $("m21w").href=MP.waLink(d,"Olá! Vi sua página e quero fazer aula de spinning. Melhor dia: "+DL[yi]+", período da "+PR[hi].toLowerCase()+"."+(p?" Plano: "+p.nome+".":"")); }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m21dt").textContent="“"+x.texto+"”"; $("m21dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  bloco(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m21b],[data-m21y],[data-m21h],[data-m21p],[data-m21d]"); if(!b) return;
    if(b.dataset.m21b!=null){ bi=+b.dataset.m21b; bloco(); return; }
    if(b.dataset.m21y!=null){ yi=+b.dataset.m21y; marca("m21y",b); cta(); return; }
    if(b.dataset.m21h!=null){ hi=+b.dataset.m21h; marca("m21h",b); cta(); return; }
    if(b.dataset.m21d!=null){ di=(di+(+b.dataset.m21d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m21p; marca("m21p",b); cta(); });
};
