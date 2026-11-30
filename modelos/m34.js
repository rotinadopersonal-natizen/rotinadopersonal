/* Modelo 34 · Treino Híbrido */
MP.M[34]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#151515", TX="#F2F2F2", L="#FF7A00", C1="#1E1E1E", C2="#262626", C3="#333333", G="#A8A8A8", T2="#BEBEBE";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@500;700&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m34css","body,html{background:#151515!important;color:#F2F2F2}.m34{font-family:Inter,sans-serif;background:#151515;color:#F2F2F2;min-height:100vh;overflow:hidden}"
    +".m34 .bb{font-family:'Bebas Neue',sans-serif;font-weight:400}.m34 .jm{font-family:'JetBrains Mono',monospace}.m34 h2{margin:0 0 14px;font-family:'Bebas Neue',sans-serif;font-weight:400;font-size:48px;line-height:.9}"
    +".m34 .lj{color:#FF7A00;text-shadow:0 0 10px rgba(255,122,0,.6)}.m34 .ls{background:repeating-linear-gradient(135deg,#FF7A00 0 14px,#151515 14px 28px)}"
    +".m34 .es{height:56px;border:2px solid #333333;background:transparent;color:#F2F2F2;font-family:'Bebas Neue',sans-serif;font-size:26px;cursor:pointer}.m34 .es.on{border-color:#FF7A00;background:#FF7A00;color:#151515}"
    +".m34 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border:2px solid #333333;background:#1E1E1E;color:#F2F2F2;font-family:Inter,sans-serif;cursor:pointer}.m34 .pq.on{border-color:#FF7A00}"
    +".m34 .sb{width:44px;height:44px;border:2px solid #FF7A00;background:transparent;color:#FF7A00;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var WO=[{t:"AMRAP",u:"16 min",m:["400 m de corrida","15 kettlebell swings","10 burpees","20 agachamentos com peso"]},
    {t:"EMOM",u:"20 min",m:["Min 1: 12 calorias no remo","Min 2: 10 thrusters","Min 3: 15 abdominais","Min 4: descanso ativo"]},
    {t:"FOR TIME",u:"até 25 min",m:["1 km de corrida","50 avanços com peso","40 flexões","1 km de corrida"]},
    {t:"INTERVALADO",u:"5 rounds",m:["2 min de bike forte","20 m de carregada","12 remadas com halter","1 min de descanso"]}];
  var ES=[["Remo ergômetro","Ritmo constante, puxando com as pernas primeiro."],["Empurrar o trenó","Corpo inclinado e passos curtos e rápidos."],["Puxar o trenó","Use o peso do corpo e puxe mão a mão."],
    ["Burpee com salto","Respiração no ritmo do movimento, sem parar."],["Bike ergométrica","Cadência alta sem queimar as pernas para a corrida."],["Carregada","Ombros para trás, core firme e passos firmes."],
    ["Avanço com saco","Joelho perto do chão a cada passo."],["Arremesso de bola","Agachamento completo e bola no alvo."]];
  var h='<div class="pg m34"><div class="ls" style="height:14px" aria-hidden="true"></div>';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:18px 22px"><div class="bb" style="font-size:28px;letter-spacing:1px">'+e(p0.toUpperCase())+' <span class="lj">HÍBRIDO</span></div><div class="jm" style="font-size:11px">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:4px 22px 0"><div style="position:relative;height:400px;overflow:hidden;border:2px solid '+L+';background:'+C1+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.2)">':'')
    +'<div class="jm" style="position:absolute;right:0;bottom:0;padding:10px 14px;background:'+L+';color:'+BG+';font-weight:700;font-size:13px">FORÇA + CORRIDA + METCON</div></div>'
    +'<h1 class="bb" style="margin:22px 0 0;font-size:min(90px,22.5vw);line-height:.84">Forte.<br>Rápido.<br><span class="lj">Incansável.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.55;color:'+T2+'">Treino funcional de alta intensidade e preparação para provas híbridas, com técnica e progressão de verdade.'+(d.cidade?'<br><span style="font-weight:600;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:10px">Prazer, <span class="lj">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+T2+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* TREINO DO DIA */
  h+='<section style="padding:44px 22px 0"><h2>Treino do dia</h2><div style="padding:22px;border:2px solid '+C3+';background:'+C1+'">'
    +'<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><span class="bb lj" id="m34wt" style="font-size:44px;line-height:1"></span><span class="jm" id="m34wu" style="font-weight:700;font-size:15px;white-space:nowrap"></span></div>'
    +'<div id="m34wm" style="display:flex;flex-direction:column;gap:8px;margin-top:14px" aria-live="polite"></div>'
    +'<button type="button" class="bb" data-m34g="1" style="width:100%;margin-top:16px;min-height:52px;border:0;background:'+L+';color:'+BG+';font-size:26px;cursor:pointer">Gerar outro treino</button>'
    +'<p style="margin:10px 0 0;font-size:12.5px;color:#8E8E8E">Exemplos. No plano, cada treino é ajustado ao seu nível.</p></div></section>';
  /* SIMULADO */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Simulado de prova híbrida</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">8 vezes: 1 km de corrida + 1 estação. Toque em cada uma.</p>'
    +'<div role="group" aria-label="Estações" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">'+ES.map(function(x,i){ return '<button type="button" class="es'+(i?'':' on')+'" data-m34e="'+i+'" aria-pressed="'+(i?'false':'true')+'" aria-label="Estação '+(i+1)+'">'+(i+1)+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:10px;padding:18px;background:'+TX+';color:'+BG+'"><div class="jm" id="m34en" style="font-size:12px;font-weight:700"></div><div class="bb" id="m34et" style="margin-top:4px;font-size:34px;line-height:1"></div><p id="m34ex" style="margin:6px 0 0;font-size:14.5px;line-height:1.5"></p></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border:2px solid '+C3+';background:'+C1+'"><div style="flex:0 0 44px;height:44px;background:'+C2+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,L,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m34p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bb" style="font-size:30px;white-space:nowrap;color:'+L+'">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border:2px solid '+L+';background:'+C1+'"><p id="m34tt" style="margin:0;font-size:17px;line-height:1.45;font-weight:600"></p><div class="lj" id="m34tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m34d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m34d="1" aria-label="Próximo depoimento" style="background:'+L+';color:'+BG+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="margin:0;font-size:70px;line-height:.84">3, 2, 1… <span class="lj">vai!</span></h2>'
    +'<a id="m34w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;background:'+L+';color:'+BG+';font-weight:800;font-size:16px;text-align:left;text-decoration:none"><span id="m34we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 24px;text-align:center;font-size:12px;line-height:1.7;color:#8E8E8E">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8E8E8E")+'</footer><div class="ls" style="height:14px;margin-bottom:96px" aria-hidden="true"></div>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var wi=0, ei=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function wod(){ var w=WO[wi]; $("m34wt").textContent=w.t; $("m34wu").textContent=w.u;
    $("m34wm").innerHTML=w.m.map(function(m){ return '<div class="jm" style="display:flex;gap:12px;padding:10px 12px;background:'+C2+';font-size:14px"><span style="color:'+L+';font-weight:700">›</span>'+m+'</div>'; }).join(""); }
  function est(){ $("m34en").textContent="ESTAÇÃO "+(ei+1)+" · DEPOIS DE 1 KM"; $("m34et").textContent=ES[ei][0]; $("m34ex").textContent=ES[ei][1]; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m34w").href=MP.waLink(d,"Olá! Vi sua página e quero treinar híbrido."+(p?" Plano: "+p.nome+".":"")); $("m34we").textContent=p?"Quero o plano "+p.nome:"Quero treinar híbrido"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m34tt").textContent="“"+x.texto+"”"; $("m34tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  wod(); est(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m34g],[data-m34e],[data-m34p],[data-m34d]"); if(!b) return;
    if(b.dataset.m34g!=null){ wi=(wi+1)%WO.length; wod(); return; }
    if(b.dataset.m34e!=null){ ei=+b.dataset.m34e; marca("m34e",b); est(); return; }
    if(b.dataset.m34d!=null){ di=(di+(+b.dataset.m34d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m34p; marca("m34p",b); cta(); });
};
