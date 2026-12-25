�# Instru��es do Projeto � ZAG4 (`zag4.me`)

## 1. Vis�o Geral e Marca
- **Nome oficial:** **ZAG4** � *Zone Address Global*
- **Dom�nio oficial:** `https://zag4.me` (*"Zone Address Global for me"*)
- **Organiza��o GitHub:** `https://github.com/zag4me`
- **Slogans:**
  - *"Zone Address Global for me."*
  - *"Chegue direto, sem zigue-zague."*
- **Proposta:** sistema de endere�amento digital global, sem banco de dados e sem cadastro obrigat�rio, que transforma qualquer ponto em um c�digo curto de **9 caracteres (`5-4`)** com c�lculo revers�vel (`encode` / `decode`).
- **Exemplo oficial:** `AQR94-VNF7` (`https://zag4.me/AQR94-VNF7`).
- **Sem promessas de funcionamento offline** na UI ou na landing page.

## 2. Identidade Visual (Dual Theme � Clean)
- **Paleta:** `#0B1622` (fundo dark), `#132436` / `#0D1A27` (superf�cies), `#223A52` (bordas), `#EEF5FB` (texto dark / fundo claro), `#92ABC2` (texto secund�rio / prefixo), `#22B8CF` (accent / hover `#1098AD`), `#37B24D` (ok), `#F59F00` (alerta).
- **Tipografia:** `Inter` (`tabular-nums`) para UI e monoespa�ada em CAIXA ALTA para c�digos.
- **Logo:** quadrado arredondado com rota em **Z** ponto a ponto + `ZAG` (`#EEF5FB`/`#0B1622`) + `4` (`#22B8CF`).
- **Hierarquia `5-4`:** prefixo `AQR94-` menor e discreto; sufixo `VNF7` protagonista (`1.8x�2x` maior).
- **QR Code:** sempre fundo branco puro (`#FFFFFF`) com *quiet zone* generosa e m�dulos `#0B1622`.

## 3. Especifica��o Matem�tica (Base 31, `5-4`, sem d�gito verificador)
- **Alfabeto:** `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (Base 36 sem `0`, `O`, `1`, `I`, `L`)
- **Base:** `31` (usar `BigInt` em JS)
- **Escala:** `10000` (4 casas decimais �  ~11,1 m N�S)
- **Comprimento:** `9` caracteres (**sem checksum**), formato `XXXXX-XXXX`.
- **Test Vector oficial (Marco Zero de Bras�lia):** `lat = -15.7938`, `lon = -47.8827` � `combined = "07420621321173"` � `"AQR94-VNF7"`.
- A posi??o oficial de refer?ncia ? `-15.7938, -47.8827`; n?o exibir a string bruta com altitude nos exemplos.

## 4. Estrutura do Reposit�rio (`zag4me/zag4me.github.io`)
- `index.html` � Landing page (`https://www.zag4.me/`)
- `app/index.html` � App/PWA (`https://www.zag4.me/app/`)
- `app/manifest.json` � Manifesto PWA (`start_url: "/app/"`, `scope: "/app/"`)
- `app/sw.js` � Service Worker e cache/offline do app
- `sign/index.html` � Gerador de placas A4 paisagem (`https://www.zag4.me/sign/`)
- `404.html` � Fallback GitHub Pages: captura `/CODIGO` e redireciona para `/app/?c=CODIGO`
- `assets/` � SVGs oficiais e �cones PWA PNG (`zag4-icon.svg`, `zag4-icon-light.svg`, `zag4-logo-dark.svg`, `zag4-logo-light.svg`, `zag4-icon-192.png`, `zag4-icon-512.png`)
- `CNAME` � `www.zag4.me`

## 5. Refer�ncia oficial e precis�o
- Exemplo oficial: Marco Zero de Bras�lia, `-15.7938, -47.8827` � `AQR94-VNF7`.
- A posi??o final usada nos exemplos ? `-15.7938, -47.8827`.
- `encode()` deve arredondar latitude/longitude para 4 casas; entradas com mais casas n�o aumentam a precis�o nem alteram o contrato.
- O app come�a centralizado no exemplo de Bras�lia, mas continua gerando c�digos para qualquer ponto escolhido no mapa.

## 6. Orienta��es consolidadas de produto e idioma
- Responder ao responsável pelo projeto sempre em português.
- A língua oficial de produto, documentação, README e código é inglês (`en`). Pode haver tradução PT-BR adicional na interface, mas nunca substituir ou corromper o conteúdo oficial em inglês.
- Toda solicitação nova que represente uma decisão permanente deve ser consolidada neste arquivo; depois, revisar este arquivo e os três repositórios antes de publicar.
- Antes de concluir, sempre verificar os arquivos efetivamente publicados, não apenas o estado local.
- A l�ngua oficial e padr�o da interface � ingl�s (`en`). Detectar o idioma do navegador; oferecer PT-BR automaticamente quando o navegador estiver em portugu�s. O seletor deve permitir alternar entre `EN` e `PT-BR` e manter o mesmo padr�o visual na home e no app.
- Em portugu�s, usar �Szig-zag, nunca �Szigue-zague. Evitar exibir �SBase 31 na home e evitar o texto �SZAG4 (5-4) quando �SZAG4 ou �SZAG4 code/C�digo ZAG4 for suficiente.
- A home deve ter navega��o discreta com os links **App**, **About** e o seletor de idioma. N�o exibir GitHub no menu nem no rodap�.
- A rota oficial da placa � `/sign/`; n�o manter `/placa/`, pois o projeto ainda n�o foi lan�ado. O link da placa deve aparecer somente dentro do app, pr�ximo de Share/Compartilhar e com estilo visual mais discreto que a a��o principal.
- No app, manter tr�s fluxos claros: encontrar c�digo selecionando um ponto no mapa com Leaflet; abrir c�digo digitando ou seguindo um link; e, ao abrir um c�digo, mostrar a localiza��o no mapa com a��es Google Maps e Waze. Share/Compartilhar aparece no fluxo de encontrar; Google Maps e Waze aparecem no fluxo de abrir. Os links de a��o devem ser responsivos e n�o ficar comprimidos lado a lado.
- Links compartilhados devem usar sempre o dom�nio curto sem `www`: `https://zag4.me/CODIGO`.
- O app deve ser PWA instal�vel, com manifesto v�lido, �cones PNG 192x192 e 512x512, Service Worker e cache gerenciado. A interface e o c�lculo devem funcionar offline ap�s o primeiro carregamento; tiles do OpenStreetMap podem n�o estar dispon�veis offline.
- Seguir o design system ZAG4: fundo `#0B1622`, superf�cies `#132436`, bordas `#223A52`, texto `#EEF5FB`, secund�rio `#92ABC2`, accent `#22B8CF`, fonte Inter/system e c�digos monoespa�ados. A��es prim�rias devem ter destaque; Sign deve ser discreto.

## 7. Processo obrigat�rio antes de publicar
Antes de qualquer `git commit`/`git push`, pedir consentimento expl?cito do respons?vel; nunca publicar automaticamente ap?s testes locais:
1. Testar localmente todos os arquivos alterados, n�o apenas `/app/`.
2. Iniciar servidor web local e navegar pelo browser.
3. Navegar obrigatoriamente pelas tr?s p?ginas principais: home `/`, app `/app/` e p?gina detalhada `/about/`. N?o considerar a valida??o conclu?da testando apenas uma delas.
4. Validar tamb?m links curtos `/CODIGO`, a rota `/sign/`, manifesto, Service Worker e os fluxos principais de UI/UX.
4. Testar idioma padr�o ingl�s e detec��o PT-BR.
5. Testar encontrar c�digo no mapa, abrir c�digo, Google Maps, Waze, Share e Sign, incluindo visibilidade correta por fluxo.
6. Validar JavaScript embutido, `git diff --check` e corrigir problemas antes do commit.
7. S� depois publicar no GitHub e verificar o workflow do GitHub Pages.
8. N�o pedir ao usu�rio para limpar o Cloudflare sem evid�ncia de cache desatualizado; se necess�rio, avisar claramente ap�s verificar a produ��o.

