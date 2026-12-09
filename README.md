# NexoCidade

Acompanhe o caminhão de lixo e receba um alerta quando ele estiver perto da
sua casa. PWA (app instalável no celular, sem Play Store), feito para usar
mais no celular do que no PC.

## Como abrir no VS Code

1. Clone este repositório e abra a pasta no VS Code.
2. Abra `index.html` com a extensão **Live Server** (gratuita) — ou só abra
   o arquivo no navegador. Não precisa instalar nada: não tem `npm install`
   nem build, é um app estático.

## Como instalar no celular (PWA)

O PWA precisa de HTTPS para instalar de verdade. A forma mais simples é
publicar no **GitHub Pages**: Settings → Pages → Deploy from a branch →
branch `main`, pasta `/ (root)`. Depois, no Chrome do celular, abra o link
e toque em "Instalar app" / "Adicionar à tela inicial".

## O que já funciona

- **Rota do Lixo** (tela principal): mapa, caminhão, distância e tempo
  estimado até a sua casa, alerta automático quando o caminhão entra no
  raio que você ajustar (150–900 m).
- **Mapa real**: ative a localização do celular para ver as ruas de
  verdade, com a sua casa, a garagem e o círculo do raio de alerta.
- **Motorista**: botão "Avisar saída da garagem", pausa e "Encerrei a rota".
- **Morador**: salvar endereço e ajustar o raio de alerta.
- **Barra inferior em carrossel**: Rota do Lixo e as telas dos serviços
  futuros — Gás e Água, Prestadores, Prefeitura, Saneamento e Serviços
  Urbanos (por enquanto marcadas "em breve").
- **Alertas**: lista só com os avisos que já aconteceram.

## O que ainda NÃO é real

- O caminhão ao vivo é **simulado**. O GPS de verdade do motorista
  precisa de um servidor (próximo passo: geolocalização real no celular
  do motorista + Firebase ou Supabase, plano grátis, para o tempo real
  entre dois celulares).
- Não tem cadastro, login nem banco de dados.
- O alerta só funciona com o app aberto.

## Arquivos

- `index.html` — o app inteiro (HTML + CSS + JS num só arquivo; mapa e
  ícones embutidos, só a fonte vem da internet).
- `manifest.webmanifest` — nome, cor verde (#0B7A55) e tela cheia
  (`standalone`) do PWA.
- `sw.js` — service worker: guarda em cache os arquivos do próprio app.
- `icon.svg`, `icon-192.png`, `icon-512.png` — ícone verde com pin branco.
