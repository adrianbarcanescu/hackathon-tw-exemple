// 141 - JSON si PHP: PHP foloseste json_encode() (obiect -> JSON) si json_decode() (JSON -> obiect). Clientul JavaScript trimite parametri (ex. x={"limit":10}) si primeste un tablou JSON. Aici serverul PHP este simulat.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// demo_json_db.php (pe server):
//   $obj = json_decode($_GET["x"]);
//   $rezultat = SELECT name FROM customers LIMIT $obj->limit;
//   echo json_encode($rezultat);
// function = defineste o functie (bloc de cod reutilizabil)
// serverPHP = numele functiei/metodei definite aici; in paranteze sunt parametrii
function serverPHP(parametru) {
  // const = declara o constanta (nu poate fi reatribuita)
  // JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
  // .parse(text) = transforma textul (JSON sau data) intr-o valoare
  const obj = JSON.parse(parametru); // json_decode
  const clienti = ["Alfreds", "Ana Trujillo", "Antonio Moreno", "Around the Horn", "Berglunds"];
  // return = intoarce rezultatul functiei si o opreste
  // .stringify(obiect) = transforma obiectul in text JSON
  // .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
  // .limit = proprietate/metoda definita in acest exemplu
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  return JSON.stringify(clienti.slice(0, obj.limit).map(n => ({ name: n }))); // json_encode
}
// cere = numele functiei/metodei definite aici; in paranteze sunt parametrii
function cere() {
  // Number(x) = converteste x in numar
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  const limita = Number(document.getElementById("lim").value);
  // serverPHP(...) = apeleaza functia serverPHP, definita in acest exemplu
  const raspuns = serverPHP(JSON.stringify({ limit: limita }));
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("Răspuns JSON:", raspuns);
  // .innerHTML = continutul HTML din interiorul elementului
  document.getElementById("lista").innerHTML = JSON.parse(raspuns)
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .name = numele
    .map(c => `<li>${c.name}</li>`)
    // .join(separator) = uneste elementele tabloului intr-un text
    .join("");
}
