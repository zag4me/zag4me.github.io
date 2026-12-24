# ZAG4 — Briefing Completo para a Landing Page

Fonte: `briefing_compara_es_e_conte_do_lp_zag4.md`, fornecido pelo responsável em 24/12/2026.

## Posicionamento
- ZAG4 — Zone Address Global.
- Domínio: `https://zag4.me`.
- Slogans: “Zone Address Global for me.” e “Chegue direto, sem zigue-zague.”
- Sistema global de endereçamento digital baseado em matemática pura, sem banco de dados e sem cadastro obrigatório.
- Código de 9 caracteres no formato `5-4`, reversível, voltado a última milha, WhatsApp, serviços em campo e áreas sem numeração formal.

## Marca e código
- Usar ZAG4 em logo, cabeçalho, favicon, títulos e documentação.
- Usar links curtos `zag4.me/CODIGO` em URLs, QR Codes, placas e compartilhamento.
- Alfabeto Base 31: `23456789ABCDEFGHJKMNPQRSTUVWXYZ`; escala 10000; sem checksum.
- Test vector: `-7.8532, -35.2602` → `BNKY7-2KFN`; combined `08214681447398`.
- Prefixo `BNKY7-` menor e secundário; sufixo `2KFN` maior e protagonista.
- QR Code: fundo branco, módulos `#0B1622`, quiet zone generosa.

## Visual
- Fundo `#0B1622`; superfícies `#132436`/`#0D1A27`; bordas `#223A52`; texto `#EEF5FB`; secundário `#92ABC2`; accent `#22B8CF`; status `#37B24D`/`#F59F00`.
- Logo: célula geométrica com rota em Z ponto a ponto; ZAG em branco/escuro e 4 em ciano.
- Tipografia Inter para UI e monoespaçada em caixa alta para códigos.

## Conteúdo estratégico
- Comparar ZAG4 com CEP/endereço tradicional e coordenadas brutas.
- Destacar precisão aproximada de 11 m, leitura/dicção simples, ausência de banco de dados, convivência com CEP e QR limpo.
- Explicar por que Base 31 evita caracteres ambíguos `0`, `O`, `1`, `I`, `L`.
- Casos de uso: entregas locais, motoboys, áreas rurais, condomínios, galpões e prestadores de serviço.
- Enfatizar que o fluxo é: marcar portão → receber código/link → compartilhar ou abrir no Google Maps/Waze.

## Estrutura sugerida da LP
1. Hero com slogan, código interativo e CTAs.
2. Problema da última milha.
3. Como funciona em 3 passos.
4. Matemática por trás do código.
5. Comparativo CEP vs coordenada bruta vs ZAG4.
6. Casos de uso.
7. Ecossistema aberto e bibliotecas JS/Python.
8. Rodapé com domínio e organização GitHub.

## Observação de atualização
A estrutura atual do projeto usa `/sign/` como rota oficial da placa, e não `/placa/`. A língua oficial da interface é inglês, com detecção automática de PT-BR; essas decisões mais recentes devem prevalecer na implementação.
