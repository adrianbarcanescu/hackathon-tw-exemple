// 034 - Numere aleatoare: Math.random() da un numar in [0, 1). Pentru un intreg intre min si max (inclusiv): Math.floor(Math.random() * (max - min + 1)) + min.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// aleator = numele functiei/metodei definite aici; in paranteze sunt parametrii
function aleator(min, max) {
  // return = intoarce rezultatul functiei si o opreste
  // Math = obiect cu constante si functii matematice
  // .floor(x) = rotunjeste in jos
  // .random() = numar aleator intre 0 (inclusiv) si 1 (exclusiv)
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// arunca = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arunca() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  // aleator(...) = apeleaza functia aleator, definita in acest exemplu
  document.getElementById("zar").textContent = "🎲 " + aleator(1, 6);
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("Math.random():", Math.random());
afiseazaRezultat("întreg 0–9:", Math.floor(Math.random() * 10));
afiseazaRezultat("între 1 și 100:", aleator(1, 100));
// arunca(...) = apeleaza functia arunca, definita in acest exemplu
arunca();
