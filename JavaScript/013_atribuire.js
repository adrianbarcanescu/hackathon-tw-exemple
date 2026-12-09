// 013 - Atribuire JavaScript: Operatori de atribuire: = += -= *= /= %= **=, plus cei logici &&= ||= ??=.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x = 10;
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
x += 5;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("x += 5  →", x);
x -= 3;
afiseazaRezultat("x -= 3  →", x);
x *= 2;
afiseazaRezultat("x *= 2  →", x);
x /= 4;
afiseazaRezultat("x /= 4  →", x);
x %= 4;
afiseazaRezultat("x %= 4  →", x);
// ** = ridicare la putere
x **= 3;
afiseazaRezultat("x **= 3 →", x);

let text = "Salut";
text += " lume";
afiseazaRezultat(text);

// null = valoare goala, setata intentionat
let nume = null;
// ?? = foloseste valoarea din dreapta daca cea din stanga este null sau undefined
nume ??= "anonim"; // atribuie doar daca e null/undefined
afiseazaRezultat("nume:", nume);
