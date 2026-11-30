/* Modelo 15 · Letras 3D */
MP.M[15]=function(d){ var e=MP.esc, nome=e(d.nome), K="#2A1E5C", O="#FF5D3B", T="#3BD1C6", Y="#FFC53D";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Bungee&family=Outfit:wght@400;500;700&display=swap");
  MP.css("m15css","body,html{background:#FFF1E0!important;color:#2A1E5C}.m15{font-family:Outfit,sans-serif;background:#FFF1E0;color:#2A1E5C}.m15 .bu{font-family:Bungee,cursive;font-weight:400}"
    +".m15 .cx{border:3px solid #2A1E5C;border-radius:24px;background:#fff}"
    +".m15 .gb{width:48px;height:48px;border-radius:14px;border:3px solid #2A1E5C;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}"
    +".m15 .pq{display:block;width:100%;text-align:left;padding:20px;color:#2A1E5C;font-family:Outfit,sans-serif;cursor:pointer;transition:transform .15s}"
    +".m15 .b3{transition:transform .12s,box-shadow .12s}.m15 .b3:active{transform:translate(6px,6px);box-shadow:0 0 0 #2A1E5C!important}"
    +"@keyframes m15bo{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-10px) rotate(-1deg)}}.m15 .boia{animation:m15bo 4s ease-in-out infinite}"
    +"@media (prefers-reduced-motion:reduce){.m15 .boia{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var PS=[["Avaliação","Objetivo, rotina e testes de movimento.",O],["Plano sob medida","Treino que cabe na sua semana.",T],["Evolução","Cargas e medidas acompanhadas de perto.",Y]];
  var h='<div class="pg m15">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="bu" data-s="3" style="font-size:17px;color:'+O+'">'+e(p0.toUpperCase())+'</div><div style="font-size:12px;font-weight:500">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:10px 22px 0"><h1 class="bu" data-s="10" style="margin:0;font-size:56px;line-height:1.04;color:'+O+'">TREINA<br><span style="color:'+T+'">DIREITO</span><br>COM MÉTODO</h1>'
    +'<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:26px"><span style="font-size:13px;font-weight:700">Girar o 3D</span>'
    +'<button type="button" class="gb" data-m15g="-45" aria-label="Girar sombra para a esquerda">'+MP.ic('<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/>',K,20)+'</button>'
    +'<button type="button" class="gb" data-m15g="45" aria-label="Girar sombra para a direita">'+MP.ic('<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>',K,20)+'</button>'
    +'<button type="button" class="gb" data-m15v="1" style="width:auto;padding:0 14px;background:'+T+';color:'+K+';font-family:Outfit,sans-serif;font-weight:700;font-size:13px">Volume:&nbsp;<span id="m15vt">médio</span></button></div>'
    +(d.foto?'<div class="boia" data-c="14" style="margin:34px auto 0;width:min(300px,100%);height:360px;border:4px solid '+K+';border-radius:30px;overflow:hidden"><img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"></div>':'')
    +'<p style="margin:34px 0 0;font-size:17px;line-height:1.55;font-weight:500">'+nome+' · Personal Trainer'+(d.cidade?' em '+e(d.cidade):'')+'. Treino com método, do seu jeito.</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2 class="bu" data-s="5" style="margin:0 0 16px;font-size:34px;line-height:1.05">SOBRE MIM</h2><div class="cx" data-c="7" style="padding:20px"><p style="margin:0;font-size:16px;line-height:1.6;white-space:pre-line">'+e(d.sobre)+'</p></div></section>';
  /* COMO FUNCIONA */
  h+='<section style="padding:40px 22px 0"><h2 class="bu" data-s="5" style="margin:0 0 18px;font-size:34px;line-height:1.05">COMO FUNCIONA</h2><div style="display:flex;flex-direction:column;gap:16px">'
    +PS.map(function(p,i){ return '<div class="cx" data-c="7" style="display:flex;gap:16px;align-items:center;padding:18px"><div class="bu" data-s="6" style="flex:0 0 74px;font-size:58px;line-height:1;color:'+p[2]+'">'+(i+1)+'</div><div><div style="font-weight:700;font-size:18px">'+p[0]+'</div><div style="margin-top:3px;font-size:14px;line-height:1.45">'+p[1]+'</div></div></div>'; }).join("")+'</div></section>';
  /* SERVIÇOS */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 class="bu" data-s="6" style="margin:0 0 18px;font-size:34px;line-height:1.05;color:'+T+'">COMO EU ATENDO</h2><div style="display:flex;flex-direction:column;gap:16px">'
    +sv.map(function(x,i){ return '<div class="cx" data-c="7" style="display:flex;gap:14px;align-items:center;padding:16px"><div style="flex:0 0 50px;height:50px;border-radius:16px;border:3px solid '+K+';background:'+[O,T,Y][i%3]+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,K,24)+'</div><div><div style="font-weight:700;font-size:17px">'+x.nome+'</div><div style="margin-top:2px;font-size:14px;line-height:1.45">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 class="bu" data-s="6" style="margin:0 0 6px;font-size:34px;line-height:1.05;color:'+O+'">PLANOS</h2><p style="margin:0 0 16px;font-size:14px">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:16px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq cx" data-m15p="'+i+'" aria-pressed="false" style="background:'+(i===1?Y:'#fff')+'"><span style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span style="font-weight:700;font-size:19px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bu" data-s="3" style="font-size:26px;color:#fff;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</span></button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 22px 0"><div style="padding:24px;border:3px solid '+K+';border-radius:28px;background:'+K+';color:#FFF1E0"><div class="bu" style="font-size:60px;line-height:.6;height:34px;color:'+T+'">“</div><p id="m15t" style="margin:0;font-size:19px;line-height:1.45;font-weight:500"></p><div id="m15n" style="margin-top:14px;font-size:13.5px;font-weight:700;color:'+T+'"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" data-m15d="-1" aria-label="Depoimento anterior" style="width:46px;height:46px;border-radius:14px;border:3px solid '+T+';background:transparent;color:'+T+';font-size:20px;cursor:pointer">‹</button><button type="button" data-m15d="1" aria-label="Próximo depoimento" style="width:46px;height:46px;border-radius:14px;border:3px solid '+T+';background:'+T+';color:'+K+';font-size:20px;cursor:pointer">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:50px 22px 0;text-align:center"><h2 class="bu" data-s="10" style="margin:0;font-size:44px;line-height:1.05;color:'+T+'">BORA?</h2><p id="m15r" style="margin:18px 0 22px;font-size:16px">Me chame e a gente conversa.</p>'
    +'<a id="m15w" class="b3 bu" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:62px;padding:0 12px;border:3px solid '+K+';border-radius:20px;background:'+O+';color:#fff;font-size:20px;text-decoration:none;box-shadow:6px 6px 0 '+K+'">CHAMAR NO WHATSAPP</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12.5px;line-height:1.7">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(K)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ang=45, vol=1, pi=-1, di=0;
  function som(){ var r=ang*Math.PI/180, dx=Math.cos(r), dy=Math.sin(r), mu=[.6,1,1.5][vol];
    [].forEach.call(MP.app.querySelectorAll("[data-s]"),function(x){ var t=Math.max(1,Math.round(+x.dataset.s*mu)), o=[]; for(var i=1;i<=t;i++) o.push(Math.round(dx*i)+"px "+Math.round(dy*i)+"px 0 "+K); o.push(Math.round(dx*(t+6))+"px "+Math.round(dy*(t+6))+"px 12px rgba(42,30,92,.25)"); x.style.textShadow=o.join(","); });
    [].forEach.call(MP.app.querySelectorAll("[data-c]"),function(x){ var n=+x.dataset.c*(x.classList.contains("on")?1.4:1); x.style.boxShadow=Math.round(dx*n*mu)+"px "+Math.round(dy*n*mu)+"px 0 "+K; x.style.transform=x.classList.contains("on")?"translate("+Math.round(-dx*3)+"px,"+Math.round(-dy*3)+"px)":""; });
    document.getElementById("m15vt").textContent=["baixo","médio","alto"][vol]; }
  [].forEach.call(MP.app.querySelectorAll("[data-m15p]"),function(x){ x.setAttribute("data-c","5"); });
  function dep(){ if(!dp.length) return; var x=dp[di]; document.getElementById("m15t").textContent=x.texto; document.getElementById("m15n").textContent=x.nome||"Aluno"; }
  som(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m15g],[data-m15v],[data-m15p],[data-m15d]"); if(!b) return;
    if(b.dataset.m15g!=null){ ang=(ang+(+b.dataset.m15g)+360)%360; som(); return; }
    if(b.dataset.m15v!=null){ vol=(vol+1)%3; som(); return; }
    if(b.dataset.m15d!=null){ di=(di+(+b.dataset.m15d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m15p; var p=pl[pi];
    [].forEach.call(MP.app.querySelectorAll("[data-m15p]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); x.style.background=on?T:(+x.dataset.m15p===1?Y:"#fff"); });
    document.getElementById("m15w").href=MP.waLink(d,"Olá! Vi sua página e tenho interesse no plano "+p.nome+"."); document.getElementById("m15r").innerHTML="Plano escolhido: <strong>"+e(p.nome)+"</strong>"; som(); });
};
