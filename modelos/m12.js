/* Modelo 12 · Emagrecimento 12 semanas */
MP.M[12]=function(d){ var e=MP.esc, nome=e(d.nome), K="#1E2A24", L="#E2553A", G="#2F6B4F", S="#55635B", F="#F7F4EE";
  var p1=e(String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"");
  MP.fonte("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap");
  MP.css("m12css","body,html{background:#F7F4EE!important;color:#1E2A24}.m12{font-family:Inter,sans-serif;background:#F7F4EE;color:#1E2A24}.m12 .bg{font-family:'Bricolage Grotesque',sans-serif;font-weight:800}"
    +"@keyframes m12sg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.m12 .surge{animation:m12sg .35s ease-out both}"
    +".m12 h2{margin:0;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:36px;line-height:1;letter-spacing:-1px}"
    +".m12 .wk{height:46px;border-radius:14px;border:2px solid #D5CFC2;background:#fff;color:#1E2A24;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:17px;cursor:pointer;padding:0}"
    +".m12 .pq{display:block;width:100%;text-align:left;padding:18px 20px;border-radius:24px;border:2px solid #1E2A24;background:#fff;color:#1E2A24;font-family:Inter,sans-serif;cursor:pointer}.m12 .pq.on{background:#1E2A24;color:#F7F4EE}"
    +".m12 .br{transition:width .4s ease-out}"
    +"@media (prefers-reduced-motion:reduce){.m12 .surge{animation:none}.m12 .br{transition:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var FS=[{num:1,nome:"Adaptação",de:1,ate:2,cor:"#7A8C82",titulo:"Aprender e criar o hábito",texto:"Movimentos básicos, cargas leves e foco em técnica. O objetivo é sair de cada treino querendo voltar."},
    {num:2,nome:"Construção",de:3,ate:6,cor:G,titulo:"Ganhar força e volume",texto:"Mais séries e cargas subindo aos poucos. Entram os primeiros circuitos curtos."},
    {num:3,nome:"Intensidade",de:7,ate:10,cor:L,titulo:"Treinos mais desafiadores",texto:"Combinações de força e condicionamento, com descansos mais curtos e ajustes conforme a sua resposta."},
    {num:4,nome:"Consolidação",de:11,ate:12,cor:K,titulo:"Manter o que você conquistou",texto:"Reavaliação, comparação com a semana 1 e plano para continuar."}];
  var MT=["Fazer os 2 primeiros treinos","Completar 3 treinos","Subir a carga em 1 exercício","Caminhar um pouco mais no dia a dia","Primeiro circuito completo","Reavaliação de medidas","Descanso mais curto entre séries","Mais carga em 1 exercício","Manter a constância","Treino mais forte do ciclo","Reavaliação final","Plano para os próximos meses"];
  var fase=function(n){ for(var i=0;i<FS.length;i++) if(n>=FS[i].de&&n<=FS[i].ate) return FS[i]; };
  var h='<div class="pg m12">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="bg" style="font-size:18px">'+p1+'</div><div style="font-size:11.5px;color:'+S+'">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:6px 22px 0"><div style="display:inline-flex;padding:7px 12px;border-radius:999px;background:'+K+';color:'+F+';font-size:12px;font-weight:600">Acompanhamento por fases · emagrecimento</div>'
    +'<h1 class="bg" style="margin:16px 0 0;font-size:54px;line-height:.95;letter-spacing:-2px">Um passo de cada vez, <span style="color:'+L+'">no seu ritmo.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.6;color:#44524A">Treino de força, mais movimento no dia a dia e acompanhamento de perto'+(d.cidade?', em '+e(d.cidade):'')+'. Sem dieta inventada: a alimentação fica com a sua nutricionista.</p>'
    +(d.foto?'<div style="position:relative;margin-top:24px;height:400px;border-radius:30px;overflow:hidden"><img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"><div style="position:absolute;left:14px;right:14px;bottom:14px;padding:14px 16px;border-radius:20px;background:'+F+'"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600"><span id="m12s1">Semana 1 de 12</span><span id="m12pc">8%</span></div><div style="margin-top:8px;height:10px;border-radius:999px;background:#E3DED3;overflow:hidden"><div id="m12b" class="br" style="width:8%;height:100%;border-radius:999px;background:'+L+'"></div></div></div></div>':'')
    +'</section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:46px 22px 0"><div style="font-size:12px;font-weight:600;letter-spacing:2px;color:'+S+'">SOBRE</div><h2 style="margin-top:6px">Prazer, '+p1+'</h2><p style="margin:12px 0 0;font-size:15px;line-height:1.65;color:#44524A;white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* LINHA DO TEMPO */
  var ws=""; for(var n=1;n<=12;n++) ws+='<button type="button" class="wk" data-m12w="'+n+'" aria-label="Semana '+n+'">'+n+'</button>';
  h+='<section style="padding:46px 22px 0"><div style="font-size:12px;font-weight:600;letter-spacing:2px;color:'+S+'">EXEMPLO DE 12 SEMANAS</div><h2 style="margin:6px 0 6px">Como o treino evolui</h2><p style="margin:0 0 16px;font-size:14px;color:'+S+'">Toque numa semana.</p>'
    +'<div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px">'+ws+'</div>'
    +'<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px">'+FS.map(function(f){ return '<div data-m12f="'+f.num+'" style="padding:6px 0;border-top:4px solid '+f.cor+';font-size:11px;font-weight:600">'+f.nome+'</div>'; }).join("")+'</div>'
    +'<div id="m12c" class="surge" style="margin-top:14px;padding:22px;border-radius:26px;background:#fff;border:2px solid '+K+'"></div>'
    +'<p style="margin:10px 0 0;font-size:12px;line-height:1.5;color:'+S+'">Exemplo de organização. O seu plano é ajustado depois da avaliação.</p></section>';
  /* INCLUSO */
  var inc=[['<path d="M6 12h12M4 9v6M20 9v6M2 11v2M22 11v2"/>',"Treino de força","Com progressão por fase."],['<path d="M13 4a1.5 1.5 0 1 0 0 .1M9 21l3-7 3 3v4M7 12l3-4 4 1 3 3"/>',"Mais movimento no dia a dia","Aumenta aos poucos, semana a semana."],['<path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-6"/>',"Reavaliações periódicas","Medidas para acompanhar a sua evolução."],['<path d="M4 5h16v11H9l-5 4z"/>',"Conversa frequente","Ajustes conforme a sua semana."]];
  h+='<section style="padding:46px 22px 0"><h2 style="margin-bottom:16px">Como é o acompanhamento</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +inc.map(function(x){ return '<div style="display:flex;gap:14px;align-items:flex-start;padding:16px;border-radius:20px;background:#fff">'+MP.ic(x[0],G,28)+'<div><div style="font-weight:600;font-size:15px">'+x[1]+'</div><div style="font-size:13px;color:'+S+';margin-top:2px">'+x[2]+'</div></div></div>'; }).join("")+'</div></section>';
  /* SERVIÇOS */
  if(sv.length) h+='<section style="padding:46px 22px 0"><h2 style="margin-bottom:16px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#fff;border:2px solid '+K+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+K+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,F,22)+'</div><div><div style="font-weight:600;font-size:15px">'+x.nome+'</div><div style="font-size:13px;color:'+S+';margin-top:2px;line-height:1.45">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:46px 22px 0"><h2 style="margin-bottom:6px">Escolha o formato</h2><p style="margin:0 0 14px;font-size:14px;color:'+S+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m12p="'+i+'" aria-pressed="false"><span style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><span class="bg" style="font-size:22px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bg" style="font-size:22px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</span></button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:24px;border-radius:28px;background:'+G+';color:'+F+'"><p id="m12t" class="bg surge" style="margin:0;font-weight:700;font-size:21px;line-height:1.3"></p><div id="m12n" style="margin-top:14px;font-size:13px;opacity:.85"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" data-m12d="-1" aria-label="Depoimento anterior" style="width:44px;height:44px;border-radius:50%;border:2px solid '+F+';background:transparent;color:'+F+';font-size:18px;cursor:pointer">‹</button><button type="button" data-m12d="1" aria-label="Próximo depoimento" style="width:44px;height:44px;border-radius:50%;border:2px solid '+F+';background:'+F+';color:'+G+';font-size:18px;cursor:pointer">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:40px 22px 0"><h2 style="font-size:40px;line-height:.98;letter-spacing:-1.5px">Bora começar <span style="color:'+L+'">comigo?</span></h2><p id="m12r" style="margin:10px 0 18px;font-size:14.5px;color:#44524A">Me chame no WhatsApp e a gente conversa.</p>'
    +'<a id="m12z" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:58px;padding:0 16px;border-radius:999px;background:'+L+';color:#fff;font-family:\'Bricolage Grotesque\',sans-serif;font-weight:800;font-size:18px;text-decoration:none">Falar no WhatsApp</a>'
    +'<p style="margin:14px 0 0;font-size:12px;line-height:1.55;color:'+S+'">Resultados variam de pessoa para pessoa e dependem de treino, alimentação e sono. O treino não substitui acompanhamento médico ou nutricional.</p></section>';
  h+='<footer style="padding:30px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+S+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(S)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var sem=1, pi=-1, di=0;
  function wk(){ var f=fase(sem), pc=Math.round(sem/12*100);
    [].forEach.call(MP.app.querySelectorAll("[data-m12w]"),function(b){ var n=+b.dataset.m12w, g=fase(n), on=n===sem; b.style.background=on?g.cor:(n<sem?"#E3DED3":"#fff"); b.style.color=on?"#fff":K; b.style.borderColor=on?g.cor:"#D5CFC2"; b.setAttribute("aria-pressed",on?"true":"false"); });
    [].forEach.call(MP.app.querySelectorAll("[data-m12f]"),function(x){ x.style.color=+x.dataset.m12f===f.num?K:"#8A958F"; });
    var C=document.getElementById("m12c"); C.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="padding:5px 10px;border-radius:999px;background:'+f.cor+';color:#fff;font-size:12px;font-weight:700">Fase '+f.num+' · '+f.nome+'</span><span class="bg" style="font-size:15px">Semana '+sem+'</span></div><div class="bg" style="margin-top:14px;font-size:24px;line-height:1.1">'+f.titulo+'</div><p style="margin:8px 0 0;font-size:14.5px;line-height:1.6;color:#44524A">'+f.texto+'</p><div style="margin-top:14px;padding-top:14px;border-top:1px solid #E3DED3;font-size:13.5px;line-height:1.6"><strong>Meta da semana:</strong> '+MT[sem-1]+'</div>';
    C.style.animation="none"; void C.offsetWidth; C.style.animation="";
    var s1=document.getElementById("m12s1"); if(s1){ s1.textContent="Semana "+sem+" de 12"; document.getElementById("m12pc").textContent=pc+"%"; document.getElementById("m12b").style.width=pc+"%"; } }
  function cta(){ var p=pi>=0?pl[pi]:null; document.getElementById("m12z").href=MP.waLink(d,p?"Olá! Vi sua página e tenho interesse no formato "+p.nome+".":MP.oi); document.getElementById("m12r").textContent=p?"Você escolheu: "+p.nome:"Me chame no WhatsApp e a gente conversa."; }
  function dep(){ if(!dp.length) return; var x=dp[di], T=document.getElementById("m12t"); T.textContent="“"+x.texto+"”"; document.getElementById("m12n").textContent=x.nome||"Aluno"; T.style.animation="none"; void T.offsetWidth; T.style.animation=""; }
  wk(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m12w],[data-m12p],[data-m12d]"); if(!b) return;
    if(b.dataset.m12w!=null){ sem=+b.dataset.m12w; wk(); return; }
    if(b.dataset.m12d!=null){ di=(di+(+b.dataset.m12d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m12p; [].forEach.call(MP.app.querySelectorAll("[data-m12p]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); cta(); });
};
