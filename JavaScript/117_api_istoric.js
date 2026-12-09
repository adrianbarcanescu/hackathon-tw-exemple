// 117 - API pentru istoric: History API: pushState(stare, titlu, url) adauga o intrare in istoric fara reincarcare, replaceState o inlocuieste, iar evenimentul popstate anunta navigarea inapoi/inainte.

// function = defineste o functie (bloc de cod reutilizabil)
// mergiLa = numele functiei/metodei definite aici; in paranteze sunt parametrii
function mergiLa(pagina) {
  // history = istoricul de navigare al tab-ului
  // .pushState(stare, titlu, url) = adauga o intrare in istoric fara reincarcare
  // ATENTIE (D-03): .pushState nu apare in documentatia incarcata; se cere documentatia aferenta
  history.pushState({ pagina }, "", "#" + pagina); // URL-ul se schimba fara reincarcare
  // afiseaza(...) = apeleaza functia afiseaza, definita in acest exemplu
  afiseaza(pagina);
}
// afiseaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afiseaza(pagina) {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  // || = SAU logic
  document.getElementById("continut").textContent = "Pagina curentă: " + (pagina || "acasă");
}
// window = obiectul fereastra browserului (obiectul global)
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
// .state = starea salvata in istoric
// .pagina = proprietate/metoda definita in acest exemplu
// => = functie sageata (arrow function): (parametri) => corpul functiei
// conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
window.addEventListener("popstate", e => afiseaza(e.state ? e.state.pagina : "")); // butoanele Inapoi/Inainte
// location = adresa (URL) paginii curente
// .hash = partea de dupa # din adresa
// .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
afiseaza(location.hash.slice(1));
