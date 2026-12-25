const translations = {
  en: { app: "App", about: "About", badge: "A short address for the last mile", title: "A precise address for the <span>last mile</span>.", subtitle: "Turn any entrance into a short, shareable location code.", find: "Find a ZAG4 code", hint: "No account required.", point: "Choose a point", pointText: "Mark the exact entrance or delivery point.", share: "Share the code", shareText: "Use a short link, QR code or sign.", address: "Keep your address", addressText: "Add precision to your existing postal address." },
  pt: { app: "App", about: "Sobre", badge: "Um endereço curto para a última milha", title: "Um endereço preciso para a <span>última milha</span>.", subtitle: "Transforme qualquer entrada em um código curto e compartilhável.", find: "Encontrar um código ZAG4", hint: "Sem cadastro obrigatório.", point: "Escolha um ponto", pointText: "Marque a entrada ou o ponto de entrega exato.", share: "Compartilhe o código", shareText: "Use um link curto, QR Code ou placa.", address: "Mantenha seu endereço", addressText: "Adicione precisão ao seu endereço postal atual." }
};

const language = document.getElementById("language");
function applyHomeLanguage() {
  const lang = language.value;
  const text = translations[lang];
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.innerHTML = text[element.dataset.i18n] || element.innerHTML;
  });
  localStorage.setItem("zag4-language", lang);
}

language.value = localStorage.getItem("zag4-language") || ((navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
applyHomeLanguage();
language.addEventListener("change", applyHomeLanguage);
