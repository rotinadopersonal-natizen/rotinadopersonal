/* Modelo 16 · Corrida */
MP.M[16]=function(d){ var e=MP.esc, nome=e(d.nome), K="#15171C", O="#FF6A13", W="#F4F4F2", G="#A9ACB4", P="#1F2229", BD="#343843";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m16css","body,html{background:#15171C!important;color:#F4F4F2}.m16{font-family:Inter,sans-serif;background:#15171C;color:#F4F4F2}.m16 .bs{font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase}"
    +".m16 h2{margin:6px 0 16px;font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:46px;line-height:.9;text-transform:uppercase}.m16 .ey{font-size:12px;font-weight:700;letter-spacing:2px;color:#FF6A13}"
    +"@keyframes m16fx{from{background-position:0 0}to{background-position:-80px 0}}.m16 .fx{background-image:repeating-linear-gradient(90deg,#fff 0 40px,transparent 40px 80px);animation:m16fx 1s linear infinite}"
    +"@keyframes m16co{from{transform:translateX(-40px)}to{transform:translateX(480px)}}.m16 .co{animation:m16co 4s linear infinite}"
    +".m16 .ds{height:48px;border-radius:12px;border:2px solid #3A3E48;background:transparent;color:#F4F4F2;font-family:'Big Shoulders Display',sans-serif;font-weight:800;font-size:20px;cursor:pointer}.m16 .ds.on{background:#FF6A13;border-color:#FF6A13;color:#15171C}"
    +".m16 .rd{width:52px;height:52px;border-radius:50%;border:2px solid #F4F4F2;background:transparent;color:#F4F4F2;font-size:26px;cursor:pointer}"
    +".m16 .dy{height:64px;border-radius:12px;border:0;background:#1F2229;color:#F4F4F2;font-family:Inter,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0}.m16 .dy.on{background:#F4F4F2;color:#15171C}.m16 .dy i{width:8px;height:8px;border-radius:50%}"
    +".m16 .pq{display:flex;gap:14px;align-items:center;width:100%;text-align:left;padding:16px;border-radius:20px;border:2px solid #343843;background:#1F2229;color:#F4F4F2;font-family:Inter,sans-serif;cursor:pointer}.m16 .pq.on{background:#262A33;border-color:#FF6A13}"
    +"@media (prefers-reduced-motion:reduce){.m16 .fx,.m16 .co{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var DS=[{n:"5 km",km:5,p:1,mi:15,ma:60,t:30},{n:"10 km",km:10,p:1,mi:30,ma:120,t:60},{n:"21 km",km:21.0975,p:5,mi:60,ma:240,t:135},{n:"42 km",km:42.195,p:5,mi:120,ma:420,t:300}];
  var PT=["#6B6F79",O,"#5CC8FF"];
  var DY=[["SEG","Descanso","—","Recuperação. Caminhada leve, se quiser.",0],["TER","Intervalado","45 min","Aquecimento, tiros curtos com trote de recuperação e desaquecimento.",1],["QUA","Força","50 min","Pernas e quadril: agachamento, levantamento terra romeno, panturrilha e abdômen.",2],
    ["QUI","Rodagem leve","40 min","Corrida em ritmo confortável, em que dá para conversar.",1],["SEX","Força","40 min","Exercícios unilaterais, saltos leves e estabilidade de tornozelo.",2],["SÁB","Longão","60–90 min","O treino mais longo da semana, em ritmo leve.",1],["DOM","Descanso","—","Dia livre. Sono e descanso também contam.",0]];
  var h='<div class="pg m16">';
  /* CAPA */
  h+='<section style="position:relative;height:640px;overflow:hidden">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(.6) contrast(1.1)">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,23,28,.35) 0%,rgba(21,23,28,.2) 40%,#15171C 92%)"></div>'
    +'<header style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="bs" style="font-size:22px;letter-spacing:1px">'+e(p0.toUpperCase())+' <span style="color:'+O+'">RUN</span></div><div style="font-size:11.5px;font-weight:600">CREF '+e(d.cref)+'</div></header>'
    +'<div style="position:absolute;left:22px;right:22px;bottom:34px"><div style="display:inline-block;padding:6px 10px;background:'+O+';color:'+K+';font-size:12px;font-weight:700;letter-spacing:1px">TREINO PARA CORREDORES</div>'
    +'<h1 class="bs" style="margin:12px 0 0;font-size:80px;line-height:.85;letter-spacing:-1px">Corra mais<br>longe.<br><span style="color:'+O+'">Com método.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15px;line-height:1.55;color:#D2D3D6">Planilha de corrida e treino de força para corredores'+(d.cidade?', em '+e(d.cidade):'')+'. Do primeiro 5 km à meia maratona.</p></div></section>';
  h+='<div style="position:relative;height:34px;background:#2B2E36;overflow:hidden"><div class="fx" style="position:absolute;left:0;right:0;top:15px;height:4px;opacity:.6"></div>'+MP.ic('<path d="M13 4a1.5 1.5 0 1 0 0 .1M9 21l3-7 3 3v4M7 12l3-4 4 1 3 3"/>',O,30).replace('aria-hidden="true"','aria-hidden="true" class="co" style="position:absolute;top:2px"')+'</div>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><div class="ey">SOBRE</div><h2>Prazer, '+p1+'</h2><p style="margin:0;font-size:15px;line-height:1.65;color:#D2D3D6;white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* CALCULADORA */
  h+='<section style="padding:40px 22px 0"><div class="ey">CALCULADORA</div><h2>Qual pace você precisa?</h2><div role="group" aria-label="Distância" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">'
    +DS.map(function(x,i){ return '<button type="button" class="ds'+(i?'':' on')+'" data-m16k="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:20px;border-radius:22px;background:'+P+';border:1px solid '+BD+'"><div style="font-size:13px;color:'+G+'">Tempo que você quer fazer</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><button type="button" class="rd" data-m16t="-1" aria-label="Diminuir tempo">−</button><div id="m16tp" class="bs" style="font-size:56px;line-height:1;text-transform:none" aria-live="polite"></div><button type="button" class="rd" data-m16t="1" aria-label="Aumentar tempo">+</button></div>'
    +'<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-top:18px;padding-top:16px;border-top:1px solid '+BD+'"><div><div style="font-size:13px;color:'+G+'">Seu pace médio</div><div class="bs" style="font-size:52px;line-height:1;color:'+O+'"><span id="m16pc"></span><span style="font-size:20px;color:'+W+';text-transform:none"> /km</span></div></div><div style="text-align:right"><div style="font-size:13px;color:'+G+'">Velocidade</div><div class="bs" style="font-weight:800;font-size:30px;line-height:1;text-transform:none"><span id="m16kh"></span> km/h</div></div></div>'
    +'<div id="m16nv" style="margin-top:14px;font-size:13.5px;line-height:1.5;color:#D2D3D6"></div></div></section>';
  /* SEMANA */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Uma semana de exemplo</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque num dia.</p><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px">'
    +DY.map(function(x,i){ return '<button type="button" class="dy'+(i===1?' on':'')+'" data-m16y="'+i+'" aria-label="'+x[0]+': '+x[1]+'" aria-pressed="'+(i===1?'true':'false')+'"><span style="font-weight:700;font-size:12.5px">'+x[0]+'</span><i style="background:'+PT[x[4]]+'"></i></button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:18px 20px;border-radius:20px;background:'+W+';color:'+K+'"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><span id="m16yt" class="bs" style="font-size:30px"></span><span id="m16yd" style="font-size:13px;font-weight:700;color:#B84A0C"></span></div><p id="m16yx" style="margin:6px 0 0;font-size:14.5px;line-height:1.55"></p></div>'
    +'<div style="display:flex;gap:14px;margin-top:12px;font-size:12px;color:'+G+'">'+[["Corrida",O],["Força","#5CC8FF"],["Descanso","#6B6F79"]].map(function(x){ return '<span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+x[1]+'"></span> '+x[0]+'</span>'; }).join("")+'</div>'
    +'<p style="margin:10px 0 0;font-size:12px;color:'+G+'">Exemplo. A sua planilha é montada depois da avaliação.</p></section>';
  /* SERVIÇOS */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:'+P+';border:1px solid '+BD+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+O+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,K,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m16p="'+i+'" aria-pressed="false"><span class="bs" style="flex:0 0 44px;font-size:40px;line-height:1;color:'+O+'">'+("0"+(i+1)).slice(-2)+'</span><span style="flex:1;font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bs" style="font-weight:800;font-size:24px;white-space:nowrap;text-transform:none">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+O+';color:'+K+'"><p id="m16dt" style="margin:0;font-size:16px;line-height:1.45;font-weight:600"></p><div id="m16dn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" data-m16d="-1" aria-label="Depoimento anterior" style="width:44px;height:44px;border-radius:50%;border:2px solid '+K+';background:transparent;color:'+K+';font-size:18px;cursor:pointer">‹</button><button type="button" data-m16d="1" aria-label="Próximo depoimento" style="width:44px;height:44px;border-radius:50%;border:2px solid '+K+';background:'+K+';color:'+O+';font-size:18px;cursor:pointer">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="font-size:56px;line-height:.88;margin:0">Sua próxima prova começa <span style="color:'+O+'">aqui.</span></h2>'
    +'<a id="m16w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+O+';color:'+K+';font-weight:700;font-size:16px;text-decoration:none"><span id="m16we">Falar no WhatsApp</span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',K,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#8D9099">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8D9099")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ki=0, yi=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function tfmt(t){ var hh=Math.floor(t/60), mm=t%60; return hh>0? hh+"h"+String(mm).padStart(2,"0") : mm+" min"; }
  function calc(){ var x=DS[ki], t=x.t, sk=t*60/x.km, sr=Math.round(sk), pm=sk/60;
    $("m16tp").textContent=tfmt(t); $("m16pc").textContent=Math.floor(sr/60)+":"+String(sr%60).padStart(2,"0"); $("m16kh").textContent=(x.km/(t/60)).toFixed(1).replace(".",",");
    $("m16nv").textContent=pm>7?"Bom ritmo para começar: base com corrida leve e força.":pm>5.5?"Ritmo de quem já corre. Dá para evoluir com treinos de ritmo e intervalados.":"Ritmo forte. Aqui o detalhe faz diferença: planejamento e força bem feita."; cta(); }
  function dia(){ var x=DY[yi]; $("m16yt").textContent=x[1]; $("m16yd").textContent=x[2]; $("m16yx").textContent=x[3]; }
  function cta(){ var p=pi>=0?pl[pi]:null, x=DS[ki]; $("m16w").href=MP.waLink(d,"Olá! Vi sua página e quero treinar corrida. "+(p?"Plano: "+p.nome+". ":"")+"Meta: "+x.n+" em "+tfmt(x.t)+"."); $("m16we").textContent=p?"Quero o plano "+p.nome:"Falar no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m16dt").textContent="“"+x.texto+"”"; $("m16dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  calc(); dia(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m16k],[data-m16t],[data-m16y],[data-m16p],[data-m16d]"); if(!b) return;
    if(b.dataset.m16k!=null){ ki=+b.dataset.m16k; marca("m16k",b); calc(); return; }
    if(b.dataset.m16t!=null){ var x=DS[ki]; x.t=Math.min(x.ma,Math.max(x.mi,x.t+(+b.dataset.m16t)*x.p)); calc(); return; }
    if(b.dataset.m16y!=null){ yi=+b.dataset.m16y; marca("m16y",b); dia(); return; }
    if(b.dataset.m16d!=null){ di=(di+(+b.dataset.m16d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m16p; marca("m16p",b); cta(); });
};
