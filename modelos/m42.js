/* Modelo 42 · Mobilidade */
MP.M[42]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#EEF0E8", TX="#1F2B22", A="#3E5C47", V="#6F8F5E", SF="#DDE5D3", BD="#C9D3BD", M="#44544A";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m42css","body,html{background:#EEF0E8!important;color:#1F2B22}.m42{font-family:Inter,sans-serif;background:#EEF0E8;color:#1F2B22;min-height:100vh;overflow:hidden}"
    +".m42 .ds{font-family:'DM Serif Display',serif;font-weight:400}.m42 .ey{font-size:12px;font-weight:700;letter-spacing:2px;color:#6F8F5E}.m42 h2{margin:6px 0 0;font-family:'DM Serif Display',serif;font-weight:400;font-size:32px;line-height:1.1}"
    +".m42 .ar{min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid #C9D3BD;background:#FFFFFF;color:#1F2B22;font-family:Inter,sans-serif;font-weight:600;font-size:14px;cursor:pointer}.m42 .ar.on{border-color:#3E5C47;background:#3E5C47;color:#FFFFFF}"
    +".m42 .tp{min-height:48px;border-radius:14px;border:0;background:#FFFFFF;color:#1F2B22;font-family:'DM Serif Display',serif;font-size:20px;cursor:pointer}.m42 .tp.on{background:#6F8F5E;color:#FFFFFF}"
    +".m42 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px;border-radius:20px;border:2px solid #DDE5D3;background:#FFFFFF;color:#1F2B22;font-family:Inter,sans-serif;cursor:pointer}.m42 .pq.on{border-color:#3E5C47}"
    +".m42 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var AR=[["Pescoço","Mobilidade de pescoço e ombros"],["Ombros","Abertura de peito e ombro"],["Coluna","Rotação e flexão da coluna"],["Quadril","Abertura de quadril"],["Posterior da coxa","Alongamento de posterior"],["Tornozelo","Mobilidade de tornozelo"]];
  var TP=[10,20,30], ST=[["Avaliação de movimento","Vejo onde o corpo trava antes de montar a aula."],["Aula guiada","Movimentos lentos, respiração e alongamento no seu limite."],["Rotina para casa","Poucos minutos por dia para manter o que ganhou."]];
  var h='<div class="pg m42">';
  /* TOPO */
  h+='<section style="padding:18px 20px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px;color:'+A+'"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<h1 class="ds" style="margin:22px 0 0;font-size:min(52px,13.4vw);line-height:1">Solte o<br><i style="color:'+V+'">corpo.</i></h1>'
    +'<div style="position:relative;margin-top:20px;height:400px;border-radius:180px 180px 180px 24px;overflow:hidden;background:'+BD+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div>'
    +'<p style="margin:18px 0 0;font-size:16px;line-height:1.55;color:'+M+'">Aulas de mobilidade e alongamento para quem vive travado, passa o dia sentado ou quer se mexer melhor no treino.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 20px 0"><div class="ey">QUEM CONDUZ A AULA</div><h2 style="margin-bottom:10px">Prazer, <i style="color:'+V+'">'+p1+'</i></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* TESTE */
  h+='<section style="padding:44px 20px 0"><div class="ey">TESTE RÁPIDO</div><h2>Onde você sente mais travado?</h2><p style="margin:6px 0 0;font-size:14px;color:'+M+'">Pode marcar mais de um.</p>'
    +'<div role="group" aria-label="Regiões" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">'+AR.map(function(x,i){ var on=i===0||i===2; return '<button type="button" class="ar'+(on?' on':'')+'" data-m42a="'+i+'" aria-pressed="'+(on?'true':'false')+'">'+x[0]+'</button>'; }).join("")+'</div>'
    +'<div class="ey" style="margin-top:18px;letter-spacing:1px">TEMPO QUE VOCÊ TEM</div><div role="group" aria-label="Tempo" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px">'
    +TP.map(function(x,i){ return '<button type="button" class="tp'+(i===1?' on':'')+'" data-m42t="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x+' min</button>'; }).join("")+'</div>'
    +'<div style="margin-top:16px;padding:22px;border-radius:24px;background:#FFFFFF"><div class="ds" id="m42rt" style="font-size:24px"></div><div id="m42rl" style="display:flex;flex-direction:column;margin-top:10px" aria-live="polite"></div></div></section>';
  /* PASSOS */
  h+='<section style="padding:44px 20px 0"><div style="display:flex;flex-direction:column;gap:10px">'
    +ST.map(function(x,i){ return '<div style="display:flex;gap:14px;padding:18px;border-radius:20px;background:'+SF+'"><span class="ds" style="font-size:30px;color:'+A+'">'+(i+1)+'</span><span style="font-size:14px;line-height:1.5"><b>'+x[0]+'</b><br>'+x[1]+'</span></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 20px 0"><h2 style="margin:0 0 14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:#FFFFFF"><div style="flex:0 0 44px;height:44px;border-radius:50%;background:'+SF+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 20px 0"><div style="padding:24px;border-radius:24px;background:'+A+';color:#FFFFFF"><p id="m42tt" class="ds" style="margin:0;font-style:italic;font-size:22px;line-height:1.35"></p><div id="m42tn" style="margin-top:10px;font-size:13px;font-weight:700;color:'+SF+'"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m42d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m42d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+A+'">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 20px 0"><h2 style="margin:0 0 14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m42p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="ds" style="font-size:22px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 20px 0"><a id="m42w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;border-radius:99px;background:'+A+';color:#FFFFFF;font-weight:700;font-size:16px;text-align:center;text-decoration:none"><span id="m42we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",20)+'</a></section>';
  h+='<footer style="padding:34px 20px 110px;text-align:center;font-size:12px;line-height:1.7;color:#5E6B61">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#5E6B61")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var sel=[1,0,1,0,0,0], ti=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function rot(){ var ls=AR.filter(function(x,i){ return sel[i]; }).map(function(x){ return x[1]; }); if(!ls.length) ls=["Mobilidade geral do corpo"];
    var tot=TP[ti], cada=Math.max(2,Math.floor((tot-4)/ls.length)), r=[["Respiração e aquecimento",2]].concat(ls.map(function(t){ return [t,cada]; })).concat([["Relaxamento final",2]]);
    $("m42rt").textContent="Sua aula de "+tot+" min";
    $("m42rl").innerHTML=r.map(function(x,i){ return '<div style="display:flex;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid #E2E6DB"><span style="flex:0 0 auto;width:28px;height:28px;border-radius:99px;background:'+SF+';color:'+A+';font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center">'+(i+1)+'</span><span style="flex:1;font-size:14px;font-weight:600">'+x[0]+'</span><span style="font-size:13px;color:'+V+';font-weight:700;white-space:nowrap">'+x[1]+' min</span></div>'; }).join(""); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m42w").href=MP.waLink(d,"Olá! Vi sua página e quero agendar a avaliação de mobilidade."+(p?" Plano: "+p.nome+".":"")); $("m42we").textContent=p?"Quero o plano "+p.nome:"Agendar minha avaliação"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m42tt").textContent="“"+x.texto+"”"; $("m42tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  rot(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m42a],[data-m42t],[data-m42p],[data-m42d]"); if(!b) return;
    if(b.dataset.m42a!=null){ var k=+b.dataset.m42a; sel[k]=sel[k]?0:1; b.classList.toggle("on",!!sel[k]); b.setAttribute("aria-pressed",sel[k]?"true":"false"); rot(); return; }
    if(b.dataset.m42t!=null){ ti=+b.dataset.m42t; marca("m42t",b); rot(); return; }
    if(b.dataset.m42d!=null){ di=(di+(+b.dataset.m42d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m42p; marca("m42p",b); cta(); });
};
