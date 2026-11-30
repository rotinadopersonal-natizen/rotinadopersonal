/* Modelo 41 · Dança */
MP.M[41]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#1B0B2E", TX="#FFFFFF", P="#FF3FA4", Y="#FFC940", C1="#2B1546", BD="#3D2560", G="#E2D5EE", G2="#CDBBDF", G3="#A994BE";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800;900&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m41css","body,html{background:#1B0B2E!important;color:#FFFFFF}.m41{font-family:Inter,sans-serif;background:#1B0B2E;color:#FFFFFF;min-height:100vh;overflow:hidden}"
    +".m41 .ub{font-family:Unbounded,sans-serif}.m41 h2{margin:0;font-family:Unbounded,sans-serif;font-weight:800;font-size:26px;line-height:1.15}"
    +"@keyframes m41p{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}.m41 .eq{transform-origin:bottom;animation:m41p .8s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.m41 .eq{animation:none}}"
    +".m41 .rt{min-height:64px;border-radius:18px;border:2px solid #3D2560;background:#2B1546;color:#FFFFFF;font-family:Unbounded,sans-serif;font-weight:800;font-size:15px;cursor:pointer}.m41 .rt.on{background:#3A1C5C}"
    +".m41 .hr{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;padding:0 16px;border-radius:16px;border:2px solid #3D2560;background:#2B1546;color:#FFFFFF;font-family:Inter,sans-serif;text-align:left;cursor:pointer}.m41 .hr.on{border-color:#FF3FA4}"
    +".m41 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:18px;border:2px solid #3D2560;background:#2B1546;color:#FFFFFF;font-family:Inter,sans-serif;cursor:pointer}.m41 .pq.on{border-color:#FF3FA4}"
    +".m41 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var RT=[{n:"Funk",c:"#FF3FA4",i:5,x:"Batida forte e muita perna. A aula mais intensa da semana."},{n:"Axé",c:"#FFC940",i:4,x:"Alegria do começo ao fim, com passos fáceis de pegar."},
    {n:"Pop",c:"#3FE0FF",i:3,x:"Músicas conhecidas e coreografias que mudam todo mês."},{n:"Latino",c:"#FF8A3F",i:3,x:"Quadril solto, giros e ritmo. Ótimo para coordenação."}];
  var HR=[["07:00","Seg · Qua · Sex",4],["18:30","Seg · Qua",2],["19:30","Ter · Qui",0],["09:00","Sábado",8]];
  var tag='<span style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;border:1px solid '+G3+';color:'+G3+';font-family:Inter,sans-serif;font-size:11px;font-weight:700;vertical-align:middle">Exemplo</span>';
  var h='<div class="pg m41">';
  /* CAPA */
  h+='<section style="position:relative;height:620px;overflow:hidden;background:'+C1+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(27,11,46,.3) 0%,transparent 30%,rgba(27,11,46,.95) 85%)"></div>'
    +'<div style="position:absolute;left:20px;right:20px;top:16px;display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<div aria-hidden="true" style="position:absolute;right:22px;top:60px;display:flex;align-items:flex-end;gap:5px;height:70px">'+[[P,0],[Y,.2],["#3FE0FF",.4],[P,.1],[Y,.3]].map(function(x){ return '<span class="eq" style="width:8px;height:70px;background:'+x[0]+';animation-delay:'+x[1]+'s"></span>'; }).join("")+'</div>'
    +'<div style="position:absolute;left:20px;right:20px;bottom:30px"><div class="ub" style="font-weight:600;font-size:12px;letter-spacing:3px;color:'+Y+'">AULA DE DANÇA FITNESS</div>'
    +'<h1 class="ub" id="m41h" style="margin:8px 0 0;white-space:nowrap;font-weight:900;font-size:min(46px,11.8vw);line-height:.98">Treinar<br>no <span style="color:'+P+'">ritmo</span></h1>'
    +'<p style="margin:12px 0 0;font-size:15px;line-height:1.5;color:'+G+'">Coreografias simples, muita música e suor de verdade. Para quem não gosta de academia e quer se mexer com alegria.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Aulas em '+e(d.cidade)+'</span>':'')+'</p></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 20px 0"><h2 style="margin-bottom:10px">Prazer, <span style="color:'+P+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* RITMO */
  h+='<section style="padding:40px 20px 0"><h2>Escolha o ritmo</h2><div role="group" aria-label="Ritmos" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px">'
    +RT.map(function(x,i){ return '<button type="button" class="rt'+(i?'':' on')+'" data-m41r="'+i+'" aria-pressed="'+(i?'false':'true')+'" style="'+(i?'':'border-color:'+x.c)+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:22px;border-radius:22px;background:'+C1+'"><div class="ub" id="m41rn" style="font-weight:800;font-size:20px"></div><p id="m41rx" style="margin:8px 0 0;font-size:14px;line-height:1.55;color:'+G+'"></p>'
    +'<div style="margin-top:14px;font-size:12px;font-weight:700;letter-spacing:1px;color:#B9A6CC">INTENSIDADE</div><div id="m41ri" style="display:flex;gap:4px;margin-top:6px" aria-live="polite"></div></div></section>';
  /* HORÁRIOS */
  h+='<section style="padding:44px 20px 0"><h2>Horários da turma'+tag+'</h2><div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'
    +HR.map(function(x,i){ return '<button type="button" class="hr'+(i===1?' on':'')+'" data-m41t="'+i+'" aria-pressed="'+(i===1?'true':'false')+'"><span class="ub" style="font-weight:800;font-size:16px;width:64px">'+x[0]+'</span><span style="flex:1;font-size:14px;font-weight:600">'+x[1]+'</span><span style="font-size:12px;font-weight:700;color:'+(x[2]?'#7CF2B0':'#FF7A7A')+'">'+(x[2]?x[2]+' vagas':'Lotada')+'</span></button>'; }).join("")+'</div>'
    +'<p style="margin:10px 0 0;font-size:12.5px;color:'+G3+'">Os horários certos você confirma no WhatsApp.</p></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:'+C1+'"><div style="flex:0 0 44px;height:44px;border-radius:50%;border:2px solid '+P+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,P,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G2+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:22px;border-radius:22px;background:linear-gradient(135deg,'+P+',#8B3FFF)"><p id="m41tt" class="ub" style="margin:0;font-weight:600;font-size:17px;line-height:1.45"></p><div id="m41tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m41d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m41d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+BG+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m41p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="ub" style="font-weight:800;font-size:18px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m41w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;border-radius:99px;background:'+P+';color:'+BG+';font-weight:800;font-size:16px;text-align:center;text-decoration:none"><span id="m41we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,20)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G3+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G3)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ri=0, ti=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function rit(){ var x=RT[ri]; $("m41rn").textContent=x.n; $("m41rn").style.color=x.c; $("m41rx").textContent=x.x; $("m41ri").innerHTML=[1,2,3,4,5].map(function(n){ return '<span style="flex:1;height:10px;border-radius:99px;background:'+(n<=x.i?x.c:BD)+'"></span>'; }).join("");
    [].forEach.call(MP.app.querySelectorAll("[data-m41r]"),function(b,k){ b.style.borderColor=k===ri?RT[k].c:""; }); cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m41w").href=MP.waLink(d,"Olá! Vi sua página e quero a aula de "+RT[ri].n+", horário "+HR[ti][0]+" ("+HR[ti][1]+")."+(p?" Plano: "+p.nome+".":"")); $("m41we").textContent=p?"Quero o plano "+p.nome:"Quero dançar na próxima aula"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m41tt").textContent="“"+x.texto+"”"; $("m41tn").textContent=x.nome||"Aluna"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  var fs0=null; function cabe(){ var t=$("m41h"); if(!t) return; if(fs0==null) fs0=t.style.fontSize; t.style.fontSize=fs0; var f=parseFloat(getComputedStyle(t).fontSize); while(t.scrollWidth>t.clientWidth+1&&f>24){ f-=2; t.style.fontSize=f+"px"; } }
  cabe(); try{ document.fonts.load("900 46px Unbounded").then(cabe,function(){}); }catch(_){} setTimeout(cabe,1500);
  rit(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m41r],[data-m41t],[data-m41p],[data-m41d]"); if(!b) return;
    if(b.dataset.m41r!=null){ ri=+b.dataset.m41r; marca("m41r",b); rit(); return; }
    if(b.dataset.m41t!=null){ ti=+b.dataset.m41t; marca("m41t",b); cta(); return; }
    if(b.dataset.m41d!=null){ di=(di+(+b.dataset.m41d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m41p; marca("m41p",b); cta(); });
};
