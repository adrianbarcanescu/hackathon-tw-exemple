// 121 - API de geolocalizare: navigator.geolocation: getCurrentPosition() o data, watchPosition() continuu, clearWatch() opreste. Necesita permisiunea utilizatorului si (pe web) o conexiune HTTPS.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let urmarire;
// function = defineste o functie (bloc de cod reutilizabil)
// pozitie = numele functiei/metodei definite aici; in paranteze sunt parametrii
function pozitie() {
  // navigator = informatii despre browser
  // .geolocation = API-ul de localizare
  // .getCurrentPosition(succes, eroare) = cere pozitia curenta
  navigator.geolocation.getCurrentPosition(arata, eroare);
}
// urmareste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function urmareste() {
  // .watchPosition(f) = urmareste pozitia continuu
  urmarire = navigator.geolocation.watchPosition(arata, eroare);
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("urmărire pornită");
}
// opreste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function opreste() {
  // .clearWatch(id) = opreste urmarirea pozitiei
  navigator.geolocation.clearWatch(urmarire);
  afiseazaRezultat("urmărire oprită");
}
// arata = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arata(p) {
  afiseazaRezultat(
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .coords = coordonatele pozitiei
    // .latitude = latitudinea
    // .toFixed(n) = numarul ca text, cu n zecimale
    // .longitude = longitudinea
    // Math = obiect cu constante si functii matematice
    // .round(x) = rotunjeste la cel mai apropiat intreg
    // .accuracy = precizia, in metri
    `lat ${p.coords.latitude.toFixed(5)}, lon ${p.coords.longitude.toFixed(5)}, precizie ±${Math.round(p.coords.accuracy)} m`
  );
}
// eroare = numele functiei/metodei definite aici; in paranteze sunt parametrii
function eroare(e) {
  // const = declara o constanta (nu poate fi reatribuita)
  const motive = { 1: "permisiune refuzată", 2: "poziție indisponibilă", 3: "timp expirat" };
  // .code = codul tastei apasate / codul erorii
  // .message = mesajul erorii
  // || = SAU logic
  afiseazaRezultat("Eroare:", motive[e.code] || e.message);
}
