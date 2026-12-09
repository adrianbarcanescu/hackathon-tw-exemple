// 126 - Exemplu AJAX cu XML: Citirea unui fisier XML prin AJAX si afisarea lui intr-un tabel: responseXML -> getElementsByTagName -> construire randuri HTML.

// function = defineste o functie (bloc de cod reutilizabil)
// incarcaCatalog = numele functiei/metodei definite aici; in paranteze sunt parametrii
function incarcaCatalog() {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhr = new XMLHttpRequest();
  // .onload = functia rulata cand incarcarea s-a terminat
  xhr.onload = function () {
    // this = obiectul curent (cel care apeleaza codul)
    // .responseXML = raspunsul serverului, ca document XML
    // .getElementsByTagName(tag) = toate elementele cu acel tag
    const cduri = this.responseXML.getElementsByTagName("CD");
    // let = declara o variabila vizibila doar in blocul { } curent
    let rand = "<tr><th>Artist</th><th>Titlu</th></tr>";
    // for = bucla care repeta un bloc de cod
    // of = parcurge valorile unui obiect iterabil in for...of
    for (const cd of cduri) {
      // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
      // .textContent = textul din interiorul elementului
      // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
      rand += `<tr><td>${cd.getElementsByTagName("ARTIST")[0].textContent}</td><td>${cd.getElementsByTagName("TITLE")[0].textContent}</td></tr>`;
    }
    // document = obiectul care reprezinta pagina HTML (DOM)
    // .getElementById(id) = cauta elementul cu id-ul dat
    // .innerHTML = continutul HTML din interiorul elementului
    document.getElementById("tabel").innerHTML = rand;
  };
  // .onerror = functia rulata la eroare
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  xhr.onerror = () =>
    (document.getElementById("tabel").innerHTML =
      "<tr><td>Eroare – deschide pagina printr-un server local.</td></tr>");
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  xhr.open("GET", "../assets/cd_catalog.xml");
  // .send(date) = trimite cererea
  xhr.send();
}
