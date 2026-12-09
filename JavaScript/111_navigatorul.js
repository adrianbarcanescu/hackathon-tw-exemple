// 111 - Obiectul navigator: window.navigator ofera informatii despre browser: userAgent, language, languages, onLine, cookieEnabled, platform. Informatiile pot fi modificate de utilizator; nu te baza pe ele pentru securitate.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// navigator = informatii despre browser
// .userAgent = textul de identificare al browserului
afiseazaRezultat("userAgent:", navigator.userAgent);
// .language = limba browserului
// .languages = limbile preferate ale utilizatorului
afiseazaRezultat("language:", navigator.language, "| languages:", navigator.languages);
// .onLine = true daca browserul este conectat la internet
// .cookieEnabled = true daca sunt permise cookie-uri
afiseazaRezultat("onLine:", navigator.onLine, "| cookieEnabled:", navigator.cookieEnabled);
// .platform = sistemul de operare
afiseazaRezultat("platform:", navigator.platform);
// window = obiectul fereastra browserului (obiectul global)
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
// => = functie sageata (arrow function): (parametri) => corpul functiei
window.addEventListener("online", () => afiseazaRezultat("conexiune restabilită"));
window.addEventListener("offline", () => afiseazaRezultat("conexiune pierdută"));
