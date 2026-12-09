// 120 - API Fetch: fetch(url) face o cerere HTTP si intoarce un Promise cu raspunsul; response.json()/text() citeste corpul. Fisierele locale se pot citi doar cand pagina este servita de un server (http://).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// async = functia lucreaza asincron si intoarce un Promise
// function = defineste o functie (bloc de cod reutilizabil)
// incarca = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function incarca() {
  // try = bloc de cod testat pentru erori
  try {
    // const = declara o constanta (nu poate fi reatribuita)
    // await = asteapta rezultatul unui Promise
    // fetch(url) = trimite o cerere HTTP si intoarce un Promise cu raspunsul
    const raspuns = await fetch("../assets/json_demo.txt");
    // if = executa blocul doar daca conditia este adevarata
    // .ok = true daca raspunsul HTTP are succes (200-299)
    // throw = arunca (genereaza) o eroare proprie
    // new = creeaza un obiect nou cu ajutorul unui constructor
    // Error = obiect eroare (are name si message)
    // .status = codul de stare HTTP (200 = OK)
    if (!raspuns.ok) throw new Error("HTTP " + raspuns.status);
    // .json() = citeste corpul raspunsului ca JSON
    const date = await raspuns.json();
    // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
    // fisierului)
    // .name = numele
    // .age = proprietate a obiectului
    afiseazaRezultat("Nume:", date.name, "| Vârstă:", date.age);
    // .pets = proprietate a obiectului
    // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
    // .join(separator) = uneste elementele tabloului intr-un text
    // => = functie sageata (arrow function): (parametri) => corpul functiei
    afiseazaRezultat("Animale:", date.pets.map(p => p.name).join(", "));
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (e) {
    // .message = mesajul erorii
    afiseazaRezultat("Cererea a eșuat:", e.message);
    afiseazaRezultat(SERVER);
  }
}
const SERVER =
  "Deschide pagina printr-un server local (ex. Live Server din VS Code sau: python -m http.server).";
// incarca(...) = apeleaza functia incarca, definita in acest exemplu
incarca();
