// 096 - Gasirea elementelor DOM: Gasirea elementelor: dupa id, dupa tag, dupa clasa, cu selectori CSS (querySelector/querySelectorAll) si prin colectii (document.forms).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .textContent = textul din interiorul elementului
afiseazaRezultat("getElementById:", document.getElementById("intro").textContent);
// .getElementsByTagName(tag) = toate elementele cu acel tag
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("getElementsByTagName('p'):", document.getElementsByTagName("p").length);
afiseazaRezultat(
  "getElementsByClassName('intro'):",
  // .getElementsByClassName(clasa) = toate elementele cu acea clasa
  document.getElementsByClassName("intro").length
);
afiseazaRezultat(
  "querySelectorAll('p.intro'):",
  // .document = documentul (pagina) din fereastra respectiva
  // .querySelectorAll(selector) = toate elementele care se potrivesc selectorului CSS
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  // ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele
  // intr-un tablou
  [...document.querySelectorAll("p.intro")].map(p => p.textContent)
);
afiseazaRezultat(
  "document.forms[0].elements:",
  // .forms = colectia formularelor din pagina
  // .elements = campurile formularului
  // .name = numele
  [...document.forms[0].elements].map(e => e.name)
);
