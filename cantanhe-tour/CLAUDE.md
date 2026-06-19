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

## Change log

- 2026-06-18 — criação da landing page completa (HTML/CSS/JS) com extração de imagens e textos do PDF Cantanhêde Tour.
