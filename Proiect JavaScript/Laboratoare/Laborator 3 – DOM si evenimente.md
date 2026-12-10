# Laborator 3 – DOM și evenimente

**Tehnologii web** · durată: \~2 ore · nivel: începători

## 1. Mediu de lucru

Se creează un folder `lab3` cu fișierele `index.html` și `script.js`. Pagina de mai jos conține toate elementele folosite în exemplele din laborator. Scriptul este încărcat **la sfârșitul** lui `body`, pentru ca elementele să existe deja când rulează codul.

```html
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <title>Laborator 3</title>
  <style>
    .highlight { background-color: yellow; }
    .important { color: crimson; }
    #box { padding: 20px; border: 1px solid black; }
  </style>
</head>
<body>
  <h1 id="titlu">Bun venit!</h1>
  <p class="paragraf">Primul paragraf</p>
  <p class="paragraf">Al doilea paragraf</p>

  <button id="btnText">Schimbă textul</button>
  <button id="btnCuloare">Schimbă culoarea</button>
  <a id="siteLink" href="https://example.com" target="_blank">Link</a>

  <input type="text" id="campText" placeholder="Scrie ceva...">
  <p id="afisare"></p>

  <div id="box">Treceti cu mouse-ul peste mine</div>

  <form id="formular">
    <input type="text" id="nume" placeholder="Nume">
    <button type="submit">Trimite</button>
  </form>

  <script src="script.js"></script>
</body>
</html>
```

**Verificare:** Open with Live Server, apoi `F12` → tab-ul **Console**. Pagina trebuie să se afișeze făr erori în consolă.

---

## 2. Ce este DOM-ul

**DOM** (Document Object Model) este structura ierarhică pe care o creează browserul pornind de la HTML. Fiecare tag devine un **nod** într-un arbore, iar prin JavaScript putem citi și modifica acest arbore, deci putem schimba pagina fără să o reîncărcăm.

```text
document
 └─ html
     ├─ head
     │   └─ title
     └─ body
         ├─ h1#titlu
         ├─ p.paragraf
         ├─ button#btnText
         └─ ...
```

Punctul de intrare este obiectul `document`.

---

## 3. Selectarea elementelor

Pentru a modifica un element, trebuie mai întâi să îl selectăm.

| Metodă | Selectează | Întoarce |
| --- | --- | --- |
| `getElementById("id")` | după `id` (fără `#`) | un element sau `null` |
| `querySelector("selector")` | primul element care respectă selectorul CSS | un element sau `null` |
| `querySelectorAll("selector")` | toate elementele care respectă selectorul | `NodeList` (are `forEach`) |
| `getElementsByClassName("clasa")`, `getElementsByTagName("tag")` | după clasă / tag | `HTMLCollection` (fără `forEach`) |

```javascript
const titlu = document.getElementById("titlu");
const primulParagraf = document.querySelector(".paragraf");
const toateParagrafele = document.querySelectorAll(".paragraf");

console.log(titlu.textContent);        // "Bun venit!"
console.log(toateParagrafele.length);  // 2

toateParagrafele.forEach(p => console.log(p.textContent));
```

În practic se folosesc mai ales `getElementById`, `querySelector` și `querySelectorAll`. Selectorii sunt cei din CSS: `"#titlu"`, `".paragraf"`, `"button"`, `"p.paragraf"`.

---

## 4. Modificarea elementelor

**Text și HTML:**

```javascript
titlu.textContent = "Salut, JavaScript!";
titlu.innerHTML = "<em>Text italic</em>";
```

`textContent` pune doar text. `innerHTML` interpretează și tag-urile HTML: pentru text introdus de utilizator se folosește **doar** `textContent`.

**Stiluri.** Proprietățile CSS se scriu în `camelCase` (`font-weight` → `fontWeight`).

```javascript
titlu.style.color = "blue";
titlu.style.fontWeight = "bold";
```

**Clase.** Este varianta preferată pentru schimbarea aspectului: stilul rămâne în CSS, iar JavaScript doar adaugă sau elimină clase.

```javascript
titlu.classList.add("important");
titlu.classList.remove("important");
titlu.classList.toggle("highlight");   // adaugă dacă lipsește, elimină dacă există
console.log(titlu.classList.contains("highlight"));  // true
```

**Atribute:**

```javascript
const link = document.getElementById("siteLink");

link.setAttribute("href", "https://www.example.com");
console.log(link.getAttribute("href"));  // "https://www.example.com"
link.removeAttribute("target");
```

---

## 5. Crearea și ștergerea elementelor

Elementele pot fi create din JavaScript și adăugate în pagină.

```javascript
const lista = document.createElement("ul");

const item = document.createElement("li");
item.textContent = "Primul element";

lista.append(item);           // se adaugă în listă
document.body.append(lista);  // lista se adaugă în pagină

item.remove();                // elementul dispare din pagină
```

Un element creat cu `createElement` nu apare în pagină până nu este adăugat cu `append`.

---

## 6. Evenimente

Un **eveniment** este o acțiune care are loc în pagină: un click, o tastă apăsată, trimiterea unui formular, încărcarea paginii. Ele sunt generate de utilizator sau de browser. Se ascultă cu `addEventListener(tip, handler)`, unde **handler** este funcția care se execută la apariția evenimentului.

```javascript
const btnText = document.getElementById("btnText");

btnText.addEventListener("click", () => {
  titlu.textContent = "Textul a fost modificat!";
});
```

Handlerul poate fi și o funcție cu nume. Se transmite **referința** la funcție, fără paranteze:

```javascript
function schimbaCuloarea() {
  titlu.classList.toggle("highlight");
}

const btnCuloare = document.getElementById("btnCuloare");
btnCuloare.addEventListener("click", schimbaCuloarea);   // corect
// btnCuloare.addEventListener("click", schimbaCuloarea());  // greșit: se apelează imediat
```

**Obiectul `event`.** Handlerul primește un obiect cu informații despre eveniment: `event.target` (elementul pe care a avut loc) și, la tastatură, `event.key`.

```javascript
// input: se declanșează la fiecare modificare a textului
const campText = document.getElementById("campText");
const afisare = document.getElementById("afisare");

campText.addEventListener("input", (event) => {
  afisare.textContent = `Ai introdus: ${event.target.value}`;
});

// mouseover / mouseout
const box = document.getElementById("box");

box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "lightgreen";
});
box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "";
});

// keydown: pe tot documentul
document.addEventListener("keydown", (event) => {
  console.log(`Tasta apăsată: ${event.key}`);
});

// submit: se oprește comportamentul implicit (reîncărcarea paginii)
const formular = document.getElementById("formular");

formular.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Formularul a fost trimis!");
});
```


## 8. Exemplu complet: contor

Se combină DOM-ul, evenimentele și funcțiile din laboratorul 2. Se adaugă în `body`:

```html
<h2>Contor: <span id="valoare">0</span></h2>
<button id="plus">+1</button>
<button id="minus">-1</button>
<button id="reset">Reset</button>
```

CSS (în `style`):

```css
.negativ { color: red; }
```

JavaScript:

```javascript
const valoare = document.getElementById("valoare");
let contor = 0;

function actualizeaza() {
  valoare.textContent = contor;
  valoare.classList.toggle("negativ", contor < 0);
}

document.getElementById("plus").addEventListener("click", () => {
  contor++;
  actualizeaza();
});

document.getElementById("minus").addEventListener("click", () => {
  contor--;
  actualizeaza();
});

document.getElementById("reset").addEventListener("click", () => {
  contor = 0;
  actualizeaza();
});
```

---

## 9. Greșeli frecvente

| Greșeală | Exemplu | Mesaj / simptom |
| --- | --- | --- |
| Script înainte de elemente | `<script>` în `head`, fără `defer` | `TypeError: Cannot read properties of null` |
| `#` la `getElementById` | `getElementById("#titlu")` | întoarce `null` |
| `querySelectorAll` ca un singur element | `querySelectorAll(".btn").addEventListener(...)` | `addEventListener is not a function` |
| Handler apelat, nu transmis | `addEventListener("click", salut())` | funcția se execută la încărcare, nu la click |
| Proprietăți CSS cu cratimă | `titlu.style.font-weight` | nu are efect; corect: `fontWeight` |
| `innerHTML` cu text de la utilizator | `el.innerHTML = input.value` | risc de injectare de cod; se folosește `textContent` |
| Lipsă `preventDefault` | handler pe `submit` fără `event.preventDefault()` | pagina se reîncărcă la trimitere |

Mesajul din consolă indică tipul erorii și linia (`script.js:5`).

---

## 10. Exerciții

**Nivel A**

1. La click pe un buton, textul unui `h1` se schimbă cu `textContent`.
2. La click pe un paragraf, se adaugă sau se elimină clasa `highlight` (`classList.toggle`).
3. La `input`, se afișează în timp real numărul de caractere introduse. Rezultat: `Ai scris 5 caractere`.

**Nivel B**

4. Un buton care schimbă culoarea de fundal a paginii, parcurgând ciclic un array de culori (`culori[index % culori.length]`).
5. Un formular cu nume și email. La `submit`, cu `preventDefault`: dacă un câmp este gol, se afișează în pagină un mesaj roșu, altfel `Mulțumim, Maria!`.
6. Afișarea în pagină (nu în consolă) a ultimei taste apăsate (`keydown`, `event.key`).

**Nivel C**

7. O listă de sarcini: un `input` și un buton **Adaugă** creează un `li` cu `createElement`. La click pe un `li`, acesta se bifează (clasă cu `text-decoration: line-through`).
8. *Bonus:* un buton **Șterge** pentru fiecare sarcină de la exercițiul 7 (`remove()`) și un contor `X sarcini rămase`.

---

## 11. Temă: catalogul de studenți în pagină

Se reia catalogul din laboratorul 2 (array de studenți cu `nume` și `note`), de data aceasta afișat în pagină:

- fiecare student apare într-un element creat cu `createElement`, în forma `Ana – media 8.25 – Bine` (se reutilizează `calculeazaMedia` și `mesaj`)
- un formular cu nume și note separate prin virgulă (`9, 8, 7, 10`) adaugă un student nou, cu validare (câmpuri goale, note în afara intervalului 1–10)
- la click pe un student, acesta se evidențiază cu o clasă CSS
- fiecare student are un buton **Șterge**

Indiciu: `"9, 8, 7".split(",").map(Number)` transformă textul într-un array de numere.
