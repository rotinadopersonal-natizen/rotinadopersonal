/* Modelo 14 · Cômico (gibi) */
MP.M[14]=function(d){ var e=MP.esc, nome=e(d.nome), K="#111", Y="#FFD23F", RD="#E63946", B="#4CC9F0";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@400;700&display=swap");
  MP.css("m14css","body,html{background:#FFF3C4!important;color:#111}.m14{font-family:'Comic Neue',sans-serif;background-color:#FFF3C4;color:#111;padding:18px 14px 110px;background-image:radial-gradient(rgba(0,0,0,.18) 1.2px,transparent 1.4px);background-size:8px 8px}"
    +".m14 .bn{font-family:Bangers,cursive;font-weight:400;letter-spacing:1px}.m14 .q{border:5px solid #111;box-shadow:7px 7px 0 #111;margin-top:22px}"
    +".m14 .pt{background-image:radial-gradient(#111 1.2px,transparent 1.4px);background-size:9px 9px}"
    +".m14 .cap{display:inline-block;padding:4px 10px;background:#111;color:#FFD23F;font-family:Bangers,cursive;font-size:18px;letter-spacing:1px}"
    +".m14 h2{margin:10px 0 4px;font-family:Bangers,cursive;font-weight:400;font-size:38px;line-height:1;letter-spacing:1px}"
    +".m14 .vl{min-height:56px;padding:8px;border:4px solid #111;color:#111;font-family:Bangers,cursive;font-size:20px;letter-spacing:1px;cursor:pointer;box-shadow:4px 4px 0 #111}.m14 .vl.on{background:#E63946!important;box-shadow:inset 0 0 0 3px #fff,4px 4px 0 #111}"
    +".m14 .ms{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;padding:14px;border:4px solid #111;background:#fff;color:#111;font-family:'Comic Neue',sans-serif;text-align:left;cursor:pointer;box-shadow:4px 4px 0 #111}.m14 .ms.on{background:#FFD23F;box-shadow:5px 5px 0 #E63946}"
    +"@keyframes m14pw{0%{transform:scale(.6) rotate(-12deg)}60%{transform:scale(1.12) rotate(4deg)}100%{transform:scale(1) rotate(-6deg)}}.m14 .pow{animation:m14pw .45s ease-out both}"
    +"@keyframes m14tr{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}.m14 .tremor{animation:m14tr .3s ease-in-out 2}"
    +"@media (prefers-reduced-motion:reduce){.m14 .pow,.m14 .tremor{animation:none}}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d), CO=[Y,B,"#FF99C8","#B8F2E6"], GI=["-2deg","1.5deg","1deg","-1.5deg"];
  var VL=[["PREGUIÇA","ZAP!","Treinos marcados na agenda, com dia e período certos. Com rotina, a preguiça perde força."],
    ["SEM TEMPO","VUPT!","Treinos bem montados, do tamanho da sua agenda. Dá para encaixar na sua semana."],
    ["DOR NAS COSTAS","KRAK!","Fortalecimento de abdômen e quadril, com técnica. Se precisar, converso com seu fisioterapeuta."],
    ["VERGONHA","BOOM!","Aqui ninguém julga. Você aprende cada movimento com calma, no seu ritmo."]];
  var tt="AS AVENTURAS DE "+p0.toUpperCase(), fs=tt.length>26?46:tt.length>21?54:62;
  var h='<div class="pg m14">';
  /* CAPA */
  h+='<section style="position:relative;border:5px solid '+K+';background:'+B+';box-shadow:7px 7px 0 '+K+';overflow:hidden"><div class="bn" style="position:absolute;left:0;top:0;padding:6px 12px;background:'+Y+';border-right:4px solid '+K+';border-bottom:4px solid '+K+';font-size:18px">EDIÇÃO Nº 1 · CREF '+e(d.cref)+'</div>'
    +'<h1 class="bn" style="margin:0;padding:54px 16px 0;font-size:'+fs+'px;line-height:.9;color:'+Y+';-webkit-text-stroke:3px '+K+';text-shadow:5px 5px 0 '+K+'">'+e(tt)+'</h1>'
    +'<div style="position:relative;height:330px;margin-top:10px">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;right:-10px;bottom:0;width:72%;height:330px;object-fit:cover;object-position:50% 20%;border-top:5px solid '+K+';border-left:5px solid '+K+'">':'')
    +'<div style="position:absolute;left:12px;top:20px;max-width:150px;padding:12px;background:#fff;border:4px solid '+K+';border-radius:50%/40%;font-weight:700;font-size:15px;line-height:1.2;text-align:center">Bora treinar comigo?</div>'
    +'<svg class="pow" width="150" height="130" viewBox="0 0 150 130" aria-hidden="true" style="position:absolute;left:6px;bottom:16px"><polygon points="75,4 88,38 124,16 110,52 146,62 110,76 128,112 90,94 80,126 66,94 26,114 42,78 4,66 40,52 22,18 60,38" fill="'+RD+'" stroke="'+K+'" stroke-width="5" stroke-linejoin="round"></polygon><text x="75" y="76" text-anchor="middle" font-family="Bangers" font-size="34" fill="'+Y+'" stroke="'+K+'" stroke-width="1.5">POW!</text></svg></div></section>';
  var cap=0, C=function(){ cap++; return '<div class="cap">CAPÍTULO '+cap+'</div>'; };
  /* SOBRE */
  if(d.sobre) h+='<section class="q" style="background:#fff;padding:16px">'+C()+'<h2>Quem é o herói</h2><p style="margin:8px 0 0;font-size:16px;line-height:1.5;font-weight:700;white-space:pre-line">'+e(d.sobre)+'</p>'+(d.cidade?'<p style="margin:10px 0 0;font-size:14px">📍 '+e(d.cidade)+'</p>':'')+'</section>';
  /* VILÕES */
  h+='<section class="q" style="background:#fff;padding:16px">'+C()+'<h2>Qual vilão te atrapalha?</h2><p style="margin:0 0 12px;font-size:15px">Toque num vilão e veja o herói agir.</p><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'
    +VL.map(function(v,i){ return '<button type="button" class="vl'+(i?'':' on')+'" data-m14v="'+i+'" aria-pressed="'+(i?'false':'true')+'" style="background:'+CO[i]+';transform:rotate('+GI[i]+')">'+v[0]+'</button>'; }).join("")+'</div>'
    +'<div style="display:flex;gap:10px;align-items:flex-end;margin-top:16px"><div class="bn" aria-hidden="true" style="flex:0 0 84px;height:100px;border:4px solid '+K+';background:'+Y+';display:flex;align-items:center;justify-content:center;font-size:58px;color:'+RD+';-webkit-text-stroke:2px '+K+'">'+e(MP.letra(d.nome))+'</div>'
    +'<div id="m14b" class="tremor" style="flex:1;padding:14px;background:'+Y+';border:4px solid '+K+';border-radius:22px;font-weight:700;font-size:16px;line-height:1.35"></div></div></section>';
  /* PODERES */
  var pw=sv.length?sv.map(function(x){ return [x.nome.toUpperCase(),x.txt]; }):[["FORÇA","Treino que evolui a cada fase."],["TÉCNICA","Correção em cada série."]];
  h+='<section style="margin-top:22px"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px"><div style="grid-column:span 2;border:5px solid '+K+';background:'+RD+';box-shadow:7px 7px 0 '+K+';padding:14px 16px"><h2 style="margin:0;font-size:36px;color:'+Y+';-webkit-text-stroke:1.5px '+K+'">'+(sv.length?'SUPERPODERES: COMO EU ATENDO':'SUPERPODERES DO TREINO')+'</h2></div>'
    +pw.map(function(x,i){ var bg=[ "#fff",Y,B,"#fff","#FF99C8","#B8F2E6"][i%6], tc=["#3A86FF",K,K,RD,K,K][i%6], last=pw.length%2&&i===pw.length-1;
      return '<div style="border:5px solid '+K+';background:'+bg+';box-shadow:6px 6px 0 '+K+';padding:14px;'+(last?'grid-column:span 2':'')+'"><div class="bn" style="font-size:22px;line-height:1.05;overflow-wrap:break-word;color:'+tc+'">'+x[0]+'</div><div style="font-size:14px;line-height:1.35;margin-top:4px;font-weight:700">'+x[1]+'</div></div>'; }).join("")+'</div></section>';
  /* PLANOS */
  if(pl.length) h+='<section class="q" style="background:#fff;padding:16px">'+C()+'<h2 style="margin-bottom:12px">Escolha sua missão</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="ms" data-m14p="'+i+'" aria-pressed="false"><span class="bn" style="font-size:24px">'+e(x.nome)+'</span>'+(x.preco?'<span class="bn" style="font-size:26px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="margin-top:22px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">'
    +dp.map(function(x,i){ var last=dp.length%2&&i===dp.length-1; return '<div style="border:5px solid '+K+';background:'+(i%2?B:'#fff')+';box-shadow:6px 6px 0 '+K+';padding:12px;'+(last?'grid-column:span 2':'')+'"><div style="padding:10px;border:3px solid '+K+';border-radius:18px;background:#fff;font-size:14px;font-weight:700;line-height:1.3">“'+e(x.texto)+'”</div><div class="bn" style="margin-top:8px;font-size:17px">— '+e(x.nome||"Aluno")+'</div></div>'; }).join("")+'</section>';
  /* FINAL */
  h+='<section class="q pt" style="background-color:'+RD+';padding:20px 16px;text-align:center"><h2 style="margin:0;font-size:46px;line-height:.95;color:'+Y+';-webkit-text-stroke:2px '+K+';text-shadow:4px 4px 0 '+K+'">CONTINUA... NO SEU PRIMEIRO TREINO!</h2>'
    +'<a id="m14w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" class="bn" style="display:flex;align-items:center;justify-content:center;margin-top:16px;min-height:60px;padding:6px 10px;border:4px solid '+K+';background:'+Y+';color:'+K+';font-size:24px;text-decoration:none;box-shadow:5px 5px 0 '+K+'">CHAMAR NO WHATSAPP</a><div id="m14r" style="margin-top:12px;font-size:14px;font-weight:700;color:#fff"></div></section>';
  h+='<footer style="margin-top:22px;text-align:center;font-size:13px;font-weight:700;line-height:1.6">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape(K)+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var vi=0, pi=-1;
  function att(){ var v=VL[vi], Bx=document.getElementById("m14b"); Bx.innerHTML='<div class="bn" style="font-size:22px;color:'+RD+'">'+v[1]+'</div>'+v[2]; Bx.classList.remove("tremor"); void Bx.offsetWidth; Bx.classList.add("tremor");
    var p=pi>=0?pl[pi]:null; document.getElementById("m14w").href=MP.waLink(d,"Olá! Vi sua página e quero treinar. "+(p?"Plano: "+p.nome+". ":"")+"Meu vilão é: "+v[0].toLowerCase()+".");
    document.getElementById("m14r").textContent=(p?"Missão: "+p.nome+" · ":"")+"Vilão: "+v[0]; }
  att();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m14v],[data-m14p]"); if(!b) return;
    var k=b.dataset.m14v!=null?"m14v":"m14p"; if(k==="m14v") vi=+b.dataset.m14v; else pi=+b.dataset.m14p;
    [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); att(); });
};
