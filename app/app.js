const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const BASE = 31n;
const SCALE = 10000;
const translations = {
  pt: { title: "Encontre um código ZAG4", intro: "Escolha um ponto no mapa ou abra um código.", findTab: "Encontrar código", openTab: "Abrir código", selectPoint: "Escolha um ponto", myLocation: "Usar minha localização", mapHint: "Toque no mapa para gerar um código.", codeLabel: "Digite um código ZAG4", codeHelp: "Formato: AQR94-VNF7", openButton: "Mostrar localização", share: "Compartilhar", plate: "Placa", invalid: "Código inválido.", shared: "Link copiado.", locationError: "Não foi possível obter sua localização.", shareError: "Não foi possível compartilhar o link." },
  en: { title: "Find a ZAG4 code", intro: "Choose a point on the map or open a code.", findTab: "Find a code", openTab: "Open a code", selectPoint: "Choose a point", myLocation: "Use my location", mapHint: "Tap the map to generate a code.", codeLabel: "Enter a ZAG4 code", codeHelp: "Format: AQR94-VNF7", openButton: "Show location", share: "Share", plate: "Sign", invalid: "Invalid code.", shared: "Link copied.", locationError: "Your location could not be found.", shareError: "The link could not be shared." }
};
let lang = localStorage.getItem("zag4-language") || ((navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
let current = null;
let marker = null;
const language = document.getElementById("language");
const codeInput = document.getElementById("codeInput");
const map = L.map("map").setView([-15.7938, -47.8827], 5);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors" }).addTo(map);

function t(key) { return translations[lang][key] || key; }
function setLanguage() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach(element => { element.textContent = t(element.dataset.i18n); });
}
function encode(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) throw new Error(t("invalid"));
  let value = BigInt(String(Math.round((lat + 90) * SCALE)).padStart(7, "0") + String(Math.round((lon + 180) * SCALE)).padStart(7, "0"));
  let output = "";
  while (value) { output = ALPHABET[Number(value % BASE)] + output; value /= BASE; }
  const padded = output.padStart(9, ALPHABET[0]);
  return padded.slice(0, 5) + "-" + padded.slice(5);
}
function decode(code) {
  const clean = String(code).replace(/[\s-]/g, "").toUpperCase();
  if (clean.length !== 9) throw new Error(t("invalid"));
  let value = 0n;
  for (const character of clean) { const index = ALPHABET.indexOf(character); if (index < 0) throw new Error(t("invalid")); value = value * BASE + BigInt(index); }
  const combined = value.toString().padStart(14, "0");
  const lat = Number(combined.slice(0, 7)) / SCALE - 90;
  const lon = Number(combined.slice(7)) / SCALE - 180;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) throw new Error(t("invalid"));
  return { lat: Number(lat.toFixed(4)), lon: Number(lon.toFixed(4)), formatted: clean.slice(0, 5) + "-" + clean.slice(5) };
}
function showResult(code, mode) {
  try {
    current = decode(code);
    document.getElementById("codeInput").value = current.formatted;
    document.getElementById("codeOut").innerHTML = `<span class="zag4-prefix">${current.formatted.slice(0, 6)}</span><span class="zag4-suffix">${current.formatted.slice(6)}</span>`;
    document.getElementById("coordOut").textContent = `${current.lat}, ${current.lon}`;
    document.getElementById("gmapsLink").href = `https://www.google.com/maps?q=${current.lat},${current.lon}`;
    document.getElementById("wazeLink").href = `https://waze.com/ul?ll=${current.lat},${current.lon}&navigate=yes`;
    document.getElementById("shareLink").href = `https://zag4.me/${current.formatted}`;
    document.getElementById("plateLink").href = `/sign/?c=${current.formatted}`;
    document.querySelectorAll(".open-action").forEach(element => element.classList.toggle("d-none", mode !== "open"));
    document.querySelectorAll(".find-action").forEach(element => element.classList.toggle("d-none", mode !== "find"));
    document.getElementById("result").classList.remove("d-none");
    map.setView([current.lat, current.lon], 16);
    if (marker) map.removeLayer(marker);
    marker = L.marker([current.lat, current.lon]).addTo(map);
  } catch (error) {
    current = null;
    document.getElementById("codeOut").textContent = "";
    document.getElementById("coordOut").textContent = error.message;
    document.querySelectorAll(".open-action, .find-action").forEach(element => element.classList.add("d-none"));
    document.getElementById("result").classList.remove("d-none");
  }
}

language.value = lang;
setLanguage();
language.addEventListener("change", () => { lang = language.value; localStorage.setItem("zag4-language", lang); setLanguage(); });
map.on("click", event => showResult(encode(event.latlng.lat, event.latlng.lng), "find"));
document.getElementById("locate").addEventListener("click", () => {
  if (!navigator.geolocation) {
    document.getElementById("coordOut").textContent = t("locationError");
    document.getElementById("result").classList.remove("d-none");
    return;
  }
  navigator.geolocation.getCurrentPosition(position => showResult(encode(position.coords.latitude, position.coords.longitude), "find"), () => {
    document.getElementById("coordOut").textContent = t("locationError");
    document.getElementById("result").classList.remove("d-none");
  });
});
document.getElementById("btnDecode").addEventListener("click", () => showResult(codeInput.value, "open"));
codeInput.addEventListener("keydown", event => { if (event.key === "Enter") showResult(codeInput.value, "open"); });
document.querySelectorAll(".app-tabs .nav-link").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".app-tabs .nav-link").forEach(item => item.classList.remove("active"));
  tab.classList.add("active");
  const find = tab.dataset.tab === "find";
  document.getElementById("findPanel").classList.toggle("d-none", !find);
  document.getElementById("openPanel").classList.toggle("d-none", find);
  document.querySelectorAll(".open-action").forEach(element => element.classList.toggle("d-none", find));
  document.querySelectorAll(".find-action").forEach(element => element.classList.toggle("d-none", !find));
  if (find) setTimeout(() => map.invalidateSize(), 0);
}));
document.getElementById("shareLink").addEventListener("click", async event => {
  event.preventDefault();
  if (!current) return;
  try {
    if (navigator.share) await navigator.share({ title: "ZAG4", url: event.currentTarget.href });
    else { await navigator.clipboard.writeText(event.currentTarget.href); alert(t("shared")); }
  } catch (error) {
    if (error.name !== "AbortError") alert(t("shareError"));
  }
});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("/app/sw.js");
const params = new URLSearchParams(location.search);
const path = location.pathname.split("/").filter(Boolean).pop();
const pathCode = path && path !== "app" && path !== "index.html" ? path : "";
const incoming = params.get("c") || params.get("code") || location.hash.slice(1) || pathCode;
if (params.get("mode") === "open" && !incoming) document.querySelector('[data-tab="open"]').click();
if (incoming) { document.querySelector('[data-tab="open"]').click(); showResult(incoming, "open"); }
