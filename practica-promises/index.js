const boton = document.getElementById("btn_usuarios");
const lista = document.getElementById("listado_usuarios");

boton.addEventListener("click", () => {

// fetch: permite realizar solicitudes http a un servidor o a una api para enviar o recibir información.
fetch("https://jsonplaceholder.typicode.com/users").then(response => response.json()).then(data => {
    data.forEach(usuario => {
        const li = document.createElement("li");
        li.textContent = usuario.name;
        li.style.fontSize = "20px";
        li.style.color = "red";
        li.style.textShadow = "1px 1px 0px black";
        lista.appendChild(li);
    });

    }).catch(error => {
        console.error("Ocurrio un error al obtener los datos:", error);
    });
});