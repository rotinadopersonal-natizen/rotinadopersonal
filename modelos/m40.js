/* Modelo 40 · Futebol */
MP.M[40]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#0F3D24", TX="#FFFFFF", Y="#F5D300", GR="#14502F", G="#D2E5D9", G2="#B9D3C4";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap");
  MP.css("m40css","body,html{background:#0F3D24!important;color:#FFFFFF}.m40{font-family:Inter,sans-serif;background:repeating-linear-gradient(180deg,#14502F 0 60px,#0F4527 60px 120px);color:#FFFFFF;min-height:100vh;overflow:hidden}"
    +".m40 .an{font-family:Anton,sans-serif;font-weight:400}.m40 .ey{font-family:Anton,sans-serif;font-size:16px;letter-spacing:2px;color:#F5D300}.m40 h2{margin:4px 0 0;font-family:Anton,sans-serif;font-weight:400;font-size:36px;line-height:1.05;text-transform:uppercase}"
    +".m40 .po{position:absolute;width:52px;height:52px;margin-left:-26px;border-radius:99px;border:3px solid #FFFFFF;background:#0F3D24;color:#FFFFFF;font-family:Anton,sans-serif;font-size:15px;cursor:pointer;padding:0}.m40 .po.on{background:#F5D300;color:#0F3D24}"
    +".m40 .fs{min-height:52px;padding:4px;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-family:Inter,sans-serif;font-weight:800;font-size:13px;cursor:pointer}.m40 .fs.on{background:#FFFFFF;color:#0F3D24}"
    +".m40 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border:3px solid rgba(255,255,255,.35);background:rgba(0,0,0,.28);color:#FFFFFF;font-family:Inter,sans-serif;cursor:pointer}.m40 .pq.on{border-color:#F5D300}"
    +".m40 .sb{width:44px;height:44px;border:2px solid #0F3D24;background:transparent;color:#0F3D24;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var NV=["","Base","Importante","Muito importante"];
  var PO=[{s:"GOL",n:"Goleiro",x:"50%",y:"232px",t:"Explosão curta, salto e reação. Tudo em poucos segundos.",c:[["Explosão e salto",3],["Reação",3],["Resistência",1]]},
    {s:"ZAG",n:"Zagueiro",x:"50%",y:"168px",t:"Força no contato, cabeceio e arranque para cobrir o espaço.",c:[["Força",3],["Arranque",2],["Resistência",2]]},
    {s:"LAT",n:"Lateral",x:"16%",y:"120px",t:"Sobe e desce o jogo todo. Precisa de fôlego e velocidade repetida.",c:[["Resistência",3],["Velocidade",3],["Força",1]]},
    {s:"MEI",n:"Meio-campo",x:"50%",y:"96px",t:"Quem mais corre em campo. Fôlego e troca de direção o tempo todo.",c:[["Resistência",3],["Troca de direção",3],["Força",2]]},
    {s:"ATA",n:"Atacante",x:"70%",y:"30px",t:"Arranque, finalização e proteção da bola contra o zagueiro.",c:[["Arranque",3],["Força",2],["Resistência",2]]}];
  var FS=[{n:"Pré-temporada",t:"Construir a base",x:"Força e fôlego antes dos jogos começarem. É a fase que mais previne lesão."},{n:"Campeonato",t:"Manter e render",x:"Treino mais curto, que mantém a força sem deixar a perna pesada para o jogo."},{n:"Pelada",t:"Jogar sem se machucar",x:"Para quem joga uma ou duas vezes por semana e quer aguentar o jogo inteiro."}];
  var h='<div class="pg m40">';
  /* TOPO */
  h+='<section style="position:relative;padding:18px 20px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<div style="position:relative;margin-top:16px;height:430px;border:3px solid #FFFFFF;overflow:hidden;background:'+BG+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(15,61,36,.9) 100%)"></div>'
    +'<div aria-hidden="true" style="position:absolute;left:50%;bottom:-60px;width:120px;height:120px;margin-left:-60px;border:3px solid #FFFFFF;border-radius:99px"></div>'
    +'<div class="an" style="position:absolute;left:14px;top:14px;padding:6px 10px;background:'+Y+';color:'+BG+';font-size:16px;letter-spacing:1px">Nº 10</div></div>'
    +'<h1 class="an" style="margin:20px 0 0;font-size:min(64px,16.2vw);line-height:.95;text-transform:uppercase">Chegue<br>inteiro no<br><span style="color:'+Y+'">2º tempo</span></h1>'
    +'<p style="margin:12px 0 0;font-size:15px;line-height:1.55;color:'+G+'">Preparação física para quem joga futebol, de pelada a campeonato: mais arranque, mais fôlego e menos lesão.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 20px 0"><div class="ey">O TREINADOR</div><h2 style="margin-bottom:10px">Prazer, <span style="color:'+Y+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+G+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* POSIÇÃO */
  h+='<section style="padding:44px 20px 0"><div class="ey">ESCALAÇÃO</div><h2>Qual a sua posição?</h2><div role="group" aria-label="Posições" style="position:relative;margin-top:14px;height:300px;border:3px solid rgba(255,255,255,.8)">'
    +'<div aria-hidden="true" style="position:absolute;left:0;right:0;top:50%;height:2px;background:rgba(255,255,255,.6)"></div><div aria-hidden="true" style="position:absolute;left:50%;bottom:0;width:130px;height:50px;margin-left:-65px;border:2px solid rgba(255,255,255,.6);border-bottom:0"></div>'
    +PO.map(function(x,i){ return '<button type="button" class="po'+(i===3?' on':'')+'" data-m40o="'+i+'" aria-pressed="'+(i===3?'true':'false')+'" aria-label="'+x.n+'" style="left:'+x.x+';top:'+x.y+'">'+x.s+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:20px;background:#FFFFFF;color:'+BG+'"><div class="an" id="m40on" style="font-size:26px;text-transform:uppercase"></div><p id="m40ot" style="margin:6px 0 0;font-size:14px;line-height:1.5;color:#2E5A41"></p><div id="m40oc" style="display:flex;flex-direction:column;gap:10px;margin-top:14px" aria-live="polite"></div></div></section>';
  /* FASE */
  h+='<section style="padding:44px 20px 0"><h2>Em que fase você está?</h2><div role="group" aria-label="Fases" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:14px">'
    +FS.map(function(x,i){ return '<button type="button" class="fs'+(i?'':' on')+'" data-m40f="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:18px 20px;background:rgba(0,0,0,.28)"><div class="an" id="m40ft" style="font-size:22px;color:'+Y+';text-transform:uppercase"></div><p id="m40fx" style="margin:6px 0 0;font-size:14px;line-height:1.55;color:'+G+'"></p></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;background:rgba(0,0,0,.28);border:2px solid rgba(255,255,255,.35)"><div style="flex:0 0 44px;height:44px;border-radius:50%;border:2px solid '+Y+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,Y,22)+'</div><div><div style="font-weight:800;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+G+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:22px;background:'+Y+';color:'+BG+'"><p id="m40tt" class="an" style="margin:0;font-size:24px;line-height:1.2;text-transform:uppercase"></p><div id="m40tn" style="margin-top:10px;font-size:13px;font-weight:800"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m40d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m40d="1" aria-label="Próximo depoimento" style="background:'+BG+';color:'+Y+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m40p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="an" style="font-size:24px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m40w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:60px;padding:0 22px;background:'+Y+';color:'+BG+';font-weight:800;font-size:16px;text-align:left;text-decoration:none"><span id="m40we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+G2+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(G2)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var oi=3, fi=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function pos(){ var x=PO[oi]; $("m40on").textContent=x.n; $("m40ot").textContent=x.t;
    $("m40oc").innerHTML=x.c.map(function(c){ return '<div><div style="display:flex;justify-content:space-between;gap:10px;font-size:13px;font-weight:700"><span>'+c[0]+'</span><span>'+NV[c[1]]+'</span></div><div style="margin-top:4px;height:8px;background:#E1EBE4"><div style="width:'+Math.round(c[1]/3*100)+'%;height:100%;background:'+GR+'"></div></div></div>'; }).join(""); cta(); }
  function fase(){ $("m40ft").textContent=FS[fi].t; $("m40fx").textContent=FS[fi].x; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m40w").href=MP.waLink(d,"Olá! Vi sua página. Jogo de "+PO[oi].n.toLowerCase()+" e quero melhorar meu preparo físico."+(p?" Plano: "+p.nome+".":"")); $("m40we").textContent=p?"Quero o plano "+p.nome:"Quero entrar em forma pro jogo"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m40tt").textContent="“"+x.texto+"”"; $("m40tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  pos(); fase(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m40o],[data-m40f],[data-m40p],[data-m40d]"); if(!b) return;
    if(b.dataset.m40o!=null){ oi=+b.dataset.m40o; marca("m40o",b); pos(); return; }
    if(b.dataset.m40f!=null){ fi=+b.dataset.m40f; marca("m40f",b); fase(); return; }
    if(b.dataset.m40d!=null){ di=(di+(+b.dataset.m40d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m40p; marca("m40p",b); cta(); });
};
