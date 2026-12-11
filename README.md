# noBairru

A coleta de lixo e o trem do seu bairro, num só app. PWA (app instalável no celular, sem Play Store), feito para usar mais no celular do que no PC.

## Os dois serviços

- **Rota do Lixo**: acompanhe o caminhão de lixo em tempo real e receba um alerta automático quando ele estiver perto da sua casa.
- **VLT Natal**: horários do trem, estimativa do próximo trem, mapa com as 28 estações e as duas linhas (Norte: Natal ↔ Ceará-Mirim, Sul: Natal ↔ Nísia Floresta). Segunda a sábado, sem domingo. Tarifa R$ 2,50. A grade é reduzida por obras desde junho/2026 e os horários do meio da linha são estimativas calculadas a partir da grade oficial.

## Como abrir no VS Code

1. Clone este repositório e abra a pasta no VS Code.
2. Abra `index.html` com a extensão **Live Server** (gratuita) — ou só abra o arquivo no navegador. Não precisa instalar nada: não tem `npm install` nem build, é um app estático.

## Como instalar no celular (PWA)

O PWA precisa de HTTPS para instalar de verdade. A forma mais simples é publicar no **GitHub Pages**: Settings → Pages → Deploy from a branch → branch `main`, pasta `/ (root)`. Depois, no Chrome do celular, abra o link e toque em "Instalar app" / "Adicionar à tela inicial".

## O que já funciona

- **Rota do Lixo**: mapa real, caminhão com GPS de verdade do motorista (Firebase Realtime Database), distância até a sua casa e alerta automático quando o caminhão entra no raio que você ajustar (50–900 m). Sem "Chega em" na tela do morador.
- **Mapa real**: ative a localização do celular ou digite o endereço para ver as ruas de verdade, com a sua casa e o círculo do raio de alerta. Sem rota desenhada e sem garagem marcada.
- **Motorista**: botões empilhados e coloridos — "Avisar saída da garagem", "Pausar localização" e "Encerrar rota" (com confirmação). Só aparece para motorista autorizado, adm e dono.
- **Morador**: salvar endereço e ajustar o raio de alerta. Se o sinal do GPS pausar, o morador continua vendo o caminhão na última posição recebida, com a idade da posição.
- **VLT Natal**: próximo trem em destaque com contagem regressiva, faixa de dias, linhas Norte e Sul, estações em linha do tempo, mapa em tela cheia e grade oficial completa recolhida. Tudo em tons de azul, separado do verde-água profundo da rota.
- **Login e papéis**: e-mail e senha. Morador vê só a rota e o VLT. Motorista autorizado vê também a área do motorista. Adm e dono caem direto no gerenciamento, sem ver a área do morador.
- **Gerenciamento**: uma tela de **Pesquisar** com busca por nome ou código, filtros por tipo e botões "Ver todos" (morador, empresa, adm, motorista, unidade), e um botão único **Cadastrar** com seletor — o formulário muda conforme o tipo escolhido. O dono pode cadastrar qualquer um (empresa, adm, motorista, morador, unidade). A empresa tem dashboard próprio e cadastra o adm dela por unidade (ex.: Natal, Parnamirim); empresa e adm podem ver, editar, cadastrar e excluir motorista, adm e unidade do seu escopo. O número do veículo do motorista é opcional. A localização do motorista só aparece durante a rota, em serviço.
- **Alertas**: lista só com os avisos que já aconteceram, limpa ao trocar de conta.
- **Navegação**: seta de voltar no topo de cada tela e botão de voltar do celular voltando para a tela anterior, sem fechar o app.

## O que ainda falta

- **Notificação push entre dois celulares**: o app já pede permissão e salva o token, mas ainda falta o envio entre aparelhos (precisa de um sender; Cloud Functions exige o plano Blaze, com cartão).
- **Regras do banco de dados**: o Realtime Database foi criado em modo de teste; as regras precisam ser apertadas antes do prazo do modo de teste acabar.
- **Ícones PNG**: `icon-192.png` e `icon-512.png` existem no projeto local, mas ainda não estão no repositório — o manifesto e o service worker apontam só para o `icon.svg` até eles entrarem.

## Arquivos

- `index.html` — o app inteiro (HTML + CSS + JS num só arquivo; mapa e ícones embutidos, só a fonte vem da internet).
- `manifest.webmanifest` — nome, cor Obsidian & Deep Teal (#092830) e tela cheia (`standalone`) do PWA.
- `sw.js` — service worker: guarda em cache os arquivos do próprio app.
- `icon.svg`, `icon-192.png`, `icon-512.png` — ícone do noBairru (pin com trem e caminhão).
