/* Modelo 13 · Saúde 60+ (letra ajustável) */
MP.M[13]=function(d){ var e=MP.esc, nome=e(d.nome), N="#0B2545", A="#F2A541", F="#FFFBF2";
  var p1=e(String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"");
  var tel=String(d.whats||"").replace(/\D/g,"");
  MP.fonte("https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap");
  MP.css("m13css","body,html{background:#FFFBF2!important;color:#0B2545}.m13{--k:1;font-family:'Atkinson Hyperlegible',sans-serif;background:#FFFBF2;color:#0B2545}"
    +".m13 .pq{font-size:calc(16px*var(--k))}.m13 .co{font-size:calc(19px*var(--k))}.m13 .bo{font-size:calc(20px*var(--k))}.m13 .su{font-size:calc(28px*var(--k))}.m13 .ti{font-size:calc(38px*var(--k))}"
    +".m13 h2{margin:0 0 16px;font-weight:700;line-height:1.15}"
    +".m13 .bx{border-radius:20px;border:3px solid #0B2545;background:#fff}"
    +".m13 .bt3{display:flex;align-items:center;justify-content:center;gap:12px;min-height:66px;padding:8px 16px;border-radius:18px;font-weight:700;text-decoration:none;text-align:center}"
    +".m13 .lt{width:52px;height:48px;border-radius:12px;border:2px solid #FFFBF2;font-family:'Atkinson Hyperlegible',sans-serif;font-weight:700;cursor:pointer}.m13 .lt:disabled{opacity:.4;cursor:default}"
    +".m13 .fq{width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:64px;padding:14px 18px;background:transparent;border:0;text-align:left;font-family:'Atkinson Hyperlegible',sans-serif;font-weight:700;color:#0B2545;cursor:pointer}"
    +".m13 .fq i{flex:0 0 40px;height:40px;border-radius:50%;background:#FFFBF2;display:flex;align-items:center;justify-content:center;font-size:26px;font-style:normal}.m13 .fq[aria-expanded=true] i{background:#F2A541}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d), casa=(d.serv||[]).indexOf("Domicílio")>=0;
  var BN=[["Força nas pernas","Levantar da cadeira e subir escadas com mais facilidade."],["Equilíbrio","Mais firmeza para andar no dia a dia."],["Disposição","Mais energia para as tarefas do dia."],["Convívio","Aula leve, com conversa e boa companhia."]];
  var FQ=[["Nunca fiz exercício. Posso começar?","Pode. Começamos bem devagar, no seu ritmo, com acompanhamento de perto."],
    ["Tenho pressão alta ou diabetes.","Com a liberação do seu médico, sim. A aula é ajustada e acompanho como você se sente."]];
  if(casa) FQ.push(["Preciso ir à academia?","Não. Também atendo em casa ou no condomínio."]);
  FQ.push(["Um familiar pode acompanhar?","Claro. Familiares são bem-vindos na primeira conversa."]);
  var ZAP=MP.waLink(d,"Olá! Vi sua página e quero saber mais sobre as aulas."), WA3=MP.ic('<path d="M4 20l1.4-4A8 8 0 1 1 8.5 19z"/>',F,28);
  var h='<div class="pg m13" id="m13r">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 20px;background:'+N+';color:'+F+'"><span style="font-size:16px;font-weight:700">Tamanho da letra</span><div style="display:flex;gap:8px">'
    +'<button type="button" class="lt" data-m13l="-1" aria-label="Diminuir letra" style="background:transparent;color:'+F+';font-size:18px">A−</button><button type="button" class="lt" data-m13l="1" aria-label="Aumentar letra" style="border-color:'+A+';background:'+A+';color:'+N+';font-size:22px">A+</button></div></div>';
  /* CAPA */
  h+='<section style="padding:28px 22px 0"><div class="pq" style="font-weight:700">'+nome+' · CREF '+e(d.cref)+'</div>'
    +'<h1 class="ti" style="margin:12px 0 0;font-weight:700;line-height:1.1">Exercício com segurança depois dos 60.</h1>'
    +'<p class="co" style="margin:14px 0 0;line-height:1.55">Mais força nas pernas, mais equilíbrio e mais independência no dia a dia. Com calma e acompanhamento de perto'+(d.cidade?', em '+e(d.cidade):'')+'.</p>'
    +(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="display:block;margin-top:22px;width:100%;height:340px;object-fit:cover;object-position:50% 20%;border-radius:24px;border:4px solid '+N+';box-sizing:border-box">':'')
    +'<a class="bt3 bo" href="'+ZAP+'" target="_blank" rel="noopener" style="margin-top:18px;background:'+N+';color:'+F+'">'+WA3+'Conversar no WhatsApp</a>'
    +(tel?'<a class="bt3 bo" href="tel:+55'+tel+'" style="margin-top:10px;border:3px solid '+N+';color:'+N+'">'+MP.ic('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',N,26)+'Prefiro ligar</a>':'')+'</section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0"><h2 class="su">Prazer, '+p1+'</h2><p class="co" style="margin:0;line-height:1.55;white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* BENEFÍCIOS */
  h+='<section style="padding:44px 22px 0"><h2 class="su">O que o treino ajuda</h2><div style="display:flex;flex-direction:column;gap:12px">'
    +BN.map(function(b,i){ return '<div class="bx" style="display:flex;gap:16px;align-items:center;padding:18px"><div style="flex:0 0 56px;height:56px;border-radius:50%;background:'+A+';display:flex;align-items:center;justify-content:center;font-weight:700;font-size:24px">'+(i+1)+'</div><div><div class="co" style="font-weight:700">'+b[0]+'</div><div class="pq" style="margin-top:4px;line-height:1.45">'+b[1]+'</div></div></div>'; }).join("")+'</div></section>';
  /* COMO É A AULA */
  h+='<section style="margin-top:44px;padding:34px 22px;background:'+N+';color:'+F+'"><h2 class="su">Como é a aula</h2><ol class="co" style="margin:0;padding-left:28px;line-height:1.6">'
    +'<li style="margin-bottom:12px">Conversa sobre como você está hoje.</li><li style="margin-bottom:12px">Aquecimento leve e exercícios de equilíbrio.</li><li style="margin-bottom:12px">Força com pesos leves, elástico ou o próprio corpo.</li><li>Alongamento e conversa sobre como você se sentiu.</li></ol>'
    +'<div class="pq" style="margin-top:22px;padding:16px 18px;border-radius:16px;background:'+F+';color:'+N+';line-height:1.5"><strong>Importante:</strong> antes de começar, peço a liberação do seu médico.</div></section>';
  /* SERVIÇOS */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 class="su">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:12px">'
    +sv.map(function(x){ return '<div class="bx" style="display:flex;gap:16px;align-items:center;padding:18px"><div style="flex:0 0 56px;height:56px;border-radius:50%;border:3px solid '+N+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,N,26)+'</div><div><div class="co" style="font-weight:700">'+x.nome+'</div><div class="pq" style="margin-top:4px;line-height:1.45">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 class="su">Planos</h2><div style="display:flex;flex-direction:column;gap:12px">'
    +pl.map(function(x,i){ return '<a class="bx" href="'+MP.waLink(d,"Olá! Tenho interesse no plano "+x.nome+".")+'" target="_blank" rel="noopener" style="display:block;padding:20px;color:'+N+';text-decoration:none;'+(i===1?'background:'+A:'')+'"><div class="co" style="font-weight:700">'+e(x.nome)+'</div>'+(x.preco?'<div class="su" style="margin-top:6px;font-weight:700">'+e(x.preco)+'</div>':'')+'</a>'; }).join("")+'</div><p class="pq" style="margin:12px 0 0">Toque no plano para conversar no WhatsApp.</p></section>';
  /* DÚVIDAS */
  h+='<section style="padding:44px 22px 0"><h2 class="su">Dúvidas comuns</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +FQ.map(function(f,i){ return '<div class="bx" style="border-radius:18px;overflow:hidden"><button type="button" class="fq co" data-m13f="'+i+'" aria-expanded="'+(i?'false':'true')+'">'+f[0]+'<i aria-hidden="true">'+(i?'+':'−')+'</i></button><p class="co" style="margin:0;padding:0 18px 18px;line-height:1.55;'+(i?'display:none':'')+'">'+f[1]+'</p></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 22px 0"><h2 class="su">Quem treina comigo</h2><div style="display:flex;flex-direction:column;gap:12px">'
    +dp.map(function(x){ return '<div class="bx" style="padding:24px;border-radius:22px"><p class="co" style="margin:0;line-height:1.55">“'+e(x.texto)+'”</p><div class="pq" style="margin-top:12px;font-weight:700">'+e(x.nome||"Aluno")+'</div></div>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:44px 22px 0"><h2 class="su" style="margin-bottom:0">Vamos conversar?</h2><p class="co" style="margin:10px 0 16px;line-height:1.5">Pode vir com um familiar, se preferir.</p>'
    +'<a class="bt3 bo" href="'+ZAP+'" target="_blank" rel="noopener" style="background:'+N+';color:'+F+'">'+WA3+'Chamar no WhatsApp</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:15px;line-height:1.7">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(N)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var KS=[1,1.15,1.3], ki=0, R=document.getElementById("m13r");
  function lt(){ R.style.setProperty("--k",KS[ki]); [].forEach.call(R.querySelectorAll("[data-m13l]"),function(b){ b.disabled=(+b.dataset.m13l<0&&ki===0)||(+b.dataset.m13l>0&&ki===KS.length-1); }); }
  lt();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m13l],[data-m13f]"); if(!b) return;
    if(b.dataset.m13l!=null){ ki=Math.max(0,Math.min(KS.length-1,ki+(+b.dataset.m13l))); lt(); return; }
    var ab=b.getAttribute("aria-expanded")!=="true";
    [].forEach.call(R.querySelectorAll("[data-m13f]"),function(x){ var on=ab&&x===b; x.setAttribute("aria-expanded",on?"true":"false"); x.querySelector("i").textContent=on?"−":"+"; x.nextElementSibling.style.display=on?"":"none"; }); });
};
