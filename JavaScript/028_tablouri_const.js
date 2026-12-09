// 028 - Tablouri declarate cu const: Un tablou declarat cu const nu poate fi reatribuit, dar elementele lui pot fi schimbate, adaugate sau sterse.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const masini = ["Saab", "Volvo", "BMW"];
masini[0] = "Toyota"; // permis
// .push(x) = adauga x la sfarsitul tabloului
masini.push("Audi"); // permis
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(masini);
// try = bloc de cod testat pentru erori
try {
  masini = ["Opel"]; // NU e permis
// catch = bloc care trateaza eroarea aparuta in try
} catch (e) {
  // .message = mesajul erorii
  afiseazaRezultat("Eroare:", e.message);
}
