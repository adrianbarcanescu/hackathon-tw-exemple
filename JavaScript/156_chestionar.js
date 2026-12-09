// 156 - Chestionar JavaScript: Un test-grila: intrebari cu variante, punctaj calculat la final si afisarea raspunsurilor corecte.

// const = declara o constanta (nu poate fi reatribuita)
const intrebari = [
  { q: "Ce tip întoarce typeof null?", v: ["null", "object", "undefined"], c: 1 },
  { q: "Care metodă adaugă la finalul unui tablou?", v: ["push()", "shift()", "pop()"], c: 0 },
  { q: "Ce afișează 2 + '2'?", v: ["4", "22", "NaN"], c: 1 },
  { q: "Ce cuvânt declară o variabilă cu domeniu de bloc?", v: ["var", "let", "function"], c: 1 }
];
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const form = document.getElementById("quiz");
// .innerHTML = continutul HTML din interiorul elementului
form.innerHTML =
  intrebari
    // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
    .map(
      // => = functie sageata (arrow function): (parametri) => corpul functiei
      (it, i) =>
        // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
        // .q = proprietate/metoda definita in acest exemplu
        `<fieldset><legend>${i + 1}. ${it.q}</legend>` +
        // .v = proprietate/metoda definita in acest exemplu
        it.v
          .map((v, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${v}</label><br>`)
          // .join(separator) = uneste elementele tabloului intr-un text
          .join("") +
        "</fieldset>"
    )
    .join("") + "<button>Trimite</button>";
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
form.addEventListener("submit", e => {
  // .preventDefault() = opreste actiunea implicita a evenimentului
  e.preventDefault();
  // let = declara o variabila vizibila doar in blocul { } curent
  let scor = 0;
  // .forEach(f) = apeleaza f pentru fiecare element
  intrebari.forEach((it, i) => {
    // .value = valoarea campului / elementului
    const ales = form["q" + i].value;
    // Number(x) = converteste x in numar
    // .c = proprietate/metoda definita in acest exemplu
    // === = egalitate stricta (aceeasi valoare si acelasi tip)
    // !== = diferit strict (valoare sau tip diferit)
    // && = SI logic
    const ok = Number(ales) === it.c && ales !== "";
    // if = executa blocul doar daca conditia este adevarata
    // ++ / -- = creste / scade valoarea cu 1
    if (ok) scor++;
    // .querySelectorAll(selector) = toate elementele care se potrivesc selectorului CSS
    // .style = stilurile CSS inline ale elementului
    // .border = proprietate/metoda definita in acest exemplu
    form.querySelectorAll("fieldset")[i].style.border = ok
      ? "2px solid green"
      : "2px solid crimson";
  });
  // .textContent = textul din interiorul elementului
  // .length = lungimea (numarul de caractere sau de elemente)
  document.getElementById("scor").textContent = `Scor: ${scor} / ${intrebari.length}`;
});
