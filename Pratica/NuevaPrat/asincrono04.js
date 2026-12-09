
// funcio con el async 
//para onbtener contenido
/* try en intentar, de lo contrario es catch caturarlo, atrapalo y muestra en consola*/
//investogar codigo de estados http
async function obtenerContenido() {
    console.log("Inciando la obtención de contenido..."); 

    let datosGaolina = null;
    try {
        const res = await fetch("https://api.datos.gob.mx/v1/precio.gasolina.publico")
        if (!res.ok) throw new Error(`HTTP: ${res.status}`);
        datosGaolina = await res.json();
    } catch (error) {
        console.warn("Gasolina no disponible: ", error.message);
    }

    console.log("Código Intermedio");

    let datosDollar = null;
    try{
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok) throw new Error(`HTTP: ${res.status}`);
        datosDollar = await res.json();
    }catch (error) {
        console.warn("Dolar no Disponible: ", error.message);
    }

    console.log("codigo Final");
    console.log("Datos de Gasolina: ", datosGaolina);
    console.log ("Datos del Dolar: ", datosDollar);
}

obtenerContenido();
console.log("Codigo final del script");