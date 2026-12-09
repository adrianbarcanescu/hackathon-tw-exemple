// 106 - Liste de noduri DOM: querySelectorAll intoarce un NodeList static (nu se actualizeaza), cu forEach; childNodes intoarce un NodeList viu care include si nodurile text.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .querySelectorAll(selector) = toate elementele care se potrivesc selectorului CSS
const statica = document.querySelectorAll("#l li");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("NodeList length:", statica.length);
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
document.getElementById("l").innerHTML += "<li>Nou</li>";
afiseazaRezultat(
  "după adăugare (static):",
  statica.length,
  "| din nou:",
  document.querySelectorAll("#l li").length
);
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// .forEach(f) = apeleaza f pentru fiecare element
// .textContent = textul din interiorul elementului
// => = functie sageata (arrow function): (parametri) => corpul functiei
statica.forEach((li, i) => (li.textContent += ` (#${i})`));
// .childNodes = lista tuturor nodurilor copil
afiseazaRezultat("childNodes (vie, cu text):", document.getElementById("l").childNodes.length);
