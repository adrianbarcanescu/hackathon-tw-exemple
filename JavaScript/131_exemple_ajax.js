// 131 - Exemple AJAX: Colectie de exemple AJAX: text simplu, antete, un singur antet, XML si eroare tratata pentru un fisier inexistent.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// cerere = numele functiei/metodei definite aici; in paranteze sunt parametrii
function cerere(url, cand) {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhr = new XMLHttpRequest();
  // .onload = functia rulata cand incarcarea s-a terminat
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  xhr.onload = () => cand(xhr);
  // .onerror = functia rulata la eroare
  xhr.onerror = () =>
    // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
    // fisierului)
    afiseazaRezultat("Eroare de rețea pentru", url, "– deschide pagina printr-un server local.");
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  xhr.open("GET", url);
  // .send(date) = trimite cererea
  xhr.send();
}
const ex = {
  text: () =>
    // cerere(...) = apeleaza functia cerere, definita in acest exemplu
    cerere("../assets/ajax_info.txt", x =>
      // .responseText = raspunsul serverului, ca text
      // .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
      afiseazaRezultat("Text:", x.responseText.slice(0, 60) + "...")
    ),
  antete: () =>
    cerere("../assets/ajax_info.txt", x =>
      // .getAllResponseHeaders() = toate antetele raspunsului
      afiseazaRezultat("Antete:\n" + x.getAllResponseHeaders())
    ),
  unAntet: () =>
    cerere("../assets/ajax_info.txt", x =>
      // .getResponseHeader(nume) = un antet al raspunsului
      afiseazaRezultat("Last-Modified:", x.getResponseHeader("Last-Modified"))
    ),
  xml: () =>
    cerere("../assets/cd_catalog.xml", x =>
      // .responseXML = raspunsul serverului, ca document XML
      // .getElementsByTagName(tag) = toate elementele cu acel tag
      // .length = lungimea (numarul de caractere sau de elemente)
      afiseazaRezultat("Număr CD-uri:", x.responseXML.getElementsByTagName("CD").length)
    ),
  lipsa: () =>
    cerere("../assets/nu_exista.txt", x =>
      // .status = codul de stare HTTP (200 = OK)
      // .statusText = textul starii HTTP
      afiseazaRezultat("Status pentru fișier inexistent:", x.status, x.statusText)
    )
};
