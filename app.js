document.getElementById("cargar").addEventListener("click", async () => {
    const res = await fetch("http://localhost:3000/animales");
    const datos = await res.json();

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    datos.forEach(animal => {
        const p = document.createElement("p");
        p.textContent = animal.nombre;
        lista.appendChild(p);
    });
});
