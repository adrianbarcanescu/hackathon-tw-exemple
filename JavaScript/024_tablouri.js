// 024 - Tablouri (arrays): Un tablou (array) pastreaza mai multe valori intr-o singura variabila; indexul incepe de la 0. length = numarul de elemente; push adauga la final.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const masini = ["Saab", "Volvo", "BMW"];
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("Primul:", masini[0], "| Ultimul:", masini[masini.length - 1]);
masini[0] = "Opel"; // modificare
// .push(x) = adauga x la sfarsitul tabloului
masini.push("Audi"); // adaugare
afiseazaRezultat(masini, "lungime:", masini.length);
// Array = constructorul tablourilor
// .isArray(x) = true daca x este tablou
afiseazaRezultat("Array.isArray:", Array.isArray(masini));

// Parcurgere si afisare ca lista HTML
// let = declara o variabila vizibila doar in blocul { } curent
let html = "<ul>";
// for = bucla care repeta un bloc de cod
// ++ / -- = creste / scade valoarea cu 1
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
for (let i = 0; i < masini.length; i++) html += "<li>" + masini[i] + "</li>";
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("lista").innerHTML = html + "</ul>";
