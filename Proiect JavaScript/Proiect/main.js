const arataSectiune = (id) => {
    // Ascunde toate secțiunile
    const sectiune = document.getElementById("home");
    sectiune.classList.toggle("ascuns", id !== "home");

    const proiect = document.getElementById("proiect");
    proiect.classList.toggle("ascuns", id !== "proiect");

    // Evidențiază butonul secțiunii curente
    document.getElementById("btn-home").classList.toggle("active", id === "home");
    document.getElementById("btn-proiect").classList.toggle("active", id === "proiect");
}

document.getElementById("btn-home").addEventListener("click", () => {
    arataSectiune("home");
});

document.getElementById("btn-proiect").addEventListener("click", () => {
    arataSectiune("proiect");
});

const head= document.getElementById("h1");
head.style.color = "var(--culoare-cuaternara)";
head.style.fontSize = "40px";
head.style.fontFamily = "Times New Roman, serif";
head.style.textAlign = "center";
head.style.fontWeight = "bold";