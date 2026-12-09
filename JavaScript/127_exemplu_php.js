// 127 - Exemplu AJAX cu PHP: Sugestii la tastare: la fiecare tasta se trimite textul catre server (pe W3Schools, gethint.php?q=...). Fara server PHP, "serverul" este simulat aici de o functie care filtreaza o lista de nume. Codul PHP original este rezumat in comentariul de mai jos.

// gethint.php (pe server): $q = $_REQUEST["q"]; cauta numele care incep cu $q si le returneaza separate prin virgula.
// const = declara o constanta (nu poate fi reatribuita)
const nume = [
  "Ana",
  "Andrei",
  "Bianca",
  "Cristina",
  "Dan",
  "Diana",
  "Elena",
  "Eva",
  "Florin",
  "Gabriela"
];
// function = defineste o functie (bloc de cod reutilizabil)
// serverSimulat = numele functiei/metodei definite aici; in paranteze sunt parametrii
function serverSimulat(q) {
  // return = intoarce rezultatul functiei si o opreste
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Promise = obiect pentru un rezultat care va veni mai tarziu
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  return new Promise(rez =>
    // setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
    setTimeout(() => {
      // .filter(f) = tablou nou doar cu elementele pentru care f intoarce true
      // .toLowerCase() = transforma textul in litere mici
      // .startsWith(x) = true daca textul incepe cu x
      const gasite = nume.filter(n => n.toLowerCase().startsWith(q.toLowerCase()));
      // .length = lungimea (numarul de caractere sau de elemente)
      // .join(separator) = uneste elementele tabloului intr-un text
      // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
      rez(gasite.length ? gasite.join(", ") : "nicio sugestie");
    }, 150)
  ); // intarziere ca la o cerere reala
}
// async = functia lucreaza asincron si intoarce un Promise
// arataSugestii = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function arataSugestii(text) {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const s = document.getElementById("sugestii");
  // .textContent = textul din interiorul elementului
  // await = asteapta rezultatul unui Promise
  // serverSimulat(...) = apeleaza functia serverSimulat, definita in acest exemplu
  s.textContent = text ? await serverSimulat(text) : "";
}
