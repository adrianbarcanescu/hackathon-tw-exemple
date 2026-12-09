// 108 - Obiectul screen: window.screen descrie ecranul: width, height, availWidth, availHeight (fara bara de activitati), colorDepth, pixelDepth.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// screen = informatii despre ecranul utilizatorului
// .width = latimea
// .height = inaltimea
afiseazaRezultat("screen.width × height:", screen.width, "×", screen.height);
// .availWidth = latimea ecranului disponibila (fara bara de sistem)
// .availHeight = inaltimea ecranului disponibila
afiseazaRezultat("availWidth × availHeight:", screen.availWidth, "×", screen.availHeight);
// .colorDepth = numarul de biti pentru culori
// .pixelDepth = adancimea de culoare a ecranului
afiseazaRezultat("colorDepth:", screen.colorDepth, "| pixelDepth:", screen.pixelDepth);
