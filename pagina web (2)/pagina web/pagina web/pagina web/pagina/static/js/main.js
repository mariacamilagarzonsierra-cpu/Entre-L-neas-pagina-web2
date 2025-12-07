// PRODUCTOS
const productos = [
    // Romance
    {
        id: "01",
        titulo: "Orgullo y Prejuicio",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/245510-1200-auto?v=636380249804070000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio:59000
    },
    {
        id: "02",
        titulo: "Bajo la misma estrella",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/176249-1200-auto?v=636209684582170000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 59000
    },
    {
        id: "03",
        titulo: "A dos metros de ti",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/317215-1200-auto?v=636885157221930000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"  //campo clave
        },
        precio: 59000
    },
    {
        id: "04",
        titulo: "Antes de Diciembre ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/416077-1200-auto?v=637722599412970000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 69000
    },
    {
        id: "05",
        titulo: "Después de Diciembre ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/462026-1200-auto?v=638013735210270000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 65000
    },
    {
        id: "06",
        titulo: "Cumbres Borrascosa ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/491142-1200-auto?v=638176191711800000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 59000
    },
    {
        id: "07",
        titulo: "El amor en los tiempos del cólera ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/621108-1200-auto?v=638978887505600000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 72000
    },
    {
        id: "08",
        titulo: "Heartstopper 5 ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/531725-1200-auto?v=638437111892930000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 89000
    },
    {
        id: "09",
        titulo: "Mujercitas ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/525853-1200-auto?v=638407569950030000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 59000
    },
    {
        id: "10",
        titulo: "Rojo, blanco y sangre azul ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/505592-1200-auto?v=638259175182930000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Romance",
            id: "romance"
        },
        precio: 69600
    },
    //Terror
    {
        id: "11",
        titulo: " IT",
        imagen: "https://images.cdn3.buscalibre.com/fit-in/360x360/df/43/df43923a18c57cfc02206ef54e50f192.jpg",
        categoria: {
            nombre: "Terror",
            id: "terror"
        },
        precio: 185229
    },
    {
        id: "12",
        titulo: "Drácula",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/584804-1200-auto?v=638969110318870000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"  //campo clave para filtrar producto
        },
        precio: 59000
    },
    {
        id: "13",
        titulo: "Narraciones extraordinarias ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/537934-1200-auto?v=638490487274400000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"  //campo clave para filtrar producto
        },
        precio: 34900
    },
    {
        id: "14",
        titulo: "Frankestien-Laboratorio del terror",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/622532-1200-auto?v=638985637654030000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"  //campo clave para filtrar producto
        },
        precio: 59900
    },
    {
        id: "15",
        titulo: "El visitante",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/460061-1200-auto?v=638004339486070000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"  //campo clave para filtrar producto
        },
        precio: 62000
    },
    {
        id: "16",
        titulo: "H.P. Lovercarft: antología del terror",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/465496-1200-auto?v=638036037315300000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"  //campo clave para filtrar producto
        },
        precio: 89000
    },
    {
        id: "17",
        titulo: "Pesadillas y alucinaciones II",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/460918-1200-auto?v=638006057980900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"  //campo clave para filtrar producto
        },
        precio: 55000
    },
{
        id: "18",
        titulo: "La niebla ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/472330-1200-auto?v=638074302023130000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"
        },
        precio: 52000
    },
    {
        id: "19",
        titulo: "Colombia sobrenatural ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/460961-1200-auto?v=638006059721100000&width=1200&height=auto&aspect=true2",
        categoria: {
            nombre: "Terror",
            id: "terror"
        },
        precio: 47000
    },
{
        id: "20",
        titulo: "El resplandor ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/553608-1200-auto?v=638612462660470000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Terror",
            id: "terror"
        },
        precio: 52000
    },
    //Ciencia Ficción
    {
        id: "21",
        titulo: "<Dune 1: Dune> ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/535913-1200-auto?v=638471441042970000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 49000
    },
    {
        id: "22",
        titulo: "1984 ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/566841-1200-auto?v=638684807050730000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 45000
    },
    {
        id: "23",
        titulo: "La guerra de los mundos ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/546517-1200-auto?v=638569363107000000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 42000
    },
    {
        id: "24",
        titulo: "Dune 2:Messiah ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/561588-1200-auto?v=638659837573130000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 49000
    },
    {
        id: "25",
        titulo: "Masada. Caballo de Troya 2 ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/174982-1200-auto?v=636209557045730000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio:59000
    },
    {
        id: "26",
        titulo: "Alchemised ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/595057-1200-auto?v=638951278491330000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 119000
    },
    {
        id: "27",
        titulo: "Powerless 2:reckless ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/562775-1200-auto?v=638665081378370000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 62000
    },
    {
        id: "28",
        titulo: "Atlantis ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/513790-1200-auto?v=638320508125730000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 42000
    },
    {
        id: "29",
        titulo: "Los juegos del hambre 1",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/578656-1200-auto?v=638737601008400000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 99000
    },
    {
        id: "30",
        titulo: "El problema de los tres cuerpos ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/505640-1200-auto?v=638260655380370000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Ciencia Ficción",
            id: "ciencia ficción"
        },
        precio: 55000
    },
    //Novela
    {
        id: "31",
        titulo: "Las ventajas de ser invisible ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/191416-1200-auto?v=636252835899570000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 62000
    },
    {
        id: "32",
        titulo: "El Alquimista ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/521007-1200-auto?v=638367191541030000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 69000
    },
    {
        id: "33",
        titulo: "El niño con el pijama de rayas ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/535638-1200-auto?v=638466457656900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 47000
    },
    {
        id: "34",
        titulo: "Cometas en el cielo ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/547292-1200-auto?v=638575370490900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 52000
    },
    {
        id: "35",
        titulo: "La ladrona de libros ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/179839-1200-auto?v=636209748873930000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 59000
    },
    {
        id: "36",
        titulo: "Cementerio de los libros olvidados 1:La sombra del viento ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/541371-1200-auto?v=638514062691930000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 59000
    },
    {
        id: "37",
        titulo: "El curioso incidente del perro a medianoche ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/551802-1200-auto?v=638604473205900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 47000
    },
    {
        id: "38",
        titulo: "Asesinato en el Orient Express ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/537647-1200-auto?v=638485395438300000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 39000
    },

    {
        id: "39",
        titulo: "Robert Langdon 2:El código Da Vinci ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/599879-1200-auto?v=638882111026370000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 259900
    },
    {
        id: "40",
        titulo: "El médico de los piratas ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/169615-1200-auto?v=636209412735370000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Novela",
            id: "novela"
        },
        precio: 15000
    },
//Misterio
    {
        id: "41",
        titulo: "Morir en la arena ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/618691-1200-auto?v=638963358813470000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 69000
    },
    {
        id: "42",
        titulo: "Los hermanos Poe:Dtectives de lo sobrenatural ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/582953-1200-auto?v=638761766184900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 36000
    },
    {
        id: "43",
        titulo: "Ecronomicón:Relatos Imprescindibles",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/513794-1200-auto?v=638320508278900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 39000
    },
    {
        id: "44",
        titulo: "La llamada de Cthulhu y otros relatos extraños ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/392941-1200-auto?v=637571199811400000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 39000
    },
    {
        id: "45",
        titulo: "Joyas vampíricas ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/538367-1200-auto?v=638496516537800000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 59900
    },
    {
        id: "46",
        titulo: "Sherlock Holmes ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/619111-1200-auto?v=638966541106130000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 34000
    },
    {
        id: "47",
        titulo: "El fantasma de la Ópera",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/520404-1200-auto?v=638362677938630000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 54000
    },
    {
        id: "48",
        titulo: "La paciente silenciosa ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/500854-1200-auto?v=638226144199030000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 69000
    },
    {
        id: "49",
        titulo: "Las aventuras de Sherlock Holmes ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/447863-1200-auto?v=637940056515330000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 49000
    },
    {
        id: "50",
        titulo: "El caso de los anónimos ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/450824-1200-auto?v=637958534280630000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Misterio",
            id: "misterio"
        },
        precio: 49000
    },
//Infantil
{
        id: "51",
        titulo: "¡Duqui!¿Dónde estás? ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626951-1200-auto?v=639000214912900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio:90000
    },
{
        id: "52",
        titulo: "Mi libro de actividades ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626870-1200-auto?v=638999574280700000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 25000
    },
    {
        id: "53",
        titulo: "31 minutos:calurosa navidad ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626268-1200-auto?v=638998696077900000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 59000
    },
    {
        id: "54",
        titulo: "Gatita Rita ¡soy dictora! ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626292-1200-auto?v=638998697031600000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 39000
    },
    {
        id: "55",
        titulo: "Hogar,dulce hogar ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/624360-1200-auto?v=638992695855370000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 75000
    },
    {
        id: "56",
        titulo: "Buenas noches baby dinos ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/622538-1200-auto?v=638985637887000000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 59900
    },
    {
        id: "57",
        titulo: "Pop-up sorpresa- Dinosaurios ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626628-1200-auto?v=638999416707200000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 54900
    },
    {
        id: "58",
        titulo: "Pop-up sorpresa-Animales salvajes ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626630-1200-auto?v=638999416790500000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 54900
    },
    {
        id: "59",
        titulo: "Buenas noches baby monstruos ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/622539-1200-auto?v=638985637934330000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 59900
    },
    {
        id: "60",
        titulo: "Crea y juega-Animales de la tierra ",
        imagen: "https://panamericana.vtexassets.com/arquivos/ids/626632-1200-auto?v=638999416870870000&width=1200&height=auto&aspect=true",
        categoria: {
            nombre: "Infantil",
            id: "infantil"
        },
        precio: 59900
    },

];
//código Js
const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");


function cargarProductos(productosElegidos) {


    contenedorProductos.innerHTML = "";


    productosElegidos.forEach(producto => {


        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `;


        contenedorProductos.append(div);
    })


    actualizarBotonesAgregar();
}


cargarProductos(productos);


botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {


        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");


        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }


    })
});


function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");


    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}


let productosEnCarrito;


let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");


if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}


function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);


    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }


    actualizarNumerito();


    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}


function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}
