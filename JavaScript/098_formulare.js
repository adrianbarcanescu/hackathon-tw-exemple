// 098 - Formulare si validare: Validarea formularelor cu JavaScript: citim valoarea campului la submit si oprim trimiterea (return false / preventDefault) daca datele sunt gresite.

// function = defineste o functie (bloc de cod reutilizabil)
// valideaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function valideaza(e) {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .forms = colectia formularelor din pagina
  // .value = valoarea campului / elementului
  const x = document.forms["formular"]["nume"].value;
  // Number(x) = converteste x in numar
  const varsta = Number(document.forms["formular"]["varsta"].value);
  // .getElementById(id) = cauta elementul cu id-ul dat
  const msg = document.getElementById("msg");
  // .preventDefault() = opreste actiunea implicita a evenimentului
  e.preventDefault(); // nu trimitem efectiv formularul
  // if = executa blocul doar daca conditia este adevarata
  // .trim() = elimina spatiile de la inceput si sfarsit
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  if (x.trim() === "") {
    // .textContent = textul din interiorul elementului
    msg.textContent = "Numele este obligatoriu";
    // return = intoarce rezultatul functiei si o opreste
    return;
  }
  // isNaN(x) = verifica daca x nu este un numar
  // || = SAU logic
  if (isNaN(varsta) || varsta < 1 || varsta > 120) {
    msg.textContent = "Vârsta trebuie să fie între 1 și 120";
    return;
  }
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  msg.textContent = `Date valide: ${x}, ${varsta} ani`;
}
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
document.forms["formular"].addEventListener("submit", valideaza);
