// 124 - Trimiterea cererii: open(metoda, url, async): GET (date in URL, poate fi cache-uit; se adauga ?t= pentru date proaspete) sau POST (date in corp, cu setRequestHeader pentru tipul continutului). Exemplul construieste ambele cereri.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// getCuCache = numele functiei/metodei definite aici; in paranteze sunt parametrii
function getCuCache() {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // XMLHttpRequest = obiect pentru cereri AJAX catre server
  const xhr = new XMLHttpRequest();
  // .onload = functia rulata cand incarcarea s-a terminat
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .responseText = raspunsul serverului, ca text
  // .length = lungimea (numarul de caractere sau de elemente)
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  xhr.onload = () => afiseazaRezultat("GET răspuns, lungime:", xhr.responseText.length);
  // .onerror = functia rulata la eroare
  xhr.onerror = () => afiseazaRezultat("GET eșuat – deschide pagina printr-un server local.");
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  // Date = obiect pentru lucrul cu date calendaristice si ore
  // .now() = momentul curent, in milisecunde
  xhr.open("GET", "../assets/ajax_info.txt?t=" + Date.now()); // parametru unic -> evita cache-ul
  // .send(date) = trimite cererea
  xhr.send();
}
// postDemo = numele functiei/metodei definite aici; in paranteze sunt parametrii
function postDemo() {
  const xhr = new XMLHttpRequest();
  xhr.open("POST", "demo_post.php");
  // .setRequestHeader(nume, valoare) = adauga un antet la cerere
  xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  // .status = codul de stare HTTP (200 = OK)
  xhr.onload = () => afiseazaRezultat("POST status:", xhr.status);
  xhr.onerror = () =>
    afiseazaRezultat("POST trimis spre demo_post.php: nu există server care să-l primească.");
  xhr.send("prenume=Ion&nume=Pop"); // datele merg in corpul cererii
}
