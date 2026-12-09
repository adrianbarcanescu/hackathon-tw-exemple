// 033 - Obiectul Math: Obiectul Math are constante (PI, E) si metode: round, ceil, floor, trunc, sign, pow, sqrt, abs, min, max, sin, cos, log.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// Math = obiect cu constante si functii matematice
// .PI = numarul pi (3.14159...)
// .E = numarul lui Euler (2.718...)
afiseazaRezultat("PI:", Math.PI, "| E:", Math.E);
afiseazaRezultat(
  "round(4.6):",
  // .round(x) = rotunjeste la cel mai apropiat intreg
  Math.round(4.6),
  "| ceil(4.2):",
  // .ceil(x) = rotunjeste in sus
  Math.ceil(4.2),
  "| floor(4.7):",
  // .floor(x) = rotunjeste in jos
  Math.floor(4.7),
  "| trunc(-4.7):",
  // .trunc(x) = pastreaza doar partea intreaga
  Math.trunc(-4.7)
);
afiseazaRezultat(
  "sign(-4):",
  // .sign(x) = semnul lui x (-1, 0 sau 1)
  Math.sign(-4),
  "| pow(8, 2):",
  // .pow(x, y) = x la puterea y
  Math.pow(8, 2),
  "| sqrt(64):",
  // .sqrt(x) = radacina patrata a lui x
  Math.sqrt(64),
  "| abs(-4.7):",
  // .abs(x) = valoarea absoluta
  Math.abs(-4.7)
);
// .sin(x) = sinusul (x in radiani)
// .cos(x) = cosinusul (x in radiani)
afiseazaRezultat("sin(90°):", Math.sin((90 * Math.PI) / 180), "| cos(0):", Math.cos(0));
// .min(...) = cea mai mica valoare
// .max(...) = cea mai mare valoare
afiseazaRezultat("min/max:", Math.min(0, 150, -8), Math.max(0, 150, -8));
// .log(...) = scrie valori in consola
// .log10(x) = logaritmul in baza 10
afiseazaRezultat("log(e):", Math.log(Math.E), "| log10(1000):", Math.log10(1000));
