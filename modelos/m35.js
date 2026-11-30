/* Modelo 35 · Empresas */
MP.M[35]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#FFFFFF", TX="#0A2540", A="#1D4ED8", SF="#EEF3FA", BD="#E3E9F2", M="#4A5D78";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");
  MP.css("m35css","body,html{background:#FFFFFF!important;color:#0A2540}.m35{font-family:'Plus Jakarta Sans',sans-serif;background:#FFFFFF;color:#0A2540;min-height:100vh;overflow:hidden}"
    +".m35 h2{margin:0 0 14px;font-weight:800;font-size:26px;line-height:1.15;letter-spacing:-.5px}.m35 .lb{font-size:13px;font-weight:700;margin:16px 0 8px}"
    +".m35 .fm{padding:14px;border-radius:14px;border:2px solid #E3E9F2;background:#FFFFFF;color:#0A2540;font-family:'Plus Jakarta Sans',sans-serif;text-align:left;cursor:pointer}.m35 .fm.on{border-color:#1D4ED8;background:#EEF3FA}"
    +".m35 .fq{height:48px;border-radius:12px;border:2px solid #E3E9F2;background:#FFFFFF;color:#0A2540;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:15px;cursor:pointer}.m35 .fq.on{border-color:#0A2540;background:#0A2540;color:#FFFFFF}"
    +".m35 .pm{width:48px;height:48px;border-radius:12px;border:0;background:#EEF3FA;color:#0A2540;font-size:24px;cursor:pointer}"
    +".m35 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:14px;border:2px solid #E3E9F2;background:#FFFFFF;color:#0A2540;font-family:'Plus Jakarta Sans',sans-serif;cursor:pointer}.m35 .pq.on{border-color:#1D4ED8;background:#EEF3FA}"
    +".m35 .sb{width:44px;height:44px;border-radius:12px;border:2px solid #1D4ED8;background:transparent;color:#1D4ED8;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var FM=[{n:"Ginástica laboral",s:"15 min no local, até 30 por turma",c:30},{n:"Treino funcional",s:"45 min, até 15 por turma",c:15}], FQ=[1,2,3];
  var EN=["Professor registrado no CREF","Aulas no horário e no espaço da empresa","Exercícios adaptados à função de cada setor","Relatório mensal de participação para o RH","Contrato com nota fiscal"];
  var ok='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="'+A+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 20px;margin-top:1px"><path d="M5 12l5 5 9-10"/></svg>';
  var h='<div class="pg m35">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px;border-bottom:1px solid '+BD+'"><div style="font-weight:800;font-size:17px">'+p1+' <span style="color:'+A+'">Corporativo</span></div><div style="font-size:11.5px;font-weight:600;color:'+M+';white-space:nowrap">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:28px 22px 0"><div style="font-size:12.5px;font-weight:700;letter-spacing:1.5px;color:'+A+'">QUALIDADE DE VIDA NA EMPRESA</div>'
    +'<h1 style="margin:10px 0 0;font-weight:800;font-size:min(40px,10.2vw);line-height:1.08;letter-spacing:-1px">Equipe que se movimenta, trabalha melhor.</h1>'
    +'<p style="margin:14px 0 0;font-size:16px;line-height:1.55;color:'+M+'">Ginástica laboral e treino funcional dentro da sua empresa, com professor registrado e relatório mensal para o RH.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p>'
    +'<div style="display:flex;gap:12px;align-items:center;margin-top:22px;padding:14px;border-radius:18px;background:'+SF+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="flex:0 0 72px;width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:50% 20%">':'<div style="flex:0 0 72px;height:72px;border-radius:50%;background:'+BD+'"></div>')
    +'<div style="min-width:0"><div style="font-weight:800;font-size:16px">'+nome+'</div><div style="font-size:13.5px;color:'+M+'">Responsável técnico · CREF '+e(d.cref)+'</div></div></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:10px">Prazer, <span style="color:'+A+'">'+p1+'</span></h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* SIMULADOR */
  h+='<section style="padding:40px 22px 0"><h2 style="margin-bottom:6px">Simule a proposta</h2><p style="margin:0 0 4px;font-size:14.5px;color:'+M+'">Monte o formato e veja como fica a semana.</p>'
    +'<div class="lb">Formato</div><div role="group" aria-label="Formato" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+FM.map(function(x,i){ return '<button type="button" class="fm'+(i?'':' on')+'" data-m35f="'+i+'" aria-pressed="'+(i?'false':'true')+'"><span style="display:block;font-weight:800;font-size:15px">'+x.n+'</span><span style="display:block;margin-top:2px;font-size:12.5px;color:'+M+'">'+x.s+'</span></button>'; }).join("")+'</div>'
    +'<div class="lb">Colaboradores participando</div><div style="display:flex;align-items:center;justify-content:space-between;padding:10px;border-radius:14px;border:2px solid '+BD+'"><button type="button" class="pm" data-m35n="-10" aria-label="Menos colaboradores">−</button><span id="m35n" style="font-weight:800;font-size:30px" aria-live="polite"></span><button type="button" class="pm" data-m35n="10" aria-label="Mais colaboradores">+</button></div>'
    +'<div class="lb">Vezes por semana</div><div role="group" aria-label="Vezes por semana" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'+FQ.map(function(x,i){ return '<button type="button" class="fq'+(i===1?' on':'')+'" data-m35q="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x+'x</button>'; }).join("")+'</div>'
    +'<div style="margin-top:16px;padding:22px;border-radius:20px;background:'+TX+';color:#FFFFFF"><div style="font-size:13px;color:#B9C8DD">Aulas por mês</div><div id="m35a" style="font-weight:800;font-size:40px;letter-spacing:-1px"></div>'
    +'<div style="display:flex;justify-content:space-between;gap:10px;margin-top:14px;padding-top:14px;border-top:1px solid #23406A"><div><div style="font-size:12px;color:#B9C8DD">Turmas</div><div id="m35t" style="font-weight:800;font-size:20px"></div></div><div style="text-align:right"><div style="font-size:12px;color:#B9C8DD">Pessoas por turma</div><div id="m35p" style="font-weight:800;font-size:20px"></div></div></div>'
    +'<p style="margin:12px 0 0;font-size:12.5px;color:#B9C8DD">O valor sai na proposta, de acordo com o formato escolhido.</p></div></section>';
  /* ENTREGAS */
  h+='<section style="padding:44px 22px 0"><h2>O que a empresa recebe</h2><div style="display:flex;flex-direction:column;gap:8px">'+EN.map(function(x){ return '<div style="display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:14px;background:'+SF+'">'+ok+'<span style="font-size:14.5px;font-weight:600;line-height:1.45">'+x+'</span></div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2>Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:16px;border:2px solid '+BD+'"><div style="flex:0 0 44px;height:44px;border-radius:12px;background:'+SF+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div style="font-weight:800;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2>Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m35p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-weight:800;font-size:20px;white-space:nowrap;color:'+A+'">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:20px;border:2px solid '+BD+'"><p id="m35tt" style="margin:0;font-size:16.5px;line-height:1.5;font-weight:600"></p><div id="m35tn" style="margin-top:10px;font-size:13px;font-weight:700;color:'+A+'"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m35d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m35d="1" aria-label="Próximo depoimento" style="background:'+A+';color:#FFFFFF">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="margin:0;font-size:min(32px,8.2vw);line-height:1.1;letter-spacing:-1px">Vamos montar a proposta da sua empresa?</h2>'
    +'<a id="m35w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:14px;background:'+A+';color:#FFFFFF;font-weight:700;font-size:16px;text-align:left;text-decoration:none"><span id="m35we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#5C6F8A">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#5C6F8A")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var fi=0, n=30, qi=1, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function sim(){ var f=FM[fi], t=Math.ceil(n/f.c); $("m35n").textContent=n; $("m35a").textContent=t*FQ[qi]*4; $("m35t").textContent=t; $("m35p").textContent="até "+Math.ceil(n/t); cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m35w").href=MP.waLink(d,"Olá! Vi sua página e quero uma proposta de "+FM[fi].n.toLowerCase()+" para "+n+" colaboradores, "+FQ[qi]+"x por semana."+(p?" Plano: "+p.nome+".":""));
    $("m35we").textContent=p?"Quero o plano "+p.nome:"Pedir proposta no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m35tt").textContent="“"+x.texto+"”"; $("m35tn").textContent=x.nome||"Cliente"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  sim(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m35f],[data-m35n],[data-m35q],[data-m35p],[data-m35d]"); if(!b) return;
    if(b.dataset.m35f!=null){ fi=+b.dataset.m35f; marca("m35f",b); sim(); return; }
    if(b.dataset.m35n!=null){ n=Math.max(10,Math.min(300,n+(+b.dataset.m35n))); sim(); return; }
    if(b.dataset.m35q!=null){ qi=+b.dataset.m35q; marca("m35q",b); sim(); return; }
    if(b.dataset.m35d!=null){ di=(di+(+b.dataset.m35d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m35p; marca("m35p",b); cta(); });
};
