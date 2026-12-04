/* señala o notifica que algo ha ocurrido
algo que ocurre en un terminado momento

los eventos mas comunes son: click, mouseover, mouseout,Keydown, keyup, chage, subtmit, load, unload, focus, blur, etc.

los eventos son acciones que ocurren en el navegador, como hacer clic en un botón, mover el mouse sobre un
elemento, presionar un tecla, cambiar el valor de un compo de fotmulario, enviar un formulario,

un evento clicdown, click abajo y es un evento: es como hacer gesto todo lo que hace
eventos de mause, evento de teclado.

cada click o algo que evento*/

// Agregar un evento escuchar al presionar el boton con id boton01
// alert: es un mensaje, muestra
// crea la varibale boton y llama el Id boton01 y llama, y 
// crea una funcion para cuando de click aparezca un mensajes
let boton = document.getElementById("boton01");
boton.addEventListener("click", function() {
    alert("¡Haz hecho clic en el botón!");
});

// segundo boton
// agregar un evento escuchar al presionar el boton con id boton2
let botonAzul = document.getElementById("boton2");
function mostrarMensaje (){
    alert("¡Haz Presionado el Botón Azul!");
}
botonAzul.addEventListener("click", mostrarMensaje);

// agegar un evento escuhcar al pasar rl mause sobre el titulo con id titulo
// keyprese 
let pasarEncima = document.getElementById("Evento prueba");
function mostrarEncima() {
    alert("¡Haz pasado ele mause sobre el título!");
}
pasarEncima.addEventListener("mouseover", mostrarEncima);
