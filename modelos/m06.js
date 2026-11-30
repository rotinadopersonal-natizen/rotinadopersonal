/* Modelo 06 · Cartão de Bio */
MP.M[6]=function(d){ var e=MP.esc, A="#2DD4BF", wa=MP.waLink(d,MP.oi), nome=e(d.nome);
  MP.fonte("https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap");
  MP.css("m06css","body,html{background:#0E1014!important;color:#EEF2F5}.m6{font-family:Sora,sans-serif;background:radial-gradient(120% 600px at 50% 0%,#133A3A 0%,#0E1014 100%);padding:0 18px}"
    +"@keyframes m6aura{0%,100%{transform:scale(1);opacity:.55}50%{transform:scale(1.08);opacity:.9}}@keyframes m6on{0%,100%{box-shadow:0 0 0 0 rgba(45,212,191,.7)}70%{box-shadow:0 0 0 8px rgba(45,212,191,0)}}"
    +".m6 .aura{animation:m6aura 3.2s ease-in-out infinite}.m6 .online{animation:m6on 1.8s ease-out infinite}"
    +".m6 .cx{border-radius:20px;background:#171B21;border:1px solid #252B33}.m6 .tl{display:flex;flex-direction:column;gap:10px;padding:16px;color:#EEF2F5;text-decoration:none;font-weight:700;font-size:14px}"
    +".m6 .ch{height:52px;border-radius:14px;border:1.5px solid #252B33;background:#0E1014;color:#EEF2F5;font-family:Sora,sans-serif;font-weight:700;font-size:13px;cursor:pointer;padding:0 2px}.m6 .ch.on{background:"+A+";border-color:"+A+";color:#062A26}"
    +".m6 .sec{margin-top:22px}.m6 .tt{font-size:18px;font-weight:800;margin-bottom:10px}"
    +"@media (prefers-reduced-motion:reduce){.m6 .aura,.m6 .online{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var h='<div class="pg m6">';
  /* PERFIL */
  h+='<section style="padding-top:44px;text-align:center"><div style="position:relative;width:132px;height:132px;margin:0 auto"><div class="aura" style="position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(from 0deg,#2DD4BF,#3B82F6,#2DD4BF);filter:blur(10px)"></div>'
    +(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:relative;display:block;width:132px;height:132px;border-radius:50%;object-fit:cover;border:4px solid #0E1014;box-sizing:border-box">'
      :'<div style="position:relative;width:132px;height:132px;border-radius:50%;background:#171B21;border:4px solid #0E1014;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:52px;font-weight:800;color:'+A+'">'+e(MP.letra(d.nome))+'</div>')
    +'<div class="online" style="position:absolute;right:8px;bottom:8px;width:18px;height:18px;border-radius:50%;background:'+A+';border:3px solid #0E1014"></div></div>'
    +'<h1 style="margin:16px 0 2px;font-size:26px;font-weight:800;letter-spacing:-.5px">'+nome+'</h1><div style="font-size:13px;color:#93A1AE">Personal Trainer · CREF '+e(d.cref)+'</div>'
    +'<p style="margin:12px auto 0;max-width:300px;font-size:14px;line-height:1.55;color:#C5CED6">'+(d.cidade?'Atendimento em '+e(d.cidade):'Treino com acompanhamento de perto')+'</p>'
    +(sv.length?'<div style="display:flex;justify-content:center;gap:6px;margin-top:14px;flex-wrap:wrap">'+(d.serv||[]).filter(function(s){ return MP.SV[s]; }).map(function(s){ return '<span style="padding:6px 11px;border-radius:999px;background:rgba(45,212,191,.12);color:'+A+';font-size:12px;font-weight:600">'+e(s)+'</span>'; }).join("")+'</div>':'')+'</section>';
  /* BENTO */
  var tl=function(href,ic,txt){ return '<a href="'+href+'" class="cx tl">'+MP.ic(ic,A,26)+'<div>'+txt+'</div></a>'; };
  h+='<section style="margin-top:26px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">'
    +'<a href="'+wa+'" target="_blank" rel="noopener" style="grid-column:span 2;display:flex;align-items:center;gap:14px;padding:18px;border-radius:20px;background:#25D366;color:#06180C;text-decoration:none">'+MP.WA.replace('width="22" height="22"','width="30" height="30"')+'<div style="flex:1"><div style="font-weight:800;font-size:16px">Falar no WhatsApp</div><div style="font-size:12px;opacity:.8">A mensagem chega direto para mim</div></div><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#06180C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></a>'
    +tl("#m6ag",'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',"Agendar avaliação")
    +tl(pl.length?"#m6pl":wa,'<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',"Planos e valores")
    +(sv.length?tl("#m6sv",'<path d="M5 12l5 5L20 7"/>',"Como eu atendo"):'')
    +(d.sobre?tl("#m6sb",'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',"Sobre mim"):'')
    +'</section>';
  /* AGENDA */
  var nm=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"], DI=[], hj=new Date();
  for(var k=1;DI.length<5&&k<10;k++){ var dt=new Date(hj.getTime()+k*864e5); if(dt.getDay()===0) continue; DI.push({s:nm[dt.getDay()],n:("0"+dt.getDate()).slice(-2),m:("0"+(dt.getMonth()+1)).slice(-2)}); }
  var PE=["Manhã","Tarde","Noite"];
  h+='<section id="m6ag" class="cx sec" style="padding:20px 18px;border-radius:24px"><div style="font-size:18px;font-weight:800">Agende sua avaliação</div><div style="font-size:12.5px;color:#93A1AE;margin-top:2px">Escolha o dia e o período. A mensagem vai pronta para o WhatsApp e eu confirmo o horário.</div>'
    +'<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:16px">'+DI.map(function(x,i){ return '<button type="button" class="ch'+(i?'':' on')+'" data-m6d="'+i+'" style="height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px"><span style="font-size:11px;font-weight:600">'+x.s+'</span><span style="font-size:18px;font-weight:800">'+x.n+'</span></button>'; }).join("")+'</div>'
    +'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:10px">'+PE.map(function(x,i){ return '<button type="button" class="ch'+(i?'':' on')+'" data-m6h="'+i+'" style="height:44px">'+x+'</button>'; }).join("")+'</div>'
    +'<a id="m6ok" href="#" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;margin-top:14px;height:52px;border-radius:14px;background:'+A+';color:#062A26;font-weight:800;font-size:15px;text-decoration:none"></a></section>';
  /* SOBRE */
  if(d.sobre) h+='<section id="m6sb" class="cx sec" style="padding:18px"><div class="tt">Sobre mim</div><p style="margin:0;font-size:14px;line-height:1.6;color:#C5CED6;white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* COMO ATENDO */
  if(sv.length) h+='<section id="m6sv" class="sec"><div class="tt">Como eu atendo</div><div style="display:flex;flex-direction:column;gap:8px">'+sv.map(function(x){ return '<div class="cx" style="display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:18px"><div style="flex:0 0 42px;height:42px;border-radius:12px;background:rgba(45,212,191,.12);display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div style="font-weight:700;font-size:15px">'+x.nome+'</div><div style="font-size:12px;color:#93A1AE;margin-top:2px">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section id="m6pl" class="sec"><div class="tt">Planos</div><div style="display:flex;flex-direction:column;gap:8px">'+pl.map(function(x){ return '<a href="'+MP.waLink(d,"Olá! Tenho interesse no plano "+x.nome+".")+'" target="_blank" rel="noopener" class="cx" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:16px;border-radius:18px;color:#EEF2F5;text-decoration:none"><div style="font-weight:700;font-size:15px">'+e(x.nome)+'</div>'+(x.preco?'<div style="font-weight:800;font-size:17px;color:'+A+';white-space:nowrap">'+e(x.preco)+'</div>':'')+'</a>'; }).join("")+'</div><p style="margin:8px 0 0;font-size:12px;color:#6B7783;text-align:center">Toque no plano para falar no WhatsApp.</p></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section class="sec"><div class="tt">Quem treina comigo</div><div style="display:flex;flex-direction:column;gap:8px">'+dp.map(function(x){ return '<div class="cx" style="display:flex;gap:12px;align-items:flex-start;padding:16px"><div style="flex:0 0 44px;height:44px;border-radius:14px;background:rgba(45,212,191,.12);color:'+A+';font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center">'+e((x.nome||"A").charAt(0).toUpperCase())+'</div><div><p style="margin:0 0 4px;font-size:13.5px;line-height:1.45">"'+e(x.texto)+'"</p><div style="font-size:12px;color:#93A1AE">'+e(x.nome||"Aluno")+'</div></div></div>'; }).join("")+'</div></section>';
  h+='<footer style="padding:26px 0 110px;text-align:center;font-size:11.5px;color:#6B7783;line-height:1.7">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#6B7783")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var sd=0, sh=0, ok=document.getElementById("m6ok");
  function put(){ var x=DI[sd]; ok.textContent="Pedir "+x.s+" "+x.n+" · "+PE[sh].toLowerCase(); ok.href=MP.waLink(d,"Olá! Quero agendar uma avaliação para "+x.s+" "+x.n+"/"+x.m+", no período da "+PE[sh].toLowerCase()+"."); }
  put();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m6d],[data-m6h]"); if(!b) return; var q=b.dataset.m6d!=null?"data-m6d":"data-m6h";
    [].forEach.call(MP.app.querySelectorAll("["+q+"]"),function(x){ x.classList.toggle("on",x===b); }); if(q==="data-m6d") sd=+b.dataset.m6d; else sh=+b.dataset.m6h; put(); });
};
