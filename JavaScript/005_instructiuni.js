// 005 - Instructiuni JavaScript: Un program = lista de instructiuni executate pe rand. Se separa cu punct si virgula; blocurile de cod stau intre acolade { }.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x, y, z; // declaratie
x = 5; // atribuire
y = 6;
z = x + y; // calcul
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("z =", z);

// Bloc de cod: instructiuni grupate
// if = executa blocul doar daca conditia este adevarata
if (z > 10) {
  afiseazaRezultat("z este mai mare decât 10");
  afiseazaRezultat("blocul are două instrucțiuni");
}
