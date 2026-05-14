const boton = document.getElementById("modoOscuro");

let oscuro = false;

boton.addEventListener("click", () => {
  const elementosBlancos = document.querySelectorAll(
    ".titulo, .parrafo-1, .imagen"
  );

  if (!oscuro) {
    // ACTIVAR modo oscuro
    document.body.style.background = "#121212";
    document.body.style.color = "white";

    document.querySelector("h1").style.color = "white";

    document.querySelector(".texto").style.color = "white";

    elementosBlancos.forEach((el) => {
      el.style.background = "#1e1e1e";
    });

    oscuro = true;
    boton.textContent = "Modo claro";
  } else {
    // VOLVER a modo claro
    document.body.style.background = "";
    document.body.style.color = "";

    document.querySelector("h1").style.color = "black";

    document.querySelector(".texto").style.color = "black";

    elementosBlancos.forEach((el) => {
      el.style.background = "#FFFFFF";
    });

    oscuro = false;
    boton.textContent = "Modo oscuro";
  }
});