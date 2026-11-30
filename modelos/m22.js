/* Modelo 22 · Triatlo */
MP.M[22]=function(d){ var e=MP.esc, nome=e(d.nome), N="#0B2545", R="#C93A1F", O="#FF5A3C", B="#2A7FD4", BG="#F3F1EC", G="#5A6779", T="#3B4A60", L="#E2DED5", CZ="#C9C3B6";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap");
  MP.css("m22css","body,html{background:#F3F1EC!important;color:#0B2545}.m22{font-family:Barlow,sans-serif;background:#F3F1EC;color:#0B2545;min-height:100vh}"
    +".m22 .bc{font-family:'Barlow Condensed',sans-serif;font-weight:800}.m22 h2{margin:0 0 6px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:44px;line-height:.9;text-transform:uppercase}.m22 .ey{font-size:12px;font-weight:700;letter-spacing:2px;color:#C93A1F}"
    +".m22 .pv{height:50px;border-radius:12px;border:2px solid #0B2545;background:transparent;color:#0B2545;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:17px;text-transform:uppercase;cursor:pointer}.m22 .pv.on{background:#0B2545;color:#F3F1EC}"
    +".m22 .pz{height:48px;border-radius:12px;border:2px solid #C9C3B6;background:transparent;color:#0B2545;font-family:Barlow,sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m22 .pz.on{background:#C93A1F;border-color:#C93A1F;color:#fff}"
    +".m22 .ab{height:44px;border-radius:10px;border:0;background:transparent;color:#0B2545;font-family:Barlow,sans-serif;font-weight:700;font-size:13.5px;cursor:pointer}.m22 .ab.on{background:#fff}"
    +".m22 .pq{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #E2DED5;background:#fff;color:#0B2545;font-family:Barlow,sans-serif;cursor:pointer}.m22 .pq.on{border-color:#C93A1F}"
    +".m22 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #F3F1EC;background:transparent;color:#F3F1EC;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var PV=[{n:"Sprint",l:"Sprint",d:["750 m","20 km","5 km"],t:"25,75 km"},{n:"Olímpico",l:"Olímpico",d:["1,5 km","40 km","10 km"],t:"51,5 km"},{n:"Meio",l:"Meio (113 km)",d:["1,9 km","90 km","21,1 km"],t:"113 km"},{n:"Longo",l:"Longo (226 km)",d:["3,8 km","180 km","42,2 km"],t:"226 km"}];
  var CR=[B,N,O], NM=["Natação","Bike","Corrida"], SG=["NAT","BIKE","RUN"];
  var PZ=[{n:"12 semanas",w:[3,4,3,2]},{n:"16 semanas",w:[5,5,4,2]},{n:"24 semanas",w:[8,8,5,3]}];
  var FS=[["Base",B,"#fff","volume leve nas três modalidades e técnica de nado."],["Construção",N,"#fff","mais volume e os primeiros treinos de intensidade."],["Específico",O,N,"treinos combinados (bike + corrida) no ritmo da prova."],["Polimento",CZ,N,"menos volume para chegar descansado na largada."]];
  var AB=[{n:"Natação",c:B,t:"#fff",x:"rgba(255,255,255,.16)",v:"2–3×",r:"por semana na piscina",s:["Técnica: educativos de braçada e respiração","Séries intervaladas com descanso curto","Nado contínuo para ganhar resistência"]},
    {n:"Bike",c:N,t:"#fff",x:"rgba(255,255,255,.1)",v:"2–3×",r:"por semana no pedal",s:["Rodagem longa em ritmo leve","Intervalado no rolo ou na rua","Treino combinado: bike e, logo depois, corrida curta"]},
    {n:"Corrida",c:O,t:N,x:"rgba(11,37,69,.1)",v:"2–3×",r:"por semana correndo",s:["Rodagem leve","Tiros ou ritmo de prova","Longão progressivo"]},
    {n:"Força",c:"#fff",t:N,x:BG,v:"1–2×",r:"por semana na academia",s:["Pernas e quadril para pedalar e correr melhor","Ombros e costas para a natação","Core e estabilidade"]}];
  var tag=function(c){ return '<span style="padding:3px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Barlow,sans-serif;letter-spacing:0;text-transform:none;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m22">';
  /* TOPO */
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="bc" style="font-size:24px;letter-spacing:.5px">'+e(p0.toUpperCase())+' <span style="color:'+R+'">TRI</span></div><div style="font-size:12px;font-weight:600">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:6px 22px 0"><div style="display:flex;height:8px;border-radius:99px;overflow:hidden"><span style="flex:1;background:'+B+'"></span><span style="flex:1;background:'+N+'"></span><span style="flex:1;background:'+O+'"></span></div>'
    +'<h1 class="bc" style="margin:18px 0 0;font-size:72px;line-height:.86;text-transform:uppercase"><span style="color:'+B+'">Nadar.</span><br>Pedalar.<br><span style="color:'+R+'">Correr.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:16px;line-height:1.5;color:'+T+'">Três modalidades, uma planilha só. Treino organizado para triatletas'+(d.cidade?', em '+e(d.cidade):'')+', da base até a largada.</p>'
    +'<div style="position:relative;margin-top:22px;height:380px;border-radius:28px;overflow:hidden;background:'+L+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 25%">':'')
    +'<div style="position:absolute;left:14px;bottom:14px;display:flex;gap:6px"><span style="padding:7px 12px;border-radius:999px;background:'+B+';color:#fff;font-size:12.5px;font-weight:700">Natação</span><span style="padding:7px 12px;border-radius:999px;background:'+N+';color:#fff;font-size:12.5px;font-weight:700">Bike</span><span style="padding:7px 12px;border-radius:999px;background:'+O+';color:'+N+';font-size:12.5px;font-weight:700">Corrida</span></div></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><div class="ey">SOBRE</div><h2 style="margin-top:8px">Prazer, '+p1+'</h2><p style="margin:8px 0 0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* PROVA */
  h+='<section style="padding:44px 22px 0"><div class="ey">QUAL É A SUA PROVA?</div><div role="group" aria-label="Distância da prova" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:12px">'
    +PV.map(function(x,i){ return '<button type="button" class="pv'+(i===1?' on':'')+'" data-m22v="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:20px;border-radius:22px;background:#fff"><div style="display:flex;flex-direction:column;gap:14px">'
    +NM.map(function(n,i){ return '<div style="display:flex;align-items:center;gap:14px"><span class="bc" style="flex:0 0 44px;height:44px;border-radius:12px;background:'+CR[i]+';display:flex;align-items:center;justify-content:center;color:'+(i===2?N:'#fff')+';font-size:15px">'+SG[i]+'</span><span style="flex:1;font-size:15px;font-weight:600">'+n+'</span><span class="bc" id="m22d'+i+'" style="font-size:30px"></span></div>'; }).join("")+'</div>'
    +'<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;padding-top:14px;border-top:1px solid '+L+'"><span style="font-size:14px;color:'+T+'">Total da prova</span><span class="bc" id="m22t" style="font-size:34px;color:'+R+'"></span></div></div></section>';
  /* FASES */
  h+='<section style="padding:44px 22px 0"><h2>Quanto tempo até a largada?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">A preparação é dividida em fases. '+tag(G)+'</p>'
    +'<div role="group" aria-label="Prazo" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'+PZ.map(function(x,i){ return '<button type="button" class="pz'+(i===1?' on':'')+'" data-m22z="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="display:flex;gap:4px;margin-top:14px;height:54px">'+FS.map(function(f,i){ return '<div id="m22f'+i+'" style="border-radius:10px;background:'+f[1]+';color:'+f[2]+';display:flex;flex-direction:column;justify-content:center;padding:0 8px;min-width:0"><span class="bc" style="font-size:15px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+f[0]+'</span><span id="m22s'+i+'" style="font-size:11.5px;font-weight:600"></span></div>'; }).join("")+'</div>'
    +'<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">'+FS.map(function(f){ return '<div style="display:flex;gap:10px;font-size:14px;line-height:1.45"><span style="flex:0 0 10px;height:10px;margin-top:5px;border-radius:3px;background:'+f[1]+'"></span><span><strong>'+f[0]+':</strong> '+f[3]+'</span></div>'; }).join("")+'</div></section>';
  /* SEMANA */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Sua semana '+tag(G)+'</h2><div role="group" aria-label="Modalidade" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;padding:4px;border-radius:14px;background:'+L+'">'
    +AB.map(function(a,i){ return '<button type="button" class="ab'+(i?'':' on')+'" data-m22a="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+a.n+'</button>'; }).join("")+'</div>'
    +'<div id="m22ac" style="margin-top:10px;padding:20px;border-radius:22px"><div class="bc" id="m22av" style="font-size:40px;line-height:1"></div><div id="m22ar" style="font-size:14px;font-weight:600;opacity:.9"></div><div id="m22as" style="display:flex;flex-direction:column;gap:10px;margin-top:16px"></div></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#fff"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+N+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,"#fff",22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m22p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bc" style="font-size:25px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+N+';color:'+BG+'"><div style="display:flex;height:6px;width:90px;border-radius:99px;overflow:hidden"><span style="flex:1;background:'+B+'"></span><span style="flex:1;background:'+BG+'"></span><span style="flex:1;background:'+O+'"></span></div>'
    +'<p id="m22dt" style="margin:14px 0 0;font-size:17px;line-height:1.45;font-weight:600"></p><div id="m22dn" style="margin-top:10px;font-size:13px;font-weight:700;color:#FF8A70"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m22d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m22d="1" aria-label="Próximo depoimento" style="background:'+O+';border-color:'+O+';color:'+N+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="font-size:56px;line-height:.88;margin:0">Bora para a <span style="color:'+R+'">largada?</span></h2>'
    +'<a id="m22w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+O+';color:'+N+';font-weight:700;font-size:16px;text-decoration:none"><span id="m22we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',N,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var vi=1, zi=1, ai=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function prova(){ var x=PV[vi]; x.d.forEach(function(v,i){ $("m22d"+i).textContent=v; }); $("m22t").textContent=x.t; cta(); }
  function fases(){ PZ[zi].w.forEach(function(w,i){ $("m22f"+i).style.flex=w; $("m22s"+i).textContent=w+" sem"; }); cta(); }
  function aba(){ var a=AB[ai], c=$("m22ac"); c.style.background=a.c; c.style.color=a.t; $("m22av").textContent=a.v; $("m22ar").textContent=a.r;
    $("m22as").innerHTML=a.s.map(function(s){ return '<div style="padding:12px 14px;border-radius:14px;background:'+a.x+';font-size:14.5px;line-height:1.45">'+s+'</div>'; }).join(""); }
  function cta(){ var p=pi>=0?pl[pi]:null, x=PV[vi]; $("m22w").href=MP.waLink(d,"Olá! Vi sua página e quero treinar para o triatlo "+x.l+" em "+PZ[zi].n+"."+(p?" Plano: "+p.nome+".":"")); $("m22we").textContent=p?"Quero o plano "+p.nome:"Quero treinar para o "+x.l; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m22dt").textContent="“"+x.texto+"”"; $("m22dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  prova(); fases(); aba(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m22v],[data-m22z],[data-m22a],[data-m22p],[data-m22d]"); if(!b) return;
    if(b.dataset.m22v!=null){ vi=+b.dataset.m22v; marca("m22v",b); prova(); return; }
    if(b.dataset.m22z!=null){ zi=+b.dataset.m22z; marca("m22z",b); fases(); return; }
    if(b.dataset.m22a!=null){ ai=+b.dataset.m22a; marca("m22a",b); aba(); return; }
    if(b.dataset.m22d!=null){ di=(di+(+b.dataset.m22d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m22p; marca("m22p",b); cta(); });
};
