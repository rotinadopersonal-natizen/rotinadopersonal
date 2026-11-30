/* Modelo 24 · Cartão de Embarque */
MP.M[24]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#DCE5EC", N="#10212F", O="#C2410C", G="#5B7083", T="#3A5064", W="#FFFFFF";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Space+Mono:wght@400;700&display=swap");
  MP.css("m24css","body,html{background:#DCE5EC!important;color:#10212F}.m24{font-family:Archivo,sans-serif;background:#DCE5EC;color:#10212F;min-height:100vh;overflow:hidden}"
    +".m24 .mo{font-family:'Space Mono',monospace}.m24 h2{margin:0 0 12px;font-weight:900;font-size:30px;letter-spacing:-.5px;line-height:1.05}"
    +".m24 .pic{height:24px;background:radial-gradient(circle at 0 50%,#DCE5EC 12px,transparent 13px),radial-gradient(circle at 100% 50%,#DCE5EC 12px,transparent 13px),#FFFFFF}"
    +".m24 .bar{height:56px;background:repeating-linear-gradient(90deg,#10212F 0 2px,transparent 2px 4px,#10212F 4px 7px,transparent 7px 9px,#10212F 9px 10px,transparent 10px 13px)}"
    +"@keyframes m24voa{0%{transform:translateX(-30px)}100%{transform:translateX(400px)}}.m24 .voa{animation:m24voa 7s linear infinite}"
    +".m24 .ds{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:14px;border-radius:16px;border:2px solid #fff;background:#fff;color:#10212F;font-family:Archivo,sans-serif;text-align:left;cursor:pointer}.m24 .ds.on{background:#10212F;border-color:#10212F;color:#fff}"
    +".m24 .cl{display:flex;align-items:center;gap:12px;width:100%;padding:16px;border-radius:16px;border:2px solid #fff;background:#fff;color:#10212F;font-family:Archivo,sans-serif;text-align:left;cursor:pointer}.m24 .cl.on{border-color:#C2410C}.m24 .cl .pt{width:10px;height:10px;border-radius:50%}.m24 .cl.on .pt{background:#C2410C}"
    +".m24 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:transparent;color:#fff;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var DS=[{c:"EMG",n:"Emagrecimento",t:"12 semanas",s:["Avaliação e metas","Adaptação ao treino","Ritmo forte e constância"]},
    {c:"HIP",n:"Hipertrofia",t:"16 semanas",s:["Avaliação e técnica","Volume progressivo","Intensidade e ajustes"]},
    {c:"CND",n:"Condicionamento",t:"10 semanas",s:["Avaliação de fôlego","Base aeróbia e força","Treinos mais intensos"]},
    {c:"SAU",n:"Saúde e bem-estar",t:"Contínua",s:["Avaliação e conversa","Rotina que cabe na agenda","Evolução no seu ritmo"]}];
  var cr=String(d.cref||"").replace(/\D/g,""), voo="VOO "+e(MP.letra(d.nome)||"P")+"-"+(cr.slice(-4)||"0001");
  var aviao='<path d="M2 16l20-6-3-2-7 2-6-5-2 1 3 6-4 1-2-1-1 1z"/>';
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Archivo,sans-serif;letter-spacing:0;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m24">';
  /* TOPO */
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div style="display:flex;align-items:center;gap:8px;font-weight:900;font-size:18px;letter-spacing:.5px">'+MP.ic(aviao,O,22).replace('stroke-width="1.8"','stroke-width="2"')+'VOO '+e(p0.toUpperCase())+'</div><div class="mo" style="font-size:11px">CREF '+e(d.cref)+'</div></header>';
  h+='<div aria-hidden="true" style="position:relative;height:40px;overflow:hidden"><div style="position:absolute;left:22px;right:22px;top:19px;border-top:2px dashed #9FB2C2"></div><svg class="voa" width="28" height="28" viewBox="0 0 24 24" fill="'+N+'" style="position:absolute;top:6px"><path d="M2 16l20-6-3-2-7 2-6-5-2 1 3 6-4 1-2-1-1 1z"/></svg></div>';
  /* CAPA */
  h+='<section style="padding:12px 22px 0"><div class="mo" style="font-size:12px;font-weight:700;letter-spacing:2px;color:'+O+'">PORTÃO DE EMBARQUE</div>'
    +'<h1 style="margin:8px 0 0;font-weight:900;font-size:58px;line-height:.92;letter-spacing:-1.5px">Seu treino tem destino.</h1>'
    +'<p style="margin:14px 0 0;font-size:16px;line-height:1.5;color:'+T+'">Escolha para onde quer ir, a classe da viagem, e eu cuido da rota.</p>'
    +'<div style="display:flex;gap:14px;align-items:center;margin-top:22px;padding:14px;border-radius:18px;background:'+W+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="flex:0 0 84px;width:84px;height:104px;border-radius:10px;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="min-width:0"><div class="mo" style="font-size:11px;color:'+G+'">COMANDANTE</div><div style="font-weight:800;font-size:20px;overflow-wrap:anywhere">'+nome+'</div><div style="margin-top:4px;font-size:13.5px;line-height:1.45;color:'+T+'">Personal trainer'+(d.cidade?' · '+e(d.cidade):'')+'</div></div></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:38px 22px 0"><h2>Prazer, '+p1+'</h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* DESTINO */
  var n=1;
  h+='<section style="padding:38px 22px 0"><h2>'+(n++)+'. Escolha o destino '+tag(G)+'</h2><div role="group" aria-label="Destino" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
    +DS.map(function(x,i){ return '<button type="button" class="ds'+(i?'':' on')+'" data-m24t="'+i+'" aria-pressed="'+(i?'false':'true')+'"><span class="mo" style="font-weight:700;font-size:22px">'+x.c+'</span><span style="font-weight:700;font-size:14px">'+x.n+'</span></button>'; }).join("")+'</div></section>';
  /* CLASSE = PLANOS */
  if(pl.length) h+='<section style="padding:30px 22px 0"><h2>'+(n++)+'. Escolha a classe</h2><p style="margin:-6px 0 12px;font-size:14px;color:'+G+'">Cada classe é um plano. Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:8px">'
    +pl.map(function(x,i){ return '<button type="button" class="cl" data-m24p="'+i+'" aria-pressed="false"><span style="flex:0 0 22px;height:22px;border-radius:50%;border:2px solid '+N+';display:flex;align-items:center;justify-content:center"><span class="pt"></span></span><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="mo" style="font-weight:700;font-size:16px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* PASSAGEM */
  h+='<section style="padding:38px 22px 0"><h2>'+(n++)+'. Sua passagem</h2><div style="filter:drop-shadow(0 10px 18px rgba(16,33,47,.12))">'
    +'<div style="padding:20px 20px 16px;border-radius:22px 22px 0 0;background:'+W+'"><div class="mo" style="display:flex;justify-content:space-between;font-size:11px;color:'+G+'"><span>CARTÃO DE EMBARQUE</span><span>'+voo+'</span></div>'
    +'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px"><div><div class="mo" style="font-weight:700;font-size:40px;line-height:1">HOJ</div><div style="font-size:12.5px;color:'+G+'">Você hoje</div></div>'
    +'<svg width="46" height="24" viewBox="0 0 46 24" fill="none" stroke="'+O+'" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12h38M34 5l7 7-7 7" stroke-dasharray="4 4"/></svg>'
    +'<div style="text-align:right"><div class="mo" id="m24c" style="font-weight:700;font-size:40px;line-height:1;color:'+O+'"></div><div id="m24n" style="font-size:12.5px;color:'+G+'"></div></div></div>'
    +'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:18px"><div><div class="mo" style="font-size:10.5px;color:'+G+'">DURAÇÃO</div><div id="m24du" style="font-weight:800;font-size:15px"></div></div><div><div class="mo" style="font-size:10.5px;color:'+G+'">CLASSE</div><div id="m24cl" style="font-weight:800;font-size:15px;overflow-wrap:anywhere"></div></div></div></div>'
    +'<div class="pic" style="position:relative"><div style="position:absolute;left:18px;right:18px;top:11px;border-top:2px dashed #C3CFD9"></div></div>'
    +'<div style="padding:16px 20px 20px;border-radius:0 0 22px 22px;background:'+W+'"><div class="mo" style="font-size:10.5px;color:'+G+'">ESCALAS DA VIAGEM</div><div id="m24es" style="display:flex;flex-direction:column;gap:8px;margin-top:8px"></div>'
    +'<div class="bar" style="margin-top:16px;border-radius:4px" aria-hidden="true"></div><div class="mo" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;font-size:11px;color:'+G+'"><span>PASSAGEIRO: VOCÊ</span><span id="m24pr"></span></div></div></div></section>';
  /* BAGAGEM = COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:40px 22px 0"><h2>Bagagem incluída</h2><p style="margin:-6px 0 12px;font-size:14px;color:'+G+'">Como eu atendo.</p><div style="display:flex;flex-direction:column;gap:8px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:14px 16px;border-radius:14px;background:'+W+'"><div style="flex:0 0 42px;height:42px;border-radius:12px;background:'+N+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,"#fff",20)+'</div><div><div style="font-weight:800;font-size:15.5px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+N+';color:#fff"><div class="mo" style="font-size:11px;color:#FDBA8C">AVALIAÇÃO DO PASSAGEIRO</div>'
    +'<p id="m24dt" style="margin:10px 0 0;font-size:17px;line-height:1.45;font-weight:700"></p><div id="m24dn" style="margin-top:10px;font-size:13px;font-weight:700;color:#FDBA8C"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m24d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m24d="1" aria-label="Próximo depoimento" style="background:'+O+';border-color:'+O+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="font-size:46px;line-height:.95;letter-spacing:-1px;margin:0">Bora <span style="color:'+O+'">embarcar?</span></h2>'
    +'<a id="m24w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+O+';color:#fff;font-weight:700;font-size:16px;text-decoration:none"><span id="m24we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#fff",22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#4D6273">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#4D6273")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ti=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function pas(){ var x=DS[ti], p=pi>=0?pl[pi]:null; $("m24c").textContent=x.c; $("m24n").textContent=x.n; $("m24du").textContent=x.t; $("m24cl").textContent=p?p.nome:"A escolher";
    $("m24es").innerHTML=x.s.map(function(s){ return '<div style="display:flex;gap:10px;align-items:baseline;font-size:14px;line-height:1.4"><span style="flex:0 0 8px;height:8px;border-radius:50%;background:'+O+'"></span><span>'+s+'</span></div>'; }).join("");
    $("m24pr").textContent=p&&p.preco?p.preco:""; cta(); }
  function cta(){ var x=DS[ti], p=pi>=0?pl[pi]:null; $("m24w").href=MP.waLink(d,"Olá! Vi sua página e quero fazer check-in. Destino: "+x.n+"."+(p?" Plano: "+p.nome+".":"")); $("m24we").textContent=p?"Embarcar no plano "+p.nome:"Fazer check-in no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m24dt").textContent="“"+x.texto+"”"; $("m24dn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  pas(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m24t],[data-m24p],[data-m24d]"); if(!b) return;
    if(b.dataset.m24t!=null){ ti=+b.dataset.m24t; marca("m24t",b); pas(); return; }
    if(b.dataset.m24d!=null){ di=(di+(+b.dataset.m24d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m24p; marca("m24p",b); pas(); });
};
