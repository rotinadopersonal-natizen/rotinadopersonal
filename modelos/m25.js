/* Modelo 25 · Shape Neon */
MP.M[25]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#050505", TX="#F2F2F2", V="#C6FF00", G="#8F8F8F", T="#BDBDBD", C1="#101010", C2="#262626";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Saira+Extra+Condensed:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m25css","body,html{background:#050505!important;color:#F2F2F2}.m25{font-family:Inter,sans-serif;background:#050505;color:#F2F2F2;min-height:100vh;overflow:hidden}"
    +".m25 .sx{font-family:'Saira Extra Condensed',sans-serif;font-weight:900}.m25 h2{margin:0 0 6px;font-family:'Saira Extra Condensed',sans-serif;font-weight:900;font-size:50px;line-height:.9;text-transform:uppercase}"
    +".m25 .ne{color:#C6FF00;text-shadow:0 0 6px rgba(198,255,0,.8),0 0 22px rgba(198,255,0,.5)}.m25 .cx{box-shadow:0 0 0 2px #C6FF00,0 0 18px rgba(198,255,0,.55),inset 0 0 18px rgba(198,255,0,.25)}"
    +"@keyframes m25p{0%,19%,21%,60%,62%,100%{opacity:1}20%,61%{opacity:.35}}.m25 .pi{animation:m25p 4s linear infinite}"
    +".m25 .op{height:58px;border-radius:14px;border:2px solid #333;background:transparent;color:#F2F2F2;font-family:'Saira Extra Condensed',sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}.m25 .op.on{background:#C6FF00;border-color:#C6FF00;color:#050505}"
    +".m25 .pq{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #262626;background:#101010;color:#F2F2F2;font-family:Inter,sans-serif;cursor:pointer}.m25 .pq.on{border-color:#C6FF00;box-shadow:0 0 18px rgba(198,255,0,.35)}"
    +".m25 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #C6FF00;background:transparent;color:#C6FF00;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var OP=[{d:"2",n:"AB",s:"Corpo dividido em 2",t:[["A","Superiores: peito, costas, ombros e braços"],["B","Inferiores: quadríceps, posteriores, glúteos e panturrilha"]]},
    {d:"3",n:"ABC",s:"Corpo dividido em 3",t:[["A","Peito, ombros e tríceps"],["B","Costas e bíceps"],["C","Pernas completas e core"]]},
    {d:"4",n:"ABCD",s:"Corpo dividido em 4",t:[["A","Peito e tríceps"],["B","Quadríceps e panturrilha"],["C","Costas e bíceps"],["D","Posteriores, glúteos e ombros"]]},
    {d:"5",n:"ABCDE",s:"Corpo dividido em 5",t:[["A","Peito"],["B","Costas"],["C","Quadríceps e panturrilha"],["D","Ombros e braços"],["E","Posteriores e glúteos"]]}];
  var PI=[["01","Volume certo","Séries por grupo pensadas para você."],["02","Carga anotada","Toda semana a gente sabe se evoluiu."],["03","Técnica","Execução e amplitude antes de peso."],["04","Fases","O treino muda na hora certa, não por tédio."]];
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Inter,sans-serif;letter-spacing:0;text-transform:none;text-shadow:none;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m25">';
  /* TOPO */
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="sx" style="font-size:26px;letter-spacing:1px">'+e(p0.toUpperCase())+' <span class="ne">SHAPE</span></div><div style="font-size:11.5px;font-weight:600;color:'+T+'">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:6px 22px 0"><div class="cx" style="position:relative;height:430px;border-radius:26px;overflow:hidden;background:'+C1+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.25) brightness(.85)">':'')
    +'<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 4px)"></div>'
    +'<div style="position:absolute;left:14px;top:14px;padding:6px 10px;border-radius:8px;background:'+V+';color:'+BG+';font-size:12px;font-weight:800;letter-spacing:1px">MUSCULAÇÃO</div></div>'
    +'<h1 class="sx" style="margin:24px 0 0;font-size:92px;line-height:.82;text-transform:uppercase">Construa<br><span class="ne pi">o shape.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.55;color:'+T+'">Treino de musculação com volume, carga e técnica sob controle. Cada série tem um porquê'+(d.cidade?'. Atendimento em '+e(d.cidade):'')+'.</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2>Prazer, <span class="ne">'+p1+'</span></h2><p style="margin:10px 0 0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* DIVISÃO */
  h+='<section style="padding:44px 22px 0"><div style="font-size:12px;font-weight:700;letter-spacing:2px;color:'+V+'">MONTE A SUA SEMANA</div><h2 style="margin-top:6px">Quantos dias você treina?</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque e veja a divisão. '+tag(G)+'</p>'
    +'<div role="group" aria-label="Dias por semana" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">'+OP.map(function(o,i){ return '<button type="button" class="op'+(i===1?' on':'')+'" data-m25o="'+i+'" aria-pressed="'+(i===1?'true':'false')+'"><span style="font-weight:900;font-size:26px">'+o.d+'</span><span style="font-family:Inter,sans-serif;font-weight:600;font-size:11px">dias</span></button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:18px;border-radius:22px;background:'+C1+';border:1px solid '+C2+'"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><span class="ne sx" id="m25dn" style="font-size:40px;line-height:1"></span><span id="m25ds" style="font-size:13px;color:'+G+'"></span></div><div id="m25dt" style="display:flex;flex-direction:column;gap:8px;margin-top:14px"></div></div></section>';
  /* MÉTODO */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Nada de treino <span class="ne">aleatório</span></h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
    +PI.map(function(p){ return '<div style="padding:16px;border-radius:18px;background:'+C1+';border:1px solid '+C2+'"><div class="ne sx" style="font-size:34px;line-height:1">'+p[0]+'</div><div style="margin-top:6px;font-weight:700;font-size:15px">'+p[1]+'</div><div style="margin-top:4px;font-size:13px;line-height:1.45;color:'+G+'">'+p[2]+'</div></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:'+C1+';border:1px solid '+C2+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+V+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,BG,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+G+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m25p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="sx" style="font-size:30px;color:'+V+';white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div class="cx" style="padding:22px;border-radius:22px;background:#0B0B0B"><p id="m25tt" style="margin:0;font-size:17px;line-height:1.45;font-weight:600"></p><div id="m25tn" style="margin-top:10px;font-size:13px;font-weight:700;color:'+V+'"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m25d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m25d="1" aria-label="Próximo depoimento" style="background:'+V+';color:'+BG+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="font-size:64px;line-height:.86;margin:0">Bora pra <span class="ne">próxima série.</span></h2>'
    +'<a id="m25w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+V+';color:'+BG+';font-weight:800;font-size:16px;text-decoration:none;box-shadow:0 0 24px rgba(198,255,0,.45)"><span id="m25we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var oi=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function div(){ var o=OP[oi]; $("m25dn").textContent=o.n; $("m25ds").textContent=o.s; $("m25dt").innerHTML=o.t.map(function(t){ return '<div style="display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;background:#191919"><span class="sx" style="flex:0 0 42px;height:42px;border-radius:10px;background:'+V+';color:'+BG+';display:flex;align-items:center;justify-content:center;font-size:24px">'+t[0]+'</span><span style="font-size:14.5px;font-weight:600;line-height:1.35">'+t[1]+'</span></div>'; }).join(""); cta(); }
  function cta(){ var o=OP[oi], p=pi>=0?pl[pi]:null; $("m25w").href=MP.waLink(d,"Olá! Vi sua página e quero treinar "+o.d+" dias por semana (divisão "+o.n+")."+(p?" Plano: "+p.nome+".":"")); $("m25we").textContent=p?"Quero o plano "+p.nome:"Quero treinar "+o.n; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m25tt").textContent="“"+x.texto+"”"; $("m25tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  div(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m25o],[data-m25p],[data-m25d]"); if(!b) return;
    if(b.dataset.m25o!=null){ oi=+b.dataset.m25o; marca("m25o",b); div(); return; }
    if(b.dataset.m25d!=null){ di=(di+(+b.dataset.m25d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m25p; marca("m25p",b); cta(); });
};
