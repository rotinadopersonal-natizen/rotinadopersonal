/* Modelo 23 · Fisiculturismo */
MP.M[23]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#0A0A0B", TX="#ECEDEF", R="#FF3B52", G="#9A9EA6", T="#C9CDD2", C1="#141417", C2="#2C2D33";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m23css","body,html{background:#0A0A0B!important;color:#ECEDEF}.m23{font-family:Inter,sans-serif;background:#0A0A0B;color:#ECEDEF;min-height:100vh;overflow:hidden}"
    +".m23 .an{font-family:Anton,sans-serif;font-weight:400}.m23 h2{margin:0 0 6px;font-family:Anton,sans-serif;font-weight:400;font-size:42px;line-height:1;text-transform:uppercase}"
    +"@keyframes m23luz{0%,100%{opacity:.75}50%{opacity:1}}.m23 .luz{animation:m23luz 3.5s ease-in-out infinite}"
    +".m23 .ct{min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid #3A3B42;background:transparent;color:#ECEDEF;font-family:Inter,sans-serif;font-weight:600;font-size:13.5px;cursor:pointer}.m23 .ct.on{background:#ECEDEF;border-color:#ECEDEF;color:#0A0A0B}"
    +".m23 .sm{width:52px;height:52px;border-radius:50%;border:2px solid #0A0A0B;background:transparent;color:#0A0A0B;font-size:26px;cursor:pointer}"
    +".m23 .pq{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #2C2D33;background:#141417;color:#ECEDEF;font-family:Inter,sans-serif;cursor:pointer}.m23 .pq.on{border-color:#FF3B52;background:#1E1F23}"
    +".m23 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #0A0A0B;background:transparent;color:#0A0A0B;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var CT=[{n:"Bodybuilding",t:"O máximo de massa muscular, com densidade, simetria e definição.",f:["Massa","Densidade","Simetria"]},
    {n:"Classic Physique",t:"Físico de linhas clássicas: muito músculo, com cintura fina e proporção.",f:["Proporção","Cintura","Linhas clássicas"]},
    {n:"Men's Physique",t:"Shape em V, ombros largos e abdômen marcado. Apresentado de bermuda.",f:["Shape em V","Ombros","Abdômen"]},
    {n:"Wellness",t:"Pernas e glúteos mais desenvolvidos, com o tronco em harmonia.",f:["Glúteos","Pernas","Harmonia"]},
    {n:"Bikini",t:"Físico equilibrado e atlético, com tônus muscular e boa apresentação.",f:["Equilíbrio","Tônus","Apresentação"]},
    {n:"Figure",t:"Ombros e costas largos, cintura fina e separação muscular visível.",f:["Costas","Ombros","Cintura"]}];
  var IN=[["Treino periodizado","Montado para a sua categoria e ajustado a cada fase."],["Check-in semanal","Fotos, medidas e conversa sobre como foi a semana."],["Ensaio de poses","Poses obrigatórias, transições e rotina de apresentação."],["Calendário de campeonatos","Escolhemos juntos a melhor data para a sua estreia."]];
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Inter,sans-serif;letter-spacing:0;text-transform:none;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m23">';
  /* CAPA */
  h+='<section style="position:relative;height:660px;overflow:hidden;background:#1E1F23">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.3) brightness(.75)">':'')
    +'<div class="luz" style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 45% at 50% 18%,rgba(255,255,255,.22),transparent 70%)"></div>'
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,11,.1) 30%,#0A0A0B 92%)"></div>'
    +'<header style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="an" style="font-size:22px;letter-spacing:1.5px">'+e(p0.toUpperCase())+' <span style="color:'+R+'">PREP</span></div><div style="font-size:11.5px;font-weight:600">CREF '+e(d.cref)+'</div></header>'
    +'<div style="position:absolute;left:22px;right:22px;bottom:30px"><div style="font-size:12px;font-weight:700;letter-spacing:3px;color:'+T+'">PREPARAÇÃO PARA FISICULTURISMO</div>'
    +'<h1 class="an" style="margin:10px 0 0;font-size:76px;line-height:.9;text-transform:uppercase">Do off-season<br>ao <span style="color:'+R+'">palco.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15px;line-height:1.55;color:'+T+'">Treino periodizado, check-in toda semana e ensaio de poses até o dia do campeonato'+(d.cidade?'. Atendimento em '+e(d.cidade):'')+'.</p></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2>Prazer, '+p1+'</h2><p style="margin:10px 0 0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* CATEGORIAS */
  h+='<section style="padding:44px 22px 0"><h2>Sua categoria</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para ver o que os juízes avaliam. '+tag(G)+'</p><div role="group" aria-label="Categoria" style="display:flex;flex-wrap:wrap;gap:8px">'
    +CT.map(function(c,i){ return '<button type="button" class="ct'+(i?'':' on')+'" data-m23c="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+c.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:22px;border-radius:22px;background:linear-gradient(160deg,#1E1F23,#121215);border:1px solid '+C2+'"><div class="an" id="m23cn" style="font-size:30px;text-transform:uppercase"></div><p id="m23ct" style="margin:8px 0 0;font-size:14.5px;line-height:1.55;color:'+T+'"></p><div id="m23cf" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px"></div></div></section>';
  /* SEMANAS */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Quantas semanas até o show?</h2><div style="padding:22px;border-radius:22px;background:'+TX+';color:'+BG+'">'
    +'<div style="display:flex;justify-content:space-between;align-items:center"><button type="button" class="sm" data-m23s="-1" aria-label="Menos semanas">−</button><div style="text-align:center"><div class="an" id="m23sem" style="font-size:72px;line-height:1"></div><div id="m23wt" style="font-size:13px;font-weight:600;color:#4A4D55"></div></div><button type="button" class="sm" data-m23s="1" aria-label="Mais semanas">+</button></div>'
    +'<div style="position:relative;margin-top:20px"><div style="display:flex;gap:3px;height:12px"><span style="flex:19;border-radius:6px 0 0 6px;background:#8E939B"></span><span style="flex:8;background:#5B5F67"></span><span style="flex:11;background:'+R+'"></span><span style="flex:2;border-radius:0 6px 6px 0;background:'+BG+'"></span></div>'
    +'<div id="m23mk" style="position:absolute;top:-6px;width:4px;height:24px;margin-left:-2px;border-radius:2px;background:'+BG+';box-shadow:0 0 0 2px '+TX+'"></div>'
    +'<div style="display:flex;justify-content:space-between;margin-top:8px;font-size:11px;color:#4A4D55"><span>40 semanas</span><span>Dia do show</span></div></div>'
    +'<div style="margin-top:18px;padding-top:16px;border-top:1px solid '+T+'"><div style="font-size:12px;font-weight:700;letter-spacing:2px;color:#B5142A">FASE '+tag("#B5142A")+'</div><div class="an" id="m23fn" style="margin-top:6px;font-size:32px;text-transform:uppercase"></div><p id="m23ft" style="margin:6px 0 0;font-size:14.5px;line-height:1.55"></p></div></div></section>';
  /* INCLUSO */
  h+='<section style="padding:44px 22px 0"><h2>O que entra na preparação</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">'+tag(G)+'</p><div style="display:flex;flex-direction:column;gap:1px;border-radius:20px;overflow:hidden;background:'+C2+'">'
    +IN.map(function(x){ return '<div style="display:flex;gap:14px;align-items:flex-start;padding:16px 18px;background:'+C1+'">'+MP.ic('<path d="M5 12l5 5 9-10"/>',R,22).replace('stroke-width="1.8"','stroke-width="2.4" style="flex:0 0 22px;margin-top:1px"')+'<span><span style="display:block;font-weight:700;font-size:15px">'+x[0]+'</span><span style="display:block;margin-top:2px;font-size:13.5px;line-height:1.5;color:'+G+'">'+x[1]+'</span></span></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:'+C1+';border:1px solid '+C2+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+R+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,BG,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m23p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="an" style="font-size:24px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+R+';color:'+BG+'"><div class="an" style="font-size:34px;line-height:1;text-transform:uppercase">Quem treina comigo</div>'
    +'<p id="m23dt" style="margin:10px 0 0;font-size:16.5px;line-height:1.45;font-weight:600"></p><div id="m23dn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m23d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m23d="1" aria-label="Próximo depoimento" style="background:'+BG+';color:'+TX+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="font-size:54px;line-height:.95;margin:0">Bora para o <span style="color:'+R+'">palco?</span></h2>'
    +'<a id="m23w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+TX+';color:'+BG+';font-weight:700;font-size:16px;text-decoration:none"><span id="m23we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#7E828A">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#7E828A")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ci=0, w=16, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function cat(){ var c=CT[ci]; $("m23cn").textContent=c.n; $("m23ct").textContent=c.t; $("m23cf").innerHTML=c.f.map(function(f){ return '<span style="padding:6px 10px;border-radius:8px;background:'+C2+';font-size:12.5px;font-weight:600">'+f+'</span>'; }).join(""); cta(); }
  function sem(){ var f; if(w===0) f=["Dia do show","Agora é aquecer, posar e aproveitar o palco."]; else if(w<=2) f=["Semana final","Ajustes finos, ensaio de poses todos os dias e foco nos detalhes."]; else if(w<=13) f=["Pré-contest","Treino para manter a massa muscular na reta final. Ensaio de poses toda semana."]; else if(w<=21) f=["Transição","Corrigir pontos fracos e preparar o corpo para começar a preparação."]; else f=["Off-season","Hora de construir. Treino pesado e progressivo para ganhar massa com qualidade."];
    $("m23sem").textContent=w; $("m23wt").textContent=w===1?"semana para o show":"semanas para o show"; $("m23mk").style.left=((40-w)/40*100).toFixed(1)+"%"; $("m23fn").textContent=f[0]; $("m23ft").textContent=f[1]; cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m23w").href=MP.waLink(d,"Olá! Vi sua página e quero me preparar para o fisiculturismo. Categoria: "+CT[ci].n+". Faltam "+w+(w===1?" semana.":" semanas.")+(p?" Plano: "+p.nome+".":"")); $("m23we").textContent=p?"Quero o plano "+p.nome:"Começar minha preparação"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m23dt").textContent="“"+x.texto+"”"; $("m23dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  cat(); sem(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m23c],[data-m23s],[data-m23p],[data-m23d]"); if(!b) return;
    if(b.dataset.m23c!=null){ ci=+b.dataset.m23c; marca("m23c",b); cat(); return; }
    if(b.dataset.m23s!=null){ w=Math.max(0,Math.min(40,w+(+b.dataset.m23s))); sem(); return; }
    if(b.dataset.m23d!=null){ di=(di+(+b.dataset.m23d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m23p; marca("m23p",b); cta(); });
};
