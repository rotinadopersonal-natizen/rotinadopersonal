/* Modelo 08 · Divertido Roxo */
MP.M[8]=function(d){ var e=MP.esc, L="#FF9F1C", R="#7C3AED", wa=MP.waLink(d,MP.oi), nome=e(d.nome);
  var p1=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||"";
  MP.fonte("https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@500;700;800;900&display=swap");
  MP.css("m08css","body,html{background:#1B0B3A!important;color:#FFF6EC}.m8{font-family:Nunito,sans-serif}.m8 .li{font-family:'Lilita One',sans-serif;font-weight:400}"
    +"@keyframes m8bal{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@keyframes m8bol{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes m8est{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.25) rotate(20deg)}}"
    +".m8 .balanca{animation:m8bal 3s ease-in-out infinite;transform-origin:50% 100%}.m8 .bolha{animation:m8bol .35s ease-out both}.m8 .estrela{animation:m8est 2.2s ease-in-out infinite}"
    +".m8 .nv8{padding:14px 4px;border-radius:16px;border:3px solid #4C2A8C;background:transparent;color:#FFF6EC;font-family:Nunito,sans-serif;font-weight:900;font-size:14px;cursor:pointer}.m8 .nv8.on{background:#FFF6EC;color:#1B0B3A;border-color:"+L+";box-shadow:4px 4px 0 "+L+"}"
    +".m8 .pl8{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;padding:18px;border-radius:22px;border:3px solid #4C2A8C;background:#2A1257;color:#FFF6EC;font-family:Nunito,sans-serif;cursor:pointer}.m8 .pl8.on{background:"+L+";color:#1B0B3A;border-color:#FFF6EC;box-shadow:5px 5px 0 "+R+"}"
    +".m8 .cd{padding:18px;border-radius:22px;background:#2A1257;border:3px solid #4C2A8C}.m8 .h8{margin:0 0 14px;font-size:34px;line-height:1}"
    +".m8 .go{display:flex;align-items:center;justify-content:center;height:56px;border-radius:18px;background:"+L+";color:#1B0B3A;font-family:'Lilita One',sans-serif;font-size:22px;text-decoration:none;box-shadow:4px 4px 0 "+R+"}"
    +"@media (prefers-reduced-motion:reduce){.m8 .balanca,.m8 .bolha,.m8 .estrela{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d), NI=["Iniciante","Intermediário","Avançado"];
  var est=function(t,c,pos){ return '<svg class="estrela" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="'+c+'" aria-hidden="true" style="position:absolute;'+pos+'"><path d="M12 2l2.6 6.9L22 9.3l-5.6 4.8L18 22l-6-3.8L6 22l1.6-7.9L2 9.3l7.4-.4z"></path></svg>'; };
  var h='<div class="pg m8">';
  /* CAPA */
  h+='<section style="position:relative;padding:30px 22px 0;background:radial-gradient(80% 50% at 50% 60%,#5B21B6 0%,#1B0B3A 70%);text-align:center">'
    +'<div style="display:inline-block;padding:6px 14px;border-radius:999px;background:'+L+';color:#1B0B3A;font-weight:900;font-size:12px;letter-spacing:1px">PERSONAL TRAINER · CREF '+e(d.cref)+'</div>'
    +'<h1 class="li" style="margin:14px 0 0;font-size:56px;line-height:.95;text-shadow:4px 4px 0 '+R+'">Bora treinar<br><span style="color:'+L+'">comigo?</span></h1>'
    +est(34,L,"left:26px;top:130px")+est(24,"#C4B5FD","right:34px;top:196px")
    +'<div style="position:relative;margin:40px auto 0;width:280px;height:280px"><div style="position:absolute;inset:0;border-radius:50%;background:'+L+';border:6px solid #FFF6EC;box-shadow:0 0 0 6px '+R+';overflow:hidden">'
    +(d.foto?'<img class="balanca" src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'<div class="li" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:120px;color:#1B0B3A">'+e(MP.letra(d.nome))+'</div>')+'</div>'
    +'<div class="bolha" id="m8f" style="position:absolute;left:-12px;top:-26px;max-width:190px;padding:12px 14px;border-radius:18px 18px 18px 4px;background:#FFF6EC;color:#1B0B3A;font-weight:800;font-size:14px;line-height:1.3;text-align:left;box-shadow:4px 4px 0 '+R+'"></div></div>'
    +'<p style="margin:22px 0 0;padding-bottom:30px;font-size:15px;line-height:1.5;color:#DCCFFF">'+nome+(d.cidade?' · '+e(d.cidade):'')+'</p></section>';
  /* NÍVEL */
  h+='<section style="padding:30px 22px"><h2 class="li h8" style="margin-bottom:0">Qual é o seu nível?</h2><p style="margin:6px 0 14px;font-size:14px;color:#C4B5FD">Toque e me conte. A mensagem vai pronta para o WhatsApp.</p>'
    +'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'+NI.map(function(x,i){ return '<button type="button" class="nv8" data-m8n="'+i+'">'+x+'</button>'; }).join("")+'</div>'
    +'<a class="go" id="m8n" href="#" target="_blank" rel="noopener" style="display:none;margin-top:14px;font-size:19px"></a></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:10px 22px 30px"><h2 class="li h8">Quem sou eu</h2><div class="cd"><p style="margin:0;font-size:14.5px;line-height:1.6;font-weight:700;color:#EDE4FF;white-space:pre-line">'+e(d.sobre)+'</p></div></section>';
  /* COMO ATENDO */
  if(sv.length) h+='<section style="padding:10px 22px 30px"><h2 class="li h8">Como eu atendo</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">'+sv.map(function(x,i){ return '<div class="cd" style="padding:16px;transform:rotate('+(i%2?'1':'-1')+'deg)">'+MP.ic(x.ic,L,30)+'<div class="li" style="font-size:19px;line-height:1.05;margin-top:8px">'+x.nome+'</div><div style="font-size:12.5px;font-weight:700;color:#C4B5FD;margin-top:4px">'+x.txt+'</div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:10px 22px 30px"><h2 class="li h8">Planos</h2><div style="display:flex;flex-direction:column;gap:12px">'+pl.map(function(x,i){ return '<button type="button" class="pl8'+(i?'':' on')+'" data-m8p="'+i+'"><span class="li" style="font-size:26px;line-height:1">'+e(x.nome)+'</span>'+(x.preco?'<span class="li" style="font-size:28px;line-height:1;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div>'
    +'<a class="go" id="m8p" href="#" target="_blank" rel="noopener" style="margin-top:16px"></a></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:10px 22px 30px"><h2 class="li h8">Quem já treina</h2><div style="display:flex;flex-direction:column;gap:12px">'+dp.map(function(x,i){ return '<div class="cd" style="border-radius:22px 22px 22px 6px;'+(i%2?'background:#FFF6EC;color:#1B0B3A;border-color:'+L:'')+'"><p style="margin:0 0 8px;font-size:14.5px;line-height:1.5;font-weight:700">"'+e(x.texto)+'"</p><div class="li" style="font-size:16px;color:'+(i%2?R:L)+'">'+e(x.nome||"Aluno")+'</div></div>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="margin:0 22px;padding:26px 20px;border-radius:24px;text-align:center;background:#2A1257;border:3px solid '+L+';box-shadow:5px 5px 0 '+R+'"><h2 class="li" style="margin:0;font-size:32px;line-height:1">Bora começar?</h2><p style="margin:8px 0 16px;font-size:14.5px;font-weight:700;color:#DCCFFF">Me chama no WhatsApp e a gente monta o seu plano.</p>'
    +'<a href="'+wa+'" target="_blank" rel="noopener" class="bt" style="background:#25D366;color:#06180C;font-weight:900;font-size:16px;border-radius:18px">'+MP.WA+'Falar no WhatsApp</a></section>';
  h+='<footer style="padding:26px 22px 110px;text-align:center;font-size:12px;color:#A08BD6;line-height:1.7">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#A08BD6")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var F=document.getElementById("m8f"), sp=0;
  F.textContent="Oi! Eu sou "+(p1||"seu personal")+". Me diz seu nível que eu te ajudo a começar!";
  function plano(){ var b=document.getElementById("m8p"); if(!b) return; b.textContent="Quero o "+pl[sp].nome; b.href=MP.waLink(d,"Olá! Tenho interesse no plano "+pl[sp].nome+"."); }
  plano();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m8n],[data-m8p]"); if(!b) return;
    if(b.dataset.m8n!=null){ var i=+b.dataset.m8n, n=NI[i].toLowerCase(); [].forEach.call(MP.app.querySelectorAll("[data-m8n]"),function(x){ x.classList.toggle("on",x===b); });
      F.textContent="Show! Pra quem é "+n+", eu monto o treino do jeito certo. Me chama!"; F.style.animation="none"; void F.offsetWidth; F.style.animation="";
      var a=document.getElementById("m8n"); a.style.display="flex"; a.textContent="Sou "+n+" · falar no WhatsApp"; a.href=MP.waLink(d,"Olá! Sou "+n+" e quero começar a treinar com você."); return; }
    sp=+b.dataset.m8p; [].forEach.call(MP.app.querySelectorAll("[data-m8p]"),function(x){ x.classList.toggle("on",x===b); }); plano(); });
};
