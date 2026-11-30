/* Modelo 37 · Reabilitação e Postura */
MP.M[37]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#F4F7F6", TX="#0B2B33", A="#0E5E5A", C="#9FE3D6", BD="#D5E3E0", M="#33505A";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m37css","body,html{background:#F4F7F6!important;color:#0B2B33}.m37{font-family:Inter,sans-serif;background:#F4F7F6;color:#0B2B33;min-height:100vh;overflow:hidden}"
    +".m37 .mr{font-family:Manrope,sans-serif;font-weight:800}.m37 .ey{font-size:12px;font-weight:800;letter-spacing:2px;color:#0E5E5A}.m37 h2{margin:6px 0 0;font-family:Manrope,sans-serif;font-weight:800;font-size:28px;line-height:1.15}"
    +".m37 .rg{min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid #C4D6D2;background:#FFFFFF;color:#0B2B33;font-family:Inter,sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m37 .rg.on{border-color:#0E5E5A;background:#0E5E5A;color:#FFFFFF}"
    +".m37 .et{min-height:56px;padding:8px 4px;border:0;border-radius:14px;background:#FFFFFF;color:#0B2B33;font-family:Manrope,sans-serif;font-weight:800;font-size:20px;cursor:pointer}.m37 .et.on{background:#0E5E5A;color:#FFFFFF}"
    +".m37 .hb{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:8px 16px;border-radius:14px;border:1.5px solid #D5E3E0;background:#FFFFFF;color:#0B2B33;font-family:Inter,sans-serif;font-size:14px;font-weight:600;text-align:left;cursor:pointer}.m37 .hb i{flex:0 0 22px;height:22px;border-radius:7px;border:2px solid #0E5E5A;background:#FFFFFF}.m37 .hb.on{border-color:#0E5E5A}.m37 .hb.on i{background:#0E5E5A}"
    +".m37 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px;border-radius:18px;border:2px solid #D5E3E0;background:#FFFFFF;color:#0B2B33;font-family:Inter,sans-serif;cursor:pointer}.m37 .pq.on{border-color:#0E5E5A}"
    +".m37 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #0E5E5A;background:transparent;color:#0E5E5A;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var RG=[{n:"Lombar",t:"Coluna lombar",x:"Para quem passou por crise de dor nas costas e já foi liberado para treinar.",f:["Força do tronco e do quadril","Voltar a levantar peso do chão","Postura para quem fica muito sentado"]},
    {n:"Cervical",t:"Pescoço e postura",x:"Para quem passa o dia no computador ou no celular e sente o pescoço e os ombros tensos.",f:["Força das costas altas","Mobilidade de ombro e coluna","Pausas que cabem no trabalho"]},
    {n:"Ombro",t:"Ombro",x:"Para quem terminou a fisio do ombro e quer voltar a treinar braços e costas.",f:["Força dos músculos que estabilizam o ombro","Voltar a levantar o braço com carga","Progressão de peso aos poucos"]},
    {n:"Joelho",t:"Joelho",x:"Para quem teve alta da fisio do joelho e quer voltar a agachar, subir escada e jogar.",f:["Força de coxa e glúteo","Equilíbrio e controle do movimento","Volta à corrida e ao esporte"]},
    {n:"Quadril",t:"Quadril",x:"Para quem sente o quadril travado ou foi liberado depois de um tratamento.",f:["Mobilidade do quadril","Força de glúteo","Caminhar e correr com mais conforto"]}];
  var ET=[{n:"Base",q:"Etapa 1 · primeiras semanas",x:"Movimentos simples, sem dor, para o corpo reaprender a se mexer com confiança."},{n:"Controle",q:"Etapa 2",x:"Equilíbrio, postura e técnica. A carga sobe só quando o movimento está firme."},
    {n:"Força",q:"Etapa 3",x:"Treino de força de verdade, com progressão de carga anotada aula a aula."},{n:"Rotina livre",q:"Etapa 4",x:"De volta ao esporte, à academia ou ao que você gosta, com um treino que mantém o resultado."}];
  var HB=["Passo mais de 6 horas sentado","Uso o celular de cabeça baixa","Acordo com o corpo travado","Parei de treinar depois da fisio","Tenho medo de pegar peso"];
  var spine='<svg width="34" height="300" viewBox="0 0 34 300" fill="none" aria-hidden="true" style="position:absolute;right:18px;top:28px"><path d="M17 0 C 8 60, 26 120, 17 180 S 10 260, 17 300" stroke="'+C+'" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>'
    +[[9,22],[11,62],[12,102],[10,142],[7,182],[7,222],[9,262]].map(function(v){ return '<rect x="'+v[0]+'" y="'+v[1]+'" width="16" height="10" rx="5" fill="'+C+'"/>'; }).join("")+'</svg>';
  var h='<div class="pg m37">';
  /* TOPO */
  h+='<section style="position:relative;padding:18px 22px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:11px;font-weight:700;letter-spacing:1px;color:'+A+'"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<div style="position:relative;margin-top:18px;height:420px;border-radius:28px;overflow:hidden;background:'+TX+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')
    +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(11,43,51,.85) 100%)"></div>'+spine
    +'<div style="position:absolute;left:20px;right:64px;bottom:22px;color:#FFFFFF"><div style="display:inline-block;padding:5px 10px;border-radius:99px;background:'+C+';color:'+TX+';font-size:11px;font-weight:800;letter-spacing:1px">DEPOIS DA ALTA</div>'
    +'<h1 class="mr" style="margin:10px 0 0;font-size:min(32px,8.2vw);line-height:1.08">Volte a se mexer sem medo.</h1></div></div>'
    +'<p style="margin:18px 0 0;font-size:16px;line-height:1.55;color:'+M+'">Treino de força e postura para quem saiu da fisioterapia e quer voltar à rotina, ao esporte e às cargas com segurança.'+(d.cidade?'<br><span style="font-weight:700;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p>'
    +'<div style="margin-top:14px;display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:16px;background:#FFFFFF;border:1px solid '+BD+'">'+MP.ic('<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',A,22).replace('aria-hidden="true"','aria-hidden="true" style="flex:0 0 auto;margin-top:1px"')
    +'<span style="font-size:14px;line-height:1.5">Não trato lesão. Trabalho <b>junto com seu fisioterapeuta e seu médico</b>, seguindo a liberação deles.</span></div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><div class="ey">QUEM VAI TE ACOMPANHAR</div><h2 style="margin-bottom:10px">Prazer, '+p1+'</h2><p style="margin:0;font-size:15.5px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* REGIÃO */
  h+='<section style="padding:44px 22px 0"><div class="ey">ONDE INCOMODA</div><h2>Escolha a região</h2><div role="group" aria-label="Regiões" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px">'
    +RG.map(function(x,i){ return '<button type="button" class="rg'+(i?'':' on')+'" data-m37r="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+x.n+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:16px;padding:22px;border-radius:22px;background:'+TX+';color:#E8F4F1"><div class="mr" id="m37rt" style="font-size:21px;color:#FFFFFF"></div><p id="m37rx" style="margin:8px 0 0;font-size:14px;line-height:1.55;color:#B9D3CE"></p><div id="m37rf" style="display:flex;flex-direction:column;gap:10px;margin-top:16px" aria-live="polite"></div></div></section>';
  /* ETAPAS */
  h+='<section style="padding:44px 22px 0"><div class="ey">O CAMINHO</div><h2>4 etapas, no seu tempo</h2><div role="group" aria-label="Etapas" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:16px">'
    +ET.map(function(x,i){ return '<button type="button" class="et'+(i?'':' on')+'" data-m37e="'+i+'" aria-label="Etapa '+(i+1)+': '+x.n+'">'+(i+1)+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;height:6px;border-radius:99px;background:'+BD+';overflow:hidden"><div id="m37eb" style="width:25%;height:100%;background:'+A+';border-radius:99px;transition:width .3s"></div></div>'
    +'<div style="margin-top:16px;padding:20px;border-radius:20px;background:#FFFFFF;border:1px solid '+BD+'"><div id="m37eq" style="font-size:12px;font-weight:700;color:'+A+'"></div><div class="mr" id="m37en" style="margin-top:4px;font-size:22px"></div><p id="m37ex" style="margin:6px 0 0;font-size:14px;line-height:1.55;color:'+M+'"></p></div></section>';
  /* SUA ROTINA */
  h+='<section style="padding:44px 22px 0"><div class="ey">SUA ROTINA</div><h2>Isso parece com você?</h2><p style="margin:6px 0 0;font-size:14px;color:'+M+'">Marque o que acontece no seu dia.</p><div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">'
    +HB.map(function(x,i){ return '<button type="button" class="hb" data-m37h="'+i+'" aria-pressed="false"><i></i>'+x+'</button>'; }).join("")+'</div>'
    +'<div id="m37hr" style="margin-top:14px;padding:16px 18px;border-radius:16px;background:#DDF2EC;font-size:14px;line-height:1.5" aria-live="polite"></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><div class="ey">ATENDIMENTO</div><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:#FFFFFF;border:1px solid '+BD+'"><div style="flex:0 0 44px;height:44px;border-radius:50%;background:#DDF2EC;display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div style="font-weight:700;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 22px 0"><div style="padding:22px;border-radius:22px;background:#FFFFFF;border:1px solid '+BD+'"><svg width="28" height="22" viewBox="0 0 28 22" fill="'+C+'" aria-hidden="true"><path d="M0 22V12C0 5 4 1 11 0l1 3c-4 1-6 4-6 8h5v11zm16 0V12c0-7 4-11 11-12l1 3c-4 1-6 4-6 8h5v11z"/></svg>'
    +'<p id="m37tt" class="mr" style="margin:10px 0 0;font-weight:700;font-size:18px;line-height:1.45"></p><div id="m37tn" style="margin-top:10px;font-size:13px;font-weight:700;color:'+A+'"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m37d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m37d="1" aria-label="Próximo depoimento" style="background:'+A+';color:#FFFFFF">›</button></div>':'')+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin:0 0 14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m37p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="mr" style="font-size:20px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 22px 0"><a id="m37w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;border-radius:99px;background:'+A+';color:#FFFFFF;font-weight:800;font-size:16px;text-align:center;text-decoration:none"><span id="m37we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",20)+'</a>'
    +'<p style="margin:12px 0 0;text-align:center;font-size:13px;color:'+M+'">Traga sua liberação ou relatório do fisioterapeuta na primeira aula.</p></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#4F6B72">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#4F6B72")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var ri=0, ei=0, hs=[0,0,0,0,0], pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function reg(){ var x=RG[ri]; $("m37rt").textContent=x.t; $("m37rx").textContent=x.x; $("m37rf").innerHTML=x.f.map(function(f){ return '<div style="display:flex;gap:10px;align-items:center;font-size:14px;font-weight:600"><span style="flex:0 0 auto;width:8px;height:8px;border-radius:99px;background:'+C+'"></span>'+f+'</div>'; }).join(""); cta(); }
  function eta(){ var x=ET[ei]; $("m37eq").textContent=x.q; $("m37en").textContent=x.n; $("m37ex").textContent=x.x; $("m37eb").style.width=((ei+1)*25)+"%";
    [].forEach.call(MP.app.querySelectorAll("[data-m37e]"),function(b,k){ b.classList.toggle("on",k<=ei); b.setAttribute("aria-pressed",k===ei?"true":"false"); }); }
  function hab(){ var n=hs.reduce(function(a,b){ return a+b; },0); $("m37hr").textContent=n===0?"Marque os itens acima para ver como posso ajudar.":n<=2?"Dá para melhorar com pouco: um treino de força 2 vezes por semana já muda sua rotina.":"Você é o perfil deste acompanhamento. Vamos começar pela etapa 1, no seu ritmo."; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m37w").href=MP.waLink(d,"Olá! Vi sua página. Tive alta da fisio ("+RG[ri].t+") e quero voltar a treinar."+(p?" Plano: "+p.nome+".":"")); $("m37we").textContent=p?"Quero o plano "+p.nome:"Falar no WhatsApp"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m37tt").textContent="“"+x.texto+"”"; $("m37tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  reg(); eta(); hab(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m37r],[data-m37e],[data-m37h],[data-m37p],[data-m37d]"); if(!b) return;
    if(b.dataset.m37r!=null){ ri=+b.dataset.m37r; marca("m37r",b); reg(); return; }
    if(b.dataset.m37e!=null){ ei=+b.dataset.m37e; eta(); return; }
    if(b.dataset.m37h!=null){ var k=+b.dataset.m37h; hs[k]=hs[k]?0:1; b.classList.toggle("on",!!hs[k]); b.setAttribute("aria-pressed",hs[k]?"true":"false"); hab(); return; }
    if(b.dataset.m37d!=null){ di=(di+(+b.dataset.m37d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m37p; marca("m37p",b); cta(); });
};
