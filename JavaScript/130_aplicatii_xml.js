// 130 - Aplicatii XML: Aplicatie XML: catalogul de CD-uri se incarca o data, apoi navighezi prin el (anterior/urmator) si afisezi detaliile CD-ului ales, fara alte cereri la server.

// let = declara o variabila vizibila doar in blocul { } curent
let cduri = [],
  i = 0;
// function = defineste o functie (bloc de cod reutilizabil)
// camp = numele functiei/metodei definite aici; in paranteze sunt parametrii
function camp(cd, tag) {
  // return = intoarce rezultatul functiei si o opreste
  // .getElementsByTagName(tag) = toate elementele cu acel tag
  // .textContent = textul din interiorul elementului
  return cd.getElementsByTagName(tag)[0].textContent;
}
// arata = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arata() {
  // const = declara o constanta (nu poate fi reatribuita)
  const cd = cduri[i];
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .innerHTML = continutul HTML din interiorul elementului
  document.getElementById("detalii").innerHTML =
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // camp(...) = apeleaza functia camp, definita in acest exemplu
    // .length = lungimea (numarul de caractere sau de elemente)
    `<b>${camp(cd, "TITLE")}</b><br>Artist: ${camp(cd, "ARTIST")}<br>An: ${camp(cd, "YEAR")}<br>${i + 1} / ${cduri.length}`;
}
// urmator = numele functiei/metodei definite aici; in paranteze sunt parametrii
function urmator() {
  // if = executa blocul doar daca conditia este adevarata
  if (i < cduri.length - 1) {
    // ++ / -- = creste / scade valoarea cu 1
    i++;
    // arata(...) = apeleaza functia arata, definita in acest exemplu
    arata();
  }
}
// anterior = numele functiei/metodei definite aici; in paranteze sunt parametrii
function anterior() {
  if (i > 0) {
    i--;
    arata();
  }
}
// new = creeaza un obiect nou cu ajutorul unui constructor
// XMLHttpRequest = obiect pentru cereri AJAX catre server
const xhr = new XMLHttpRequest();
// .onload = functia rulata cand incarcarea s-a terminat
xhr.onload = function () {
  // .this = proprietate a obiectului
  // .responseXML = raspunsul serverului, ca document XML
  // ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele
  // intr-un tablou
  cduri = [...this.responseXML.getElementsByTagName("CD")];
  arata();
};
// .onerror = functia rulata la eroare
// => = functie sageata (arrow function): (parametri) => corpul functiei
xhr.onerror = () =>
  (document.getElementById("detalii").textContent =
    "Eroare – deschide pagina printr-un server local.");
// .open(...) = deschide (fereastra noua / cerere HTTP)
xhr.open("GET", "../assets/cd_catalog.xml");
// .send(date) = trimite cererea
xhr.send();
