// Robô do WhatsApp da Rotina do Personal
// Acesso ao Firebase (Firestore) pela chave de serviço guardada no GitHub/Cloudflare (FIREBASE_SERVICE_ACCOUNT)
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlStr = (s) => b64url(new TextEncoder().encode(s));

async function googleToken(env) {
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT);
  const now = Math.floor(Date.now() / 1000);
  const head = b64urlStr(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64urlStr(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + body));
  const jwt = head + "." + body + "." + b64url(sig);
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=" + jwt });
  const j = await r.json();
  if (!j.access_token) throw new Error("token: " + JSON.stringify(j).slice(0, 200));
  return { token: j.access_token, project: sa.project_id };
}

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    // Vídeos do Perfil do aluno (Cloudflare R2, bucket rotina-videos)
    if (url.pathname === "/video" || url.pathname.startsWith("/video/")) {
      try { return await videoRota(req, env, url); }
      catch (e) { return cors(json({ ok: false, erro: String(e.message || e).slice(0, 200) }, 500)); }
    }
    // Busca de endereço do Deslocamento (Photon/OpenStreetMap), com cache de 1 dia
    if (url.pathname === "/geo") {
      const q = (url.searchParams.get("q") || "").slice(0, 200).trim();
      if (q.length < 3) return cors(json({ features: [] }));
      const lon = +url.searchParams.get("lon") || -43.94, lat = +url.searchParams.get("lat") || -19.92;
      const u = "https://photon.komoot.io/api/?limit=8&lang=default&q=" + encodeURIComponent(q) + "&lon=" + lon.toFixed(3) + "&lat=" + lat.toFixed(3);
      const cache = caches.default, ck = new Request(u);
      const hit = await cache.match(ck); if (hit) return cors(hit);
      try {
        const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
        const r = await fetch(u, { signal: c.signal, headers: { "user-agent": "RotinaDoPersonal/1.0 (rotinadopersonal.com.br)" } }); clearTimeout(t);
        if (!r.ok) return cors(json({ features: [], erro: "photon " + r.status }, 502));
        const out = new Response(await r.text(), { headers: { "content-type": "application/json", "cache-control": "public, max-age=86400" } });
        await cache.put(ck, out.clone()); return cors(out);
      } catch (e) { return cors(json({ features: [], erro: String(e.message || e).slice(0, 100) }, 504)); }
    }
    if (url.pathname === "/teste-firebase") {
      try {
        const { token, project } = await googleToken(env);
        const r = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents:listCollectionIds`, { method: "POST", headers: { authorization: "Bearer " + token, "content-type": "application/json" }, body: "{}" });
        const j = await r.json();
        return json({ ok: r.ok, projeto: project, colecoes: (j.collectionIds || []).length, erro: r.ok ? undefined : (j.error && j.error.status) });
      } catch (e) { return json({ ok: false, erro: String(e.message || e).slice(0, 200) }, 500); }
    }
    if (url.pathname === "/webhook") {
      if (req.method === "GET") {
        if (url.searchParams.get("hub.verify_token") === env.WEBHOOK_VERIFY) return new Response(url.searchParams.get("hub.challenge") || "");
        return new Response("nao", { status: 403 });
      }
      try {
        const b = await req.json();
        if (b.object !== "whatsapp_business_account") return new Response("ok");
        const st = (b.entry || []).flatMap((e) => (e.changes || []).flatMap((c) => (c.value && c.value.statuses) || []));
        if (st.length) {
          const resumo = st.map((x) => ({ status: x.status, para: String(x.recipient_id || "").slice(-4), quando: x.timestamp, erro: x.errors && x.errors.map((e) => e.code + " " + (e.title || "") + " " + ((e.error_data && e.error_data.details) || "")) }));
          const { token, project } = await googleToken(env);
          await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/whatsapp_robo/ultimo_status`, { method: "PATCH", headers: { authorization: "Bearer " + token, "content-type": "application/json" }, body: JSON.stringify({ fields: { json: { stringValue: JSON.stringify(resumo).slice(0, 3000) }, em: { stringValue: new Date().toISOString() } } }) });
        }
      } catch (e) {}
      return new Response("ok");
    }
    if (url.pathname === "/teste-whatsapp") {
      try {
        const G = "https://graph.facebook.com/v24.0/";
        const tk = env.WHATSAPP_TOKEN;
        if (!tk) return json({ ok: false, erro: "sem WHATSAPP_TOKEN" }, 500);
        const d = await (await fetch(G + "debug_token?input_token=" + tk + "&access_token=" + tk)).json();
        const dd = d.data || {};
        const wabas = [...new Set((dd.granular_scopes || []).flatMap((g) => g.target_ids || []))];
        const contas = [];
        for (const w of wabas) {
          const pj = await (await fetch(G + w + "/phone_numbers?fields=id,display_phone_number,verified_name", { headers: { authorization: "Bearer " + tk } })).json();
          contas.push({ conta: w, numeros: pj.data || [], erro: pj.error && pj.error.message });
        }
        let numeroInfo = null, assinatura = null;
        try { numeroInfo = await (await fetch(G + env.WHATSAPP_PHONE_ID + "?fields=display_phone_number,verified_name,name_status,status,quality_rating,code_verification_status", { headers: { authorization: "Bearer " + tk } })).json(); } catch (e) {}
        try { if (env.WHATSAPP_WABA_ID) assinatura = await (await fetch(G + env.WHATSAPP_WABA_ID + "/subscribed_apps", { headers: { authorization: "Bearer " + tk } })).json(); } catch (e) {}
        let ultimo = null;
        try {
          const { token, project } = await googleToken(env);
          const u = await (await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/whatsapp_robo/ultimo_status`, { headers: { authorization: "Bearer " + token } })).json();
          if (u.fields) ultimo = { em: u.fields.em.stringValue, status: JSON.parse(u.fields.json.stringValue) };
        } catch (e) {}
        return json({ ok: !!dd.is_valid, ultimo_status: ultimo, validade: dd.expires_at === 0 ? "nunca vence" : dd.expires_at, permissoes: dd.scopes, app: dd.application, numero: env.WHATSAPP_PHONE_ID, numero_info: numeroInfo, webhooks_conta: assinatura, contas, erro: d.error && d.error.message });
      } catch (e) { return json({ ok: false, erro: String(e.message || e).slice(0, 200) }, 500); }
    }
    return json({ ok: true, robo: "rotina-whatsapp", versao: "teste-3" });
  }
};

/* ---------- Vídeos do Perfil do aluno ---------- */
function cors(r, req) {
  const h = new Headers(r.headers);
  h.set("access-control-allow-origin", "*");
  h.set("access-control-allow-methods", "GET,POST,DELETE,OPTIONS");
  h.set("access-control-allow-headers", "content-type,range");
  h.set("access-control-expose-headers", "content-length,content-range,accept-ranges");
  return new Response(r.body, { status: r.status, headers: h });
}
const tokOk = (t) => /^[A-Za-z0-9_-]{16,40}$/.test(t || "");
async function perfilExiste(env, tok) {
  const { token, project } = await googleToken(env);
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/perfil/${tok}?mask.fieldPaths=prof`, { headers: { authorization: "Bearer " + token } });
  return r.ok;
}
async function videoRota(req, env, url) {
  if (req.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
  if (!env.VIDEOS) return cors(json({ ok: false, erro: "sem-r2" }, 503));
  // Assistir: /video/<tok>/<arquivo> (aceita Range, para o vídeo tocar no iPhone)
  if (req.method === "GET" && url.pathname.startsWith("/video/")) {
    const key = decodeURIComponent(url.pathname.slice(7));
    if (!tokOk(key.split("/")[0])) return cors(new Response("nao", { status: 404 }));
    const obj = await env.VIDEOS.get(key, { range: req.headers });
    if (!obj) return cors(new Response("nao", { status: 404 }));
    const h = new Headers();
    obj.writeHttpMetadata(h);
    h.set("etag", obj.httpEtag);
    h.set("accept-ranges", "bytes");
    h.set("cache-control", "private, max-age=86400");
    let status = 200;
    if (obj.range && req.headers.get("range")) {
      const off = obj.range.offset || 0;
      const len = obj.range.length != null ? obj.range.length : obj.size - off;
      h.set("content-range", `bytes ${off}-${off + len - 1}/${obj.size}`);
      h.set("content-length", String(len));
      status = 206;
    } else h.set("content-length", String(obj.size));
    return cors(new Response(obj.body, { status, headers: h }));
  }
  const tok = url.searchParams.get("tok") || "";
  if (!tokOk(tok)) return cors(json({ ok: false, erro: "link" }, 400));
  if (req.method === "POST") {
    const tam = Number(req.headers.get("content-length") || 0);
    if (!tam || tam > 100 * 1024 * 1024) return cors(json({ ok: false, erro: "tamanho" }, 413));
    const tipo = req.headers.get("content-type") || "video/mp4";
    if (!/^video\//.test(tipo)) return cors(json({ ok: false, erro: "tipo" }, 415));
    if (!(await perfilExiste(env, tok))) return cors(json({ ok: false, erro: "perfil" }, 403));
    const ext = (tipo.split("/")[1] || "mp4").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "mp4";
    const rnd = crypto.getRandomValues(new Uint8Array(6)).reduce((a, b) => a + b.toString(16).padStart(2, "0"), "");
    const key = `${tok}/${Date.now()}-${rnd}.${ext}`;
    await env.VIDEOS.put(key, req.body, { httpMetadata: { contentType: tipo } });
    return cors(json({ ok: true, k: key }));
  }
  if (req.method === "DELETE") {
    const k = url.searchParams.get("k") || "";
    if (!k.startsWith(tok + "/")) return cors(json({ ok: false }, 400));
    await env.VIDEOS.delete(k);
    return cors(json({ ok: true }));
  }
  return cors(json({ ok: false }, 405));
}
