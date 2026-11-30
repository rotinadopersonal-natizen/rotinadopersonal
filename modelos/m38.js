/* Modelo 38 · Ciclismo de Estrada */
MP.M[38]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#16181B", TX="#F2F2F0", L="#FF7A1A", C1="#22262A", BD="#33383D", G="#C9CBCE", G2="#8E9398", P="#6FB7FF", DS="#55595E";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m38css","body,html{background:#16181B!important;color:#F2F2F0}.m38{font-family:Inter,sans-serif;background:#16181B;color:#F2F2F0;min-height:100vh;overflow:hidden}"
    +".m38 .bc{font-family:'Barlow Condensed',sans-serif}.m38 .ey{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:14px;letter-spacing:3px;color:#FF7A1A}.m38 h2{margin:4px 0 0;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:38px;line-height:1;text-transform:uppercase}"
    +".m38 .ob{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;min-height:54px;padding:0 16px;border-radius:12px;border:2px solid #33383D;background:#22262A;color:#F2F2F0;font-family:Inter,sans-serif;font-weight:700;font-size:15px;text-align:left;cursor:pointer}.m38 .ob.on{border-color:#FF7A1A;background:#2A2218}"
    +".m38 .ab{flex:1;min-height:44px;padding:0 6px;border-radius:99px;border:0;background:#22262A;color:#F2F2F0;font-family:Inter,sans-serif;font-weight:700;font-size:13px;cursor:pointer}.m38 .ab.on{background:#FF7A1A;color:#16181B}"
    +".m38 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:14px;border:2px solid #33383D;background:#22262A;color:#F2F2F0;font-family:Inter,sans-serif;cursor:pointer}.m38 .pq.on{border-color:#FF7A1A}"
    +".m38 .sb{width:44px;height:44px;border-radius:12px;border:2px solid #16181B;background:transparent;color:#16181B;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var OB=[{n:"Primeiro pedal longo",k:"50 KM",s:[["SEG","Força: base de perna e tronco",L],["TER","Pedal leve 1 h",P],["QUA","Descanso",DS],["QUI","Força: core e equilíbrio",L],["SÁB","Pedal longo progressivo",P]]},
    {n:"Pedal de 100 km",k:"100 KM",s:[["SEG","Força: perna pesada",L],["TER","Pedal com tiros",P],["QUA","Força: tronco e costas",L],["QUI","Pedal leve",P],["SÁB","Pedal longo 3 a 4 h",P]]},
    {n:"Subir a serra",k:"SUBIDA",s:[["SEG","Força: agachamento e passada",L],["TER","Pedal em subida curta",P],["QUA","Descanso",DS],["QUI","Força: potência de perna",L],["SÁB","Pedal com serra longa",P]]}];
  var AB=[{n:"Potência",t:"Mais força por pedalada",x:"Perna mais forte empurra o pedal com menos esforço, principalmente em subida e arrancada."},
    {n:"Costas",t:"Menos dor no selim",x:"Tronco e costas fortes seguram a posição por mais tempo, sem aquela dor no fim do pedal."},
    {n:"Fora da bike",t:"Corpo inteiro em dia",x:"Quem só pedala perde força em partes do corpo que a bike não trabalha. O treino equilibra isso."}];
  var bol=function(c){ return '<span style="flex:0 0 auto;width:10px;height:10px;border-radius:99px;background:'+c+'"></span>'; };
  var h='<div class="pg m38">';
  /* CAPA */
  h+='<section style="position:relative;height:640px;overflow:hidden;background:'+C1+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,24,27,.35) 0%,transparent 35%,rgba(22,24,27,.92) 82%,#16181B 100%)"></div>'
    +'<div style="position:absolute;left:20px;right:20px;top:16px;display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<svg width="100%" height="120" viewBox="0 0 390 120" preserveAspectRatio="none" fill="none" aria-hidden="true" style="position:absolute;left:0;bottom:250px"><path d="M0 110 L40 96 L70 100 L110 70 L140 78 L180 40 L210 52 L240 22 L270 46 L310 60 L350 44 L390 70" stroke="'+L+'" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><div aria-hidden="true" style="position:absolute;left:calc(61.54% - 6px);bottom:342px;width:12px;height:12px;border-radius:50%;background:'+L+'"></div>'
    +'<div style="position:absolute;left:20px;right:20px;bottom:30px"><div class="ey" style="font-size:15px">CICLISMO DE ESTRADA</div>'
    +'<h1 class="bc" id="m38h" style="margin:4px 0 0;white-space:nowrap;font-weight:800;font-size:min(60px,15.2vw);line-height:.92;text-transform:uppercase">Mais força<br>em cada subida</h1>'
    +'<p style="margin:12px 0 0;font-size:15px;line-height:1.5;color:'+G+'">Treino de força e preparação para quem pedala: mais potência, menos dor nas costas e pedal longo sem quebrar.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></div></section>';
  /* NÚMEROS */
  h+='<section style="padding:10px 20px 0"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'
    +[["2x","força por semana"],["40'","por sessão"],["100%","pensado no pedal"]].map(function(x){ return '<div style="padding:14px 6px;border-radius:14px;background:'+C1+';text-align:center"><div class="bc" style="font-weight:800;font-size:30px;color:'+L+'">'+x[0]+'</div><div style="font-size:12px;color:'+G+'">'+x[1]+'</div></div>'; }).join("")+'</div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 20px 0"><div class="ey">QUEM TREINA VOCÊ</div><h2 style="margin-bottom:10px">Prazer, <span style="color:'+L+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* OBJETIVO */
  h+='<section style="padding:44px 20px 0"><div class="ey">QUAL É A SUA PROVA?</div><h2>Escolha o objetivo</h2><div role="group" aria-label="Objetivos" style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'
    +OB.map(function(x,i){ return '<button type="button" class="ob'+(i===1?' on':'')+'" data-m38o="'+i+'" aria-pressed="'+(i===1?'true':'false')+'"><span>'+x.n+'</span><span class="bc" style="font-size:20px;color:'+L+';white-space:nowrap">'+x.k+'</span></button>'; }).join("")+'</div>'
    +'<div style="margin-top:16px;padding:20px;border-radius:18px;background:'+C1+'"><div style="font-size:12px;font-weight:700;letter-spacing:1px;color:'+L+'">SUA SEMANA</div><div id="m38s" style="display:flex;flex-direction:column;margin-top:10px" aria-live="polite"></div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:12px;font-size:12px;color:'+G+'"><span style="display:flex;align-items:center;gap:6px">'+bol(L)+'Força comigo</span><span style="display:flex;align-items:center;gap:6px">'+bol(P)+'Pedal</span><span style="display:flex;align-items:center;gap:6px">'+bol(DS)+'Descanso</span></div>'
    +'<p style="margin:12px 0 0;font-size:12.5px;color:'+G2+'">Exemplo. A sua semana é montada de acordo com o seu calendário.</p></div></section>';
  /* O QUE MUDA */
  h+='<section style="padding:44px 20px 0"><h2>O que muda no pedal</h2><div role="group" aria-label="Benefícios" style="display:flex;gap:6px;margin-top:14px">'
    +AB.map(function(x,i){ return '<button type="button" class="ab'+(i?'':' on')+'" data-m38a="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:20px;border-radius:18px;border:1px solid '+BD+'"><div class="bc" id="m38at" style="font-weight:800;font-size:26px;color:'+L+'"></div><p id="m38ax" style="margin:6px 0 0;font-size:14px;line-height:1.55;color:'+G+'"></p></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:14px;background:'+C1+'"><div style="flex:0 0 44px;height:44px;border-radius:12px;border:2px solid '+L+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,L,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:22px;border-radius:18px;background:'+L+';color:'+BG+'"><p id="m38tt" class="bc" style="margin:0;font-weight:700;font-size:24px;line-height:1.2"></p><div id="m38tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m38d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m38d="1" aria-label="Próximo depoimento" style="background:'+BG+';color:'+L+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m38p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bc" style="font-weight:800;font-size:26px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m38w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:60px;padding:0 22px;border-radius:12px;background:'+L+';color:'+BG+';font-weight:800;font-size:16px;text-align:left;text-decoration:none"><span id="m38we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G2+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G2)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var oi=1, ai=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function sem(){ $("m38s").innerHTML=OB[oi].s.map(function(x){ return '<div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid '+BD+'"><span class="bc" style="flex:0 0 44px;font-weight:800;font-size:18px;color:'+G2+'">'+x[0]+'</span>'+bol(x[2])+'<span style="font-size:14px;font-weight:600">'+x[1]+'</span></div>'; }).join(""); cta(); }
  function aba(){ $("m38at").textContent=AB[ai].t; $("m38ax").textContent=AB[ai].x; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m38w").href=MP.waLink(d,"Olá! Vi sua página. Meu objetivo no ciclismo é: "+OB[oi].n+"."+(p?" Plano: "+p.nome+".":"")); $("m38we").textContent=p?"Quero o plano "+p.nome:"Quero pedalar mais forte"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m38tt").textContent="“"+x.texto+"”"; $("m38tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  var fs0=null; function cabe(){ var t=$("m38h"); if(!t) return; if(fs0==null) fs0=t.style.fontSize; t.style.fontSize=fs0; var f=parseFloat(getComputedStyle(t).fontSize); while(t.scrollWidth>t.clientWidth+1&&f>24){ f-=2; t.style.fontSize=f+"px"; } }
  cabe(); try{ document.fonts.load("800 60px 'Barlow Condensed'").then(cabe,function(){}); }catch(_){} setTimeout(cabe,1500);
  sem(); aba(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m38o],[data-m38a],[data-m38p],[data-m38d]"); if(!b) return;
    if(b.dataset.m38o!=null){ oi=+b.dataset.m38o; marca("m38o",b); sem(); return; }
    if(b.dataset.m38a!=null){ ai=+b.dataset.m38a; marca("m38a",b); aba(); return; }
    if(b.dataset.m38d!=null){ di=(di+(+b.dataset.m38d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m38p; marca("m38p",b); cta(); });
};
