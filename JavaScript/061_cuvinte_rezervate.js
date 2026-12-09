// 061 - Cuvinte rezervate: Cuvintele rezervate (if, for, class, const, let, return, new, this...) nu pot fi folosite ca nume de variabile. Exemplul verifica un nume introdus.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const rezervate = [
  "abstract",
  "await",
  "boolean",
  "break",
  "byte",
  "case",
  "catch",
  "char",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "double",
  "else",
  "enum",
  "eval",
  "export",
  "extends",
  "false",
  "final",
  "finally",
  "float",
  "for",
  "function",
  "goto",
  "if",
  "implements",
  "import",
  "in",
  "instanceof",
  "int",
  "interface",
  "let",
  "long",
  "native",
  "new",
  "null",
  "package",
  "private",
  "protected",
  "public",
  "return",
  "short",
  "static",
  "super",
  "switch",
  "synchronized",
  "this",
  "throw",
  "throws",
  "transient",
  "true",
  "try",
  "typeof",
  "var",
  "void",
  "volatile",
  "while",
  "with",
  "yield"
];
// function = defineste o functie (bloc de cod reutilizabil)
// verifica = numele functiei/metodei definite aici; in paranteze sunt parametrii
function verifica() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  // .trim() = elimina spatiile de la inceput si sfarsit
  const n = document.getElementById("n").value.trim();
  // let = declara o variabila vizibila doar in blocul { } curent
  // true = valoarea booleana adevarat
  let valid = true;
  // try = bloc de cod testat pentru erori
  try {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // new = creeaza un obiect nou cu ajutorul unui constructor
    // Function = constructorul functiilor
    new Function(`let ${n};`);
  // catch = bloc care trateaza eroarea aparuta in try
  } catch {
    // false = valoarea booleana fals
    valid = false;
  } // incercam sa declaram variabila
  // .textContent = textul din interiorul elementului
  // .includes(x) = true daca x se gaseste in tablou/text
  document.getElementById("r").textContent = rezervate.includes(n)
    ? `„${n}” este cuvânt rezervat`
    : valid
      ? `„${n}” poate fi nume de variabilă`
      : `„${n}” nu este un nume valid`;
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .length = lungimea (numarul de caractere sau de elemente)
// .join(separator) = uneste elementele tabloului intr-un text
afiseazaRezultat(rezervate.length + " cuvinte rezervate:", rezervate.join(", "));
