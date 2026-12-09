// 114 - Cookie-uri: Cookie-urile sunt mici siruri salvate de browser: document.cookie = "nume=valoare; expires=...; path=/". Citirea intoarce toate cookie-urile ca un singur sir. Pe file:// unele browsere nu le salveaza.

// function = defineste o functie (bloc de cod reutilizabil)
// seteazaCookie = numele functiei/metodei definite aici; in paranteze sunt parametrii
function seteazaCookie(nume, valoare, zile) {
  // const = declara o constanta (nu poate fi reatribuita)
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  const d = new Date();
  // .setTime(ms) = seteaza data din milisecunde
  // .getTime() = milisecunde trecute de la 1 ianuarie 1970
  d.setTime(d.getTime() + zile * 24 * 60 * 60 * 1000);
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .cookie = cookie-urile paginii, ca text
  // encodeURIComponent(text) = codifica textul pentru a fi pus intr-un URL
  // .toUTCString() = data in format UTC
  document.cookie = `${nume}=${encodeURIComponent(valoare)}; expires=${d.toUTCString()}; path=/`;
}
// citesteCookie = numele functiei/metodei definite aici; in paranteze sunt parametrii
function citesteCookie(nume) {
  // .split(separator) = imparte textul intr-un tablou
  // .find(f) = primul element pentru care f intoarce true
  // .startsWith(x) = true daca textul incepe cu x
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  const gasit = document.cookie.split("; ").find(c => c.startsWith(nume + "="));
  // return = intoarce rezultatul functiei si o opreste
  // decodeURIComponent(text) = decodifica un text dintr-un URL
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  return gasit ? decodeURIComponent(gasit.split("=")[1]) : "";
}
// salveaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function salveaza() {
  // seteazaCookie(...) = apeleaza functia seteazaCookie, definita in acest exemplu
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  seteazaCookie("utilizator", document.getElementById("nume").value, 30);
  // arata(...) = apeleaza functia arata, definita in acest exemplu
  arata();
}
// sterge = numele functiei/metodei definite aici; in paranteze sunt parametrii
function sterge() {
  document.cookie = "utilizator=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  arata();
}
// arata = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arata() {
  // citesteCookie(...) = apeleaza functia citesteCookie, definita in acest exemplu
  const u = citesteCookie("utilizator");
  // .textContent = textul din interiorul elementului
  document.getElementById("salut").textContent = u
    ? `Bine ai revenit, ${u}!`
    : "Niciun cookie salvat (sau browserul blochează cookie-urile pe file://).";
}
arata();
