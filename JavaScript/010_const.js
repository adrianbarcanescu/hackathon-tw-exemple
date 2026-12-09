// 010 - Cuvantul cheie const: const declara o variabila care nu poate fi reatribuita si trebuie initializata. Pentru obiecte si tablouri, continutul se poate modifica, dar nu si referinta.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const PI = 3.141592653589793;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("PI =", PI);
// try = bloc de cod testat pentru erori
try {
  PI = 3;
// catch = bloc care trateaza eroarea aparuta in try
} catch (e) {
  // .message = mesajul erorii
  afiseazaRezultat("Eroare:", e.message);
} // reatribuirea nu e permisa

const masini = ["Saab", "Volvo"];
// .push(x) = adauga x la sfarsitul tabloului
masini.push("BMW"); // modificarea continutului este permisa
afiseazaRezultat(masini);

const masina = { tip: "Fiat", culoare: "alb" };
// .culoare = proprietate/metoda definita in acest exemplu
masina.culoare = "roșu";
afiseazaRezultat(masina);
