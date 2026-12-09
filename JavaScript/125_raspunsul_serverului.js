// 125 - Raspunsul serverului: Raspunsul serverului: responseText (text), responseXML (document XML), getAllResponseHeaders() si getResponseHeader(nume) pentru antete.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// cere = numele functiei/metodei definite aici; in paranteze sunt parametrii
function cere() {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhr = new XMLHttpRequest();
  // .onload = functia rulata cand incarcarea s-a terminat
  xhr.onload = function () {
    // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
    // fisierului)
    // this = obiectul curent (cel care apeleaza codul)
    // .getResponseHeader(nume) = un antet al raspunsului
    afiseazaRezultat("Content-Type:", this.getResponseHeader("Content-Type"));
    // .getAllResponseHeaders() = toate antetele raspunsului
    afiseazaRezultat("Toate antetele:\n" + this.getAllResponseHeaders());
    // .responseXML = raspunsul serverului, ca document XML
    // .getElementsByTagName(tag) = toate elementele cu acel tag
    // null = valoare goala, setata intentionat
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    const titluri = this.responseXML ? this.responseXML.getElementsByTagName("TITLE") : null;
    // if = executa blocul doar daca conditia este adevarata
    if (titluri)
      afiseazaRezultat(
        "Primele titluri din XML:",
        // .titluri = proprietate/metoda definita in acest exemplu
        // .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
        // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
        // .textContent = textul din interiorul elementului
        // => = functie sageata (arrow function): (parametri) => corpul functiei
        // ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele
        // intr-un tablou
        [...titluri].slice(0, 3).map(t => t.textContent)
      );
  };
  // .onerror = functia rulata la eroare
  xhr.onerror = () =>
    afiseazaRezultat(
      "Eroare – deschide pagina printr-un server local (ex. python -m http.server)."
    );
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  xhr.open("GET", "../assets/cd_catalog.xml");
  // .send(date) = trimite cererea
  xhr.send();
}
