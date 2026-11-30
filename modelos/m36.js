/* Modelo 36 · Revista */
MP.M[36]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#F3EFE8", TX="#111111", R="#C1121F", Y="#FFD23F", BD="#D8D1C4", M="#4A4640";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m36css","body,html{background:#F3EFE8!important;color:#111111}.m36{font-family:Inter,sans-serif;background:#F3EFE8;color:#111111;min-height:100vh;overflow:hidden}"
    +".m36 .pf{font-family:'Playfair Display',serif}.m36 h2{margin:0;font-family:'Playfair Display',serif;font-weight:900;font-size:34px;line-height:1.05}"
    +".m36 .barras{background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 3px,#111 3px 6px,transparent 6px 8px,#111 8px 9px,transparent 9px 12px)}"
    +".m36 .sc{min-height:44px;padding:0;border:0;border-bottom:3px solid transparent;background:transparent;color:#111111;font-family:Inter,sans-serif;font-weight:800;font-size:15px;letter-spacing:1px;text-transform:uppercase;cursor:pointer}.m36 .sc.on{border-bottom-color:#C1121F}"
    +".m36 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border:2px solid #D8D1C4;background:transparent;color:#111111;font-family:Inter,sans-serif;cursor:pointer}.m36 .pq.on{border-color:#C1121F;background:#FFFFFF}"
    +".m36 .sb{width:44px;height:44px;border:2px solid #111111;background:transparent;color:#111111;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var mt=String(p0).toUpperCase(), fs=Math.min(86,Math.floor(600/Math.max(1,mt.length)));
  var SE=[{n:"Treino",m:[["04","Por que seu treino precisa de fases","Mudar na hora certa faz mais diferença que mudar sempre."],["08","Técnica antes de carga","Como o movimento bem feito protege e faz evoluir."],["12","Treino curto também funciona","O que fazer nos dias de pouco tempo."]]},
    {n:"Rotina",m:[["16","Encaixando o treino na agenda","Horário fixo é metade do caminho."],["20","Sono, o treino invisível","Dormir bem também é parte do plano."],["24","Viagem não é desculpa","Treino de hotel em 20 minutos."]]},
    {n:"Resultados",m:[["28","Medir para melhorar","Fotos, medidas e cargas: o que anotar."],["32","Histórias de alunos","Quem começou do zero e não parou mais."],["36","Paciência com o espelho","O resultado vem, e fica."]]}];
  var h='<div class="pg m36">';
  /* CAPA */
  h+='<section style="position:relative;height:690px;overflow:hidden;background:'+TX+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25) 0%,transparent 30%,transparent 55%,rgba(0,0,0,.65) 100%)"></div>'
    +'<div style="position:absolute;left:18px;right:18px;top:14px;display:flex;justify-content:space-between;gap:10px;font-size:10.5px;font-weight:700;letter-spacing:1px;color:#FFFFFF"><span>EDIÇÃO Nº 01</span><span>CREF '+e(d.cref)+'</span></div>'
    +'<div class="pf" id="m36mt" style="position:absolute;left:14px;right:14px;top:30px;overflow:hidden;font-weight:900;font-size:min('+fs+'px,'+(fs/4).toFixed(1)+'vw);line-height:.9;letter-spacing:-3px;color:'+R+';white-space:nowrap">'+e(mt)+'</div>'
    +'<div style="position:absolute;left:18px;top:128px;font-size:12px;font-weight:800;letter-spacing:3px;color:#FFFFFF">REVISTA DO SEU TREINO</div>'
    +'<div style="position:absolute;left:18px;top:200px;width:150px;color:#FFFFFF"><div class="pf" style="font-style:italic;font-weight:700;font-size:22px;line-height:1.1">Exclusivo:</div><div style="margin-top:4px;font-size:14px;font-weight:700;line-height:1.35">o método que cabe na rotina de quem não tem tempo</div></div>'
    +'<div style="position:absolute;right:18px;top:330px;width:120px;text-align:right;color:#FFFFFF"><div style="display:inline-block;padding:6px 8px;background:'+Y+';color:'+TX+';font-weight:800;font-size:12px">ESPECIAL</div><div style="margin-top:6px;font-size:14px;font-weight:700;line-height:1.35">3 treinos por semana bastam?</div></div>'
    +'<div style="position:absolute;left:18px;right:18px;bottom:24px;color:#FFFFFF"><div class="pf" style="font-weight:900;font-size:min(46px,11.6vw);line-height:.98">Não é o quanto você treina.</div><div class="pf" style="font-style:italic;font-weight:700;font-size:min(30px,7.6vw);color:'+Y+'">É como treina.</div>'
    +'<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-top:16px"><span style="font-size:12px;font-weight:700;line-height:1.4">'+nome+' · personal trainer'+(d.cidade?'<br>'+e(d.cidade):'')+'</span><span style="flex:0 0 70px;height:34px;padding:4px;background:#FFFFFF"><span class="barras" style="display:block;width:100%;height:100%"></span></span></div></div></section>';
  /* NESTA EDIÇÃO */
  h+='<section style="padding:34px 22px 0"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-bottom:3px solid '+TX+';padding-bottom:8px"><h2>Nesta edição</h2><span style="font-size:12px;font-weight:700;color:'+R+';text-align:right">TOQUE NAS SEÇÕES</span></div>'
    +'<div role="group" aria-label="Seções" style="display:flex;gap:18px;margin-top:12px">'+SE.map(function(x,i){ return '<button type="button" class="sc'+(i?'':' on')+'" data-m36s="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div id="m36m" style="display:flex;flex-direction:column;margin-top:8px" aria-live="polite"></div></section>';
  /* ENTREVISTA (texto do professor) */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><div style="padding:24px;background:'+TX+';color:'+BG+'"><div style="font-size:12px;font-weight:800;letter-spacing:2px;color:'+Y+'">ENTREVISTA</div>'
    +'<div class="pf" style="margin-top:10px;font-style:italic;font-weight:700;font-size:26px;line-height:1.2">Quem é '+p1+'?</div><p style="margin:12px 0 0;font-size:15px;line-height:1.65;white-space:pre-line">'+e(d.sobre)+'</p></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:4px">Como eu atendo</h2><div style="display:flex;flex-direction:column;border-top:3px solid '+TX+';margin-top:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px solid '+BD+'"><div style="flex:0 0 44px;height:44px;border:2px solid '+R+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,R,22)+'</div><div><div class="pf" style="font-weight:700;font-size:19px;line-height:1.2">'+x.nome+'</div><div style="margin-top:3px;font-size:14px;line-height:1.5;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* ASSINE */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:4px">Assine</h2><p style="margin:0 0 14px;font-size:14px;color:'+M+'">Seu acompanhamento, edição após edição.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m36p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="pf" style="font-weight:900;font-size:22px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* CARTA DO LEITOR */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:20px 0;border-top:3px solid '+TX+';border-bottom:1px solid '+BD+'"><div style="font-size:12px;font-weight:800;letter-spacing:2px;color:'+R+'">CARTA DO LEITOR</div>'
    +'<p id="m36tt" class="pf" style="margin:8px 0 0;font-size:19px;line-height:1.45"></p><div id="m36tn" style="margin-top:8px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m36d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m36d="1" aria-label="Próximo depoimento" style="background:'+TX+';color:#FFFFFF">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:40px 22px 0"><a id="m36w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:60px;padding:0 22px;background:'+R+';color:#FFFFFF;font-weight:800;font-size:16px;text-align:left;text-decoration:none"><span id="m36we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#6B655B">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#6B655B")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var si=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function mat(){ $("m36m").innerHTML=SE[si].m.map(function(x){ return '<div style="display:flex;gap:14px;padding:16px 0;border-bottom:1px solid '+BD+'"><span class="pf" style="flex:0 0 auto;font-weight:900;font-size:40px;line-height:1;color:'+R+'">'+x[0]+'</span><span><span class="pf" style="display:block;font-weight:700;font-size:20px;line-height:1.2">'+x[1]+'</span><span style="display:block;margin-top:4px;font-size:14px;line-height:1.5;color:'+M+'">'+x[2]+'</span></span></div>'; }).join(""); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m36w").href=MP.waLink(d,"Olá! Vi sua página e quero assinar."+(p?" Plano: "+p.nome+".":"")); $("m36we").textContent=p?"Quero assinar o "+p.nome:"Quero assinar"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m36tt").textContent="“"+x.texto+"”"; $("m36tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  var fs0=null; function cabe(){ var t=$("m36mt"); if(!t) return; if(fs0==null) fs0=t.style.fontSize; t.style.fontSize=fs0; var f=parseFloat(getComputedStyle(t).fontSize); while(t.scrollWidth>t.clientWidth+1&&f>24){ f-=2; t.style.fontSize=f+"px"; } }
  cabe(); try{ document.fonts.load("900 80px 'Playfair Display'").then(cabe,function(){}); }catch(_){} setTimeout(cabe,1500);
  mat(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m36s],[data-m36p],[data-m36d]"); if(!b) return;
    if(b.dataset.m36s!=null){ si=+b.dataset.m36s; marca("m36s",b); mat(); return; }
    if(b.dataset.m36d!=null){ di=(di+(+b.dataset.m36d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m36p; marca("m36p",b); cta(); });
};
