const strings = {
  en: {
    app: "App", about: "About", eyebrow: "The project", title: "A precise address for the last mile.",
    lead: "ZAG4 is an open, deterministic way to turn any point on Earth into a short, human-readable address.", open: "Open the app",
    problem: "Why short addresses matter", problemText: "Postal addresses describe a property, but not always the gate, rural entrance, warehouse door or exact delivery point. Coordinates solve the precision problem, but they are difficult to read, dictate and print.",
    solution: "ZAG4 complements the postal address with a compact code that can be shared as a link, QR code, message or sign.", vector: "Official test vector",
    how: "From point to address", step1: "01 - Choose a point", step1Text: "Select the exact entrance or delivery point on the map.", step2: "02 - Get a code", step2Text: "The device converts the rounded coordinates into a reversible 9-character code.", step3: "03 - Share or navigate", step3Text: "Share the link, print a sign or open the point in a map.",
    math: "The code, precisely", mathText: "ZAG4 maps rounded latitude and longitude values into one compact integer, then expresses that integer in a human-oriented base-31 alphabet. Decoding reverses the same steps.", metric1: "Coordinates are rounded to 4 decimal places.", metric2: "North-south resolution is approximately 11.1 m.", metric3: "The result is global, deterministic and reversible.", metric4: "There is no checksum; the linked destination provides context for validation.", alphabet: "Alphabet",
    compare: "Where ZAG4 fits", system: "System", strength: "Strength", tradeoff: "Trade-off", zStrength: "Short, global, open and designed for people.", zTrade: "Direct links and QR codes reduce validation friction.", pStrength: "Open and integrated with Google Maps.", pTrade: "The global form is longer.", wStrength: "Memorable and precise.", wTrade: "Proprietary and service-dependent.", gStrength: "Excellent for software and spatial indexing.", gTrade: "Less oriented to human reading.", postal: "Postal address", cStrength: "Established for formal delivery.", cTrade: "May not identify the exact gate.",
    use: "Built for real handoffs", use1: "Last-mile delivery", use1Text: "Give drivers a precise destination without replacing the formal address.", use2: "Rural and informal areas", use2Text: "Identify sites, farms, lots and entrances with a short, consistent reference.", use3: "Field teams and access points", use3Text: "Pass a location from one person or team to another through a link, QR code or sign.",
    foundation: "An open foundation", foundationText: "The algorithm is small enough to implement in different languages. Official JavaScript and Python libraries make integration straightforward.", tryApp: "Try ZAG4"
  },
  pt: {
    app: "App", about: "Sobre", eyebrow: "O projeto", title: "Um endereço preciso para a última milha.",
    lead: "O ZAG4 é uma forma aberta e determinística de transformar qualquer ponto da Terra em um endereço curto e legível.", open: "Abrir o app",
    problem: "Por que endereços curtos importam", problemText: "Endereços postais descrevem uma propriedade, mas nem sempre o portão, a entrada rural, a porta do galpão ou o ponto exato de entrega. Coordenadas resolvem a precisão, mas são difíceis de ler, ditar e imprimir.",
    solution: "O ZAG4 complementa o endereço postal com um código compacto, compartilhável por link, QR Code, mensagem ou placa.", vector: "Vetor de teste oficial",
    how: "Do ponto ao endereço", step1: "01 - Escolha um ponto", step1Text: "Selecione a entrada ou o ponto de entrega exato no mapa.", step2: "02 - Receba um código", step2Text: "O dispositivo converte as coordenadas arredondadas em um código reversível de 9 caracteres.", step3: "03 - Compartilhe ou navegue", step3Text: "Compartilhe o link, gere uma placa ou abra o ponto no mapa.",
    math: "O código em detalhes", mathText: "O ZAG4 transforma latitude e longitude arredondadas em um único número compacto e o representa em um alfabeto base 31 orientado à leitura humana. A decodificação desfaz os mesmos passos.", metric1: "As coordenadas são arredondadas para 4 casas decimais.", metric2: "A resolução norte-sul é de aproximadamente 11,1 m.", metric3: "O resultado é global, determinístico e reversível.", metric4: "Não há checksum; o destino do link fornece contexto para validação.", alphabet: "Alfabeto",
    compare: "Onde o ZAG4 se encaixa", system: "Sistema", strength: "Ponto forte", tradeoff: "Trade-off", zStrength: "Curto, global, aberto e pensado para pessoas.", zTrade: "Links diretos e QR Codes reduzem a fricção.", pStrength: "Aberto e integrado ao Google Maps.", pTrade: "A forma global é mais longa.", wStrength: "Memorável e preciso.", wTrade: "Proprietário e dependente de serviço.", gStrength: "Excelente para software e indexação espacial.", gTrade: "Menos orientado à leitura humana.", postal: "Endereço postal", cStrength: "Estabelecido para entregas formais.", cTrade: "Pode não identificar o portão exato.",
    use: "Feito para entregas reais", use1: "Entregas de última milha", use1Text: "Dê aos motoristas um destino preciso sem substituir o endereço formal.", use2: "Áreas rurais e informais", use2Text: "Identifique sítios, fazendas, lotes e entradas com uma referência curta e consistente.", use3: "Equipes de campo e pontos de acesso", use3Text: "Passe uma localização de uma pessoa ou equipe para outra por link, QR Code ou placa.",
    foundation: "Uma base aberta", foundationText: "O algoritmo é pequeno o bastante para diferentes linguagens. As bibliotecas oficiais JavaScript e Python facilitam a integração.", tryApp: "Experimentar ZAG4"
  }
};

const language = document.getElementById("language");
function applyAboutLanguage() {
  const lang = language.value;
  const text = strings[lang];
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-key]").forEach(element => {
    if (text[element.dataset.key]) element.textContent = text[element.dataset.key];
  });
  localStorage.setItem("zag4-language", lang);
}

language.value = localStorage.getItem("zag4-language") || ((navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
applyAboutLanguage();
language.addEventListener("change", applyAboutLanguage);
