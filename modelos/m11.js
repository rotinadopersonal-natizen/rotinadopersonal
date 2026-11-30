/* Modelo 11 · Feminino Rosé */
MP.M[11]=function(d){ var e=MP.esc, nome=e(d.nome), V="#6B1E33", R="#C0566B", C="#F3D3D0", T="#6E4651";
  var p1=e(String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"");
  MP.fonte("https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=DM+Sans:wght@400;500;700&display=swap");
  MP.css("m11css","body,html{background:#FBEFEC!important;color:#3B1420}.m11{font-family:'DM Sans',sans-serif;background:#FBEFEC;color:#3B1420}.m11 .fr{font-family:Fraunces,serif}"
    +"@keyframes m11fl{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-8px) rotate(4deg)}}.m11 .fl{animation:m11fl 5s ease-in-out infinite}"
    +"@keyframes m11sg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.m11 .surge{animation:m11sg .35s ease-out both}"
    +".m11 .ch{min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid "+V+";background:transparent;color:"+V+";font-family:'DM Sans',sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m11 .ch.on{background:"+V+";color:#FBEFEC}"
    +".m11 .pq{display:block;width:100%;text-align:left;padding:18px 20px;border-radius:22px;border:2px solid #E8C4C2;background:transparent;color:#3B1420;font-family:'DM Sans',sans-serif;cursor:pointer}.m11 .pq.on{background:#fff;border-color:"+R+"}"
    +".m11 h2{margin:0;font-family:Fraunces,serif;font-weight:400;font-size:34px;line-height:1.05}"
    +"@media (prefers-reduced-motion:reduce){.m11 .fl,.m11 .surge{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var OB=[["Ganhar força","Força para o dia a dia","Exercícios básicos bem ensinados, com carga que sobe aos poucos. Você sente a diferença ao carregar compras, filhos e malas."],
    ["Definir","Definição com constância","Treino de força como base. A alimentação fica com a sua nutricionista."],
    ["Postura","Menos desconforto, mais postura","Mobilidade e fortalecimento de costas, quadril e abdômen, com progressão segura."],
    ["Pós-gestação","Volta com cuidado","Começamos só com a liberação do seu médico, respeitando cada fase da recuperação."],
    ["Começar do zero","Primeiro passo","Você aprende os movimentos com calma. Nada de treino pesado no primeiro dia."]];
  var h='<div class="pg m11">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="fr" style="font-weight:600;font-size:19px;color:'+V+'">'+p1+'</div><a href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="padding:10px 16px;border-radius:999px;background:'+V+';color:#FBEFEC;font-size:13px;font-weight:700;text-decoration:none">Agendar</a></header>';
  /* CAPA */
  h+='<section style="padding:8px 22px 0"><div style="display:inline-block;padding:6px 12px;border-radius:999px;background:'+C+';color:'+V+';font-size:12px;font-weight:700;letter-spacing:.5px">Treino pensado para mulheres</div>'
    +'<h1 class="fr" style="margin:14px 0 0;font-weight:400;font-size:50px;line-height:1;letter-spacing:-1px">Forte do <em style="color:'+R+'">seu jeito</em>, no seu tempo.</h1>'
    +'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.6;color:'+T+'">Treino de força com acompanhamento próximo, respeitando a sua rotina e os seus objetivos'+(d.cidade?', em '+e(d.cidade):'')+'.</p>'
    +(d.foto?'<div style="position:relative;margin:26px auto 0;width:min(330px,100%);height:420px"><div style="position:absolute;inset:0;border-radius:165px 165px 32px 32px;background:#E8A9B0"></div><div style="position:absolute;inset:10px;border-radius:155px 155px 24px 24px;overflow:hidden"><img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"></div>'
      +'<svg class="fl" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" style="position:absolute;right:-6px;top:30px"><circle cx="32" cy="32" r="30" fill="'+V+'"></circle><path d="M32 46s-14-8.5-14-18a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 9.5-14 18-14 18z" fill="'+C+'"></path></svg>'
      +'<div style="position:absolute;left:-4px;bottom:26px;max-width:260px;padding:12px 16px;border-radius:18px;background:#fff;box-shadow:0 10px 30px rgba(107,30,51,.15)"><div class="fr" style="font-weight:600;font-size:20px;color:'+V+'">'+nome+'</div><div style="font-size:12px;color:'+T+'">Personal Trainer · CREF '+e(d.cref)+'</div></div></div>':'')
    +'</section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2>Prazer, '+p1+'</h2><p style="margin:12px 0 0;font-size:15px;line-height:1.65;color:#5A3440;white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* OBJETIVO */
  h+='<section style="padding:44px 22px 0"><h2>Qual é o seu objetivo?</h2><p style="margin:8px 0 16px;font-size:14px;color:'+T+'">Toque em um para ver como eu trabalho.</p><div style="display:flex;flex-wrap:wrap;gap:8px">'
    +OB.map(function(o,i){ return '<button type="button" class="ch'+(i?'':' on')+'" data-m11o="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+o[0]+'</button>'; }).join("")+'</div>'
    +'<div id="m11ob" class="surge" style="margin-top:16px;padding:22px;border-radius:24px;background:#fff"></div></section>';
  /* COMO É TREINAR */
  var cx=[["Avaliação sem julgamento","Conversa, histórico e testes de movimento.",C,"#3B1420",V],["Treino de força de verdade","Carga que evolui aos poucos, com técnica.","#fff","#3B1420",V],["Ajuste à sua semana","Dias de pouca energia têm plano B.","#fff","#3B1420",V],["Evolução acompanhada","Medidas e cargas registradas.",V,"#FBEFEC",C]];
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:16px">Como é treinar comigo</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">'
    +cx.map(function(x,i){ return '<div style="padding:18px;border-radius:22px;background:'+x[2]+';color:'+x[3]+'"><div class="fr" style="font-size:30px;color:'+x[4]+'">0'+(i+1)+'</div><div style="margin-top:6px;font-weight:700;font-size:14.5px">'+x[0]+'</div><div style="margin-top:4px;font-size:13px;line-height:1.45;color:'+(i===3?C:T)+'">'+x[1]+'</div></div>'; }).join("")+'</div></section>';
  /* SERVIÇOS */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:16px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px 18px;border-radius:22px;background:#fff"><div style="flex:0 0 46px;height:46px;border-radius:50%;background:'+C+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,V,22)+'</div><div><div style="font-weight:700;font-size:15px">'+x.nome+'</div><div style="margin-top:2px;font-size:13px;line-height:1.45;color:'+T+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><p style="margin:8px 0 14px;font-size:14px;color:'+T+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m11p="'+i+'" aria-pressed="false"><span style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><span class="fr" style="font-weight:600;font-size:22px">'+e(x.nome)+'</span>'+(x.preco?'<span class="fr" style="font-weight:600;font-size:22px;color:'+V+';white-space:nowrap">'+e(x.preco)+'</span>':'')+'</span></button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 0 0"><h2 style="margin:0 22px 14px">Quem treina conta</h2><div style="display:flex;gap:12px;overflow-x:auto;padding:0 22px 8px;scroll-snap-type:x mandatory">'
    +dp.map(function(x,i){ return '<div style="flex:0 0 '+(dp.length>1?'270px':'100%')+';scroll-snap-align:start;padding:20px;border-radius:24px;background:'+(i%2?C:'#fff')+'"><p class="fr" style="margin:0;font-style:italic;font-size:18px;line-height:1.4">“'+e(x.texto)+'”</p><div style="margin-top:12px;font-size:12.5px;font-weight:700;color:'+(i%2?V:R)+'">'+e(x.nome||"Aluna")+'</div></div>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="margin:40px 22px 0;padding:30px 24px;border-radius:30px;background:'+V+';color:#FBEFEC;text-align:center"><h2 style="font-size:36px">Bora treinar <em style="color:'+C+'">comigo?</em></h2>'
    +'<p id="m11r" style="margin:10px 0 20px;font-size:14.5px;line-height:1.5;color:'+C+'">Me conte o seu objetivo pelo WhatsApp.</p>'
    +'<a id="m11w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:56px;padding:0 16px;border-radius:999px;background:#FBEFEC;color:'+V+';font-weight:700;font-size:16px;text-decoration:none">Quero agendar pelo WhatsApp</a></section>';
  h+='<footer style="padding:26px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#8A5E69">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8A5E69")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var oi=0, pi=-1, B=document.getElementById("m11ob");
  function att(){ var o=OB[oi]; B.innerHTML='<div class="fr" style="font-weight:600;font-size:22px;color:'+V+'">'+o[1]+'</div><p style="margin:8px 0 0;font-size:14.5px;line-height:1.6;color:#5A3440">'+o[2]+'</p>'; B.style.animation="none"; void B.offsetWidth; B.style.animation="";
    var p=pi>=0?pl[pi]:null, txt="Olá! Vi sua página e quero agendar. "+(p?"Plano: "+p.nome+". ":"")+"Objetivo: "+o[0]+".";
    document.getElementById("m11w").href=MP.waLink(d,txt); document.getElementById("m11r").textContent=p?"Plano escolhido: "+p.nome+" · "+o[0]:"Objetivo: "+o[0]; }
  att();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m11o],[data-m11p]"); if(!b) return;
    if(b.dataset.m11o!=null){ oi=+b.dataset.m11o; [].forEach.call(MP.app.querySelectorAll("[data-m11o]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
    else { pi=+b.dataset.m11p; [].forEach.call(MP.app.querySelectorAll("[data-m11p]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
    att(); });
};
