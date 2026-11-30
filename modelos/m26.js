/* Modelo 26 · Dupla e Trio */
MP.M[26]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#07070F", TX="#F1F0FA", CI="#00E5FF", MG="#FF2BD6", T="#B9B6CC", C1="#12121F", C2="#2A2840";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m26css","body,html{background:#07070F!important;color:#F1F0FA}.m26{font-family:Inter,sans-serif;background:#07070F;color:#F1F0FA;min-height:100vh;overflow:hidden}"
    +".m26 .ch{font-family:'Chakra Petch',sans-serif;font-weight:700}.m26 h2{margin:0 0 14px;font-family:'Chakra Petch',sans-serif;font-weight:700;font-size:34px;line-height:1;text-transform:uppercase}"
    +".m26 .ci{color:#00E5FF;text-shadow:0 0 8px rgba(0,229,255,.75),0 0 24px rgba(0,229,255,.4)}.m26 .mg{color:#FF2BD6;text-shadow:0 0 8px rgba(255,43,214,.75),0 0 24px rgba(255,43,214,.4)}"
    +"@keyframes m26f{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.m26 .fl{animation:m26f 3s ease-in-out infinite}"
    +".m26 .gp{height:70px;border-radius:16px;border:2px solid #2A2840;background:transparent;color:#F1F0FA;font-family:'Chakra Petch',sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.m26 .gp.on{background:#1B1A2E;border-color:#00E5FF;box-shadow:0 0 18px rgba(0,229,255,.4)}"
    +".m26 .fq{height:48px;border-radius:12px;border:2px solid #2A2840;background:transparent;color:#F1F0FA;font-family:'Chakra Petch',sans-serif;font-weight:700;font-size:17px;cursor:pointer}.m26 .fq.on{border-color:#FF2BD6;color:#FF2BD6}"
    +".m26 .pq{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #2A2840;background:#12121F;color:#F1F0FA;font-family:Inter,sans-serif;cursor:pointer}.m26 .pq.on{border-color:#00E5FF;box-shadow:0 0 18px rgba(0,229,255,.35)}"
    +".m26 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FF2BD6;background:transparent;color:#FF2BD6;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var GR=[["1","Individual"],["2","Dupla"],["3","Trio"]], FQ=[["2x",2],["3x",3],["5x",5]];
  var PS=[["Avaliação de cada um","Cada pessoa tem a sua avaliação e os seus objetivos."],["Mesmo treino, ajustes diferentes","O treino é um só, mas carga, séries ou exercício mudam para cada aluno."],["Horário fixo do grupo","Vocês escolhem juntos o melhor horário."],["Evolução individual","Cada um acompanha a própria evolução no app."]];
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;font-family:Inter,sans-serif;letter-spacing:0;text-transform:none;text-shadow:none;vertical-align:middle">Exemplo</span>'; };
  var h='<div class="pg m26">';
  /* TOPO */
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div class="ch" style="font-size:20px">'+e(p0.toUpperCase())+' <span class="ci">+</span><span class="mg">1</span></div><div style="font-size:11.5px;font-weight:600;color:'+T+'">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:10px 22px 0"><div style="position:relative;height:400px"><div class="fl" style="position:absolute;left:0;top:0;width:230px;height:310px;border-radius:24px;overflow:hidden;background:'+C1+';box-shadow:0 0 0 2px '+CI+',0 0 28px rgba(0,229,255,.45)">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div>'
    +'<div style="position:absolute;right:0;bottom:0;width:190px;height:230px;border-radius:24px;background:'+C1+';box-shadow:0 0 0 2px '+MG+',0 0 28px rgba(255,43,214,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:16px">'
    +MP.ic('<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 2 6 5.5"/>',MG,54)+'<span class="ch" style="font-size:17px;line-height:1.2">Seu lugar<br>no treino</span></div></div>'
    +'<h1 class="ch" style="margin:26px 0 0;font-size:56px;line-height:.95;text-transform:uppercase">Treino é<br>melhor <span class="ci">em</span> <span class="mg">grupo.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.55;color:'+T+'">Personal em dupla ou trio: o mesmo cuidado, ajustado para cada um'+(d.cidade?'. Atendimento em '+e(d.cidade):'')+'.</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2>Prazer, <span class="ci">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+T+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* MONTE SEU GRUPO */
  h+='<section style="padding:44px 22px 0"><div class="ci" style="font-size:12px;font-weight:700;letter-spacing:2px">MONTE SEU GRUPO</div><h2 style="margin-top:6px">Quem vai treinar com você?</h2>'
    +'<div style="font-size:13px;color:'+T+';margin-bottom:8px">Quantas pessoas?</div><div role="group" aria-label="Quantas pessoas" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'
    +GR.map(function(g,i){ return '<button type="button" class="gp'+(i===1?' on':'')+'" data-m26g="'+i+'" aria-pressed="'+(i===1?'true':'false')+'"><span style="font-weight:700;font-size:26px;line-height:1">'+g[0]+'</span><span style="font-size:12.5px;font-weight:600">'+g[1]+'</span></button>'; }).join("")+'</div>'
    +'<div style="font-size:13px;color:'+T+';margin:14px 0 8px">Quantas vezes por semana?</div><div role="group" aria-label="Vezes por semana" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'
    +FQ.map(function(f,i){ return '<button type="button" class="fq'+(i===1?' on':'')+'" data-m26f="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+f[0]+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:22px;border-radius:22px;background:'+C1+';border:1px solid '+C2+'"><div style="font-size:13px;color:'+T+'">Seu treino</div><div class="ci ch" id="m26r" style="font-size:42px;line-height:1.05;margin-top:4px"></div>'
    +'<div style="display:flex;justify-content:space-between;gap:10px;margin-top:14px;padding-top:14px;border-top:1px solid '+C2+'"><div><div style="font-size:12px;color:'+T+'">Sessões no mês</div><div class="ch" id="m26s" style="font-size:22px"></div></div><div style="text-align:right"><div style="font-size:12px;color:'+T+'">Por semana</div><div class="mg ch" id="m26v" style="font-size:22px"></div></div></div></div></section>';
  /* COMO FUNCIONA */
  h+='<section style="padding:44px 22px 0"><h2>Como funciona '+tag(T)+'</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +PS.map(function(p,i){ var c=i%2?MG:CI; return '<div style="display:flex;gap:14px;align-items:flex-start;padding:16px;border-radius:18px;background:'+C1+';border:1px solid '+C2+'"><span class="ch" style="flex:0 0 38px;height:38px;border-radius:50%;border:2px solid '+c+';color:'+c+';display:flex;align-items:center;justify-content:center;font-size:17px">'+(i+1)+'</span><span><span style="display:block;font-weight:700;font-size:15.5px">'+p[0]+'</span><span style="display:block;margin-top:3px;font-size:13.5px;line-height:1.5;color:'+T+'">'+p[1]+'</span></span></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x,i){ var c=i%2?MG:CI; return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;background:'+C1+';border:1px solid '+C2+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;border:2px solid '+c+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,c,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+T+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:6px">Planos</h2><p style="margin:0 0 14px;font-size:14px;color:'+T+'">Toque para escolher.</p><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m26p="'+i+'" aria-pressed="false"><span style="font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="ch" style="font-size:22px;color:'+CI+';white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+C1+';box-shadow:0 0 0 2px '+MG+',0 0 22px rgba(255,43,214,.35)"><p id="m26tt" style="margin:0;font-size:17px;line-height:1.45;font-weight:600"></p><div class="mg" id="m26tn" style="margin-top:10px;font-size:13px;font-weight:700"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:flex-start;gap:8px;margin-top:14px"><button type="button" class="sb" data-m26d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m26d="1" aria-label="Próximo depoimento" style="background:'+MG+';color:'+BG+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="font-size:46px;line-height:.98;margin:0">Bora treinar <span class="mg">junto?</span></h2>'
    +'<a id="m26w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+CI+';color:'+BG+';font-weight:800;font-size:16px;text-decoration:none;box-shadow:0 0 24px rgba(0,229,255,.45)"><span id="m26we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a>'
    +'<a id="m26cv" href="#" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;margin-top:10px;min-height:52px;border-radius:16px;border:2px solid '+MG+';color:'+MG+';font-weight:700;font-size:15px;text-decoration:none">Enviar convite para um amigo</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#8A879E">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#8A879E")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var gi=1, fi=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  $("m26cv").href="https://wa.me/?text="+encodeURIComponent("Bora treinar comigo em dupla ou trio com "+(d.nome||"o personal")+"? Olha a página: "+location.origin+location.pathname);
  function res(){ $("m26r").textContent=GR[gi][1]; $("m26s").textContent=(FQ[fi][1]*4)+" sessões"; $("m26v").textContent=FQ[fi][0]; cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m26w").href=MP.waLink(d,"Olá! Vi sua página e quero treinar "+(gi?"em "+GR[gi][1].toLowerCase():"individual")+", "+FQ[fi][0]+" por semana."+(p?" Plano: "+p.nome+".":"")); $("m26we").textContent=p?"Quero o plano "+p.nome:(gi?"Montar meu grupo":"Quero treinar"); }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m26tt").textContent="“"+x.texto+"”"; $("m26tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  res(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m26g],[data-m26f],[data-m26p],[data-m26d]"); if(!b) return;
    if(b.dataset.m26g!=null){ gi=+b.dataset.m26g; marca("m26g",b); res(); return; }
    if(b.dataset.m26f!=null){ fi=+b.dataset.m26f; marca("m26f",b); res(); return; }
    if(b.dataset.m26d!=null){ di=(di+(+b.dataset.m26d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m26p; marca("m26p",b); cta(); });
};
