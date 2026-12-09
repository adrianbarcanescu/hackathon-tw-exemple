// 122 - Introducere in AJAX: AJAX (Asynchronous JavaScript And XML) actualizeaza o parte a paginii cu date de la server, fara reincarcare. Pasi: eveniment -> cerere (XMLHttpRequest/fetch) -> raspuns -> actualizare DOM.

// function = defineste o functie (bloc de cod reutilizabil)
// incarcaDoc = numele functiei/metodei definite aici; in paranteze sunt parametrii
function incarcaDoc() {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhttp = new XMLHttpRequest();
  // .onload = functia rulata cand incarcarea s-a terminat
  xhttp.onload = function () {
    // document = obiectul care reprezinta pagina HTML (DOM)
    // .getElementById(id) = cauta elementul cu id-ul dat
    // .innerHTML = continutul HTML din interiorul elementului
    // this = obiectul curent (cel care apeleaza codul)
    // .responseText = raspunsul serverului, ca text
    document.getElementById("demo").innerHTML = this.responseText;
  };
  // .onerror = functia rulata la eroare
  // .textContent = textul din interiorul elementului
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  xhttp.onerror = () => (document.getElementById("demo").textContent = "Eroare. " + SERVER);
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  xhttp.open("GET", "../assets/ajax_info.txt");
  // .send(date) = trimite cererea
  xhttp.send();
}
const SERVER =
  "Deschide pagina printr-un server local (ex. Live Server sau: python -m http.server).";
