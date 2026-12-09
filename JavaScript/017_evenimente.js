// 017 - Evenimente JavaScript: Evenimentele sunt lucruri care se intampla in pagina (clic, incarcare, tastare, mouse). JavaScript reactioneaza prin atribute on... sau addEventListener.

// function = defineste o functie (bloc de cod reutilizabil)
// afiseazaData = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afiseazaData() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .innerHTML = continutul HTML din interiorul elementului
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  // .toString() = transforma valoarea in text
  document.getElementById("demo").innerHTML = new Date().toString();
}
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
// => = functie sageata (arrow function): (parametri) => corpul functiei
document.getElementById("camp").addEventListener("input", e => {
  // .textContent = textul din interiorul elementului
  // .target = elementul pe care s-a produs evenimentul
  // .value = valoarea campului / elementului
  document.getElementById("ecou").textContent = e.target.value; // evenimentul input
});
