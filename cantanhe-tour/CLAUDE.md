# Page: cantanhe-tour

URL: `/cantanhe-tour/`

## Brief

- **Purpose:** Landing page de alta conversão para a Cantanhêde Tour — empresa de passeios nos Lençóis Maranhenses (Barreirinhas, MA).
- **Offer:** Passeios de Lagoa Azul, Lagoa Bonita, Lagoas do Atins, Caburé + Atins, Santo Amaro, Rio Preguiças, Sobrevoo, Boia Cross, Nascer do Sol e Transfer.
- **CTA URL:** Formulário inline → Google Sheets + n8n webhook + modal de sucesso com botão WhatsApp.
- **Integrations:** Google Sheets (Apps Script webapp) + n8n webhook. Meta Pixel e Google Analytics preparados (comentados no `<head>`) — descomentar e preencher os IDs antes de publicar.
- **Deadline / launch date:** —

## Variáveis para configurar (script.js, topo do arquivo)

| Variável | Onde preencher | Descrição |
|---|---|---|
| `GOOGLE_SHEETS_WEBAPP_URL` | `script.js` linha 6 | URL do Google Apps Script (publicar como webapp) |
| `N8N_WEBHOOK_URL` | `script.js` linha 7 | URL do webhook n8n |
| `WHATSAPP_URL` | `script.js` linha 8 | Link do WhatsApp com número e mensagem pré-preenchida |

## Payload enviado nos formulários

```json
{
  "nome": "...",
  "telefone": "...",
  "pessoas": "...",
  "data_viagem": "...",
  "origem": "Landing Page Cantanhêde Tour",
  "timestamp": "DD/MM/YYYY, HH:MM:SS"
}
```

## Pixels / Analytics (index.html `<head>`)

- Meta Pixel: descomente o bloco e substitua `SEU_PIXEL_ID_AQUI` pelo ID real.
- Google Analytics: descomente e substitua `G-XXXXXXXXXX` pelo Measurement ID.

## Estrutura

1. **Nav** — logo + links + botão WhatsApp + menu mobile
2. **Hero** — foto dos Lençóis como background, overlay azul, headline, formulário de captura
3. **Benefícios** — 5 cards (Atendimento, Guias, Segurança, 4x4, Saídas Diárias)
4. **Passeios** — 9 cards com foto, descrição, preço e CTA
5. **Galeria** — grid 3 colunas com lightbox (teclado: ←→ Esc)
6. **Depoimentos** — 3 cards placeholder
7. **FAQ** — 7 perguntas com accordion
8. **CTA Final** — segundo formulário com background de foto
9. **Footer** — logo, links, WhatsApp, copyright

## Imagens utilizadas (assets/)

| Arquivo | Uso |
|---|---|
| `img_p1_4_972x825.png` | Logo (branco, usar em fundo escuro) |
| `img_p3_9_1000x603.jpeg` | Hero background + card Lagoa Bonita |
| `img_p2_9_750x422.png` | Card Lagoa Azul |
| `img_p4_9_554x554.jpeg` | Card Lagoas do Atins |
| `img_p5_8_1152x648.jpeg` | Card Caburé + Atins |
| `img_p6_9_800x553.jpeg` | Card Santo Amaro + CTA final background |
| `img_p7_9_982x732.jpeg` | Galeria — Quadriciclos |
| `img_p8_7_1092x615.jpeg` | Card Boia Cross + galeria |
| `img_p9_3_1000x1252.jpeg` | Card Nascer do Sol + galeria |
| `img_p10_9_870x555.jpeg` | Card Rio Preguiças |
| `img_p12_7_1024x639.jpeg` | Card Sobrevoo + galeria |

## Tracking (D1 + n8n)

A partir de 2026-06-19, cada submit do formulário faz POST para `/cantanhe-tour-lead`
(Cloudflare Function same-origin). A Function:
1. Salva lead em `cantanhe_tour_leads` no D1
2. Busca UTMs em `sessions` via `session_id` (_krob_sid cookie)
3. Envia payload enriquecido ao n8n (env var `N8N_CANTANHE_LEAD_WEBHOOK`) que notifica
   o dono da Cantanhêde Tour via Telegram

**Workflow n8n:** https://n8n.albot.online/workflow/FnrjcdQRRZWYEaRK
- Configurar: credencial "Telegram Bot" (token do @BotFather) + `chatId` do destinatário
- Ativar o workflow depois de configurar

**Env var Cloudflare Pages (Production):**
| Variável | Descrição |
|---|---|
| `N8N_CANTANHE_LEAD_WEBHOOK` | URL do webhook n8n: `https://n8n.albot.online/webhook/cantanhe-tour-lead` |

**Migration aplicada:** `0018_cantanhe_tour_leads.sql`

**Query de análise:**
```sql
SELECT l.*, s.utm_source, s.utm_medium, s.utm_campaign, s.fbclid, s.gclid
FROM cantanhe_tour_leads l
LEFT JOIN sessions s ON l.session_id = s.session_id
ORDER BY l.created_at DESC LIMIT 100;
```

## Change log

- 2026-06-19 — D1 tracking + n8n notification: `functions/cantanhe-tour-lead.js`,
  migration `0018`, workflow n8n `FnrjcdQRRZWYEaRK`, script.js atualizado.
- 2026-06-18 — criação da landing page completa (HTML/CSS/JS) com extração de imagens e textos do PDF Cantanhêde Tour.
