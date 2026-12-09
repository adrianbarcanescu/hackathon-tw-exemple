// 076 - Atribute pentru evenimente: Atributele de eveniment (on...) ruleaza JavaScript cand se intampla ceva: fereastra (onload), formular (onchange, onfocus, onblur), tastatura (onkeyup), mouse (onclick, onmouseover).

// function = defineste o functie (bloc de cod reutilizabil)
// log = numele functiei/metodei definite aici; in paranteze sunt parametrii
function log(text) {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .createElement(tag) = creeaza un element HTML nou
  const li = document.createElement("li");
  // .textContent = textul din interiorul elementului
  li.textContent = text;
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .insertBefore(nou, existent) = insereaza inaintea nodului existent
  // .firstChild = primul nod copil
  document.getElementById("jurnal").insertBefore(li, document.getElementById("jurnal").firstChild);
}
// onload pe fereastra: pagina s-a incarcat complet
// window = obiectul fereastra browserului (obiectul global)
// .onload = functia rulata cand incarcarea s-a terminat
// log(...) = apeleaza functia log, definita in acest exemplu
// => = functie sageata (arrow function): (parametri) => corpul functiei
window.onload = () => log("onload: pagina s-a încărcat");
