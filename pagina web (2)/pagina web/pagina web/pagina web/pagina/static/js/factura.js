// ========================================
// 1. ARRAY DE LIBROS
// ========================================
const libros = [
    { categoria: "Romance", nombre: "Orgullo y Prejuicio", precio: 45000 },
    { categoria: "Romance", nombre: "Bajo la misma estrella", precio: 38000 },
    { categoria: "Romance", nombre: "Yo antes de ti", precio: 42000 },
    { categoria: "Romance", nombre: "A dos metros de ti", precio: 40000 },

    { categoria: "Novela", nombre: "Cien años de soledad", precio: 50000 },
    { categoria: "Novela", nombre: "El Principito", precio: 28000 },
    { categoria: "Novela", nombre: "La sombra del viento", precio: 48000 },
    { categoria: "Novela", nombre: "Don Quijote de la Mancha", precio: 55000 },

    { categoria: "Terror", nombre: "It", precio: 52000 },
    { categoria: "Terror", nombre: "El Resplandor", precio: 50000 },
    { categoria: "Terror", nombre: "Drácula", precio: 46000 },
    { categoria: "Terror", nombre: "El Exorcista", precio: 48000 },

    { categoria: "Ciencia ficción", nombre: "Dune", precio: 60000 },
    { categoria: "Ciencia ficción", nombre: "Ready Player One", precio: 45000 },
    { categoria: "Ciencia ficción", nombre: "Fundación", precio: 40000 },
    { categoria: "Ciencia ficción", nombre: "Los juegos del hambre", precio: 38000 },

    { categoria: "Infantil", nombre: "El monstruo de colores", precio: 35000 },
    { categoria: "Infantil", nombre: "Matilda", precio: 37000 },
    { categoria: "Infantil", nombre: "Charlie y la fábrica de chocolate", precio: 38000 },
    { categoria: "Infantil", nombre: "El grúfalo", precio: 32000 },

    { categoria: "Misterio", nombre: "El código Da Vinci", precio: 48000 },
    { categoria: "Misterio", nombre: "Asesinato en el Orient Express", precio: 42000 },
    { categoria: "Misterio", nombre: "La chica del tren", precio: 45000 },
    { categoria: "Misterio", nombre: "El silencio de los corderos", precio: 50000 },
];

// ========================================
// 2. LLENAR SELECTS
// ========================================
function llenarSelects() {
    ['prod1','prod2','prod3'].forEach(id => {
        const sel = document.getElementById(id);
        libros.forEach(libro => {
            const option = document.createElement('option');
            option.value = libro.precio;
            option.text = `${libro.nombre} (${libro.categoria})`;
            sel.appendChild(option);
        });
    });
}

// ========================================
// 3. FUNCIÓN MOSTRAR
// ========================================
function mostrar() {
    let subtotal = 0;

    ['1', '2', '3'].forEach(n => {
        const prod = document.getElementById(`prod${n}`);
        const desc = document.getElementById(`desc0${n}`);
        const vau = document.getElementById(`vau0${n}`);
        const cant = document.getElementById(`cant0${n}`);
        const vat = document.getElementById(`vat0${n}`);

        if (prod.value === "0" || cant.value === "") {
            desc.value = "";
            vau.value = "";
            vat.value = "0";
        } else {
            desc.value = prod.options[prod.selectedIndex].text;
            vau.value = prod.value;
            const st = (parseFloat(cant.value) * parseFloat(vau.value));
            vat.value = st.toFixed(0);
            subtotal += st;
        }
    });

    // Subtotal
    document.getElementById('subt').value = subtotal.toFixed(0);

    // IVA 19%
    const iva = subtotal * 0.19;
    document.getElementById('iva').value = iva.toFixed(0);

    // Descuento según forma de pago
    let descuento = 0;
    if(document.getElementById('radio1').checked) descuento = subtotal * 0.10;
    if(document.getElementById('radio2').checked) descuento = subtotal * 0.08;
    if(document.getElementById('radio3').checked) descuento = subtotal * 0.20;
    document.getElementById('desc').value = descuento.toFixed(0);

    // Neto
    const neto = subtotal + iva - descuento;
    document.getElementById('neto').value = neto.toFixed(0);
}

// ========================================
// 4. SWEET ALERT
// ========================================
function generar() {
    swal("Estimado cliente", "¡Factura generada exitosamente!", "success");
}

// ========================================
// 5. ACTIVAR SELECTS
// ========================================
document.addEventListener('DOMContentLoaded', llenarSelects);
