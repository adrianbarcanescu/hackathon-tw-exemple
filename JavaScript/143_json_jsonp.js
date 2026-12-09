// 143 - JSONP: JSONP (JSON with Padding) ocolea restrictiile intre domenii: un tag <script> incarca un fisier care apeleaza o functie a paginii cu datele ca argument. Astazi se foloseste CORS + fetch. Aici scriptul este creat dintr-un Blob, imitand raspunsul serverului.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// afiseaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afiseaza(date) {
  // functia "callback" apelata de script
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .name = numele
  // .age = proprietate a obiectului
  afiseazaRezultat("JSONP a primit:", date.name, "|", date.age);
}
// cereJSONP = numele functiei/metodei definite aici; in paranteze sunt parametrii
function cereJSONP() {
  // const = declara o constanta (nu poate fi reatribuita)
  const raspunsServer = 'afiseaza({"name":"John","age":30});'; // ce ar trimite serverul
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .createElement(tag) = creeaza un element HTML nou
  const s = document.createElement("script");
  // .src = adresa resursei
  // URL = obiect pentru lucrul cu adrese web
  // .createObjectURL(blob) = adresa temporara pentru un Blob
  // ATENTIE (D-03): .createObjectURL nu apare in documentatia incarcata; se cere documentatia
  // aferenta
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Blob = bloc de date (fisier in memorie)
  // ATENTIE (D-03): Blob nu apare in documentatia incarcata; se cere documentatia aferenta
  s.src = URL.createObjectURL(new Blob([raspunsServer], { type: "text/javascript" }));
  // .body = elementul <body>
  // .appendChild(nod) = adauga nodul ca ultim copil
  document.body.appendChild(s); // incarcarea scriptului executa callback-ul
}
