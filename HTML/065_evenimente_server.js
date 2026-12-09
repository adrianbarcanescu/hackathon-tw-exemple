// 065 - Evenimente trimise de server (SSE): Server-Sent Events: serverul trimite automat actualizari catre pagina (intr-o singura directie). new EventSource(url) deschide conexiunea; onmessage primeste datele. Are nevoie de un server care trimite "Content-Type: text/event-stream"; fara server se afiseaza eroarea.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const r = document.getElementById("rezultat");
// if = executa blocul doar daca conditia este adevarata
// typeof = intoarce tipul unei valori, ca text
// !== = diferit strict (valoare sau tip diferit)
if (typeof EventSource !== "undefined") {
  // new = creeaza un obiect nou cu ajutorul unui constructor
  const sursa = new EventSource("demo_sse.php");
  // .onmessage = functia rulata la primirea unui mesaj
  // .innerHTML = continutul HTML din interiorul elementului
  // .data = datele primite
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
  sursa.onmessage = e => (r.innerHTML += e.data + "<br>"); // un mesaj nou de la server
  // .onerror = functia rulata la eroare
  sursa.onerror = () => {
    // .textContent = textul din interiorul elementului
    r.textContent = "Nu există server SSE (deschide pagina de pe un server cu demo_sse.php).";
    // .close() = inchide fereastra
    sursa.close();
  };
// else = blocul executat cand conditia din if este falsa
} else {
  r.textContent = "Browserul nu suportă Server-Sent Events.";
}
