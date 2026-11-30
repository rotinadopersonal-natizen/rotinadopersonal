/* Modelo 44 · Noivas */
MP.M[44]=function(d){ var e=MP.esc, nome=e(d.nome), BG="#FBF7F1", TX="#3A2E22", A="#8C6A3F", GD="#C9A97A", BD="#E5D7C1", M="#5E5043", M2="#6E6052";
  var p0=String(d.nome||"").trim().split(/\s+/).filter(function(w){ return !/^(prof\.?|professor|professora|personal|coach)$/i.test(w); })[0]||d.nome||"", p1=e(p0);
  MP.fonte("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700&display=swap");
  MP.css("m44css","body,html{background:#FBF7F1!important;color:#3A2E22}.m44{font-family:Inter,sans-serif;background:#FBF7F1;color:#3A2E22;min-height:100vh;overflow:hidden}"
    +".m44 .cg{font-family:'Cormorant Garamond',serif}.m44 h2{margin:0;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:34px;line-height:1.1;text-align:center}"
    +".m44 .pz{min-height:64px;border:1px solid #E5D7C1;background:#FFFFFF;color:#3A2E22;font-family:'Cormorant Garamond',serif;font-weight:700;font-size:22px;line-height:1;cursor:pointer}.m44 .pz.on{border-color:#8C6A3F;background:#8C6A3F;color:#FFFFFF}"
    +".m44 .tg{flex:0 0 auto;width:58px;height:34px;padding:3px;border:0;border-radius:99px;background:#D9CBB5;cursor:pointer;display:flex;justify-content:flex-start}.m44 .tg span{width:28px;height:28px;border-radius:99px;background:#FFFFFF}.m44 .tg.on{background:#8C6A3F;justify-content:flex-end}"
    +".m44 .pq{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:18px;border:1px solid #E5D7C1;background:transparent;color:#3A2E22;font-family:Inter,sans-serif;cursor:pointer}.m44 .pq.on{border-color:#8C6A3F;background:#FFFFFF}"
    +".m44 .sb{width:44px;height:44px;border:1px solid #C9A97A;background:transparent;color:#C9A97A;font-size:18px;cursor:pointer}");
  var sv=MP.svs(d), pl=d.planos||[], dp=MP.deps(d);
  var PZ=[{n:"3",t:"Reta final",f:[["Mês 1","Força e postura, aprendendo a técnica"],["Mês 2","Mais intensidade e condicionamento"],["Última semana","Treino leve, para chegar descansada"]]},
    {n:"6",t:"Tempo ideal",f:[["Meses 1 e 2","Base de força e rotina de treino"],["Meses 3 a 5","Evolução de carga e condicionamento"],["Mês 6","Ajuste fino e treino leve na semana do casamento"]]},
    {n:"9",t:"Com calma",f:[["Meses 1 a 3","Criar o hábito e a base"],["Meses 4 a 7","Força, postura e fôlego"],["Meses 8 e 9","Manutenção e chegada tranquila"]]},
    {n:"12",t:"Um ano de cuidado",f:[["1º trimestre","Hábito e base de força"],["2º e 3º trimestres","Evolução e metas mensais"],["Último trimestre","Manter o resultado até o dia"]]}];
  var orn='<svg width="120" height="16" viewBox="0 0 120 16" fill="none" aria-hidden="true" style="display:block;margin:12px auto 0"><path d="M0 8h48M72 8h48" stroke="'+GD+'" stroke-width="1"/><path d="M60 2l6 6-6 6-6-6z" stroke="'+GD+'" stroke-width="1.2"/></svg>';
  var h='<div class="pg m44">';
  /* TOPO */
  h+='<section style="padding:18px 22px 0;text-align:center"><div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;font-weight:600;letter-spacing:1px;color:'+A+';text-align:left"><span>'+e(String(d.nome||"").toUpperCase())+'</span><span style="white-space:nowrap">CREF '+e(d.cref)+'</span></div>'
    +'<div style="margin-top:26px;font-size:12px;font-weight:600;letter-spacing:4px;color:'+A+'">PROJETO</div>'
    +'<h1 class="cg" style="margin:4px 0 0;font-style:italic;font-weight:600;font-size:min(64px,16.4vw);line-height:.95">Noiva<br>em forma</h1>'+orn
    +'<div style="position:relative;margin:18px auto 0;width:min(300px,100%);height:380px;border-radius:150px 150px 0 0;overflow:hidden;border:1px solid '+GD+';padding:8px;box-sizing:border-box">'
    +'<div style="position:relative;width:100%;height:100%;border-radius:142px 142px 0 0;overflow:hidden;background:'+BD+'">'+(d.foto?'<img src="'+d.foto+'" alt="'+nome+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%">':'')+'</div></div>'
    +'<p style="margin:20px 0 0;font-size:15px;line-height:1.6;color:'+M+'">Treino para chegar ao grande dia com mais disposição, postura e confiança no vestido. Sem loucura, no tempo certo.'+(d.cidade?'<br><span style="font-weight:600;color:'+TX+'">Atendimento em '+e(d.cidade)+'</span>':'')+'</p></section>';
  /* SOBRE */
  if(d.sobre) h+='<section style="padding:44px 22px 0;text-align:center"><h2>Prazer, <i style="color:'+A+'">'+p1+'</i></h2>'+orn+'<p style="margin:14px 0 0;font-size:15.5px;line-height:1.65;color:'+M+';white-space:pre-line">'+e(d.sobre)+'</p></section>';
  /* PRAZO */
  h+='<section style="padding:44px 22px 0"><h2>Quanto falta para o casamento?</h2><div role="group" aria-label="Tempo até o casamento" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:16px">'
    +PZ.map(function(x,i){ return '<button type="button" class="pz'+(i===1?' on':'')+'" data-m44z="'+i+'" aria-pressed="'+(i===1?'true':'false')+'">'+x.n+'<span style="display:block;margin-top:4px;font-family:Inter,sans-serif;font-size:11px;font-weight:600">meses</span></button>'; }).join("")+'</div>'
    +'<div style="margin-top:16px;padding:22px;border:1px solid '+BD+';background:#FFFFFF"><div class="cg" id="m44zt" style="font-style:italic;font-weight:600;font-size:24px;color:'+A+'"></div><div id="m44zf" style="display:flex;flex-direction:column;margin-top:10px" aria-live="polite"></div></div>'
    +'<p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:'+M2+';text-align:center">Alimentação? Sempre junto com sua nutricionista.</p></section>';
  /* DUPLA */
  h+='<section style="padding:44px 22px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 20px;border:1px solid '+BD+';background:#FFFFFF">'
    +'<span><span class="cg" style="display:block;font-weight:700;font-size:22px">Treinar com o noivo</span><span style="display:block;margin-top:2px;font-size:13px;color:'+M2+'">Mesmo horário, valor de dupla</span></span>'
    +'<button type="button" class="tg" data-m44c="1" aria-pressed="false" aria-label="Treinar com o noivo"><span></span></button></div></section>';
  /* COMO EU ATENDO */
  if(sv.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Como eu atendo</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +sv.map(function(x){ return '<div style="display:flex;gap:14px;align-items:center;padding:16px;border:1px solid '+BD+';background:#FFFFFF"><div style="flex:0 0 44px;height:44px;border-radius:50%;border:1px solid '+GD+';display:flex;align-items:center;justify-content:center">'+MP.ic(x.ic,A,22)+'</div><div><div class="cg" style="font-weight:700;font-size:20px;line-height:1.15">'+x.nome+'</div><div style="margin-top:2px;font-size:13.5px;line-height:1.45;color:'+M2+'">'+x.txt+'</div></div></div>'; }).join("")+'</div></section>';
  /* DEPOIMENTOS */
  if(dp.length) h+='<section style="padding:44px 22px 0"><div style="padding:26px 22px;background:'+TX+';color:'+BG+';text-align:center"><p id="m44tt" class="cg" style="margin:0;font-style:italic;font-size:24px;line-height:1.35"></p><div id="m44tn" style="margin-top:12px;font-size:13px;font-weight:600;color:'+GD+'"></div>'
    +(dp.length>1?'<div style="display:flex;justify-content:center;gap:8px;margin-top:14px"><button type="button" class="sb" data-m44d="-1" aria-label="Depoimento anterior">‹</button><button type="button" class="sb" data-m44d="1" aria-label="Próximo depoimento" style="background:'+GD+';color:'+TX+'">›</button></div>':'')+'</div></section>';
  /* PACOTES */
  if(pl.length) h+='<section style="padding:44px 22px 0"><h2 style="margin-bottom:14px">Pacotes</h2><div style="display:flex;flex-direction:column;gap:10px">'
    +pl.map(function(x,i){ return '<button type="button" class="pq" data-m44p="'+i+'" aria-pressed="false"><span style="flex:1;font-weight:700;font-size:16px">'+e(x.nome)+'</span>'+(x.preco?'<span class="cg" style="font-weight:700;font-size:24px;white-space:nowrap">'+e(x.preco)+'</span>':'')+'</button>'; }).join("")+'</div></section>';
  /* FINAL */
  h+='<section style="padding:32px 22px 0"><a id="m44w" href="'+MP.waLink(d,MP.oi)+'" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;background:'+A+';color:#FFFFFF;font-weight:600;font-size:16px;letter-spacing:.5px;text-align:center;text-decoration:none"><span id="m44we"></span>'+MP.ic('<path d="M5 12h14M13 6l6 6-6 6"/>',"#FFFFFF",20)+'</a></section>';
  h+='<footer style="padding:34px 22px 110px;text-align:center;font-size:12px;line-height:1.7;color:#7A6B5C">'+nome+' · CREF '+e(d.cref)+'<br>'+MP.rodape("#7A6B5C")+'</footer>'+MP.waFlut()+'</div>';
  MP.app.innerHTML=h;
  var zi=1, cs=false, pi=-1, di=0, $=function(i){ return document.getElementById(i); };
  function prazo(){ var x=PZ[zi]; $("m44zt").textContent=x.t; $("m44zf").innerHTML=x.f.map(function(f){ return '<div style="display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #F0E6D6"><span style="flex:0 0 72px;font-size:12px;font-weight:700;color:'+A+'">'+f[0]+'</span><span style="font-size:14px;line-height:1.5">'+f[1]+'</span></div>'; }).join(""); cta(); }
  function cta(){ var p=pi>=0?pl[pi]:null; $("m44w").href=MP.waLink(d,"Olá! Vi sua página. Faltam "+PZ[zi].n+" meses para o meu casamento e quero começar o projeto"+(cs?" com o noivo":"")+"."+(p?" Pacote: "+p.nome+".":"")); $("m44we").textContent=p?"Quero o pacote "+p.nome:"Quero começar meu projeto"; }
  function dep(){ if(!dp.length) return; var x=dp[di]; $("m44tt").textContent="“"+x.texto+"”"; $("m44tn").textContent=x.nome||"Aluna"; }
  function marca(k,b){ [].forEach.call(MP.app.querySelectorAll("[data-"+k+"]"),function(x){ var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on?"true":"false"); }); }
  prazo(); dep();
  MP.app.addEventListener("click",function(ev){ var b=ev.target.closest("[data-m44z],[data-m44c],[data-m44p],[data-m44d]"); if(!b) return;
    if(b.dataset.m44z!=null){ zi=+b.dataset.m44z; marca("m44z",b); prazo(); return; }
    if(b.dataset.m44c!=null){ cs=!cs; b.classList.toggle("on",cs); b.setAttribute("aria-pressed",cs?"true":"false"); cta(); return; }
    if(b.dataset.m44d!=null){ di=(di+(+b.dataset.m44d)+dp.length)%dp.length; dep(); return; }
    pi=+b.dataset.m44p; marca("m44p",b); cta(); });
};
