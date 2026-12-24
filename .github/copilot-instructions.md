# Instruções do Projeto — ZAG4 (`zag4.me`)

## 1. Visão Geral e Marca
- **Nome oficial:** **ZAG4** — *Zone Address Global*
- **Domínio oficial:** `https://zag4.me` (*"Zone Address Global for me"*)
- **Organização GitHub:** `https://github.com/zag4me`
- **Slogans:**
  - *"Zone Address Global for me."*
  - *"Chegue direto, sem zigue-zague."*
- **Proposta:** sistema de endereçamento digital global, sem banco de dados e sem cadastro obrigatório, que transforma qualquer ponto em um código curto de **9 caracteres (`5-4`)** com cálculo reversível (`encode` / `decode`).
- **Exemplo oficial:** `BNKY7-2KFN` (`https://zag4.me/BNKY7-2KFN`).
- **Sem promessas de funcionamento offline** na UI ou na landing page.

## 2. Identidade Visual (Dual Theme — Clean)
- **Paleta:** `#0B1622` (fundo dark), `#132436` / `#0D1A27` (superfícies), `#223A52` (bordas), `#EEF5FB` (texto dark / fundo claro), `#92ABC2` (texto secundário / prefixo), `#22B8CF` (accent / hover `#1098AD`), `#37B24D` (ok), `#F59F00` (alerta).
- **Tipografia:** `Inter` (`tabular-nums`) para UI e monoespaçada em CAIXA ALTA para códigos.
- **Logo:** quadrado arredondado com rota em **Z** ponto a ponto + `ZAG` (`#EEF5FB`/`#0B1622`) + `4` (`#22B8CF`).
- **Hierarquia `5-4`:** prefixo `BNKY7-` menor e discreto; sufixo `2KFN` protagonista (`1.8x–2x` maior).
- **QR Code:** sempre fundo branco puro (`#FFFFFF`) com *quiet zone* generosa e módulos `#0B1622`.

## 3. Especificação Matemática (Base 31, `5-4`, sem dígito verificador)
- **Alfabeto:** `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (Base 36 sem `0`, `O`, `1`, `I`, `L`)
- **Base:** `31` (usar `BigInt` em JS)
- **Escala:** `10000` (4 casas decimais → ~11,1 m N–S)
- **Comprimento:** `9` caracteres (**sem checksum**), formato `XXXXX-XXXX`.
- **Test Vector:** `lat = -7.8532`, `lon = -35.2602` → `combined = "08214681447398"` → `"BNKY7-2KFN"`.

## 4. Estrutura do Repositório (`zag4me/zag4me.github.io`)
- `index.html` — Landing page (`https://zag4.me/`)
- `app/index.html` — App/PWA (`https://zag4.me/app/`)
- `app/manifest.json` — Manifesto PWA (`start_url: "/app/"`, `scope: "/app/"`)
- `placa/index.html` — Gerador de placas A4 paisagem (`https://zag4.me/placa/`)
- `404.html` — Fallback GitHub Pages: captura `/CODIGO` e redireciona para `/app/?c=CODIGO`
- `assets/` — SVGs oficiais (`zag4-icon.svg`, `zag4-icon-light.svg`, `zag4-logo-dark.svg`, `zag4-logo-light.svg`)
- `CNAME` — `zag4.me`
