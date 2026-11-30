/* Modelo 45 · Tiro e Paintball */
MP.M[45]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#1C2118", TX="#EEF0E6", L="#FF7B00", C1="#252B20", BD="#3A4233", G="#C9CEBE", G2="#9DA492", G3="#6B7360";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m45css","body,html{background:#1C2118!important;color:#EEF0E6}.m45{font-family:Inter,sans-serif;background:#1C2118;color:#EEF0E6;min-height:100vh;overflow:hidden}"
    +".m45 .ch{font-family:'Chakra Petch',sans-serif}.m45 .ey{font-family:'Chakra Petch',sans-serif;font-weight:600;font-size:13px;letter-spacing:3px;color:#FF7B00}.m45 h2{margin:0;font-family:'Chakra Petch',sans-serif;font-weight:700;font-size:32px;line-height:1.05;text-transform:uppercase}"
    +".m45 .md{min-height:56px;padding:0 6px;border:2px solid #3A4233;background:#252B20;color:#EEF0E6;font-family:'Chakra Petch',sans-serif;font-weight:700;font-size:16px;text-transform:uppercase;cursor:pointer}.m45 .md.on{border-color:#FF7B00;background:#FF7B00;color:#1C2118}"
    +".m45 .ms{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:8px 14px;border:1px solid #3A4233;background:#252B20;color:#EEF0E6;font-family:Inter,sans-serif;font-size:14px;font-weight:600;text-align:left;cursor:pointer}.m45 .ms svg{flex:0 0 22px}.m45 .ms .a1{stroke:#6B7360}.m45 .ms .a2{fill:transparent}.m45 .ms.on{border-color:#FF7B00}.m45 .ms.on .a1{stroke:#FF7B00}.m45 .ms.on .a2{fill:#FF7B00}"
    +".m45 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border:2px solid #3A4233;background:#252B20;color:#EEF0E6;font-family:Inter,sans-serif;cursor:pointer}.m45 .pq.on{border-color:#FF7B00}"
    +".m45 .sb{width:44px;height:44px;border:2px solid #1C2118;background:transparent;color:#1C2118;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var MD=[{n:"Tiro esportivo",t:"Precisão e estabilidade",x:"Ficar firme por muito tempo, controlar a respiração e manter o foco até o último disparo da prova.",c:[["Estabilidade",9],["Resistência de ombro",8],["Respiração",8],["Agilidade",4]]},
    {n:"Paintball",t:"Velocidade em campo",x:"Arrancar, abaixar, levantar e correr de novo. Joelho, perna e fôlego para a partida inteira.",c:[["Agilidade",9],["Fôlego",8],["Força de perna",8],["Estabilidade",6]]}];
  var MS=["Mão firme por mais tempo","Postura sem dor nas costas","Fôlego para a partida inteira","Arranque e troca de direção","Joelho forte para abaixar e levantar"];
  var alvo='<svg width="150" height="150" viewBox="0 0 150 150" fill="none" aria-hidden="true" style="position:absolute;right:-20px;top:70px;opacity:.9"><circle cx="75" cy="75" r="70" stroke="'+L+'" stroke-width="2"/><circle cx="75" cy="75" r="48" stroke="'+L+'" stroke-width="2"/><circle cx="75" cy="75" r="26" stroke="'+L+'" stroke-width="2"/><circle cx="75" cy="75" r="6" fill="'+L+'"/><path d="M75 0v30M75 120v30M0 75h30M120 75h30" stroke="'+L+'" stroke-width="2"/></svg>';
  var h='<div class="pg m45">';
  /* CAPA */
  h+='<section style="position:relative;height:640px;overflow:hidden;background:'+C1+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,33,24,.35) 0%,transparent 30%,rgba(28,33,24,.95) 82%)"></div>'
    +'<div class="ch" style="position:absolute;left:20px;right:20px;top:16px;display:flex;justify-content:space-between;gap:10px;font-size:12px;font-weight:600;letter-spacing:1px"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'+alvo
    +'<div style="position:absolute;left:20px;right:20px;bottom:30px"><div class="ey">TIRO ESPORTIVO · PAINTBALL</div>'
    +'<h1 class="ch" id="m45h" style="margin:6px 0 0;white-space:nowrap;font-weight:700;font-size:min(50px,12.8vw);line-height:.95;text-transform:uppercase">Corpo firme,<br>foco no alvo</h1>'
    +'<p style="margin:12px 0 0;font-size:15px;line-height:1.5;color:'+G+'">Preparação física para atiradores e jogadores de paintball: estabilidade, respiração, agilidade e fôlego para a partida.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 20px 0"><div class="ey">SEU PREPARADOR</div><h2 style="margin:6px 0 10px">Prazer, <span style="color:'+L+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* MODALIDADE */
  h+='<section style="padding:40px 20px 0"><div class="ey">SELECIONE A MODALIDADE</div><div role="group" aria-label="Modalidade" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px">'
    +MD.map(function(x,i){ return '<button type="button" class="md'+(i?'':' on')+'" data-m45m="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:20px;border:1px solid '+BD+';background:'+C1+'"><div class="ch" id="m45mt" style="font-weight:700;font-size:22px;text-transform:uppercase"></div><p id="m45mx" style="margin:6px 0 0;font-size:14px;line-height:1.55;color:'+G+'"></p><div id="m45mc" style="display:flex;flex-direction:column;gap:12px;margin-top:16px" aria-live="polite"></div></div></section>';
  /* MISSÕES */
  h+='<section style="padding:44px 20px 0"><h2>Missões do treino</h2><p style="margin:6px 0 0;font-size:14px;color:'+G+'">Toque para marcar o que você quer melhorar.</p><div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'
    +MS.map(function(x,i){ return '<button type="button" class="ms'+(i?'':' on')+'" data-m45s="'+i+'" aria-pressed="'+(i?'false':'true')+'"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle class="a1" cx="12" cy="12" r="9" stroke-width="2"/><circle class="a2" cx="12" cy="12" r="3.5"/></svg>'+x+'</button>'; }).join("")+'</div>'
    +'<div class="ch" id="m45sc" style="margin-top:12px;font-weight:600;font-size:14px;letter-spacing:1px;color:'+L+'" aria-live="polite"></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border:1px solid '+BD+';background:'+C1+'"><div style="flex:0 0 44px;height:44px;border:2px solid '+L+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,L,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:22px;background:'+L+';color:'+BG+'"><p id="m45tt" class="ch" style="margin:0;font-weight:700;font-size:20px;line-height:1.3"></p><div id="m45tn" style="margin-top:10px;font-size:13px;font-weight:800"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m45d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m45d="1" aria-label="Próximo depoimento" style="background:'+BG+';color:'+L+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m45p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="ch" style="font-weight:700;font-size:22px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m45w" class="ch" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:60px;padding:0 22px;background:'+L+';color:'+BG+';font-weight:700;font-size:17px;text-transform:uppercase;text-align:left;text-decoration:none"><span id="m45we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G2+'">'+nome+' · CREF '+e(d.cref)+'<br>Preparação física. Não ensino técnica de tiro nem manuseio de equipamento.<br>'+MP.rodape(G2)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var mi=0, ss=[1,0,0,0,0], pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function mod(){ var x=MD[mi]; $("m45mt").textContent=x.t; $("m45mx").textContent=x.x;
    $("m45mc").innerHTML=x.c.map(function(c){ var sg=""; for(var k=1;k<=10;k++) sg+='<span style="flex:1;height:8px;background:'+(k<=c[1]?L:BD)+'"></span>';
      return '<div><div class="ch" style="display:flex;justify-content:space-between;gap:10px;font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase"><span>'+c[0]+'</span><span style="color:'+L+'">'+c[1]+'/10</span></div><div style="display:flex;gap:3px;margin-top:5px">'+sg+'</div></div>'; }).join(""); cta(); }
  function mis(){ $("m45sc").textContent=ss.reduce(function(a,b){ return a+b; },0)+" DE 5 MISSÕES SELECIONADAS"; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m45w").href=MP.waLink(d,"Olá! Vi sua página. Pratico "+MD[mi].n.toLowerCase()+" e quero começar a preparação física."+(p?" Plano: "+p.nome+".":"")); $("m45we").textContent=p?"Quero o plano "+p.nome:"Iniciar preparação"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m45tt").textContent="“"+x.texto+"”"; $("m45tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  var fs0=null; function cabe(){ var t=$("m45h"); if(!t) return; if(fs0==null) fs0=t.style.fontSize; t.style.fontSize=fs0; var f=parseFloat(getComputedStyle(t).fontSize); while(t.scrollWidth>t.clientWidth+1&&f>24){ f-=2; t.style.fontSize=f+"px"; } }
  cabe(); try{ document.fonts.load("700 50px 'Chakra Petch'").then(cabe,function(){}); }catch(_){} setTimeout(cabe,1500);
  mod(); mis(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m45m],[data-m45s],[data-m45p],[data-m45d]"); if(!b) return;
    if(b.dataset.m45m!=null){ mi=+b.dataset.m45m; marca("m45m",b); mod(); return; }
    if(b.dataset.m45s!=null){ var k=+b.dataset.m45s; ss[k]=ss[k]?0:1; b.classList.toggle("on",!!ss[k]); b.setAttribute("aria-pressed",ss[k]?"true":"false"); mis(); return; }
    if(b.dataset.m45d!=null){ di=(di+(+b.dataset.m45d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m45p; marca("m45p",b); cta(); });
};
