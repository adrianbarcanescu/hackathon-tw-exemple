// 105 - Colectii DOM: getElementsByTagName/ClassName si children intorc un HTMLCollection: lista "vie" (se actualizeaza cand se schimba DOM-ul), accesibila prin index si length, dar fara forEach.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementsByTagName(tag) = toate elementele cu acel tag
const colectie = document.getElementsByTagName("li");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("length inițial:", colectie.length);
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
document.getElementById("l").innerHTML += "<li>Nou</li>";
afiseazaRezultat("după adăugare (colecție vie):", colectie.length);
// for = bucla care repeta un bloc de cod
// let = declara o variabila vizibila doar in blocul { } curent
// .style = stilurile CSS inline ale elementului
// .color = culoarea textului
// ++ / -- = creste / scade valoarea cu 1
for (let i = 0; i < colectie.length; i++) colectie[i].style.color = "red";
afiseazaRezultat(
  "convertire în tablou:",
  // Array = constructorul tablourilor
  // .from(x) = creeaza un tablou dintr-un obiect iterabil
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // .textContent = textul din interiorul elementului
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  Array.from(colectie).map(li => li.textContent)
);
