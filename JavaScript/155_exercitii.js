// 155 - Exercitii JavaScript: Exercitii interactive: completeaza codul lipsa, apoi verifica raspunsul. Verificarea compara textul introdus cu solutia (ignorand spatiile).

// const = declara o constanta (nu poate fi reatribuita)
const exercitii = [
  { cerinta: 'Afișează "Salut" în consolă:  ____.log("Salut");', solutie: "console" },
  { cerinta: "Declară o constantă:  ____ x = 5;", solutie: "const" },
  {
    cerinta: 'Selectează elementul cu id "demo":  document.____("demo")',
    solutie: "getElementById"
  },
  { cerinta: "Lungimea tabloului a:  a.____", solutie: "length" }
];
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const zona = document.getElementById("ex");
// .forEach(f) = apeleaza f pentru fiecare element
// => = functie sageata (arrow function): (parametri) => corpul functiei
exercitii.forEach((ex, i) => {
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // .innerHTML = continutul HTML din interiorul elementului
  // .cerinta = proprietate/metoda definita in acest exemplu
  // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
  zona.innerHTML += `<p><code>${ex.cerinta}</code><br><input id="r${i}"> <button onclick="verifica(${i})">Verifică</button> <span id="v${i}"></span></p>`;
});
// function = defineste o functie (bloc de cod reutilizabil)
// verifica = numele functiei/metodei definite aici; in paranteze sunt parametrii
function verifica(i) {
  // /.../ = expresie regulata (sablon de cautare in text); g = toate potrivirile, i = fara
  // diferenta intre litere mari si mici
  // .value = valoarea campului / elementului
  // .replace(cauta, inlocuieste) = inlocuieste prima potrivire
  // .solutie = proprietate/metoda definita in acest exemplu
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  const corect = document.getElementById("r" + i).value.replace(/\s/g, "") === exercitii[i].solutie;
  const v = document.getElementById("v" + i);
  // .textContent = textul din interiorul elementului
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  v.textContent = corect ? "✔ Corect" : "✘ Mai încearcă";
  // .style = stilurile CSS inline ale elementului
  // .color = culoarea textului
  v.style.color = corect ? "green" : "crimson";
}
