/* Modelo 28 · Anos 80 */
MP.M[28]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#1A0633", TX="#F7EFFF", RS="#FF2E97", CI="#2DE2E6", AM="#FFB300", T="#C9B8E6", G="#B9A6D9", C1="#24094A", C2="#3B1666";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Monoton&family=Audiowide&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m28css","body,html{background:#1A0633!important;color:#F7EFFF}.m28{font-family:Inter,sans-serif;background:#1A0633;color:#F7EFFF;min-height:100vh;overflow:hidden}"
    +".m28 .au{font-family:Audiowide,sans-serif;font-weight:400}.m28 .mn{font-family:Monoton,sans-serif;font-weight:400}.m28 h2{margin:0 0 6px;font-family:Audiowide,sans-serif;font-weight:400;font-size:30px;line-height:1.1}"
    +".m28 .rs{color:#FF2E97;text-shadow:0 0 8px rgba(255,46,151,.85),0 0 26px rgba(255,46,151,.5)}.m28 .ci{color:#2DE2E6;text-shadow:0 0 8px rgba(45,226,230,.85),0 0 26px rgba(45,226,230,.45)}"
    +"@keyframes m28c{from{background-position:0 0}to{background-position:0 40px}}.m28 .ch{background-image:linear-gradient(#2DE2E6 2px,transparent 2px),linear-gradient(90deg,#2DE2E6 2px,transparent 2px);background-size:40px 40px;animation:m28c 1.2s linear infinite;transform:perspective(220px) rotateX(62deg);transform-origin:50% 0}"
    +"@keyframes m28g{to{transform:rotate(360deg)}}.m28 .ro{transform-origin:50% 50%}.m28 .toc .ro{animation:m28g 1.6s linear infinite}"
    +".m28 .ft{height:54px;border-radius:12px;border:2px solid #3B1666;background:transparent;color:#F7EFFF;font-family:Audiowide,sans-serif;font-size:13px;cursor:pointer}.m28 .ft.on{background:#3B1666}"
    +".m28 .pq{display:flex;align-items:center;gap:14px;width:100%;padding:16px;border-radius:18px;border:2px solid #3B1666;background:#24094A;color:#F7EFFF;font-family:Inter,sans-serif;text-align:left;cursor:pointer}.m28 .pq.on{border-color:#2DE2E6;box-shadow:0 0 18px rgba(45,226,230,.35)}"
    +".m28 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #1A0633;background:transparent;color:#1A0633;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var FT=[{l:"LADO A",t:"Força Total",u:"60 min",c:RS,b:"rgba(255,46,151,.5)",f:[["Aquecimento articular","8 min"],["Agachamento e terra","15 min"],["Empurrar e puxar","15 min"],["Acessórios","15 min"],["Alongamento final","7 min"]]},
    {l:"LADO B",t:"Cardio Neon",u:"45 min",c:CI,b:"rgba(45,226,230,.5)",f:[["Aquecimento","5 min"],["Intervalado 1","10 min"],["Circuito de força","12 min"],["Intervalado 2","10 min"],["Volta à calma","8 min"]]},
    {l:"MIXTAPE",t:"Funcional",u:"50 min",c:AM,b:"rgba(255,179,0,.5)",f:[["Mobilidade","8 min"],["Core e equilíbrio","10 min"],["Circuito funcional","20 min"],["Desafio da semana","7 min"],["Respiração e calma","5 min"]]}];
  var FM=["88.1","92.7","96.5","101.9","104.3","107.7"];
  var rolo='<svg class="ro" width="50" height="50" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="22" fill="#2A0A4A" stroke="#F7EFFF" stroke-width="3"/><path d="M25 7v10M25 33v10M7 25h10M33 25h10" stroke="#F7EFFF" stroke-width="4" stroke-linecap="round"/></svg>';
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Inter,sans-serif;text-shadow:none;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m28">';
  /* CAPA */
  h+='<section style="position:relative;height:640px;overflow:hidden;background:linear-gradient(180deg,#0D0221 0%,#2A0A4A 55%,#1A0633 100%)">'
    +'<header style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="au" style="font-size:18px">'+e(p0.toUpperCase())+' <span class="rs">80</span></div><div style="font-size:11.5px;font-weight:600;color:'+T+'">CREF '+e(d.cref)+'</div></header>'
    +'<div style="position:absolute;left:50%;top:110px;width:270px;height:270px;margin-left:-135px;border-radius:50%;overflow:hidden;background:linear-gradient(180deg,'+AM+' 0%,'+RS+' 70%);box-shadow:0 0 60px rgba(255,46,151,.55)">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%;mix-blend-mode:multiply;filter:grayscale(1) contrast(1.2)">':'')
    +'<div style="position:absolute;left:0;right:0;bottom:0;height:110px;background:repeating-linear-gradient(180deg,transparent 0 12px,#2A0A4A 12px 18px)"></div></div>'
    +'<div style="position:absolute;left:-120px;right:-120px;top:380px;height:300px;overflow:hidden"><div class="ch" style="position:absolute;inset:0;opacity:.7"></div></div>'
    +'<div style="position:absolute;left:0;right:0;top:372px;height:3px;background:'+CI+';box-shadow:0 0 16px '+CI+'"></div>'
    +'<div style="position:absolute;left:22px;right:22px;bottom:34px;text-align:center"><h1 class="rs mn" style="margin:0;font-size:54px;line-height:1.05">SUOR<br>RETRÔ</h1><p class="au" style="margin:12px 0 0;font-size:12.5px;letter-spacing:.5px;text-shadow:0 2px 8px #0D0221,0 0 2px #0D0221">TREINO DE VERDADE · NO RITMO CERTO'+(d.cidade?'<br><span style="font-family:Inter,sans-serif;font-size:13px;letter-spacing:0;color:'+T+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2>Prazer, <span class="ci">'+p1+'</span></h2><p style="margin:10px 0 0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* FITAS */
  h+='<section style="padding:44px 22px 0"><h2>Escolha <span class="ci">sua fita</span></h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Cada fita é um tipo de treino. Aperte o play. '+tag(G)+'</p>'
    +'<div role="group" aria-label="Fita" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'+FT.map(function(f,i){ return '<button type="button" class="ft'+(i?'':' on')+'" data-m28f="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+f.l+'</button>'; }).join("")+'</div>'
    +'<div id="m28fc" style="margin-top:14px;padding:16px;border-radius:18px"><div style="padding:10px 12px;border-radius:8px;background:'+TX+';color:'+BG+';display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span class="au" id="m28ft" style="font-size:17px"></span><span id="m28fl" style="font-size:12px;font-weight:700;white-space:nowrap"></span></div>'
    +'<div style="display:flex;align-items:center;justify-content:space-between;margin:14px 18px 0;padding:12px 22px;border-radius:40px;background:'+BG+'">'+rolo+'<div style="flex:1;height:22px;margin:0 12px;border-radius:4px;background:'+C2+'"></div>'+rolo+'</div>'
    +'<button type="button" id="m28pl" data-m28t="1" aria-label="Tocar a fita" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:14px;min-height:48px;border-radius:12px;border:0;background:'+BG+';color:'+TX+';font-family:Audiowide,sans-serif;font-size:14px;cursor:pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="'+TX+'" aria-hidden="true"><path id="m28pi" d="M7 5l12 7-12 7z"/></svg><span id="m28px">PLAY</span></button></div>'
    +'<div id="m28fx" style="margin-top:12px;border-radius:18px;background:'+C1+';border:1px solid '+C2+';overflow:hidden"></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu <span class="rs">atendo</span></h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x,i){ var c=[RS,CI,AM][i%3]; return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:'+C1+';border:1px solid '+C2+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;border:2px solid '+c+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,c,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos <span class="rs">no rádio</span></h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para sintonizar.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m28p="'+i+'" aria-pressed="false"><span class="au" style="flex:0 0 58px;font-size:15px;color:'+CI+'">'+FM[i%FM.length]+'</span><span style="flex:1;font-weight:700;font-size:15.5px">'+e(x.nome)+'</span>'+(x.preco?'<span class="au" style="font-size:17px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:linear-gradient(135deg,'+RS+','+AM+');color:'+BG+'"><div class="au" style="font-size:14px">DEDICATÓRIA DO OUVINTE</div>'
    +'<p id="m28tt" style="margin:8px 0 0;font-size:17px;line-height:1.45;font-weight:700"></p><div id="m28tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m28d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m28d="1" aria-label="Próximo depoimento" style="background:'+BG+';color:'+TX+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0;text-align:center"><h2 class="ci mn" style="font-family:Monoton,sans-serif;font-size:40px;line-height:1.15;margin:0">BORA DAR<br>O PLAY?</h2>'
    +'<a id="m28w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:22px;min-height:60px;padding:0 22px;border-radius:16px;background:'+CI+';color:'+BG+';font-family:Audiowide,sans-serif;font-size:15px;text-align:left;text-decoration:none;box-shadow:0 0 26px rgba(45,226,230,.5)"><span id="m28we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#A08FC2">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#A08FC2")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var fi=0, tc=false, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function fita(){ var f=FT[fi], c=$("m28fc"); c.style.background=f.c; c.style.boxShadow="0 0 26px "+f.b; c.classList.toggle("toc",tc);
    $("m28ft").textContent=f.t; $("m28fl").textContent=f.l+" · "+f.u; $("m28px").textContent=tc?"PAUSE":"PLAY"; $("m28pi").setAttribute("d",tc?"M6 5h4v14H6zM14 5h4v14h-4z":"M7 5l12 7-12 7z"); $("m28pl").setAttribute("aria-label",tc?"Pausar a fita":"Tocar a fita");
    $("m28fx").innerHTML=f.f.map(function(x,i){ return '<div style="display:flex;gap:12px;align-items:center;padding:13px 16px;'+(i<f.f.length-1?'border-bottom:1px solid '+C2+';':'')+'background:'+(tc&&i===0?C2:"transparent")+'"><span class="au" style="flex:0 0 26px;font-size:13px;color:'+f.c+'">0'+(i+1)+'</span><span style="flex:1;font-size:14.5px;font-weight:600">'+x[0]+'</span><span style="font-size:12.5px;color:'+G+'">'+x[1]+'</span></div>'; }).join(""); cta(); }
  function cta(){ var f=FT[fi], p=pi>=0?pl[pi]:null; $("m28w").href=MP.waLink(d,"Olá! Vi sua página e quero a fita "+f.l+" ("+f.t+")."+(p?" Plano: "+p.nome+".":"")); $("m28we").textContent=p?"Quero o plano "+p.nome:"Pedir minha fita no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m28tt").textContent="“"+x.texto+"”"; $("m28tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  fita(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m28f],[data-m28t],[data-m28p],[data-m28d]"); if(!b) return;
    if(b.dataset.m28f!=null){ fi=+b.dataset.m28f; marca("m28f",b); fita(); return; }
    if(b.dataset.m28t!=null){ tc=!tc; fita(); return; }
    if(b.dataset.m28d!=null){ di=(di+(+b.dataset.m28d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m28p; marca("m28p",b); cta(); });
};
