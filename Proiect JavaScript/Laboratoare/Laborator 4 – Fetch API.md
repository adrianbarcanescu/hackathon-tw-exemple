# Laborator 4 – Fetch API

**Tehnologii web**&#32;

## 1. Mediu de lucru

Se creează un folder `lab4` cu fișierele `index.html` și `script.js`. Cererile se fac către [JSONPlaceholder](https://jsonplaceholder.typicode.com), un API public de test: datele sunt reale ca structură, dar scrierile (POST, DELETE) sunt doar simulate și nu se salvează.

```html
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <title>Laborator 4</title>
  <style>
    .eroare { color: crimson; }
  </style>
</head>
<body>
  <h1>Fetch API</h1>

  <button id="loadUser">Obține utilizator</button>
  <button id="loadPosts">Încarcă postarea</button>
  <button id="createPost">Creează postare</button>

  <pre id="output"></pre>
  <ul id="lista"></ul>

  <script src="script.js"></script>
</body>
</html>
```

**Verificare:** pagina se deschide cu Live Server, iar `F12` → **Console** nu arată erori. Se folosește și tab-ul **Network**, unde se vad cererile trimise.

---

## 2. API, JSON și AJAX

Un **API** este o interfață prin care două aplicații comunică după anumite reguli. În web, frontend-ul cere date de la un server printr-un **API REST**, trimițând cereri HTTP la o adresă (URL), iar serverul răspunde, de obicei, cu date în format **JSON**.

**AJAX** este tehnica prin care o pagină trimite și primește date de la server **fără să se reîncarce**. În acest laborator o folosim prin **`fetch`**.

**JSON** arată ca un obiect JavaScript, dar este text. Conversia se face cu:

```javascript
const obiect = { nume: "Ana", varsta: 21 };

const text = JSON.stringify(obiect);  // '{"nume":"Ana","varsta":21}'
const inapoi = JSON.parse(text);      // { nume: "Ana", varsta: 21 }
```

**Metode HTTP** și **coduri de stare** folosite des:

| Metodă | Scop |
| --- | --- |
| `GET` | citește date |
| `POST` | creează o resursă nouă |
| `PUT` | înlocuiește o resursă existentă |
| `DELETE` | șterge o resursă |

| Cod | Semnificație |
| --- | --- |
| `200` | OK |
| `201` | creat cu succes (răspuns tipic la `POST`) |
| `404` | resursa nu există |
| `500` | eroare pe server |

---

## 3. Cereri asincrone și promise-uri

O cerere într-o rețea durează, iar JavaScript nu știe cât. De aceea `fetch` nu întoarce direct datele, ci un **promise**: o promisiune că rezultatul va sosi mai târziu. Restul codului continuă să ruleze între timp.

```javascript
console.log("1");
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(() => console.log("3"));
console.log("2");

// ordinea afișării: 1, 2, 3
```

Un promise are trei stări: **pending** (în așteptare), **fulfilled** (rezolvat, se execută `then`) și **rejected** (eșuat, se execută `catch`).

---

## 4. GET cu fetch

```javascript
fetch("https://jsonplaceholder.typicode.com/users/2")
  .then(response => {
    if (!response.ok) {
      throw new Error("Eroare rețea: " + response.statusText);
    }
    return response.json();
  })
  .then(user => {
    console.log("Nume utilizator:", user.name);
  })
  .catch(error => {
    console.error("Eroare fetch:", error);
  });
```

Pașii sunt:

1. `fetch(url)` trimite cererea și întoarce un promise cu obiectul `Response`.
2. Primul `then` verifică `response.ok` (`true` pentru coduri 200–299) și citește corpul răspunsului cu `response.json()`, care este **și el** un promise.
3. Al doilea `then` primește datele deja transformate în obiect JavaScript.
4. `catch` prinde orice eroare din lanț.

**Atenție:** `fetch` respinge promise-ul **doar** când cererea nu a putut fi trimisă (de exemplu, nu există internet). Un răspuns `404` sau `500` este tot un răspuns reușit din punct de vedere al rețelei, de aceea `response.ok` trebuie verificat manual.

```javascript
fetch("https://jsonplaceholder.typicode.com/users/99999")
  .then(response => {
    console.log(response.status);  // 404
    console.log(response.ok);      // false
  });
```

---

## 5. async / await

`async`/`await` este o sintaxă mai citibilă pentru aceleași promise-uri: codul arată ca unul normal, citit de sus în jos.

```javascript
async function incarcaUtilizator(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }

    const user = await response.json();
    console.log(user.name);   // "Ervin Howell"
  } catch (error) {
    console.error("Eroare:", error.message);
  }
}

incarcaUtilizator(2);
```

- `await` pune funcția pe pauză până când promise-ul se rezolvă și întoarce valoarea lui
- `await` se poate folosi **doar** în interiorul unei funcții `async`
- erorile se prind cu `try...catch`, în locul lui `.catch(...)`
- `finally` se execută întotdeauna, atât la succes, cât și la eroare (potrivit pentru ascunderea unui mesaj „Se încarcă...”)

---

## 6. POST cu fetch

Pentru a trimite date, se transmite al doilea argument al lui `fetch`: un obiect cu metoda, antetele și corpul cererii.

```javascript
async function creeazaPostare() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Articol nou",
      body: "Conținut test",
      userId: 1
    })
  });

  console.log(response.status);  // 201

  const post = await response.json();
  console.log(post.id);          // 101
}

creeazaPostare();
```

- `method` stabilește tipul cererii (implicit este `GET`)
- `headers` cu `Content-Type: application/json` anunță serverul că trimitem JSON
- `body` trebuie să fie **text**, de aceea obiectul trece prin `JSON.stringify`

Același tipar se folosește pentru `PUT`. Pentru `DELETE` nu este nevoie de `body`:

```javascript
await fetch("https://jsonplaceholder.typicode.com/posts/1", { method: "DELETE" });
```

---

## 7. Afișarea datelor în pagină

Rezultatul unei cereri se afișează cu ce am învățat în laboratoarele anterioare: array-uri, `createElement` și `textContent`. Parametrul `?_limit=5` cere doar primele 5 înregistrări.

```javascript
const lista = document.getElementById("lista");

async function incarcaPostari() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const postari = await response.json();   // array de obiecte

  lista.textContent = "";                   // golește lista

  postari.forEach(postare => {
    const li = document.createElement("li");
    li.textContent = postare.title;
    lista.append(li);
  });
}

document.getElementById("loadPosts").addEventListener("click", incarcaPostari);
```

Datele primite sunt un array de obiecte, deci toate metodele din laboratorul 2 (`map`, `filter`, `find`) pot fi folosite pe ele.

---

## 8. Exemplu complet

Două butoane care fac cereri `GET` și `POST` și afișează rezultatul în pagină, cu mesaj de încărcare și tratarea erorilor. Se folosește pagina din secțiunea 1.

```javascript
const output = document.getElementById("output");

async function incarcaUtilizator() {
  output.className = "";
  output.textContent = "Se încarcă...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/3");
    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }

    const user = await response.json();
    output.textContent = `Nume: ${user.name}\nEmail: ${user.email}`;
  } catch (error) {
    output.className = "eroare";
    output.textContent = error.message;
  }
}

async function creeazaPostare() {
  output.className = "";
  output.textContent = "Se trimite...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Postare de test",
        body: "Aceasta este o postare creată printr-o cerere POST.",
        userId: 1
      })
    });
    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }

    const post = await response.json();
    output.textContent = `Postare creată cu ID: ${post.id}\nTitlu: ${post.title}`;
  } catch (error) {
    output.className = "eroare";
    output.textContent = error.message;
  }
}

document.getElementById("loadUser").addEventListener("click", incarcaUtilizator);
document.getElementById("createPost").addEventListener("click", creeazaPostare);
```

Pentru a testa tratarea erorilor, se schimbă `users/3` în `users/99999` și se observă mesajul roșu. Se poate testa și fără internet, din tab-ul **Network** → *Offline*.

Videoclip: [Fetch API](https://youtube.com/watch?v=ubw2hdQIl4E)

---

## 9. Greșeli frecvente

| Greșeală | Exemplu | Mesaj / simptom |
| --- | --- | --- |
| Uitat `response.json()` | `console.log(response)` | se afișează obiectul `Response`, nu datele |
| Lipsă `await` | `const r = fetch(url); r.json()` | `r.json is not a function` (`r` este un promise) |
| `await` în funcție obișnuită | `function f() { await fetch(url); }` | `SyntaxError: await is only valid in async functions` |
| Date folosite înainte să sosesc | `let u; fetch(url).then(r => r.json()).then(d => u = d); console.log(u);` | `undefined` (cererea nu s-a terminat încă) |
| Lanț `then` fără `return` | `.then(r => { r.json(); })` | următorul `then` primește `undefined` |
| `response.ok` neverificat | cerere la o resursă inexistentă | `404` nu ajunge în `catch` |
| `body` fără `JSON.stringify` | `body: { a: 1 }` | serverul primește `[object Object]` |
| Blocare CORS | cerere la un API care nu permite domeniul | `blocked by CORS policy` în consolă; se rezolvă pe server, nu din frontend |

---

## 10. Exerciții

**Nivel A**

1. Cu `then`/`catch`, se citește `posts/1` și se afișează titlul în consolă.
2. Același exercițiu, rescris cu `async`/`await` și `try...catch`.
3. Un buton care afișează în pagină numele și emailul utilizatorului cu id-ul 1.

**Nivel B**

4. O listă cu titlurile primelor 10 postare (`?_limit=10`), creată cu `createElement`.
5. Un `input` pentru id-ul utilizatorului (1–10) și un buton. Datele se afișează în pagină. Pentru un id inexistent (de exemplu 999) apare mesajul roșu „Utilizatorul nu a fost găsit”.
6. Un mesaj „Se încarcă...” care apare cât timp durează cererea și dispare la final, cu `finally`.

**Nivel C**

7. Un formular cu titlu și text care trimite o postare prin `POST` și afișează `id`-ul și codul de stare primite.
8. O listă de postare: la click pe una, se cer comentariile ei (`/posts/{id}/comments`) și se afișează sub ea.
9. *Bonus:* un câmp de căutare care filtrează local (`filter`) postarile încărcate și un buton **Șterge** (`DELETE`) care elimină elementul din pagină doar dacă cererea a reușit.

---

## 11. Temă: catalog de utilizatori

O pagină care citește utilizatorii de la `https://jsonplaceholder.typicode.com/users` și îi afișează:

- fiecare utilizator apare într-o listă, cu nume, email și oraș (`user.address.city`)
- un câmp de căutare filtrează lista după nume, în timp ce se scrie (`input` + `filter`)
- la click pe un utilizator, se afișează detaliile lui (telefon, site, compania `user.company.name`)
- încărcarea arată un mesaj „Se încarcă...”, iar erorile apar în pagină cu o clasă CSS dedicată

Indiciu: datele se încărcă o singură dată într-un array, iar filtrarea și afișarea lucrează pe acel array, fără o cerere nouă la fiecare tastă.
