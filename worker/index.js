// Robô do WhatsApp da Rotina do Personal (versão de teste)
export default {
  async fetch(req, env) {
    return new Response(JSON.stringify({ ok: true, robo: "rotina-whatsapp", versao: "teste-1" }), { headers: { "content-type": "application/json" } });
  }
};
