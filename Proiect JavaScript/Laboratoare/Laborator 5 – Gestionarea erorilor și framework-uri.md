# Laborator 5 – Gestionarea erorilor și framework-uri

**Tehnologii web** 

## 1. Mediu de lucru

Se creează un folder `lab5` cu fișierele `index.html` și `script.js`, la fel ca în laboratoarele anterioare (Live Server, Console cu `F12`).

```html
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <title>Laborator 5</title>
  <style>
    .eroare { color: crimson; }
    .succes { color: green; }
  </style>
</head>
<body>
  <h1>Gestionarea erorilor</h1>

  <form id="formular">
    <input type="text" id="nume" placeholder="Nume">
    <input type="number" id="varsta" placeholder="Vârsta">
    <button type="submit">Înregistrează</button>
  </form>
  <p id="mesaj"></p>

  <script src="script.js"></script>
</body>
</html>
```

---

## 2. Tipuri de erori

Un program poate eșua în trei feluri: **erori de sintaxă** (codul este scris greșit și nu rulează deloc), **erori la execuție** (codul pornește, dar se oprește la o instrucțiune) și **erori logice** (codul rulează, dar rezultatul este greșit). Primele două apar în consolă, cu tipul, mesajul și linia.

| Tip | Cauză | Exemplu |
| --- | --- | --- |
| `SyntaxError` | cod scris greșit | `let 1a = 5;` |
| `ReferenceError` | variabilă inexistentă | `console.log(x)` fără ca `x` să fie declarat: `x is not defined` |
| `TypeError` | operație pe un tip greșit | `null.nume`: `Cannot read properties of null` |
| `RangeError` | valoare în afara intervalului permis | `new Array(-1)`: `Invalid array length` |

O eroare neprinsă **oprește execuția** scriptului. De aceea o aplicație trebuie să prevadă ce se întâmplă când ceva nu merge: date greșite de la utilizator, un server care nu răspunde, un JSON invalid.

---

## 3. try...catch...finally

Blocul `try` conține codul care poate eșua. Dacă apare o eroare, execuția sare în `catch`, iar programul continuă. Blocul `finally` rulează **întotdeauna**, indiferent dacă a fost eroare sau nu.

```javascript
function citesteJson(text) {
  try {
    const obiect = JSON.parse(text);
    console.log("Citit:", obiect);
    return obiect;
  } catch (eroare) {
    console.error(`${eroare.name}: ${eroare.message}`);
    return null;
  } finally {
    console.log("Gata.");
  }
}

citesteJson('{"nume": "Ana"}');   // Citit: {nume: "Ana"}, apoi Gata.
citesteJson("nu este json valid");  // SyntaxError: ..., apoi Gata.
```

Obiectul primit de `catch` are proprietățile `name` (tipul erorii), `message` (descrierea) și `stack` (lista apelurilor care au dus la eroare).

**Limitări.** `try...catch` prinde doar erorile care apar **în momentul în care rulează** blocul. Nu prinde erori din cod care rulează mai târziu:

```javascript
try {
  setTimeout(() => {
    throw new Error("Prea târziu");
  }, 0);
} catch (eroare) {
  console.log("Nu se ajunge aici");   // eroarea apare în consolă, neprinsă
}
```

**Tipul erorii.** Cu `instanceof` se reacționează diferit la fiecare tip. O eroare pe care nu o recunoaștem se aruncă mai departe:

```javascript
try {
  null.nume;
} catch (eroare) {
  if (eroare instanceof TypeError) {
    console.log("Tip greșit de date");
  } else {
    throw eroare;   // nu știm să o tratăm, o transmitem mai departe
  }
}
```

---

## 4. throw și obiectul Error

Cu `throw` se generează manual o eroare, de obicei când datele primite nu sunt valide. Se aruncă un obiect `Error` (nu un simplu text), pentru că acesta păstrează mesajul și lista apelurilor.

```javascript
function imparte(a, b) {
  if (b === 0) {
    throw new Error("Împărțirea la zero nu este permisă.");
  }
  return a / b;
}

try {
  console.log(imparte(10, 2));   // 5
  console.log(imparte(10, 0));   // aruncă eroare
} catch (eroare) {
  console.error("Eroare:", eroare.message);
}
```

Există și tipuri mai specifice, create la fel: `new TypeError("...")`, `new RangeError("...")`. Unui obiect de eroare i se pot adăuga proprietăți suplimentare:

```javascript
const eroare = new Error("Date de intrare invalide.");
eroare.cod = 400;

try {
  throw eroare;
} catch (e) {
  console.log(e.name);      // "Error"
  console.log(e.message);   // "Date de intrare invalide."
  console.log(e.cod);       // 400
}
```

---

## 5. Erori în promise-uri și async/await

Pentru promise-uri, erorile se prind cu `.catch(...)`. Metoda `.finally(...)` rulează la final, în ambele cazuri.

```javascript
const promisiune = new Promise((resolve, reject) => {
  reject(new Error("Promisiunea a eșuat."));
});

promisiune
  .then(raspuns => console.log(raspuns))
  .catch(eroare => console.error("Eroare în promisiune:", eroare.message))
  .finally(() => console.log("Terminat"));
```

În funcțiile `async`, se folosește `try...catch`. Aici se leagă totul de laboratorul 4: `fetch` **nu** aruncă eroare pentru un răspuns `404` sau `500`, așa că `response.ok` se verifică manual și eroarea se aruncă din cod.

```javascript
async function preiaUtilizator(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (eroare) {
    console.error("A apărut o eroare:", eroare.message);
    return null;
  }
}

preiaUtilizator(2);       // obiectul utilizatorului
preiaUtilizator(99999);   // Eroare HTTP: 404
```

Cu `return await` în interiorul lui `try`, erorile de la citirea JSON-ului sunt prinse și ele de acest `catch`.

---

## 6. Framework-uri și biblioteci populare

Când o aplicație crește, scrierea ei cu `getElementById` și `createElement` devine greu de ținut sub control. **Bibliotecile** și **framework-urile** oferă un mod organizat de a construi interfața. Toate se bazează pe ce am învățat: JavaScript, DOM, evenimente și `fetch`.

| Nume | Tip | Creat de | Limbaj | Ideea principală |
| --- | --- | --- | --- | --- |
| React | bibliotecă pentru interfețe | Meta (fost Facebook) | JavaScript + JSX | interfața este alcătuită din componente |
| Angular | framework complet | Google | TypeScript | module, componente, totul inclus |
| Vue.js | framework progresiv | Evan You și comunitatea | JavaScript + fișiere `.vue` | componente cu șabloane, ușor de adoptat |
| jQuery | bibliotecă pentru DOM | John Resig | JavaScript | selectare și modificare scurtă a DOM-ului |

Pentru exemplele React se folosește **Vite**. În terminal, proiectul se creează și se pornește astfel:

```bash
npm create vite@latest exemplu-react -- --template react
cd exemplu-react
npm install
npm run dev
```

În React, o **componentă** este o funcție care primește date prin `props` și întoarce elementele interfeței. În proiectul creat, se înlocuiește conținutul fișierului `src/App.jsx` cu:

```jsx
function Mesaj({ utilizator }) {
  return <p>Bun venit, {utilizator}!</p>;
}

function App() {
  return <Mesaj utilizator="Maria" />;
}

export default App;
```

Fișierul `src/main.jsx`, generat de Vite, încarcă automat componenta `App`. JSX nu se rulează direct într-un fișier `script.js` obișnuit.

---

## 7. Exemplu complet: formular cu validare

Se folosește pagina din secțiunea 1. Validarea aruncă erori, iar handlerul le prinde și le afișează în pagină:

```javascript
const mesaj = document.getElementById("mesaj");

function valideaza(nume, varsta) {
  if (nume.trim() === "") {
    throw new Error("Numele este obligatoriu.");
  }
  if (Number.isNaN(varsta)) {
    throw new TypeError("Vârsta trebuie să fie un număr.");
  }
  if (varsta < 18 || varsta > 120) {
    throw new RangeError("Vârsta trebuie să fie între 18 și 120.");
  }
}

document.getElementById("formular").addEventListener("submit", (event) => {
  event.preventDefault();

  const nume = document.getElementById("nume").value;
  const varsta = Number(document.getElementById("varsta").value);

  try {
    valideaza(nume, varsta);
    mesaj.className = "succes";
    mesaj.textContent = `Bun venit, ${nume}!`;
  } catch (eroare) {
    mesaj.className = "eroare";
    mesaj.textContent = eroare.message;
  }
});
```

Funcția `valideaza` doar verifică datele și aruncă o eroare. Handlerul prinde eroarea și decide ce mesaj se afișează în pagină.

---

## 8. Greșeli frecvente

| Greșeală | Exemplu | Mesaj / simptom |
| --- | --- | --- |
| `catch` gol | `catch (e) {}` | eroarea dispare și nu se mai știe de ce nu merge |
| `throw` cu text | `throw "Eroare"` | nu există `message` sau `stack`; se aruncă `new Error("Eroare")` |
| Cod asincron în `try` fără `await` | `try { fetch(url); } catch (e) {}` | promise-ul respins nu este prins |
| Eroare în callback | `try { setTimeout(() => { throw ... }); } catch {}` | `catch` nu o prinde |
| `fetch` fără `response.ok` | cerere la o resursă inexistentă | `404` nu aruncă eroare |

---

## 9. Exerciții

**Nivel A**

1. O funcție care citește un text cu `JSON.parse` într-un `try...catch` și afișează în consolă tipul și mesajul erorii pentru un text invalid.
2. O funcție `imparte(a, b)` care aruncă `Error` la `b === 0`. Apelul se face într-un `try...catch...finally`, iar `finally` afișează `Operație terminată`.
3. Provocarea a trei erori diferite și prinderea lor, cu afișarea lui `eroare.name`: una `ReferenceError`, una `TypeError`, una `RangeError`.

**Nivel B**

4. O funcție `valideazaParola(parola)` care aruncă erori cu mesaje diferite: sub 8 caractere, fără cifră, fără literă mare. Mesajul apare în pagină, într-un element cu clasa `eroare`.
5. O funcție `async` `incarcaPostare(id)` care citește `posts/{id}`, aruncă o eroare pentru un răspuns `!response.ok` și afișează în pagină mesajul. În `finally` dispare textul `Se încarcă...`.

**Nivel C**

6. O funcție `incarcaCuReincercare(url, incercari)` care repetă cererea de până la 3 ori dacă a eșuat și aruncă eroarea abia după ultima încercare.

---

## 10. Temă: catalogul de utilizatori, refăcut

Se reia catalogul de utilizatori din laboratorul 4 și se rescrie curat:

- la încărcare se afișează un mesaj „Se încarcă...”
- sunt tratate separat și cu mesaje diferite în pagină: lipsa conexiunii, răspunsul `404`/`500` și un JSON invalid
- după o eroare apare un buton **Reîncearcă**
- la finalul cererii, mesajul de încărcare dispare, indiferent dacă cererea a reușit sau a eșuat (`finally`)
- se folosesc `async`/`await`, `try...catch...finally` și verificarea lui `response.ok`

Indiciu: lipsa conexiunii se simulează din DevTools, la **Network** → *Offline*.
