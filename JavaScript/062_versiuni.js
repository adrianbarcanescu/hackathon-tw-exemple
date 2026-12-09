// 062 - Versiuni JavaScript: JavaScript este standardizat ca ECMAScript (ES): ES1 1997, ES3 1999, ES5 2009, ES6/ES2015, apoi o versiune pe an (ES2016, ES2017 ...). Exemplul testeaza ce functionalitati suporta browserul.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const teste = {
  // Array = constructorul tablourilor
  // .isArray(x) = true daca x este tablou
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  "ES5 – Array.isArray": () => Array.isArray([]),
  // eval(text) = executa textul ca si cod (nerecomandat)
  "ES6 – let/const, arrow": () => eval("let a = () => 1; a() === 1"),
  "ES2016 – **": () => eval("2 ** 3 === 8"),
  // typeof = intoarce tipul unei valori, ca text
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  "ES2017 – async/await": () => typeof eval("(async () => {})") === "function",
  "ES2018 – spread în obiecte": () => eval("({...{a:1}}).a === 1")
};
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
// .entries() = perechile [cheie, valoare]
for (const [n, t] of Object.entries(teste)) {
  // let = declara o variabila vizibila doar in blocul { } curent
  let ok;
  // try = bloc de cod testat pentru erori
  try {
    ok = t();
  // catch = bloc care trateaza eroarea aparuta in try
  } catch {
    // false = valoarea booleana fals
    ok = false;
  }
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  afiseazaRezultat(ok ? "✔" : "✘", n);
}
