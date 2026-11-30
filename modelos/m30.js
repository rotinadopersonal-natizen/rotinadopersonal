/* Modelo 30 · Emagrecer sem Derreter */
MP.M[30]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#F4F1FA", TX="#2B1340", R="#C2410C", PE="#F4A27C", BD="#E4DDF0", M="#6B5A80", T2="#4B3A60";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700;800;900&display=swap");
  MP.css("m30css","body,html{background:#F4F1FA!important;color:#2B1340}.m30{font-family:Rubik,sans-serif;background:#F4F1FA;color:#2B1340;min-height:100vh;overflow:hidden}"
    +".m30 h2{margin:0 0 6px;font-weight:900;font-size:30px;line-height:1.1}"
    +"@keyframes m30p{0%{transform:scaleY(.3);opacity:1}70%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1) translateY(10px);opacity:0}}.m30 .go{transform-origin:top;transform-box:fill-box;animation:m30p 2.6s ease-in infinite}"
    +"@media (prefers-reduced-motion:reduce){.m30 .go{animation:none}}"
    +".m30 .si{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:8px 16px;border-radius:16px;border:2px solid #E4DDF0;background:#FFFFFF;color:#2B1340;font-family:Rubik,sans-serif;font-weight:600;font-size:15.5px;text-align:left;cursor:pointer}"
    +".m30 .si .ck{flex:0 0 22px;height:22px;border-radius:50%;border:2px solid currentColor}.m30 .si.on{border-color:#2B1340;background:#2B1340;color:#FFFFFF}.m30 .si.on .ck{background:#F4A27C}"
    +".m30 .md{min-height:46px;border-radius:10px;border:0;background:transparent;color:#2B1340;font-family:Rubik,sans-serif;font-weight:700;font-size:14px;cursor:pointer}.m30 .md.on{background:#FFFFFF}"
    +".m30 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px 16px;border-radius:20px;border:2px solid #E4DDF0;background:#FFFFFF;color:#2B1340;font-family:Rubik,sans-serif;cursor:pointer}.m30 .pq.on{border-color:#C2410C}"
    +".m30 .sb{width:44px;height:44px;border-radius:50%;border:2px solid #F4A27C;background:transparent;color:#F4A27C;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var SI=["Rosto mais abatido e “caído”","Pele e braços mais flácidos","Força caindo no dia a dia","Cansaço o tempo todo","O peso cai, mas o corpo parece “murchar”"];
  var CO=[{g:6,m:4,r:"Músculo",t:"Sem treino de força, parte do que sai da balança pode ser músculo. É daí que vem a aparência “derretida”."},
    {g:9,m:1,r:"",t:"Com treino de força, o corpo recebe o sinal para manter o músculo. Sai mais gordura e fica a firmeza."}];
  var PS=[["Avaliação de força","Vemos como está sua força hoje para começar no ponto certo."],["Força 2 a 3 vezes por semana","Exercícios para o corpo todo, com carga que evolui."],
    ["Ajuste à sua energia","Nos dias de mais enjoo ou cansaço, o treino se adapta."],["Acompanhamento","Fotos e medidas para ver o corpo ganhando firmeza."]];
  var h='<div class="pg m30">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 22px"><div style="font-weight:900;font-size:18px">'+e(p0.toUpperCase())+' <span style="color:'+R+'">FORÇA</span></div><div style="font-size:11.5px;font-weight:600">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:6px 22px 0"><div style="display:inline-block;padding:7px 12px;border-radius:999px;background:'+TX+';color:'+BG+';font-size:12.5px;font-weight:700">Para quem emagrece com caneta</div>'
    +'<h1 style="margin:16px 0 0;font-weight:900;font-size:min(56px,14.2vw);line-height:.95;letter-spacing:-1.5px">Emagrecer, sim.</h1>'
    +'<div style="position:relative;display:inline-block"><h1 style="margin:0;font-weight:900;font-size:min(56px,14.2vw);line-height:1.05;letter-spacing:-1.5px;color:'+R+'">Derreter, não.</h1>'
    +'<svg width="320" height="34" viewBox="0 0 330 34" aria-hidden="true" style="position:absolute;left:0;top:54px;max-width:100%"><rect x="0" y="0" width="330" height="4" rx="2" fill="'+R+'"/><rect class="go" x="40" y="2" width="9" height="22" rx="4.5" fill="'+R+'"/><rect class="go" x="118" y="2" width="8" height="30" rx="4" fill="'+R+'" style="animation-delay:.8s"/><rect class="go" x="205" y="2" width="9" height="18" rx="4.5" fill="'+R+'" style="animation-delay:1.5s"/><rect class="go" x="282" y="2" width="8" height="26" rx="4" fill="'+R+'" style="animation-delay:.4s"/></svg></div>'
    +'<p style="margin:40px 0 0;font-size:16.5px;line-height:1.55;color:'+T2+'">O remédio tira o peso. O treino de força segura o músculo. Nada de “efeito zumbi”, nada de corpo “derretendo”.'+(d.cidade?'<br><span style="font-size:14.5px;font-weight:600">Atendimento em '+e(d.cidade)+'</span>':'')+'</p>'
    +'<div style="position:relative;margin-top:22px;height:360px;border-radius:28px;overflow:hidden;background:'+BD+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:40px 22px 0"><h2>Prazer, <span style="color:'+R+'">'+p1+'</span></h2><p style="margin:10px 0 0;font-size:16px;line-height:1.65;color:'+T2+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* SINAIS */
  h+='<section style="padding:40px 22px 0"><h2>Você está notando isso?</h2><p style="margin:0 0 14px;font-size:14.5px;color:'+M+'">Marque o que aconteceu com você.</p><div style="display:flex;flex-direction:column;gap:8px">'
    +SI.map(function(t,i){ return '<button type="button" class="si" data-m30s="'+i+'" aria-pressed="false"><span class="ck"></span>'+t+'</button>'; }).join("")+'</div>'
    +'<div id="m30al" style="margin-top:12px;padding:18px 20px;border-radius:20px"><div id="m30at" style="font-weight:900;font-size:20px"></div><p id="m30ax" style="margin:6px 0 0;font-size:15px;line-height:1.5"></p></div></section>';
  /* COMPARAÇÃO */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">O que você está perdendo?</h2>'
    +'<div role="group" aria-label="Comparação" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:4px;border-radius:14px;background:'+BD+'">'+["Só a caneta","Caneta + força"].map(function(t,i){ return '<button type="button" class="md'+(i?'':' on')+'" data-m30c="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+t+'</button>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:22px;border-radius:22px;background:#FFFFFF"><div style="font-size:13px;font-weight:600;color:'+M+'">O peso que sai é…</div>'
    +'<div style="display:flex;height:46px;margin-top:10px;border-radius:12px;overflow:hidden"><div id="m30cg" style="background:'+PE+';display:flex;align-items:center;padding-left:12px;font-size:13px;font-weight:800;color:'+TX+';transition:flex .4s">Gordura</div><div id="m30cm" style="background:'+TX+';display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#FFFFFF;transition:flex .4s"></div></div>'
    +'<p id="m30cx" style="margin:14px 0 0;font-size:15px;line-height:1.55"></p><p style="margin:8px 0 0;font-size:12.5px;color:'+M+'">Ilustração, não é medida real.</p></div></section>';
  /* COMO EU TRABALHO */
  h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu trabalho</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +PS.map(function(x,i){ return '<div style="display:flex;gap:14px;padding:16px;border-radius:18px;background:#FFFFFF"><span style="flex:0 0 36px;height:36px;border-radius:50%;background:'+R+';color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:900">'+(i+1)+'</span><span><span style="display:block;font-weight:800;font-size:16px">'+x[0]+'</span><span style="display:block;margin-top:3px;font-size:14px;line-height:1.5;color:'+T2+'">'+x[1]+'</span></span></div>'; }).join("")+'</div>'
    +'<div style="margin-top:12px;padding:14px 16px;border-radius:14px;border:2px dashed '+TX+';font-size:14px;line-height:1.5;font-weight:600">Trabalho junto com seu médico e seu nutricionista. Não indico, não ajusto e não opino sobre a medicação.</div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:#FFFFFF"><div style="flex:0 0 46px;height:46px;border-radius:14px;background:'+BG+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,R,22)+'</div><div><div style="font-weight:800;font-size:16px">'+x.nome+'</div><div style="margin-top:2px;font-size:14px;line-height:1.45;color:'+M+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Planos</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m30p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:800;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-weight:900;font-size:21px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:40px 22px 0"><div style="padding:22px;border-radius:22px;background:'+TX+';color:'+BG+'"><p id="m30tt" style="margin:0;font-size:17.5px;line-height:1.45;font-weight:600"></p><div id="m30tn" style="margin-top:10px;font-size:13.5px;font-weight:700;color:'+PE+'"></div>'
    +(dp.length>1?'<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="sb" data-m30d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m30d="1" aria-label="Próximo depoimento" style="background:'+PE+';color:'+TX+'">›</button></div>':'')+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 style="margin:0;font-size:40px;line-height:1.02;letter-spacing:-1px">Perca gordura. <span style="color:'+R+'">Fique com o músculo.</span></h2>'
    +'<a id="m30w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;min-height:60px;padding:0 22px;border-radius:16px;background:'+R+';color:#FFFFFF;font-weight:800;font-size:16px;text-align:left;text-decoration:none"><span id="m30we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",22)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:'+M+'">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(M)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var mk=[false,false,false,false,false], ci=0, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function alerta(){ var n=mk.filter(Boolean).length, a=n===0?["Ótimo começo","Mesmo sem sinais, o treino de força desde já ajuda a proteger o músculo.","#FFFFFF",TX]:n<=2?["Sinal de atenção","Pode ser que parte do peso perdido seja músculo. Dá para mudar isso com treino.",PE,TX]:["Hora de agir","Esses sinais pedem treino de força o quanto antes. Fale também com seu médico.",R,"#FFFFFF"];
    $("m30at").textContent=a[0]; $("m30ax").textContent=a[1]; $("m30al").style.background=a[2]; $("m30al").style.color=a[3]; }
  function comp(){ var c=CO[ci]; $("m30cg").style.flex=c.g; $("m30cm").style.flex=c.m; $("m30cm").textContent=c.r; $("m30cx").textContent=c.t; }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m30w").href=MP.waLink(d,"Olá! Vi sua página. Estou emagrecendo com caneta e quero treinar força para não perder músculo."+(p?" Plano: "+p.nome+".":"")); $("m30we").textContent=p?"Quero o plano "+p.nome:"Quero começar a força"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m30tt").textContent="“"+x.texto+"”"; $("m30tn").textContent=x.nome||"Aluno"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  alerta(); comp(); cta(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m30s],[data-m30c],[data-m30p],[data-m30d]"); if(!b) return;
    if(b.dataset.m30s!=null){ var i=+b.dataset.m30s; mk[i]=!mk[i]; b.classList.toggle("on",mk[i]); b.setAttribute("aria-pressed",mk[i]?"true":"false"); alerta(); return; }
    if(b.dataset.m30c!=null){ ci=+b.dataset.m30c; marca("m30c",b); comp(); return; }
    if(b.dataset.m30d!=null){ di=(di+(+b.dataset.m30d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m30p; marca("m30p",b); cta(); });
};
