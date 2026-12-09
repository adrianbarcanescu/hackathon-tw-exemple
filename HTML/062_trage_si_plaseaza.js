// 062 - Trage si plaseaza (drag and drop): draggable="true" face un element tragabil. Evenimente: dragstart (salveaza datele), dragover (preventDefault permite plasarea), drop (preia datele si muta elementul).

// function = defineste o functie (bloc de cod reutilizabil)
// trage = numele functiei/metodei definite aici; in paranteze sunt parametrii
function trage(ev) {
  // .dataTransfer = datele transferate la tragere
  // .setData(tip, date) = salveaza datele tragerii
  // .target = elementul pe care s-a produs evenimentul
  // .id = identificatorul elementului
  ev.dataTransfer.setData("text", ev.target.id); // salveaza id-ul elementului tras
}
// plaseaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function plaseaza(ev) {
  // .preventDefault() = opreste actiunea implicita a evenimentului
  ev.preventDefault();
  // const = declara o constanta (nu poate fi reatribuita)
  // .getData(tip) = citeste datele tragerii
  const id = ev.dataTransfer.getData("text");
  // .appendChild(nod) = adauga nodul ca ultim copil
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  ev.target.appendChild(document.getElementById(id)); // muta elementul
}
