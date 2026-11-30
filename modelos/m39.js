/* Modelo 39 · Beach Tennis e Tênis */
MP.M[39]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#F6EBD6", TX="#123047", A="#005F8F", R="#E2553D", Y="#E9F542", SF="#EADBBE", M="#3C5568";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Outfit:wght@500;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m39css","body,html{background:#F6EBD6!important;color:#123047}.m39{font-family:Inter,sans-serif;background:#F6EBD6;color:#123047;min-height:100vh;overflow:hidden}"
    +".m39 .ot{font-family:Outfit,sans-serif}.m39 .ey{font-size:12px;font-weight:800;letter-spacing:2px;color:#E2553D}.m39 h2{margin:6px 0 0;font-family:Outfit,sans-serif;font-weight:900;font-size:30px;line-height:1.1}"
    +".m39 .es{min-height:48px;border:0;border-radius:99px;background:transparent;color:#123047;font-family:Outfit,sans-serif;font-weight:800;font-size:16px;cursor:pointer}.m39 .es.on{background:#005F8F;color:#FFFFFF}"
    +".m39 .dr{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:8px 16px;border-radius:16px;border:2px solid #EADBBE;background:#FBF4E6;color:#123047;font-family:Inter,sans-serif;font-size:14px;font-weight:700;text-align:left;cursor:pointer}.m39 .dr i{flex:0 0 14px;height:14px;border-radius:99px;background:#D9C7A4}.m39 .dr.on{border-color:#E2553D;background:#FFFFFF}.m39 .dr.on i{background:#E2553D}"
    +".m39 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px;border-radius:20px;border:2px solid #EADBBE;background:#FFFFFF;color:#123047;font-family:Inter,sans-serif;cursor:pointer}.m39 .pq.on{border-color:#005F8F}"
    +".m39 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var ES=[{n:"Beach tennis",t:"Na areia",x:"A areia cobra perna e fôlego. O treino deixa você mais rápido para chegar na bola e firme para os saltos.",g:["Agilidade na areia","Salto e aterrissagem","Ombro para o smash","Fôlego de torneio"]},
    {n:"Tênis",t:"Na quadra",x:"Mudanças de direção, golpes repetidos e jogos longos. O treino prepara o corpo para aguentar e acelerar.",g:["Troca de direção","Rotação do tronco","Ombro e cotovelo","Resistência de set"]}];
  var DR=[["Canso rápido no jogo","Treino intervalado curto, no ritmo dos pontos, para o fôlego durar até o fim."],["Chego atrasado na bola","Trabalho de agilidade e primeiro passo, com força de perna para sair rápido."],
    ["Ombro ou cotovelo incomodam","Força de ombro, costas e antebraço para aguentar os golpes. Se a dor for forte, junto com seu fisioterapeuta."],["Falta força no golpe","Treino de rotação e potência do tronco, de onde vem a força da raquetada."]];
  var h='<div class="pg m39">';
  /* TOPO */
  h+='<section style="position:relative;padding:18px 20px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px;color:'+A+'"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<div style="position:relative;margin-top:16px;height:440px;border-radius:200px 200px 24px 24px;overflow:hidden;background:'+A+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(18,48,71,.8) 100%)"></div>'
    +'<div aria-hidden="true" style="position:absolute;left:0;right:0;bottom:58px;height:3px;background:#FFFFFF;opacity:.85"></div><div aria-hidden="true" style="position:absolute;left:50%;bottom:0;width:3px;height:58px;background:#FFFFFF;opacity:.85"></div>'
    +'<div aria-hidden="true" style="position:absolute;right:22px;top:40px;width:58px;height:58px;border-radius:99px;background:'+Y+';box-shadow:inset -6px -6px 0 rgba(0,0,0,.12)"></div></div>'
    +'<h1 class="ot" style="margin:20px 0 0;font-weight:900;font-size:min(50px,12.8vw);line-height:.95;letter-spacing:-1px">Jogue melhor.<br><span style="color:'+R+'">Jogue mais.</span></h1>'
    +'<p style="margin:12px 0 0;font-size:15px;line-height:1.55;color:'+M+'">Preparação física para beach tennis e tênis: pernas rápidas, ombro forte e fôlego até o último game.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 20px 0"><div class="ey">SEU PREPARADOR</div><h2 style="margin-bottom:10px">Prazer, <span style="color:'+A+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* ESPORTE */
  h+='<section style="padding:40px 20px 0"><div role="group" aria-label="Esporte" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:6px;border-radius:99px;background:'+SF+'">'
    +ES.map(function(x,i){ return '<button type="button" class="es'+(i?'':' on')+'" data-m39s="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:16px;padding:22px;border-radius:24px;background:'+A+';color:#FFFFFF"><div class="ot" id="m39st" style="font-weight:800;font-size:24px"></div><p id="m39sx" style="margin:8px 0 0;font-size:14px;line-height:1.55;color:#D3E6F0"></p><div id="m39sg" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px" aria-live="polite"></div></div></section>';
  /* NA QUADRA */
  h+='<section style="padding:44px 20px 0"><div class="ey">NA QUADRA</div><h2>O que mais te atrapalha?</h2><div role="group" aria-label="Dificuldades" style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'
    +DR.map(function(x,i){ return '<button type="button" class="dr'+(i?'':' on')+'" data-m39r="'+i+'" aria-pressed="'+(i?'false':'true')+'"><i></i>'+x[0]+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:18px;border-radius:18px;background:#FFFFFF"><div style="font-size:12px;font-weight:800;letter-spacing:1px;color:'+A+'">NO SEU TREINO</div><p id="m39rx" style="margin:6px 0 0;font-size:15px;line-height:1.5;font-weight:600" aria-live="polite"></p></div></section>';
  /* PLACAR */
  h+='<section style="padding:44px 20px 0"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:20px;overflow:hidden;background:'+TX+';color:#FFFFFF;text-align:center">'
    +[["2x","por semana"],["50'","por sessão"],["8","semanas por ciclo"]].map(function(x,i){ return '<div style="padding:18px 6px;'+(i===1?'border-left:1px solid #2C4A61;border-right:1px solid #2C4A61':'')+'"><div class="ot" style="font-weight:900;font-size:30px;color:'+Y+'">'+x[0]+'</div><div style="font-size:12px;color:#C5D3DD">'+x[1]+'</div></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin:0 0 14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#FFFFFF"><div style="flex:0 0 44px;height:44px;border-radius:50%;background:'+BG+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:22px;border-radius:24px;background:'+R+';color:#FFFFFF"><p id="m39tt" class="ot" style="margin:0;font-weight:700;font-size:20px;line-height:1.35"></p><div id="m39tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m39d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m39d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+R+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin:0 0 14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m39p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="ot" style="font-weight:900;font-size:22px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m39w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;border-radius:99px;background:'+A+';color:#FFFFFF;font-weight:800;font-size:16px;text-align:center;text-decoration:none"><span id="m39we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",20)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:#5E6E78">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#5E6E78")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var si=0, ri=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function esp(){ var x=ES[si]; $("m39st").textContent=x.t; $("m39sx").textContent=x.x; $("m39sg").innerHTML=x.g.map(function(t){ return '<span style="padding:7px 12px;border-radius:99px;background:rgba(255,255,255,.14);font-size:13px;font-weight:600">'+t+'</span>'; }).join(""); cta(); }
  function dor(){ $("m39rx").textContent=DR[ri][1]; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m39w").href=MP.waLink(d,"Olá! Vi sua página. Jogo "+ES[si].n.toLowerCase()+" e quero melhorar meu preparo."+(p?" Plano: "+p.nome+".":"")); $("m39we").textContent=p?"Quero o plano "+p.nome:"Quero entrar em quadra melhor"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m39tt").textContent="“"+x.texto+"”"; $("m39tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  esp(); dor(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m39s],[data-m39r],[data-m39p],[data-m39d]"); if(!b) return;
    if(b.dataset.m39s!=null){ si=+b.dataset.m39s; marca("m39s",b); esp(); return; }
    if(b.dataset.m39r!=null){ ri=+b.dataset.m39r; marca("m39r",b); dor(); return; }
    if(b.dataset.m39d!=null){ di=(di+(+b.dataset.m39d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m39p; marca("m39p",b); cta(); });
};
