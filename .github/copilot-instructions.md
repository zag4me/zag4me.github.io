�# Instruções do Projeto � ZAG4 (`zag4.me`)

## 1. Visão Geral e Marca
- **Nome oficial:** **ZAG4** � *Zone Address Global*
- **Domínio oficial:** `https://zag4.me` (*"Zone Address Global for me"*)
- **Organização GitHub:** `https://github.com/zag4me`
- **Slogans:**
  - *"Zone Address Global for me."*
  - *"Chegue direto, sem zigue-zague."*
- **Proposta:** sistema de endereçamento digital global, sem banco de dados e sem cadastro obrigatório, que transforma qualquer ponto em um código curto de **9 caracteres (`5-4`)** com cálculo reversível (`encode` / `decode`).
- **Exemplo oficial:** `AQR94-VNF7` (`https://zag4.me/AQR94-VNF7`).
- **Sem promessas de funcionamento offline** na UI ou na landing page.

## 2. Identidade Visual (Dual Theme � Clean)
- **Paleta:** `#0B1622` (fundo dark), `#132436` / `#0D1A27` (superfícies), `#223A52` (bordas), `#EEF5FB` (texto dark / fundo claro), `#92ABC2` (texto secundário / prefixo), `#22B8CF` (accent / hover `#1098AD`), `#37B24D` (ok), `#F59F00` (alerta).
- **Tipografia:** `Inter` (`tabular-nums`) para UI e monoespaçada em CAIXA ALTA para códigos.
- **Logo:** quadrado arredondado com rota em **Z** ponto a ponto + `ZAG` (`#EEF5FB`/`#0B1622`) + `4` (`#22B8CF`).
- **Hierarquia `5-4`:** prefixo `AQR94-` menor e discreto; sufixo `VNF7` protagonista (`1.8x�2x` maior).
- **QR Code:** sempre fundo branco puro (`#FFFFFF`) com *quiet zone* generosa e módulos `#0B1622`.

## 3. Especificação Matemática (Base 31, `5-4`, sem dígito verificador)
- **Alfabeto:** `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (Base 36 sem `0`, `O`, `1`, `I`, `L`)
- **Base:** `31` (usar `BigInt` em JS)
- **Escala:** `10000` (4 casas decimais �  ~11,1 m N�S)
- **Comprimento:** `9` caracteres (**sem checksum**), formato `XXXXX-XXXX`.
- **Test Vector oficial (Marco Zero de Brasília):** `lat = -15.7938`, `lon = -47.8827` → `combined = "07420621321173"` → `"AQR94-VNF7"`.
- A altitude e dígitos além de 4 casas (`@-15.7937902,-47.8827296,878m`) não entram no código; apenas latitude/longitude quantizadas em 4 casas são usadas.

## 4. Estrutura do Repositório (`zag4me/zag4me.github.io`)
- `index.html` � Landing page (`https://www.zag4.me/`)
- `app/index.html` � App/PWA (`https://www.zag4.me/app/`)
- `app/manifest.json` � Manifesto PWA (`start_url: "/app/"`, `scope: "/app/"`)
- `app/sw.js` � Service Worker e cache/offline do app
- `sign/index.html` � Gerador de placas A4 paisagem (`https://www.zag4.me/sign/`)
- `404.html` � Fallback GitHub Pages: captura `/CODIGO` e redireciona para `/app/?c=CODIGO`
- `assets/` � SVGs oficiais e ícones PWA PNG (`zag4-icon.svg`, `zag4-icon-light.svg`, `zag4-logo-dark.svg`, `zag4-logo-light.svg`, `zag4-icon-192.png`, `zag4-icon-512.png`)
- `CNAME` � `www.zag4.me`

## 5. Referência oficial e precisão
- Exemplo oficial: Marco Zero de Brasília, `-15.7938, -47.8827` → `AQR94-VNF7`.
- A string original `@-15.7937902,-47.8827296,878m` serve apenas como fonte; altitude e dígitos além de 4 casas são ignorados.
- `encode()` deve arredondar latitude/longitude para 4 casas; entradas com mais casas não aumentam a precisão nem alteram o contrato.
- O app começa centralizado no exemplo de Brasília, mas continua gerando códigos para qualquer ponto escolhido no mapa.

## 6. Orientações consolidadas de produto e idioma
- Responder ao responsável pelo projeto sempre em português.
- A língua oficial e padrão da interface é inglês (`en`). Detectar o idioma do navegador; oferecer PT-BR automaticamente quando o navegador estiver em português. O seletor deve permitir alternar entre `EN` e `PT-BR` e manter o mesmo padrão visual na home e no app.
- Em português, usar �Szig-zag⬝, nunca �Szigue-zague⬝. Evitar exibir �SBase 31⬝ na home e evitar o texto �SZAG4 (5-4)⬝ quando �SZAG4⬝ ou �SZAG4 code/Código ZAG4⬝ for suficiente.
- A home deve ter navegação discreta com somente o link **App** e o seletor de idioma. Não exibir GitHub no menu nem no rodapé.
- A rota oficial da placa é `/sign/`; não manter `/placa/`, pois o projeto ainda não foi lançado. O link da placa deve aparecer somente dentro do app, próximo de Share/Compartilhar e com estilo visual mais discreto que a ação principal.
- No app, manter três fluxos claros: encontrar código selecionando um ponto no mapa com Leaflet; abrir código digitando ou seguindo um link; e, ao abrir um código, mostrar a localização no mapa com ações Google Maps e Waze. Share/Compartilhar aparece no fluxo de encontrar; Google Maps e Waze aparecem no fluxo de abrir. Os links de ação devem ser responsivos e não ficar comprimidos lado a lado.
- Links compartilhados devem usar sempre o domínio curto sem `www`: `https://zag4.me/CODIGO`.
- O app deve ser PWA instalável, com manifesto válido, ícones PNG 192x192 e 512x512, Service Worker e cache gerenciado. A interface e o cálculo devem funcionar offline após o primeiro carregamento; tiles do OpenStreetMap podem não estar disponíveis offline.
- Seguir o design system ZAG4: fundo `#0B1622`, superfícies `#132436`, bordas `#223A52`, texto `#EEF5FB`, secundário `#92ABC2`, accent `#22B8CF`, fonte Inter/system e códigos monoespaçados. Ações primárias devem ter destaque; Sign deve ser discreto.

## 7. Processo obrigatório antes de publicar
Antes de qualquer `git commit`/`git push`:
1. Testar localmente todos os arquivos alterados, não apenas `/app/`.
2. Iniciar servidor web local e navegar pelo browser.
3. Validar a home `/`, o app `/app/`, links curtos `/CODIGO`, a rota `/sign/`, manifesto, Service Worker e os fluxos principais de UI/UX.
4. Testar idioma padrão inglês e detecção PT-BR.
5. Testar encontrar código no mapa, abrir código, Google Maps, Waze, Share e Sign, incluindo visibilidade correta por fluxo.
6. Validar JavaScript embutido, `git diff --check` e corrigir problemas antes do commit.
7. Só depois publicar no GitHub e verificar o workflow do GitHub Pages.
8. Não pedir ao usuário para limpar o Cloudflare sem evidência de cache desatualizado; se necessário, avisar claramente após verificar a produção.

