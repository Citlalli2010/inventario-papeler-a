import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// Datos de conexión de Supabase
const SUPABASE_URL = "https://utjufnwtfcqhzwcyvbvt.supabase.co";
const SUPABASE_KEY = "sb_publishable_n1pytmNUyblDFT08fzk2xg_vr5oFGiU";

const supabase = createClient(
SUPABASE_URL,
SUPABASE_KEY
);

const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaProductos");
console-log(lista);

// Consultar y mostrar los productos
async function mostrarproductos() {

    const { data, error } = await supabase
    .from("productos")
    .select();
    
console.log(data);
console.log(error);

if (error) {
    alert(error.message);
    console.error(error);
    return;
}

if (error) {
    console.error(error);
    alert("Error al consultar los productos");
    return;
}

lista.innerHTML = "";

data.forEach(producto => {

    const fila = document.createElement("tr");

    const valores = [
        producto.nombre,
        producto.categoria,
        "$" + Number(producto.precio).toFixed(2),
        producto.cantidad
];

valores.forEach(valor => {
    const celda = document.createElement("td");
    celda.textContent = valor;
    fila.appendChild(celda);
});

const celdaAccion = document.createElement("td");
const boton = document.createElement("button");

boton.textContent = "Eliminar";
boton.className = "eliminar";

boton.addEventListener("click", async () => {
    const { error } = await supabase
    .from("productos")
    .delete()
    .eq("id", producto.id);

if (error) {
    alert("No se pudo eliminar el producto")
    console.error(error);
    return;
}

    mostrarproductos();
    });

    celdaAccion.appendChild(boton);
    fila.appendChild(celdaAccion);
    lista.appendChild(fila);

});
}

//Registrar un nuevo productos
formulario.addEventListener("submit", async(evento) =>{

    evento.preventDefault();
    const productos ={
        nombre: document.getElementById("nombre").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        precio: Number(document.getElementById("precio").value),
        cantidad: Number(document.getElementById("cantidad").value)
    };

    const {error} = await supabase
        .from("productos")
        .insert([productos]);
        select();
        alert(
"Data: " + JSON.stringify(data) +
"\nError: " + JSON.stringify(error)
);
    
    if (error) {
        console.error(error);
        alert("Error al guardar el producto");
        return;
    }

    alert("Producto guardado correctamente");
    formulario.reset();
    mostrarproductos();

});

//Mostrar los productos al abrir la aplicacion
mostrarproductos();