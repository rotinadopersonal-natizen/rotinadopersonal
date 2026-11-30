/* Modelo 27 · Arcade */
MP.M[27]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#0B0420", TX="#F3EEFF", VD="#39FF14", RS="#FF3CAC", T="#CBC2E6", G="#9F95BD", C1="#120833", C2="#3A2A6E";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m27css","body,html{background:#0B0420!important;color:#F3EEFF}.m27{font-family:Inter,sans-serif;background-color:#0B0420;color:#F3EEFF;min-height:100vh;overflow:hidden;background-image:linear-gradient(rgba(57,255,20,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(57,255,20,.07) 1px,transparent 1px);background-size:22px 22px}"
    +".m27 .px{font-family:'Press Start 2P',monospace;line-height:1.45;font-weight:400}.m27 h2{margin:0 0 14px;font-family:'Press Start 2P',monospace;font-weight:400;font-size:15px;line-height:1.5}"
    +".m27 .vd{color:#39FF14;text-shadow:0 0 6px rgba(57,255,20,.8),0 0 18px rgba(57,255,20,.45)}.m27 .rs{color:#FF3CAC;text-shadow:0 0 6px rgba(255,60,172,.8),0 0 18px rgba(255,60,172,.45)}"
    +"@keyframes m27b{0%,49%{opacity:1}50%,100%{opacity:0}}.m27 .bl{animation:m27b 1s steps(1) infinite}"
    +".m27 .pe{padding:14px 6px;border-radius:0;border:3px solid #3A2A6E;background:#120833;color:#F3EEFF;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px}.m27 .pe.on{border-color:#39FF14;background:#1C0E4A;box-shadow:0 0 16px rgba(57,255,20,.45)}.m27 .pe path{fill:#CBC2E6}.m27 .pe.on path{fill:#39FF14}"
    +".m27 .mi{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border:2px solid #3A2A6E;border-radius:0;background:#120833;color:#F3EEFF;font-family:Inter,sans-serif;text-align:left;cursor:pointer}.m27 .mi .ck{flex:0 0 22px;height:22px;border:3px solid #3A2A6E}.m27 .mi.on{border-color:#39FF14}.m27 .mi.on .ck{border-color:#39FF14;background:#39FF14}.m27 .mi.on .tx{text-decoration:line-through}"
    +".m27 .pq{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;padding:16px;border:3px solid #3A2A6E;border-radius:0;background:#120833;color:#F3EEFF;font-family:Inter,sans-serif;text-align:left;cursor:pointer}.m27 .pq.on{border-color:#39FF14;box-shadow:0 0 16px rgba(57,255,20,.4)}"
    +".m27 .sb{width:44px;height:44px;border-radius:0;border:3px solid #39FF14;background:transparent;color:#39FF14;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var PE=[{n:"GUERREIRO",i:"M5 1h2v2H5zM4 3h4v4H4zM2 4h2v2H2zM8 4h2v2H8zM4 7h1v4H4zM7 7h1v4H7z",t:"Quer ficar forte e ganhar massa. Missão principal: musculação pesada e progressiva.",a:[9,5,4]},
    {n:"NINJA",i:"M5 1h2v2H5zM3 3h6v1H3zM4 4h4v3H4zM2 6h2v1H2zM8 6h2v1H8zM3 7h2v4H3zM7 7h2v2H7zM9 9h2v2H9z",t:"Quer mais fôlego e condicionamento. Missão principal: treino intenso com força e cardio.",a:[5,9,6]},
    {n:"MONGE",i:"M5 1h2v2H5zM4 3h4v4H4zM1 5h3v1H1zM8 5h3v1H8zM3 7h6v1H3zM2 8h3v2H2zM7 8h3v2H7z",t:"Quer saúde, postura e mobilidade. Missão principal: força, mobilidade e constância.",a:[5,5,9]}];
  var SG=["FOR","RES","MOB"], SC=[VD,RS,TX];
  var MI=[["Treino A concluído",100],["Treino B concluído",100],["Treino C concluído",100],["8 mil passos em 5 dias",50],["Carga anotada no app",50]];
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Inter,sans-serif;text-shadow:none;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m27">';
  /* HUD */
  h+='<header class="px" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:20px 22px;font-size:9px"><span>1UP <span class="vd" id="m27hx">0</span></span><span class="rs" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:130px">'+e(p0.toUpperCase())+'</span><span>CREF '+e(d.cref)+'</span></header>';
  /* CAPA */
  h+='<section style="padding:8px 22px 0;text-align:center"><div style="position:relative;margin:0 auto;width:260px;height:300px;padding:8px;background:'+RS+';box-shadow:0 0 0 4px '+BG+',0 0 0 8px '+VD+',0 0 30px rgba(57,255,20,.5)">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="display:block;width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:contrast(1.2) saturate(1.2)">':'')+'</div>'
    +'<div class="px rs" style="margin-top:26px;font-size:11px">PLAYER 1: VOCÊ</div><h1 class="px vd" style="margin:14px 0 0;font-size:26px;line-height:1.3">TREINO<br>MODO<br>CAMPANHA</h1>'
    +'<p style="margin:16px 0 0;font-size:15.5px;line-height:1.55;color:'+T+'">Cada treino vale XP. Cada fase vencida, um nível acima. Você joga, eu sou quem treina você'+(d.cidade?', em '+e(d.cidade):'')+'.</p><div class="px bl" style="margin-top:18px;font-size:12px;color:#fff">▶ PRESS START</div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:46px 22px 0"><h2>PRAZER,<br><span class="vd">'+e(p0.toUpperCase())+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* PERSONAGEM */
  h+='<section style="padding:46px 22px 0"><h2>ESCOLHA SEU<br><span class="rs">PERSONAGEM</span></h2><p style="margin:-6px 0 14px;font-size:14px;color:'+G+'">'+tag(G)+'</p><div role="group" aria-label="Personagem" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'
    +PE.map(function(p,i){ return '<button type="button" class="pe'+(i?'':' on')+'" data-m27c="'+i+'" aria-pressed="'+(i?'false':'true')+'"><svg width="36" height="36" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path d="'+p.i+'"/></svg><span class="px" style="font-size:8.5px">'+p.n+'</span></button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:18px;border:3px solid '+VD+';background:'+C1+'"><div class="px vd" id="m27pn" style="font-size:12px"></div><p id="m27pt" style="margin:10px 0 14px;font-size:14px;line-height:1.5;color:'+T+'"></p><div id="m27pa" style="display:flex;flex-direction:column;gap:10px"></div></div></section>';
  /* MISSÕES */
  h+='<section style="padding:46px 22px 0"><h2 style="margin-bottom:6px">MISSÕES DA<br><span class="vd">SEMANA</span></h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para completar e ganhar XP. '+tag(G)+'</p><div style="display:flex;flex-direction:column;gap:8px">'
    +MI.map(function(m,i){ return '<button type="button" class="mi" data-m27m="'+i+'" aria-pressed="false"><span class="ck"></span><span class="tx" style="flex:1;font-size:14.5px;font-weight:600">'+m[0]+'</span><span class="px" style="font-size:9px;color:'+RS+'">+'+m[1]+'</span></button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:16px;border:3px solid '+RS+';background:'+C1+'"><div class="px" style="display:flex;justify-content:space-between"><span class="rs" id="m27nv" style="font-size:11px"></span><span id="m27xp" style="font-size:10px"></span></div>'
    +'<div style="margin-top:12px;height:18px;border:2px solid '+TX+';padding:2px"><div id="m27br" style="height:100%;width:0;background:'+VD+';box-shadow:0 0 12px rgba(57,255,20,.6)"></div></div><div id="m27mn" style="margin-top:10px;font-size:13px;color:'+T+'"></div></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:46px 22px 0"><h2>MODOS DE<br><span class="rs">JOGO</span></h2><p style="margin:-6px 0 14px;font-size:14px;color:'+G+'">Como eu atendo.</p><div style="display:flex;flex-direction:column;gap:8px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:14px;border:2px solid '+C2+';background:'+C1+'"><div style="flex:0 0 44px;height:44px;background:'+VD+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,BG,22)+'</div><div><div style="font-weight:700;font-size:15.5px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:46px 22px 0"><h2 style="margin-bottom:6px">INSIRA SUA<br><span class="vd">FICHA</span></h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Cada ficha é um plano. Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m27p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:15.5px">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-weight:800;font-size:18px;color:'+VD+';white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:46px 22px 0"><h2>QUEM JÁ<br><span class="rs">JOGA</span></h2><div style="padding:20px;border:3px solid '+RS+';background:'+C1+'"><p id="m27tt" style="margin:0;font-size:16.5px;line-height:1.5;font-weight:600"></p><div class="px vd" id="m27tn" style="margin-top:12px;font-size:9px"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m27d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m27d="1" aria-label="Próximo depoimento" style="background:'+VD+';color:'+BG+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:46px 22px 0;text-align:center"><div class="px rs" style="font-size:20px;line-height:1.5">BORA JOGAR?</div>'
    +'<a id="m27w" class="px" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;margin-top:18px;min-height:64px;padding:0 16px;background:'+VD+';color:'+BG+';font-size:11px;line-height:1.6;text-decoration:none;box-shadow:0 0 0 4px '+BG+',0 0 0 7px '+VD+'"><span id="m27we"></span></a></section>';
  h+='<footer style="padding:38px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#8E84AE">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8E84AE")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ci=0, ft=[false,false,false,false,false], pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function per(){ var p=PE[ci]; $("m27pn").textContent=p.n; $("m27pt").textContent=p.t;
    $("m27pa").innerHTML=p.a.map(function(v,i){ var b=""; for(var k=0;k<10;k++) b+='<span style="height:12px;background:'+(k<v?SC[i]:"#2B1A5C")+'"></span>'; return '<div style="display:flex;align-items:center;gap:10px"><span class="px" style="flex:0 0 44px;font-size:9px">'+SG[i]+'</span><div style="flex:1;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px">'+b+'</div></div>'; }).join(""); cta(); }
  function xp(){ var x=MI.reduce(function(t,m,i){ return t+(ft[i]?m[1]:0); },0), nv=Math.floor(x/200)+1;
    $("m27hx").textContent=x; $("m27xp").textContent=x+" XP"; $("m27nv").textContent="NÍVEL "+nv; $("m27br").style.width=((x%200)/200*100).toFixed(0)+"%"; $("m27mn").textContent="Faltam "+(200-x%200)+" XP para o nível "+(nv+1)+"."; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m27w").href=MP.waLink(d,"Olá! Vi sua página. Escolhi o personagem "+PE[ci].n+(p?" e o plano "+p.nome:"")+". Bora jogar!"); $("m27we").textContent=p?"▶ JOGAR: "+p.nome.toUpperCase():"▶ JOGAR NO WHATSAPP"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m27tt").textContent="“"+x.texto+"”"; $("m27tn").textContent=(x.nome||"Aluno").toUpperCase(); }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  per(); xp(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m27c],[data-m27m],[data-m27p],[data-m27d]"); if(!b) return;
    if(b.dataset.m27c!=null){ ci=+b.dataset.m27c; marca("m27c",b); per(); return; }
    if(b.dataset.m27m!=null){ var i=+b.dataset.m27m; ft[i]=!ft[i]; b.classList.toggle("on",ft[i]); b.setAttribute("aria-pressed",ft[i]?"true":"false"); xp(); return; }
    if(b.dataset.m27d!=null){ di=(di+(+b.dataset.m27d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m27p; marca("m27p",b); cta(); });
};
