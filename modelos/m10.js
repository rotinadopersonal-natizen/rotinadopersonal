/* Modelo 10 · Editorial P&B */
MP.M[10]=function(d){ var e=MP.esc, K="#0A0A0A", nome=e(d.nome);
  var p1=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"";
  MP.fonte("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap");
  MP.css("m10css","body,html{background:#FFFFFF!important;color:#0A0A0A}.m10{font-family:Inter,sans-serif;background:#fff}.m10 .se{font-family:'Instrument Serif',serif;font-weight:400}"
    +"@keyframes m10sg{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}.m10 .surge{animation:m10sg .4s ease-out both}"
    +".m10 .lb{display:flex;gap:14px;align-items:baseline}.m10 .lb i{font-family:'Instrument Serif',serif;font-size:20px}.m10 .lb span{font-size:11px;letter-spacing:3px}"
    +".m10 .ac{width:100%;display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:64px;padding:0;background:transparent;border:0;text-align:left;color:#0A0A0A;cursor:pointer}"
    +".m10 .rd{width:44px;height:44px;border:1px solid #0A0A0A;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center}"
    +"@media (prefers-reduced-motion:reduce){.m10 .surge{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d), n=0, sec=function(t){ n++; return '<div class="lb"><i>'+("0"+n).slice(-2)+'</i><span>'+t+'</span></div>'; };
  var h='<div class="pg m10">';
  h+='<header style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:22px 24px;border-bottom:1px solid '+K+'"><div class="se" style="font-size:22px">'+e(p1)+'</div><div style="font-size:11px;letter-spacing:2px">CREF '+e(d.cref)+'</div></header>';
  /* CAPA */
  h+='<section style="padding:34px 24px 0"><div style="font-size:11px;letter-spacing:3px;color:#555">PERSONAL TRAINER — EDIÇÃO Nº 01</div>'
    +'<h1 class="se" style="margin:14px 0 0;font-size:64px;line-height:.95;letter-spacing:-1.5px">Menos ruído.<br><em>Mais treino.</em></h1>'
    +'<p style="margin:18px 0 0;font-size:15px;line-height:1.6;color:#333;max-width:310px">Acompanhamento individual, com método e sem exagero'+(d.cidade?', em '+e(d.cidade):'')+'.</p>'
    +(d.foto?'<div style="margin-top:28px"><img src="'+d.foto+'" alt="'+nome+'" style="display:block;width:100%;height:460px;object-fit:cover;object-position:50% 20%;filter:grayscale(1) contrast(1.15)"><div style="display:flex;justify-content:space-between;gap:10px;padding-top:10px;font-size:11px;letter-spacing:1px;color:#555"><span>FIG. 1 — '+nome+'</span><span>Personal Trainer</span></div></div>':'')
    +'<div style="height:1px;background:'+K+';margin-top:34px"></div></section>';
  /* SOBRE */
  if(d.sobre){ var sb=String(d.sobre).trim(), m=sb.match(/^[^.!?\n]{10,160}[.!?]/), t1=m?m[0]:"", t2=m?sb.slice(t1.length).trim():sb;
    h+='<section style="padding:46px 24px 0">'+sec("SOBRE")+(t1?'<p class="se" style="margin:14px 0 0;font-size:27px;line-height:1.25">'+e(t1)+'</p>':'')+(t2?'<p style="margin:14px 0 0;font-size:14.5px;line-height:1.65;color:#333;white-space:pre-line">'+e(t2)+'</p>':'')+'</section>'; }
  /* SERVIÇOS */
  if(sv.length) h+='<section style="padding:46px 24px 0">'+sec("COMO EU ATENDO")+'<div style="border-top:1px solid '+K+';margin-top:14px">'+sv.map(function(x,i){ return '<div style="border-bottom:1px solid '+K+'"><button type="button" class="ac" data-m10s="'+i+'" aria-expanded="'+(i?'false':'true')+'"><span class="se" style="font-size:28px;line-height:1.1">'+x.nome+'</span><span class="sn" style="font-size:20px;width:14px;text-align:center">'+(i?'+':'−')+'</span></button><p class="surge" style="margin:0;padding:0 0 18px;font-size:14px;line-height:1.6;color:#333;max-width:300px;'+(i?'display:none':'')+'">'+x.txt+'</p></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section style="padding:46px 24px 0">'+sec("PLANOS")+'<div style="border-top:1px solid '+K+';margin-top:14px">'+pl.map(function(x){ return '<a href="'+MP.waLink(d,"Olá! Tenho interesse no plano "+x.nome+".")+'" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:18px 0;border-bottom:1px solid '+K+';color:#0A0A0A;text-decoration:none"><span class="se" style="font-size:28px;line-height:1.1">'+e(x.nome)+'</span>'+(x.preco?'<span style="font-size:14px;font-weight:600;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</a>'; }).join("")+'</div><p style="margin:10px 0 0;font-size:12px;color:#555">Toque no plano para falar no WhatsApp.</p></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:50px 24px 0">'+sec("ALUNOS")+'<div style="min-height:180px"><p class="se surge" id="m10t" style="margin:18px 0 0;font-size:30px;line-height:1.2;font-style:italic"></p><div id="m10n" style="margin-top:14px;font-size:12px;letter-spacing:1px;color:#555"></div></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;border-top:1px solid '+K+';padding-top:14px"><span id="m10c" style="font-size:12px;letter-spacing:1px"></span><div style="display:flex;gap:8px"><button type="button" class="rd" data-m10d="-1" aria-label="Depoimento anterior" style="background:#fff"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="1.8" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button><button type="button" class="rd" data-m10d="1" aria-label="Próximo depoimento" style="background:#0A0A0A"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button></div></div>':'')+'</section>';
  /* CONTATO */
  h+='<section style="margin:56px 0 0;padding:44px 24px 110px;background:'+K+';color:#fff"><div class="lb"><i>'+("0"+(n+1)).slice(-2)+'</i><span>CONTATO</span></div>'
    +'<h2 class="se" style="margin:14px 0 0;font-size:52px;line-height:.98">Vamos conversar<br><em>sobre você.</em></h2><p style="margin:14px 0 22px;font-size:14.5px;line-height:1.6;color:#BDBDBD">'+(sv.length?'Escolha o serviço acima e me chame. Eu respondo pessoalmente.':'Me chame no WhatsApp. Eu respondo pessoalmente.')+'</p>'
    +'<a id="m10w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:58px;padding:0 22px;border:1px solid #fff;color:#fff;text-decoration:none;font-size:15px;font-weight:500"><span id="m10e">Falar no WhatsApp</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>'
    +'<div style="margin-top:40px;font-size:11px;letter-spacing:1px;color:#9A9A9A;line-height:1.8">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#9A9A9A")+'</div></section>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var W=document.getElementById("m10w"), E=document.getElementById("m10e");
  function serv(i){ if(i<0||!sv[i]){ W.href=MP.waLink(d,MP.oi); E.textContent="Falar no WhatsApp"; return; } W.href=MP.waLink(d,"Olá! Tenho interesse em: "+sv[i].nome+"."); E.textContent="Falar no WhatsApp — "+sv[i].nome; }
  serv(sv.length?0:-1);
  var di=0; function dep(){ if(!dp.length) return; var x=dp[di], T=document.getElementById("m10t"); T.textContent="“"+x.texto+"”"; document.getElementById("m10n").textContent=x.nome||"Aluno"; var C=document.getElementById("m10c"); if(C) C.textContent=("0"+(di+1)).slice(-2)+" / "+("0"+dp.length).slice(-2); T.style.animation="none"; void T.offsetWidth; T.style.animation=""; }
  dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m10s],[data-m10d]"); if(!b) return;
    if(b.dataset.m10d!=null){ di=(di+(+b.dataset.m10d)+dp.length)%dp.length; dep(); return; }
    var i=+b.dataset.m10s, ab=b.getAttribute("aria-expanded")!=="true";
    [].forEach.call(MP.app.querySelectorAll("[data-m10s]"),function(x){ var on=ab&&x===b; x.setAttribute("aria-expanded",on?"true":"false"); x.querySelector(".sn").textContent=on?"−":"+"; x.nextElementSibling.style.display=on?"":"none"; });
    serv(ab?i:-1); });
};
