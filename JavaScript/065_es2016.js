// 065 - JavaScript ES2016: ES2016: operatorul de exponentiere ** (si **=) si metoda Array.prototype.includes().

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// ** = ridicare la putere
afiseazaRezultat("5 ** 2 =", 5 ** 2);
// let = declara o variabila vizibila doar in blocul { } curent
let x = 3;
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
x **= 3;
afiseazaRezultat("x **= 3 →", x);
// const = declara o constanta (nu poate fi reatribuita)
const fructe = ["Banană", "Portocală", "Măr"];
// .includes(x) = true daca x se gaseste in tablou/text
afiseazaRezultat("includes('Mango'):", fructe.includes("Mango"));
afiseazaRezultat(
  "includes găsește și NaN:",
  // NaN = Not a Number, rezultatul unei operatii numerice invalide
  [NaN].includes(NaN),
  "| indexOf nu:",
  // .indexOf(x) = pozitia primei aparitii a lui x (-1 daca lipseste)
  [NaN].indexOf(NaN)
);
