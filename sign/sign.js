const code = new URLSearchParams(window.location.search).get("c") || "AQR94-VNF7";
document.getElementById("printButton").addEventListener("click", () => window.print());
if (code) {
  const clean = code.replace(/[\s-]/g, "").toUpperCase();
  if (clean.length === 9) {
    const formatted = `${clean.slice(0, 5)}-${clean.slice(5)}`;
    document.getElementById("codeEl").innerHTML = `<span class="prefix">${formatted.slice(0, 6)}</span><span class="suffix">${formatted.slice(6)}</span>`;
    document.getElementById("urlEl").innerHTML = `zag4.me/<span>${formatted}</span>`;
    let value = 0n;
    for (const character of clean) value = value * 31n + BigInt("23456789ABCDEFGHJKMNPQRSTUVWXYZ".indexOf(character));
    const combined = value.toString().padStart(14, "0");
    const lat = (Number(combined.slice(0, 7)) / 10000 - 90).toFixed(4);
    const lon = (Number(combined.slice(7)) / 10000 - 180).toFixed(4);
    document.getElementById("coordinates").textContent = `${lat}, ${lon}`;
    QRCode.toCanvas(document.getElementById("qr"), `https://zag4.me/${formatted}`, { errorCorrectionLevel: "H", margin: 4, color: { dark: "#0B1622", light: "#FFFFFF" } });
  }
}
