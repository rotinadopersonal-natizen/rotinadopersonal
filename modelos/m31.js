/* Modelo 31 · Gestantes */
MP.M[31]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#F7F3EE", TX="#3B3340", V="#4F6B55", RO="#E9C9C0", VC="#E3ECE4", VE="#2F4734", BD="#E6DED5", M="#5E5566";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Quicksand:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap");
  MP.css("m31css","body,html{background:#F7F3EE!important;color:#3B3340}.m31{font-family:'DM Sans',sans-serif;background:#F7F3EE;color:#3B3340;min-height:100vh;overflow:hidden}"
    +".m31 .qs{font-family:Quicksand,sans-serif;font-weight:700}.m31 h2{margin:0 0 14px;font-family:Quicksand,sans-serif;font-weight:700;font-size:30px;line-height:1.1}"
    +"@keyframes m31r{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}.m31 .rp{animation:m31r 5s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.m31 .rp{animation:none}}"
    +".m31 .fs{min-height:56px;border-radius:16px;border:2px solid #E6DED5;background:#FFFFFF;color:#3B3340;font-family:Quicksand,sans-serif;font-weight:700;font-size:14px;line-height:1.15;cursor:pointer;padding:4px}.m31 .fs.on{border-color:#4F6B55;background:#4F6B55;color:#FFFFFF}"
    +".m31 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #E6DED5;background:#FFFFFF;color:#3B3340;font-family:'DM Sans',sans-serif;cursor:pointer}.m31 .pq.on{border-color:#4F6B55}"
    +".m31 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #E9C9C0;background:transparent;color:#E9C9C0;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var FS=[{n:"1º tri",t:"Primeiro trimestre",s:"Até a 13ª semana",f:["Adaptação","Postura","Respiração"],x:"Treino leve a moderado, respeitando enjoos e cansaço. O objetivo é manter o corpo ativo."},
    {n:"2º tri",t:"Segundo trimestre",s:"Da 14ª à 27ª semana",f:["Força","Costas","Assoalho pélvico"],x:"Fase de mais energia. Fortalecemos costas e pernas para aguentar o peso que vem pela frente."},
    {n:"3º tri",t:"Terceiro trimestre",s:"Da 28ª semana ao parto",f:["Mobilidade","Equilíbrio","Preparo para o parto"],x:"Movimentos mais confortáveis, foco em mobilidade de quadril, equilíbrio e respiração."},
    {n:"Pós-parto",t:"Pós-parto",s:"Após a liberação médica",f:["Recuperação","Core","Volta gradual"],x:"Retorno aos poucos, começando pelo core e pelo assoalho pélvico, no tempo do seu corpo."}];
  var CU=["Liberação do obstetra antes de começar","Controle do esforço em toda sessão","Hidratação e pausas sempre que precisar","Exercícios trocados conforme a barriga cresce"];
  var ok=MP.ic('<path d="M5 12l5 5 9-10"/>',V,20).replace('stroke-width="1.8"','stroke-width="2.4"');
  var h='<div class="pg m31">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="qs" style="font-size:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+nome+'</div><div style="flex:0 0 auto;font-size:12px;font-weight:500">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:6px 22px 0;text-align:center"><div class="rp" style="margin:0 auto;width:300px;max-width:100%;aspect-ratio:1/1;border-radius:50%;padding:10px;background:'+RO+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 20%">':'<div style="width:100%;height:100%;border-radius:50%;background:'+BG+'"></div>')+'</div>'
    +'<div style="margin-top:22px;font-size:13px;font-weight:700;letter-spacing:2px;color:'+V+'">TREINO PARA GESTANTES</div>'
    +'<h1 class="qs" style="margin:10px 0 0;font-size:42px;line-height:1.05">Forte para você.<br>Seguro para o bebê.</h1>'
    +'<p style="margin:14px 0 0;font-size:16.5px;line-height:1.55;color:'+M+'">Exercício adaptado a cada fase da gestação, com liberação do seu obstetra e muito cuidado.'+(d.cidade?'<br><span style="font-size:14.5px;font-weight:700">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Prazer, <span style="color:'+V+'">'+p1+'</span></h2><p style="margin:10px 0 0;font-size:16px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* FASES */
  h+='<section style="padding:44px 22px 0"><h2>Em que fase você está?</h2>'
    +'<div role="group" aria-label="Fase" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">'+FS.map(function(f,i){ return '<button type="button" class="fs'+(i===1?' on':'')+'" data-m31f="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+f.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:22px;border-radius:24px;background:#FFFFFF"><div class="qs" id="m31ft" style="font-size:24px"></div><div id="m31fs" style="margin-top:2px;font-size:13.5px;color:'+V+';font-weight:700"></div>'
    +'<div style="margin-top:14px;font-size:13px;font-weight:700;color:'+M+'">FOCO DO TREINO</div><div id="m31ff" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"></div><p id="m31fx" style="margin:14px 0 0;font-size:15px;line-height:1.55"></p></div>'
    +'<p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:'+M+'">Só começamos com a liberação do seu médico, e o treino muda sempre que ele orientar.</p></section>';
  /* CUIDADOS */
  h+='<section style="padding:44px 22px 0"><h2>Cuidados em toda aula</h2><div style="display:flex;flex-direction:column;gap:8px">'
    +CU.map(function(c){ return '<div style="display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:16px;background:#FFFFFF;font-size:15px">'+ok+'<span>'+c+'</span></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:#FFFFFF"><div style="flex:0 0 46px;height:46px;border-radius:50%;background:'+VC+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,V,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:14px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m31p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="qs" style="font-size:20px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:24px;background:'+V+';color:#FFFFFF"><p id="m31tt" style="margin:0;font-size:17.5px;line-height:1.45;font-weight:500"></p><div id="m31tn" style="margin-top:10px;font-size:13.5px;font-weight:700;color:'+RO+'"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m31d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m31d="1" aria-label="Próximo depoimento" style="background:'+RO+';color:'+VE+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0;text-align:center"><h2 style="margin:0;font-size:36px">Vamos cuidar de vocês dois?</h2>'
    +'<a id="m31w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:999px;background:'+V+';color:#FFFFFF;font-weight:700;font-size:16px;text-decoration:none"><span id="m31we"></span></a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#6E6476">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#6E6476")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var fi=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function fase(){ var f=FS[fi]; $("m31ft").textContent=f.t; $("m31fs").textContent=f.s; $("m31fx").textContent=f.x;
    $("m31ff").innerHTML=f.f.map(function(x){ return '<span style="padding:7px 12px;border-radius:999px;background:'+VC+';color:'+VE+';font-size:13.5px;font-weight:700">'+x+'</span>'; }).join(""); cta(); }
  function cta(){ var f=FS[fi], p=pi>=0?pl[pi]:null; $("m31w").href=MP.waLink(d,"Olá! Vi sua página. Estou no "+f.t.toLowerCase()+" e quero saber do treino para gestantes."+(p?" Plano: "+p.nome+".":"")); $("m31we").textContent=p?"Quero o plano "+p.nome:"Conversar pelo WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m31tt").textContent="“"+x.texto+"”"; $("m31tn").textContent=x.nome||"Aluna"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  fase(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m31f],[data-m31p],[data-m31d]"); if(!b) return;
    if(b.dataset.m31f!=null){ fi=+b.dataset.m31f; marca("m31f",b); fase(); return; }
    if(b.dataset.m31d!=null){ di=(di+(+b.dataset.m31d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m31p; marca("m31p",b); cta(); });
};
