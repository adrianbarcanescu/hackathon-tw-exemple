// 109 - Obiectul location: window.location contine adresa paginii: href, hostname, pathname, protocol, port, search, hash. assign(url) incarca alta pagina; reload() o reincarca.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// location = adresa (URL) paginii curente
// .href = adresa legaturii / adresa completa a paginii
afiseazaRezultat("href:", location.href);
afiseazaRezultat(
  "protocol:",
  // .protocol = protocolul (http:, https:, file:)
  location.protocol,
  "| hostname:",
  // .hostname = numele domeniului
  // || = SAU logic
  location.hostname || "(fișier local)"
);
// .pathname = calea fisierului din adresa
afiseazaRezultat("pathname:", location.pathname);
// .hash = partea de dupa # din adresa
afiseazaRezultat("hash:", location.hash || "(gol)");
// function = defineste o functie (bloc de cod reutilizabil)
// navigheaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function navigheaza() {
  // .assign(x) = copiaza proprietati / incarca o adresa noua
  location.assign("001_tutorial_javascript.html");
}
// adaugaHash = numele functiei/metodei definite aici; in paranteze sunt parametrii
function adaugaHash() {
  location.hash = "sectiune";
  afiseazaRezultat("hash nou:", location.hash);
}
