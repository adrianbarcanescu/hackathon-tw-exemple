// 123 - Obiectul XMLHttpRequest: XMLHttpRequest: new XMLHttpRequest() -> onload (raspuns primit) -> open(metoda, url) -> send(). Proprietati: readyState, status, statusText, responseText; metoda: abort().

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// incarca = numele functiei/metodei definite aici; in paranteze sunt parametrii
function incarca() {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhr = new XMLHttpRequest();
  // .onreadystatechange = functia rulata cand se schimba readyState
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .readyState = starea cererii (4 = terminata)
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  xhr.onreadystatechange = () => afiseazaRezultat("readyState:", xhr.readyState); // 1..4
  // .onload = functia rulata cand incarcarea s-a terminat
  xhr.onload = () => {
    // .status = codul de stare HTTP (200 = OK)
    // .statusText = textul starii HTTP
    afiseazaRezultat("status:", xhr.status, xhr.statusText);
    // .responseText = raspunsul serverului, ca text
    // .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
    afiseazaRezultat("primele 80 de caractere:", xhr.responseText.slice(0, 80));
  };
  // .onerror = functia rulata la eroare
  xhr.onerror = () =>
    afiseazaRezultat(
      "Eroare de rețea. Deschide pagina printr-un server local (ex. python -m http.server)."
    );
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  xhr.open("GET", "../assets/ajax_info.txt");
  // .send(date) = trimite cererea
  xhr.send();
}
