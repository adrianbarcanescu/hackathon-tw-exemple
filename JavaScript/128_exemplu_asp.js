// 128 - Exemplu AJAX cu ASP: Acelasi exemplu de sugestii, cu un server ASP (gethint.asp). Clientul JavaScript este identic: doar adresa cererii difera. Aici cererea catre gethint.asp esueaza fara server, deci se foloseste o lista locala.

// const = declara o constanta (nu poate fi reatribuita)
const lista = ["Alexandru", "Bogdan", "Ciprian", "Daniela", "Emil", "Ioana", "Laura", "Mihai"];
// function = defineste o functie (bloc de cod reutilizabil)
// arataSugestii = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arataSugestii(q) {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const s = document.getElementById("sugestii");
  // if = executa blocul doar daca conditia este adevarata
  if (!q) {
    // .textContent = textul din interiorul elementului
    s.textContent = "";
    // return = intoarce rezultatul functiei si o opreste
    return;
  }
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhr = new XMLHttpRequest();
  // .onload = functia rulata cand incarcarea s-a terminat
  xhr.onload = function () {
    // this = obiectul curent (cel care apeleaza codul)
    // .responseText = raspunsul serverului, ca text
    s.textContent = this.responseText;
  }; // raspunsul serverului ASP
  // .onerror = functia rulata la eroare
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  xhr.onerror = () => {
    // fara server: raspuns local
    s.textContent =
      // .filter(f) = tablou nou doar cu elementele pentru care f intoarce true
      // .toLowerCase() = transforma textul in litere mici
      // .startsWith(x) = true daca textul incepe cu x
      // .join(separator) = uneste elementele tabloului intr-un text
      // || = SAU logic
      lista.filter(n => n.toLowerCase().startsWith(q.toLowerCase())).join(", ") || "nicio sugestie";
  };
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  // encodeURIComponent(text) = codifica textul pentru a fi pus intr-un URL
  xhr.open("GET", "gethint.asp?q=" + encodeURIComponent(q));
  // .send(date) = trimite cererea
  xhr.send();
}
