// POST /cantanhe-tour-lead
//
// Persists one lead per form submission on /cantanhe-tour. Reads the
// _krob_sid cookie (set by _middleware.js on every page request) to
// link the row to its originating visit — UTMs, fbclid, gclid, and IP
// are already in `sessions` and recoverable via JOIN. After the INSERT,
// enriches the payload with UTM data from `sessions` and forwards it
// server-side to the n8n webhook (N8N_CANTANHE_LEAD_WEBHOOK env var)
// so the Cantanhêde Tour owner is notified of every new lead.
//
// Expected JSON body:
//   {
//     "nome": "João Silva",
//     "telefone": "(98) 99999-9999",
//     "pessoas": "4",
//     "data_viagem": "2025-08-15",
//     "origem": "Hero",
//     "timestamp": "18/06/2025, 14:32:00"
//   }

export async function onRequestPost(context) {
  const { request, env } = context;

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  try {
    const body = await request.json();
    const cookies = parseCookies(request.headers.get('Cookie') || '');
    const sessionId = cookies['_krob_sid'] || '';
    const now = Math.floor(Date.now() / 1000);

    if (env.DB) {
      await env.DB.prepare(`
        INSERT INTO cantanhe_tour_leads (
          session_id, raw_nome, raw_telefone,
          pessoas, data_viagem, origem, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).bind(
        sessionId,
        body.nome        || '',
        body.telefone    || '',
        body.pessoas     || '',
        body.data_viagem || '',
        body.origem      || '',
        now
      ).run();

      if (env.N8N_CANTANHE_LEAD_WEBHOOK && sessionId) {
        const session = await env.DB
          .prepare(`
            SELECT utm_source, utm_medium, utm_campaign,
                   utm_content, utm_term, fbclid, gclid, ip
            FROM sessions
            WHERE session_id = ?
            LIMIT 1
          `)
          .bind(sessionId)
          .first();

        const n8nPayload = {
          nome:          body.nome        || '',
          telefone:      body.telefone    || '',
          pessoas:       body.pessoas     || '',
          data_viagem:   body.data_viagem || '',
          origem:        body.origem      || '',
          timestamp:     body.timestamp   || '',
          utm_source:    session?.utm_source    || '',
          utm_medium:    session?.utm_medium    || '',
          utm_campaign:  session?.utm_campaign  || '',
          utm_content:   session?.utm_content   || '',
          utm_term:      session?.utm_term      || '',
          fbclid:        session?.fbclid        || '',
          gclid:         session?.gclid         || '',
          ip:            session?.ip            || '',
          session_id:    sessionId,
        };

        fetch(env.N8N_CANTANHE_LEAD_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(n8nPayload),
        }).catch(() => {});
      }
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' },
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

function parseCookies(cookieHeader) {
  const cookies = {};
  cookieHeader.split(';').forEach(cookie => {
    const [name, ...rest] = cookie.trim().split('=');
    if (name) cookies[name.trim()] = rest.join('=');
  });
  return cookies;
}
