# InstruÃ§Ãµes do Projeto â€” ZAG4 (`zag4.me`)

## 1. VisÃ£o Geral e Marca
- **Nome oficial:** **ZAG4** â€” *Zone Address Global*
- **DomÃ­nio oficial:** `https://zag4.me` (*"Zone Address Global for me"*)
- **OrganizaÃ§Ã£o GitHub:** `https://github.com/zag4me`
- **Slogans:**
  - *"Zone Address Global for me."*
  - *"Chegue direto, sem zigue-zague."*
- **Proposta:** sistema de endereÃ§amento digital global, sem banco de dados e sem cadastro obrigatÃ³rio, que transforma qualquer ponto em um cÃ³digo curto de **9 caracteres (`5-4`)** com cÃ¡lculo reversÃ­vel (`encode` / `decode`).
- **Exemplo oficial:** `AQR94-VNF7` (`https://zag4.me/AQR94-VNF7`).
- **Sem promessas de funcionamento offline** na UI ou na landing page.

## 2. Identidade Visual (Dual Theme â€” Clean)
- **Paleta:** `#0B1622` (fundo dark), `#132436` / `#0D1A27` (superfÃ­cies), `#223A52` (bordas), `#EEF5FB` (texto dark / fundo claro), `#92ABC2` (texto secundÃ¡rio / prefixo), `#22B8CF` (accent / hover `#1098AD`), `#37B24D` (ok), `#F59F00` (alerta).
- **Tipografia:** `Inter` (`tabular-nums`) para UI e monoespaÃ§ada em CAIXA ALTA para cÃ³digos.
- **Logo:** quadrado arredondado com rota em **Z** ponto a ponto + `ZAG` (`#EEF5FB`/`#0B1622`) + `4` (`#22B8CF`).
- **Hierarquia `5-4`:** prefixo `BNKY7-` menor e discreto; sufixo `2KFN` protagonista (`1.8xâ€“2x` maior).
- **QR Code:** sempre fundo branco puro (`#FFFFFF`) com *quiet zone* generosa e mÃ³dulos `#0B1622`.

## 3. EspecificaÃ§Ã£o MatemÃ¡tica (Base 31, `5-4`, sem dÃ­gito verificador)
- **Alfabeto:** `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (Base 36 sem `0`, `O`, `1`, `I`, `L`)
- **Base:** `31` (usar `BigInt` em JS)
- **Escala:** `10000` (4 casas decimais â†’ ~11,1 m Nâ€“S)
- **Comprimento:** `9` caracteres (**sem checksum**), formato `XXXXX-XXXX`.
- **Test Vector:** `lat = -15.7938`, `lon = -47.8827` â†’ `combined = "07420621321173"` â†’ `"AQR94-VNF7"`.

## 4. Estrutura do RepositÃ³rio (`zag4me/zag4me.github.io`)
- `index.html` â€” Landing page (`https://www.zag4.me/`)
- `app/index.html` â€” App/PWA (`https://www.zag4.me/app/`)
- `app/manifest.json` â€” Manifesto PWA (`start_url: "/app/"`, `scope: "/app/"`)
- `app/sw.js` â€” Service Worker e cache/offline do app
- `sign/index.html` â€” Gerador de placas A4 paisagem (`https://www.zag4.me/sign/`)
- `404.html` â€” Fallback GitHub Pages: captura `/CODIGO` e redireciona para `/app/?c=CODIGO`
- `assets/` â€” SVGs oficiais e Ã­cones PWA PNG (`zag4-icon.svg`, `zag4-icon-light.svg`, `zag4-logo-dark.svg`, `zag4-logo-light.svg`, `zag4-icon-192.png`, `zag4-icon-512.png`)
- `CNAME` â€” `www.zag4.me`

## 5. OrientaÃ§Ãµes consolidadas de produto e idioma
- Responder ao responsÃ¡vel pelo projeto sempre em portuguÃªs.
- A lÃ­ngua oficial e padrÃ£o da interface Ã© inglÃªs (`en`). Detectar o idioma do navegador; oferecer PT-BR automaticamente quando o navegador estiver em portuguÃªs. O seletor deve permitir alternar entre `EN` e `PT-BR` e manter o mesmo padrÃ£o visual na home e no app.
- Em portuguÃªs, usar â€œzig-zagâ€, nunca â€œzigue-zagueâ€. Evitar exibir â€œBase 31â€ na home e evitar o texto â€œZAG4 (5-4)â€ quando â€œZAG4â€ ou â€œZAG4 code/CÃ³digo ZAG4â€ for suficiente.
- A home deve ter navegaÃ§Ã£o discreta com somente o link **App** e o seletor de idioma. NÃ£o exibir GitHub no menu nem no rodapÃ©.
- A rota oficial da placa Ã© `/sign/`; nÃ£o manter `/placa/`, pois o projeto ainda nÃ£o foi lanÃ§ado. O link da placa deve aparecer somente dentro do app, prÃ³ximo de Share/Compartilhar e com estilo visual mais discreto que a aÃ§Ã£o principal.
- No app, manter trÃªs fluxos claros: encontrar cÃ³digo selecionando um ponto no mapa com Leaflet; abrir cÃ³digo digitando ou seguindo um link; e, ao abrir um cÃ³digo, mostrar a localizaÃ§Ã£o no mapa com aÃ§Ãµes Google Maps e Waze. Share/Compartilhar aparece no fluxo de encontrar; Google Maps e Waze aparecem no fluxo de abrir. Os links de aÃ§Ã£o devem ser responsivos e nÃ£o ficar comprimidos lado a lado.
- Links compartilhados devem usar sempre o domÃ­nio curto sem `www`: `https://zag4.me/CODIGO`.
- O app deve ser PWA instalÃ¡vel, com manifesto vÃ¡lido, Ã­cones PNG 192x192 e 512x512, Service Worker e cache gerenciado. A interface e o cÃ¡lculo devem funcionar offline apÃ³s o primeiro carregamento; tiles do OpenStreetMap podem nÃ£o estar disponÃ­veis offline.
- Seguir o design system ZAG4: fundo `#0B1622`, superfÃ­cies `#132436`, bordas `#223A52`, texto `#EEF5FB`, secundÃ¡rio `#92ABC2`, accent `#22B8CF`, fonte Inter/system e cÃ³digos monoespaÃ§ados. AÃ§Ãµes primÃ¡rias devem ter destaque; Sign deve ser discreto.

## 6. Processo obrigatÃ³rio antes de publicar
Antes de qualquer `git commit`/`git push`:
1. Testar localmente todos os arquivos alterados, nÃ£o apenas `/app/`.
2. Iniciar servidor web local e navegar pelo browser.
3. Validar a home `/`, o app `/app/`, links curtos `/CODIGO`, a rota `/sign/`, manifesto, Service Worker e os fluxos principais de UI/UX.
4. Testar idioma padrÃ£o inglÃªs e detecÃ§Ã£o PT-BR.
5. Testar encontrar cÃ³digo no mapa, abrir cÃ³digo, Google Maps, Waze, Share e Sign, incluindo visibilidade correta por fluxo.
6. Validar JavaScript embutido, `git diff --check` e corrigir problemas antes do commit.
7. SÃ³ depois publicar no GitHub e verificar o workflow do GitHub Pages.
8. NÃ£o pedir ao usuÃ¡rio para limpar o Cloudflare sem evidÃªncia de cache desatualizado; se necessÃ¡rio, avisar claramente apÃ³s verificar a produÃ§Ã£o.

