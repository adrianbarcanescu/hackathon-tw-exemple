const obiect = { nume: "Ana", varsta: 21 };
const text = JSON.stringify(obiect); // '{"nume":"Ana","varsta":21}'
const inapoi = JSON.parse(text); // { nume: "Ana", varsta: 21 }

console.log("1");
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(() => console.log("3"));
console.log("2");
// ordinea afișării: 1, 2, 3

//Get cu fetch("https://jsonplaceholder.typicode.com/users/1")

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

fetch("https://jsonplaceholder.typicode.com/users/99999")
    .then(response => {
        console.log(response.status); // 404
        console.log(response.ok); // false
    });

//asyns/ await

async function incarcaUtilizator(id) {
    try {
        const response = await
            fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
            throw new Error(`Eroare HTTP: ${response.status}`);
        }
        const user = await response.json();
        console.log(user.name); // "Ervin Howell"
    } catch (error) {
        console.error("Eroare:", error.message);
    }
}
incarcaUtilizator(2);

async function creeazaPostare() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST", //tipul cererii este implicit Post
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "Articol nou",
                body: "Conținut test",
                userId: 1
            })
        });
    console.log(response.status); // 201
    const post = await response.json();
    console.log(post.id); // 101
}
creeazaPostare();

//Afisarea datelor in pagina
const lista = document.getElementById("lista");
async function incarcaPostari() {
    const response = await
        fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const postari = await response.json(); // array de obiecte
    lista.textContent = ""; // golește lista
    postari.forEach(postare => {
        const li = document.createElement("li");
        li.textContent = postare.title;
        lista.append(li);
    });
}
document.getElementById("loadPosts").addEventListener("click",
    incarcaPostari);

//exemplu complet
const output = document.getElementById("output");
async function incarcaUtilizator() {
    output.className = "";
    output.textContent = "Se încarcă...";
    try {
        const response = await
            fetch("https://jsonplaceholder.typicode.com/users/3");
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
        const response = await
            fetch("https://jsonplaceholder.typicode.com/posts", {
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
        output.textContent = `Postare creată cu ID: ${post.id}\nTitlu:
${post.title}`;
    } catch (error) {
        output.className = "eroare";
        output.textContent = error.message;
    }
}
document.getElementById("loadUser").addEventListener("click",
    incarcaUtilizator);
document.getElementById("createPost").addEventListener("click",
    creeazaPostare);