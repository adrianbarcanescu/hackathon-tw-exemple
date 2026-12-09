// 009 - Cuvantul cheie let: let are domeniu de bloc ({ }): variabila exista doar in blocul in care e declarata. Nu poate fi redeclarata in acelasi bloc; trebuie declarata inainte de folosire.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x = 10;
{
  let x = 2; // alta variabila, doar in acest bloc
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("În bloc:", x);
}
afiseazaRezultat("În afara blocului:", x);

// Comparatie cu var (fara domeniu de bloc)
// var = declara o variabila (stil vechi, vizibila in toata functia)
var y = 10;
{
  var y = 2;
}
afiseazaRezultat("var în afara blocului:", y); // 2 - a fost suprascrisa

// for = bucla care repeta un bloc de cod
// ++ / -- = creste / scade valoarea cu 1
for (let i = 0; i < 3; i++) {}
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("i există după for?", typeof i); // undefined
