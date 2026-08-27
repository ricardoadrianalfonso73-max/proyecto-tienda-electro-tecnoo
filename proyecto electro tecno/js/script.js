function cambiarModo() {
  document.body.classList.toggle("dark");
}
function mostrarOferta() {
  alert("¡20% de descuento en accesorios!");
}

function cambiarModo() {
  document.body.classList.toggle("dark");
}

function validarFormulario() {
  let nombre = document.getElementById("nombre").value;
  let email = document.getElementById("email").value;

  if (nombre === "" || email === "") {
    alert("Completa todos los campos");
    return false;
  }

  if (!email.includes("@")) {
    alert("Email inválido");
    return false;
  }

  return true;
}
