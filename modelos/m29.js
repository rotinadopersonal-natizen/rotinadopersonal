/* Modelo 29 · Primeiro Passo */
MP.M[29]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#FBF6EF", TX="#1D3B44", R="#B8452A", BE="#F0E3D3", BD="#EADFD0", M="#5C747B", T2="#3F5A62", PK="#F2B5A4";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap");
  MP.css("m29css","body,html{background:#FBF6EF!important;color:#1D3B44}.m29{font-family:Nunito,sans-serif;background:#FBF6EF;color:#1D3B44;min-height:100vh;overflow:hidden}"
    +".m29 h2{margin:0 0 6px;font-weight:900;font-size:30px;line-height:1.1}"
    +".m29 .df{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 16px;border-radius:16px;border:2px solid #EADFD0;background:#FFFFFF;color:#1D3B44;font-family:Nunito,sans-serif;font-weight:700;font-size:16px;text-align:left;cursor:pointer}"
    +".m29 .df .ck{flex:0 0 24px;height:24px;border-radius:8px;border:2px solid #1D3B44;display:flex;align-items:center;justify-content:center}.m29 .df.on{border-color:#1D3B44;background:#F0E3D3}.m29 .df.on .ck{background:#1D3B44}.m29 .df .ck svg{opacity:0}.m29 .df.on .ck svg{opacity:1}"
    +".m29 .dg{flex:1;border:0;border-radius:14px 14px 4px 4px;background:#EADFD0;color:#1D3B44;font-family:Nunito,sans-serif;font-weight:900;font-size:22px;cursor:pointer;display:flex;align-items:flex-start;justify-content:center;padding-top:12px}.m29 .dg.pa{background:#1D3B44;color:#FFFFFF}.m29 .dg.on{background:#B8452A;color:#FFFFFF}"
    +".m29 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #EADFD0;background:#FFFFFF;color:#1D3B44;font-family:Nunito,sans-serif;cursor:pointer}.m29 .pq.on{border-color:#B8452A}"
    +".m29 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var DF=[{t:"Subir escada sem cansar",r:"Começamos com caminhadas curtas e degraus baixos, aumentando aos poucos."},
    {t:"Levantar da cadeira ou do chão",r:"Treinamos o movimento de sentar e levantar com apoio, até sair sem ajuda."},
    {t:"Dor no joelho ou nas costas",r:"Escolho exercícios que não pioram a dor e fortalecem a região aos poucos."},
    {t:"Cansar muito rápido",r:"Treinos curtos com pausas, no ritmo que o seu corpo aguenta hoje."},
    {t:"Vergonha de ir à academia",r:"Podemos começar em casa ou num horário mais vazio. Você vai no seu tempo."}];
  var DG=[{n:"Degrau 1 · Acolher",t:"Semanas 1 a 4",x:"Conversa, avaliação sem pressão e os primeiros movimentos. O objetivo é criar o hábito."},
    {n:"Degrau 2 · Fortalecer",t:"Semanas 5 a 8",x:"Força nas pernas, costas e core. As tarefas do dia a dia começam a ficar mais leves."},
    {n:"Degrau 3 · Ganhar fôlego",t:"Semanas 9 a 12",x:"Mais tempo de treino e mais movimento ao longo da semana."},
    {n:"Degrau 4 · Seguir sozinho",t:"A partir da semana 13",x:"Você já conhece seu treino e sabe o que fazer. A gente segue evoluindo junto."}];
  var CP=["Nunca te comparar com ninguém","Respeitar seus limites e suas dores","Explicar cada exercício","Comemorar cada conquista, por menor que pareça"];
  var tag=function(c){ return '<span style="display:inline-block;line-height:1.3;padding:2px 8px;border-radius:999px;border:1px solid '+c+';color:'+c+';font-size:11px;font-weight:700;vertical-align:middle">Exemplo</span>'; };
  var tique='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FBF6EF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
  var h='<div class="pg m29">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div style="font-weight:900;font-size:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+nome+'</div><div style="flex:0 0 auto;font-size:12px;font-weight:700">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:4px 22px 0"><div style="position:relative;height:360px;border-radius:180px 180px 28px 28px;overflow:hidden;background:'+BE+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div>'
    +'<div style="display:inline-block;margin-top:20px;padding:7px 14px;border-radius:999px;background:'+TX+';color:'+BG+';font-size:13px;font-weight:800">PROGRAMA PRIMEIRO PASSO</div>'
    +'<h1 style="margin:14px 0 0;font-weight:900;font-size:46px;line-height:1.02;letter-spacing:-1px">Começamos de onde <span style="color:'+R+'">você está.</span></h1>'
    +'<p style="margin:14px 0 0;font-size:17px;line-height:1.55;color:'+T2+'">Sem julgamento, sem comparação e sem exercício que machuca. Um treino feito para o seu corpo de hoje.'+(d.cidade?'<br><span style="font-size:15px;font-weight:700">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2>Prazer, <span style="color:'+R+'">'+p1+'</span></h2><p style="margin:10px 0 0;font-size:16px;line-height:1.65;color:'+T2+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* O QUE É DIFÍCIL */
  h+='<section style="padding:40px 22px 0"><h2>Hoje, o que é mais difícil para você?</h2><p style="margin:0 0 14px;font-size:15px;color:'+M+'">Pode marcar mais de um.</p><div style="display:flex;flex-direction:column;gap:8px">'
    +DF.map(function(x,i){ return '<button type="button" class="df'+(i?'':' on')+'" data-m29m="'+i+'" aria-pressed="'+(i?'false':'true')+'"><span class="ck">'+tique+'</span>'+x.t+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:14px;padding:20px;border-radius:22px;background:'+TX+';color:'+BG+'"><div style="font-size:13px;font-weight:800;letter-spacing:1px;color:'+PK+'">COMO A GENTE COMEÇA</div><div id="m29rs" style="display:flex;flex-direction:column;gap:10px;margin-top:12px"></div></div></section>';
  /* DEGRAUS */
  h+='<section style="padding:44px 22px 0"><h2>Um degrau de cada vez</h2><p style="margin:0 0 16px;font-size:15px;color:'+M+'">Toque em cada degrau. '+tag(M)+'</p>'
    +'<div role="group" aria-label="Degraus" style="display:flex;align-items:flex-end;gap:6px;height:170px">'+DG.map(function(g,i){ return '<button type="button" class="dg'+(i?'':' on')+'" data-m29g="'+i+'" aria-label="'+g.n+'" aria-pressed="'+(i?'false':'true')+'" style="height:'+(60+i*36)+'px">'+(i+1)+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:20px;border-radius:22px;background:#FFFFFF;border:2px solid '+BD+'"><div id="m29gn" style="font-weight:900;font-size:22px"></div><div id="m29gt" style="margin-top:2px;font-size:14px;font-weight:700;color:'+R+'"></div><p id="m29gx" style="margin:8px 0 0;font-size:15.5px;line-height:1.55"></p></div></section>';
  /* COMPROMISSOS */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">O meu compromisso com você</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
    +CP.map(function(c){ return '<div style="padding:16px;border-radius:18px;background:'+BE+';font-size:15px;font-weight:700;line-height:1.4">'+c+'</div>'; }).join("")+'</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:#FFFFFF;border:2px solid '+BD+'"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+BE+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,R,22)+'</div><div><div style="font-weight:800;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:14px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m29p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:17px">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-weight:900;font-size:21px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+R+';color:#FFFFFF"><p id="m29tt" style="margin:0;font-size:18px;line-height:1.45;font-weight:700"></p><div id="m29tn" style="margin-top:10px;font-size:14px;font-weight:800"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m29d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m29d="1" aria-label="Próximo depoimento" style="background:#FFFFFF;color:'+R+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="margin:0;font-size:38px;line-height:1.05">O primeiro passo é só <span style="color:'+R+'">uma conversa.</span></h2>'
    +'<a id="m29w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:62px;padding:0 22px;border-radius:18px;background:'+TX+';color:'+BG+';font-weight:800;font-size:17px;text-align:left;text-decoration:none"><span id="m29we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',BG,22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12.5px;line-height:1.7;color:'+M+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(M)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var mk=[true,false,false,false,false], gi=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function resp(){ var r=DF.filter(function(x,i){ return mk[i]; }).map(function(x){ return x.r; }); if(!r.length) r=["Marque uma opção acima para ver como começamos."];
    $("m29rs").innerHTML=r.map(function(t){ return '<div style="display:flex;gap:10px;font-size:15.5px;line-height:1.5"><span style="flex:0 0 8px;height:8px;margin-top:8px;border-radius:50%;background:'+PK+'"></span><span>'+t+'</span></div>'; }).join(""); }
  function deg(){ var g=DG[gi]; $("m29gn").textContent=g.n; $("m29gt").textContent=g.t; $("m29gx").textContent=g.x;
    [].forEach.call(MP.app.querySelectorAll("[data-m29g]"),function(b,i){ b.classList.toggle("on",i===gi); b.classList.toggle("pa",i<gi); b.setAttribute("aria-pressed",i===gi?"true":"false"); }); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m29w").href=MP.waLink(d,"Olá! Vi sua página e quero saber mais sobre o Primeiro Passo."+(p?" Plano: "+p.nome+".":"")); $("m29we").textContent=p?"Quero o plano "+p.nome:"Quero conversar"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m29tt").textContent="“"+x.texto+"”"; $("m29tn").textContent=x.nome||"Aluno"; }
  resp(); deg(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m29m],[data-m29g],[data-m29p],[data-m29d]"); if(!b) return;
    if(b.dataset.m29m!=null){ var i=+b.dataset.m29m; mk[i]=!mk[i]; b.classList.toggle("on",mk[i]); b.setAttribute("aria-pressed",mk[i]?"true":"false"); resp(); return; }
    if(b.dataset.m29g!=null){ gi=+b.dataset.m29g; deg(); return; }
    if(b.dataset.m29d!=null){ di=(di+(+b.dataset.m29d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m29p; [].forEach.call(MP.app.querySelectorAll("[data-m29p]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); cta(); });
};
