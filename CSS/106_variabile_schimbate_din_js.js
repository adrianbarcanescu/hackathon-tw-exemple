// 106 - Schimbarea variabilelor din JavaScript: JavaScript poate citi variabilele cu getComputedStyle(...).getPropertyValue("--x") si le poate modifica cu style.setProperty("--x", valoare).

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .documentElement = elementul <html>
const radacina = document.documentElement;
// function = defineste o functie (bloc de cod reutilizabil)
// afiseaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afiseaza() {
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  document.getElementById("valoare").textContent =
    // getComputedStyle(el) = stilurile CSS calculate ale elementului
    // .getPropertyValue(nume) = valoarea unei proprietati CSS
    "--culoare = " + getComputedStyle(radacina).getPropertyValue("--culoare");
}
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
// => = functie sageata (arrow function): (parametri) => corpul functiei
document.getElementById("c").addEventListener("input", e => {
  // .style = stilurile CSS inline ale elementului
  // .setProperty(nume, valoare) = seteaza o proprietate CSS (si variabile --nume)
  // .target = elementul pe care s-a produs evenimentul
  // .value = valoarea campului / elementului
  radacina.style.setProperty("--culoare", e.target.value); // schimba variabila
  // afiseaza(...) = apeleaza functia afiseaza, definita in acest exemplu
  afiseaza();
});
afiseaza();
