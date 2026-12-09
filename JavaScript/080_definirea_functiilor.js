// 080 - Definirea functiilor: Moduri de a defini functii: declaratie (function f() {}), expresie (const f = function () {}), sageata, constructorul Function, functie auto-apelata (IIFE).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// declaratie = numele functiei/metodei definite aici; in paranteze sunt parametrii
function declaratie(a, b) {
  // return = intoarce rezultatul functiei si o opreste
  return a * b;
}
// const = declara o constanta (nu poate fi reatribuita)
const expresie = function (a, b) {
  return a * b;
};
// => = functie sageata (arrow function): (parametri) => corpul functiei
const sageata = (a, b) => a * b;
// constructor = metoda rulata automat la crearea obiectului
// new = creeaza un obiect nou cu ajutorul unui constructor
// Function = constructorul functiilor
const constructor = new Function("a", "b", "return a * b");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// declaratie(...) = apeleaza functia declaratie, definita in acest exemplu
// expresie(...) = apeleaza functia expresie, definita in acest exemplu
// sageata(...) = apeleaza functia sageata, definita in acest exemplu
afiseazaRezultat(declaratie(4, 3), expresie(4, 3), sageata(4, 3), constructor(4, 3));

(function () {
  afiseazaRezultat("IIFE: rulează imediat");
})();
afiseazaRezultat(
  "funcțiile sunt obiecte:",
  // typeof = intoarce tipul unei valori, ca text
  typeof declaratie,
  "| nr. parametri:",
  // .length = lungimea (numarul de caractere sau de elemente)
  declaratie.length
);
