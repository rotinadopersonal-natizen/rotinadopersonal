/* Modelo 33 · Lutas */
MP.M[33]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#0C0C0C", TX="#F5F5F5", R="#E3262F", RC="#FF4B53", C1="#181818", C2="#2A2A2A", C3="#3A3A3A", G="#A8A8A8", T2="#CFCFCF";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Teko:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m33css","body,html{background:#0C0C0C!important;color:#F5F5F5}.m33{font-family:Inter,sans-serif;background:#0C0C0C;color:#F5F5F5;min-height:100vh;overflow:hidden}"
    +".m33 .tk{font-family:Teko,sans-serif;font-weight:700}.m33 h2{margin:0 0 14px;font-family:Teko,sans-serif;font-weight:700;font-size:52px;line-height:.85;text-transform:uppercase}"
    +"@keyframes m33s{0%,100%{transform:translateX(0)}30%{transform:translateX(10px)}}.m33 .so{animation:m33s .9s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.m33 .so{animation:none}}"
    +".m33 .mo{min-height:46px;padding:0 16px;border:2px solid #3A3A3A;border-radius:4px;background:transparent;color:#F5F5F5;font-family:Teko,sans-serif;font-weight:600;font-size:22px;line-height:1;text-transform:uppercase;cursor:pointer}.m33 .mo.on{border-color:#E3262F;background:#E3262F}"
    +".m33 .fo{height:56px;border-radius:4px;border:2px solid #3A3A3A;background:transparent;color:#F5F5F5;font-family:Teko,sans-serif;font-weight:700;font-size:28px;cursor:pointer}.m33 .fo.on{border-color:#F5F5F5;background:#F5F5F5;color:#0C0C0C}"
    +".m33 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:4px;border:2px solid #2A2A2A;background:#181818;color:#F5F5F5;font-family:Inter,sans-serif;cursor:pointer}.m33 .pq.on{border-color:#E3262F}"
    +".m33 .sb{width:44px;height:44px;border-radius:4px;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var MO=[{n:"Jiu-jítsu",x:"Força de pegada, resistência isométrica e quadril forte para raspar e finalizar.",b:[["Força",9],["Explosão",6],["Fôlego",8]]},
    {n:"Muay thai",x:"Explosão de chutes e joelhadas, core firme e fôlego para trocar até o fim.",b:[["Força",7],["Explosão",9],["Fôlego",9]]},
    {n:"Boxe",x:"Potência de soco, ombros resistentes e pernas leves para se movimentar.",b:[["Força",6],["Explosão",9],["Fôlego",9]]},
    {n:"MMA",x:"Um pouco de tudo: força para o chão, explosão para a trocação e fôlego para os dois.",b:[["Força",9],["Explosão",9],["Fôlego",9]]},
    {n:"Judô",x:"Pegada forte, puxada e potência de quadril para projetar.",b:[["Força",9],["Explosão",8],["Fôlego",7]]}];
  var FO=[{n:"3×3",r:3,m:3,x:"Luta curta e intensa: treino de tiros fortes com pouco descanso."},{n:"3×5",r:3,m:5,x:"Precisa de fôlego para manter o ritmo nos 15 minutos."},{n:"5×5",r:5,m:5,x:"Luta longa: base aeróbia forte e recuperação rápida entre os rounds."}];
  var h='<div class="pg m33">';
  /* CAPA */
  h+='<section style="position:relative;height:640px;overflow:hidden;background:'+C1+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.35)">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,12,12,.2) 20%,#0C0C0C 92%)"></div>'
    +'<div style="position:absolute;left:0;top:120px;width:100%;height:6px;background:'+R+'"></div><div style="position:absolute;left:0;top:132px;width:100%;height:6px;background:'+TX+';opacity:.7"></div><div style="position:absolute;left:0;top:144px;width:100%;height:6px;background:'+R+'"></div>'
    +'<header style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="tk" style="font-size:30px;line-height:1">'+e(p0.toUpperCase())+' <span style="color:'+R+'">FIGHT</span></div><div style="font-size:11.5px;font-weight:600">CREF '+e(d.cref)+'</div></header>'
    +'<div style="position:absolute;left:22px;right:22px;bottom:30px"><div style="font-size:12px;font-weight:700;letter-spacing:2px;color:'+RC+'">PREPARAÇÃO FÍSICA PARA LUTADORES</div>'
    +'<h1 class="tk" style="margin:8px 0 0;font-size:min(100px,25vw);line-height:.78;text-transform:uppercase">Último<br><span style="color:'+R+'">round</span><br>inteiro.</h1>'
    +'<p style="margin:14px 0 0;font-size:15px;line-height:1.55;color:'+T2+'">Força, explosão e fôlego para você chegar no fim da luta com gás de sobra.'+(d.cidade?'<br><span style="font-weight:600;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:38px 22px 0"><h2 style="margin-bottom:10px">Prazer, <span style="color:'+R+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+T2+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* MODALIDADE */
  h+='<section style="padding:38px 22px 0"><h2>Sua modalidade</h2><div role="group" aria-label="Modalidade" style="display:flex;flex-wrap:wrap;gap:8px">'
    +MO.map(function(m,i){ return '<button type="button" class="mo'+(i?'':' on')+'" data-m33m="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+m.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:20px;border-left:6px solid '+R+';background:'+C1+'"><div class="tk" id="m33mn" style="font-size:34px;line-height:1;text-transform:uppercase"></div><p id="m33mx" style="margin:8px 0 4px;font-size:14.5px;line-height:1.55;color:'+T2+'"></p><div id="m33mb"></div></div></section>';
  /* ROUNDS */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Quantos rounds?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">O condicionamento é montado para o formato da sua luta.</p>'
    +'<div role="group" aria-label="Formato" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'+FO.map(function(f,i){ return '<button type="button" class="fo'+(i?'':' on')+'" data-m33f="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+f.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:20px;background:'+TX+';color:'+BG+'"><div id="m33fr" style="display:flex;gap:6px"></div>'
    +'<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:14px"><span style="font-size:14px;font-weight:600">Tempo total de luta</span><span class="tk" id="m33ft" style="font-size:40px;line-height:1;white-space:nowrap"></span></div><p id="m33fx" style="margin:6px 0 0;font-size:14.5px;line-height:1.5"></p></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;background:'+C1+';border-left:4px solid '+R+'"><div style="flex:0 0 44px;height:44px;border:2px solid '+R+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,RC,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m33p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="tk" style="font-size:30px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;background:'+R+';color:#FFFFFF"><p id="m33tt" style="margin:0;font-size:17px;line-height:1.45;font-weight:600"></p><div id="m33tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m33d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m33d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+R+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="margin:0;font-size:62px;line-height:.82">Treina como <span style="color:'+R+'">quem vai lutar.</span></h2>'
    +'<a id="m33w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;background:'+TX+';color:'+BG+';font-weight:700;font-size:16px;text-align:left;text-decoration:none"><span id="m33we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22).replace('<svg ','<svg class="so" ')+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#8E8E8E">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8E8E8E")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var mi=0, fi=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function mod(){ var m=MO[mi]; $("m33mn").textContent=m.n; $("m33mx").textContent=m.x;
    $("m33mb").innerHTML=m.b.map(function(x){ var t=x[1]>=9?"prioridade":(x[1]>=7?"alta":"média"); return '<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600"><span>'+x[0]+'</span><span style="color:'+RC+'">'+t+'</span></div><div style="margin-top:5px;height:8px;background:'+C2+'"><div style="height:100%;width:'+(x[1]*10)+'%;background:'+R+';transition:width .4s"></div></div></div>'; }).join(""); cta(); }
  function fmt(){ var f=FO[fi], r=""; for(var i=1;i<=f.r;i++) r+='<span class="tk" style="flex:1;height:40px;background:'+R+';display:flex;align-items:center;justify-content:center;color:#FFFFFF;font-size:22px">R'+i+'</span>';
    $("m33fr").innerHTML=r; $("m33ft").textContent=(f.r*f.m)+" min"; $("m33fx").textContent=f.x; cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m33w").href=MP.waLink(d,"Olá! Vi sua página. Luto "+MO[mi].n+" ("+FO[fi].n+") e quero minha preparação física."+(p?" Plano: "+p.nome+".":"")); $("m33we").textContent=p?"Quero o plano "+p.nome:"Começar minha preparação"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m33tt").textContent="“"+x.texto+"”"; $("m33tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  mod(); fmt(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m33m],[data-m33f],[data-m33p],[data-m33d]"); if(!b) return;
    if(b.dataset.m33m!=null){ mi=+b.dataset.m33m; marca("m33m",b); mod(); return; }
    if(b.dataset.m33f!=null){ fi=+b.dataset.m33f; marca("m33f",b); fmt(); return; }
    if(b.dataset.m33d!=null){ di=(di+(+b.dataset.m33d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m33p; marca("m33p",b); cta(); });
};
