// 061 - API de geolocalizare: navigator.geolocation.getCurrentPosition() cere pozitia utilizatorului (cu permisiunea lui). Primeste o functie de succes (coordonate) si una de eroare.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const poz = document.getElementById("poz");
// function = defineste o functie (bloc de cod reutilizabil)
// afla = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afla() {
  // if = executa blocul doar daca conditia este adevarata
  // navigator = informatii despre browser
  // .geolocation = API-ul de localizare
  if (!navigator.geolocation) {
    // .textContent = textul din interiorul elementului
    poz.textContent = "Geolocația nu este suportată.";
    // return = intoarce rezultatul functiei si o opreste
    return;
  }
  // .getCurrentPosition(succes, eroare) = cere pozitia curenta
  navigator.geolocation.getCurrentPosition(
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .coords = coordonatele pozitiei
    // .latitude = latitudinea
    // .longitude = longitudinea
    // => = functie sageata (arrow function): (parametri) => corpul functiei
    p => (poz.textContent = `Latitudine: ${p.coords.latitude}, Longitudine: ${p.coords.longitude}`),
    // .message = mesajul erorii
    e => (poz.textContent = "Eroare: " + e.message) // ex. permisiune refuzata
  );
}
