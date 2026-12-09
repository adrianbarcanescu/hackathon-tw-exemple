// 037 - Instructiunea if else: if (conditie) { ... } else if (alta conditie) { ... } else { ... } executa blocul corespunzator primei conditii adevarate.

// function = defineste o functie (bloc de cod reutilizabil)
// salut = numele functiei/metodei definite aici; in paranteze sunt parametrii
function salut() {
  // const = declara o constanta (nu poate fi reatribuita)
  // Number(x) = converteste x in numar
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  const ora = Number(document.getElementById("ora").value);
  // let = declara o variabila vizibila doar in blocul { } curent
  let mesaj;
  // if = executa blocul doar daca conditia este adevarata
  if (ora < 10) {
    mesaj = "Bună dimineața";
  // else = blocul executat cand conditia din if este falsa
  } else if (ora < 18) {
    mesaj = "Bună ziua";
  } else {
    mesaj = "Bună seara";
  }
  // .textContent = textul din interiorul elementului
  document.getElementById("mesaj").textContent = mesaj;
}
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
// .getHours() = ora (0-23)
document.getElementById("ora").value = new Date().getHours();
// salut(...) = apeleaza functia salut, definita in acest exemplu
salut();
