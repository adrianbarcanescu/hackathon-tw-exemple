// 058 - Bune practici: Bune practici: evita variabilele globale, declara cu const/let la inceput, initializeaza variabilele, foloseste ===, valori implicite pentru parametri, default in switch, evita new Number/String/Boolean si eval().

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// salut = numele functiei/metodei definite aici; in paranteze sunt parametrii
function salut(nume = "vizitator") {
  // parametru cu valoare implicita
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // return = intoarce rezultatul functiei si o opreste
  return `Salut, ${nume}!`;
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// salut(...) = apeleaza functia salut, definita in acest exemplu
afiseazaRezultat(salut(), salut("Ana"));

// const = declara o constanta (nu poate fi reatribuita)
const x = 0;
// === = egalitate stricta (aceeasi valoare si acelasi tip)
// == = egalitate (cu conversie de tip)
afiseazaRezultat("=== evită conversiile:", x === "", "(== ar da", x == "", ")");

const obiect = {},
  lista = [],
  text = "",
  numar = 0; // literali in loc de new Object() etc.
// typeof = intoarce tipul unei valori, ca text
// Array = constructorul tablourilor
// .isArray(x) = true daca x este tablou
afiseazaRezultat(typeof obiect, Array.isArray(lista), typeof text, typeof numar);

// tip = numele functiei/metodei definite aici; in paranteze sunt parametrii
function tip(n) {
  // switch = alege un bloc de cod dupa valoarea unei expresii
  switch (n) {
    // case = o varianta din switch
    case 1:
      return "unu";
    // default = varianta din switch folosita cand niciun case nu se potriveste
    default:
      return "altceva"; // default mereu prezent
  }
}
// tip(...) = apeleaza functia tip, definita in acest exemplu
afiseazaRezultat(tip(5));
