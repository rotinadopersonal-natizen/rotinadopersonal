/* Modelo 43 · Pilates e Funcional */
MP.M[43]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#FAF8FF", TX="#22174A", A="#5B3FC4", PC="#FFD8B8", SF="#EDE8FF", BD="#E4DDFB", M="#4A4170";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m43css","body,html{background:#FAF8FF!important;color:#22174A}.m43{font-family:Inter,sans-serif;background:#FAF8FF;color:#22174A;min-height:100vh;overflow:hidden}"
    +".m43 .so{font-family:Sora,sans-serif}.m43 h2{margin:0;font-family:Sora,sans-serif;font-weight:800;font-size:28px;line-height:1.15}"
    +".m43 .ti{min-height:46px;padding:0 4px;border:0;border-radius:14px;background:transparent;color:#22174A;font-family:Sora,sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m43 .ti.on{background:#5B3FC4;color:#FFFFFF}"
    +".m43 .nv{flex:1;min-height:46px;padding:0 4px;border-radius:99px;border:1.5px solid #D9D0FA;background:#FFFFFF;color:#22174A;font-family:Inter,sans-serif;font-weight:700;font-size:13px;cursor:pointer}.m43 .nv.on{border-color:#22174A;background:#22174A;color:#FFFFFF}"
    +".m43 .tu{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:0 16px;border-radius:16px;border:2px solid #E4DDFB;background:#FFFFFF;color:#22174A;font-family:Inter,sans-serif;text-align:left;cursor:pointer}.m43 .tu.on{border-color:#5B3FC4}"
    +".m43 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px;border-radius:20px;border:2px solid #E4DDFB;background:#FFFFFF;color:#22174A;font-family:Inter,sans-serif;cursor:pointer}.m43 .pq.on{border-color:#5B3FC4}"
    +".m43 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var TI=[{n:"Pilates solo",t:"Pilates no solo",x:"No colchonete, com bola, elástico e anel. Controle, respiração e core.",i:["Postura e coluna","Core e respiração","Flexibilidade com força"]},
    {n:"Funcional",t:"Treino funcional",x:"Movimentos do dia a dia com peso livre, elástico e o próprio corpo.",i:["Força para a rotina","Equilíbrio e coordenação","Condicionamento"]},
    {n:"Misto",t:"O melhor dos dois",x:"Metade da aula pilates no solo, metade funcional. Para quem quer tudo.",i:["Core e postura","Força e fôlego","Aula sempre variada"]}];
  var NV=[["Iniciante","Nunca fez ou parou há muito tempo. Começamos devagar, aprendendo a respirar e a ativar o core."],["Intermediário","Já treina há alguns meses. Exercícios mais longos, com mais controle e alguma carga."],["Avançado","Treina há anos. Sequências desafiadoras, equilíbrio e mais intensidade."]];
  var TU=[["07:00","Seg · Qua · Sex","Pilates solo"],["12:15","Ter · Qui","Misto"],["19:00","Seg · Qua","Funcional"]];
  var tag='<span style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;border:1px solid '+A+';color:'+A+';font-family:Inter,sans-serif;font-size:11px;font-weight:700;vertical-align:middle">Exemplo</span>';
  var ok='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="'+A+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 18px"><path d="M5 12l5 5 9-10"/></svg>';
  var h='<div class="pg m43">';
  /* TOPO */
  h+='<section style="position:relative;padding:18px 20px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px;color:'+A+'"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<div style="position:relative;margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) min(120px,30%);gap:10px;height:380px"><div style="position:relative;border-radius:28px;overflow:hidden;background:#D9D0FA">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div>'
    +'<div style="display:flex;flex-direction:column;gap:10px"><div style="flex:1;border-radius:28px;background:'+A+';color:#FFFFFF;padding:16px;display:flex;flex-direction:column;justify-content:flex-end"><span class="so" style="font-weight:800;font-size:30px">50\'</span><span style="font-size:12px">por aula</span></div>'
    +'<div style="flex:1;border-radius:28px;background:'+PC+';padding:16px;display:flex;flex-direction:column;justify-content:flex-end"><span class="so" style="font-weight:800;font-size:30px">6</span><span style="font-size:12px">alunos por turma</span></div></div></div>'
    +'<h1 class="so" style="margin:22px 0 0;font-weight:800;font-size:min(40px,10.4vw);line-height:1.05;letter-spacing:-1px">Força de dentro<br>para <span style="color:'+A+'">fora</span></h1>'
    +'<p style="margin:12px 0 0;font-size:15px;line-height:1.55;color:'+M+'">Aulas de pilates no solo e treino funcional em turma pequena. Core forte, postura melhor e corpo que funciona no dia a dia.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Aulas em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 20px 0"><h2 style="margin-bottom:10px">Prazer, <span style="color:'+A+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* TIPO */
  h+='<section style="padding:40px 20px 0"><div role="group" aria-label="Tipo de aula" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:6px;border-radius:18px;background:'+SF+'">'
    +TI.map(function(x,i){ return '<button type="button" class="ti'+(i?'':' on')+'" data-m43i="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:22px;border-radius:24px;background:#FFFFFF;border:1px solid '+BD+'"><div class="so" id="m43it" style="font-weight:800;font-size:22px"></div><p id="m43ix" style="margin:6px 0 0;font-size:14px;line-height:1.55;color:'+M+'"></p><div id="m43ii" style="display:flex;flex-direction:column;gap:8px;margin-top:14px" aria-live="polite"></div></div></section>';
  /* NÍVEL */
  h+='<section style="padding:44px 20px 0"><h2>Seu nível</h2><div role="group" aria-label="Nível" style="display:flex;gap:8px;margin-top:14px">'
    +NV.map(function(x,i){ return '<button type="button" class="nv'+(i?'':' on')+'" data-m43n="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x[0]+'</button>'; }).join("")+'</div>'
    +'<div id="m43nx" style="margin-top:14px;padding:18px 20px;border-radius:20px;background:'+PC+';font-size:14px;line-height:1.55" aria-live="polite"></div></section>';
  /* TURMAS */
  h+='<section style="padding:44px 20px 0"><h2>Turmas'+tag+'</h2><div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'
    +TU.map(function(x,i){ return '<button type="button" class="tu'+(i?'':' on')+'" data-m43u="'+i+'" aria-pressed="'+(i?'false':'true')+'"><span class="so" style="font-weight:800;font-size:16px;width:60px">'+x[0]+'</span><span style="flex:1;font-size:14px;font-weight:600">'+x[1]+'</span><span style="padding:4px 10px;border-radius:99px;background:'+SF+';font-size:12px;font-weight:700;color:'+A+';white-space:nowrap">'+x[2]+'</span></button>'; }).join("")+'</div>'
    +'<p style="margin:10px 0 0;font-size:12.5px;color:#6B6390">As turmas certas você confirma no WhatsApp.</p></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#FFFFFF;border:1px solid '+BD+'"><div style="flex:0 0 44px;height:44px;border-radius:14px;background:'+SF+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:24px;border-radius:24px;background:'+TX+';color:#FFFFFF"><p id="m43tt" class="so" style="margin:0;font-weight:600;font-size:18px;line-height:1.45"></p><div id="m43tn" style="margin-top:10px;font-size:13px;font-weight:700;color:#C9BCFF"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m43d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m43d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+TX+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m43p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="so" style="font-weight:800;font-size:20px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m43w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;border-radius:99px;background:'+A+';color:#FFFFFF;font-weight:800;font-size:16px;text-align:center;text-decoration:none"><span id="m43we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",20)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:#6B6390">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#6B6390")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ii=0, ni=0, ui=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function tipo(){ var x=TI[ii]; $("m43it").textContent=x.t; $("m43ix").textContent=x.x; $("m43ii").innerHTML=x.i.map(function(t){ return '<div style="display:flex;gap:10px;align-items:center;font-size:14px;font-weight:600">'+ok+t+'</div>'; }).join(""); cta(); }
  function niv(){ $("m43nx").textContent=NV[ni][1]; cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m43w").href=MP.waLink(d,"Olá! Vi sua página e quero uma aula experimental de "+TI[ii].n+" ("+NV[ni][0]+"), turma das "+TU[ui][0]+"."+(p?" Plano: "+p.nome+".":"")); $("m43we").textContent=p?"Quero o plano "+p.nome:"Quero uma aula experimental"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m43tt").textContent="“"+x.texto+"”"; $("m43tn").textContent=x.nome||"Aluna"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  tipo(); niv(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m43i],[data-m43n],[data-m43u],[data-m43p],[data-m43d]"); if(!b) return;
    if(b.dataset.m43i!=null){ ii=+b.dataset.m43i; marca("m43i",b); tipo(); return; }
    if(b.dataset.m43n!=null){ ni=+b.dataset.m43n; marca("m43n",b); niv(); return; }
    if(b.dataset.m43u!=null){ ui=+b.dataset.m43u; marca("m43u",b); cta(); return; }
    if(b.dataset.m43d!=null){ di=(di+(+b.dataset.m43d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m43p; marca("m43p",b); cta(); });
};
