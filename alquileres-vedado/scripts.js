// ==================== DATOS DE LAS 14 PROPIEDADES ====================
const propiedades = [
    {
        id: 1,
        nombre: "Mirador del Malecón",
        direccion: "Calle Línea #104, entre 2 y Malecón, El Vedado",
        metros: 120,
        precio: 35000,
        personas: 6,
        habitaciones: 3,
        banos: 2,
        mascotas: "si",
        tipo: "apartamento",
        contacto: "Marta Pérez",
        telefonos: ["+53 5 123 4567", "+53 7 234 5678"],
        fotos: ["salon1.png", "salon1.2.png", "bano3.png", "cuarto1.png", "terrasa1.jpg"],
        detalles: "Balcón con vista al Malecón, aire acondicionado en todas las habitaciones, WiFi 100 Mbps, cocina totalmente equipada, terraza privada."
    },
    {
        id: 2,
        nombre: "Casa de los Abuelos",
        direccion: "Calle 17 #1208, entre 12 y 14, El Vedado",
        metros: 180,
        precio: 28000,
        personas: 8,
        habitaciones: 4,
        banos: 3,
        mascotas: "si",
        tipo: "casa",
        contacto: "Carlos Fernández",
        telefonos: ["+53 5 987 6543", "+53 7 345 6789"],
        fotos: ["abuelos1.jpg", "abuelos2.jpg", "abuelos3.jpg", "abuelos4.jpg", "abuelos5.jpg", "abuelos6.jpg", "abuelos7.jpg", "abuelos8.jpg", "abuelos9.jpg", "abuelos10.jpg", "abuelos11.jpg", "abuelos12.jpg", "abuelos13.jpg"],
        detalles: "Piscina privada, jardín, garaje para 2 autos, techos altos, muebles de época restaurados, WiFi 50 Mbps."
    },
    {
        id: 3,
        nombre: "Loft Vedado 21",
        direccion: "Calle 21 #406, entre Paseo y 2, El Vedado",
        metros: 65,
        precio: 18000,
        personas: 2,
        habitaciones: 1,
        banos: 1,
        mascotas: "no",
        tipo: "estudio",
        contacto: "Laura Gómez",
        telefonos: ["+53 5 444 3322", "+53 7 111 2233"],
        fotos: ["loft.jpg"],
        detalles: "Diseño industrial minimalista, cocina americana, smart TV, Netflix incluido, internet de fibra óptica, caja fuerte."
    },
    {
        id: 4,
        nombre: "Olas del Malecón",
        direccion: "Malecón #1204, esq. Calle 14, El Vedado",
        metros: 95,
        precio: 42000,
        personas: 4,
        habitaciones: 2,
        banos: 2,
        mascotas: "no",
        tipo: "apartamento",
        contacto: "Roberto Cárdenas",
        telefonos: ["+53 5 666 7788", "+53 7 999 8877"],
        fotos: ["salon2.png", "salon2.1.png", "cuarto2.png", "cuarto2.1.png", "bano2.png"],
        detalles: "Vistas directas al mar, balcón corrido, aire central, parqueo incluido en el edificio, ascensor, lavandería."
    },
    {
        id: 5,
        nombre: "La Tertulia",
        direccion: "Calle 23 #356, entre N y O, El Vedado",
        metros: 40,
        precio: 12000,
        personas: 2,
        habitaciones: 1,
        banos: 1,
        mascotas: "si",
        tipo: "estudio",
        contacto: "Ana Valdés",
        telefonos: ["+53 5 222 3344", "+53 7 555 6677"],
        fotos: ["salon10.png", "cuarto3.png", "cuarto3.1.png", "bano8.png", "cocina7.png"],
        detalles: "Ideal para nómadas digitales, escritorio, WiFi 30 Mbps, cerca del Malecón y de la Rampa, aire acondicionado."
    },
    {
        id: 6,
        nombre: "Vedado 23",
        direccion: "Calle I #502, entre 21 y 23, El Vedado",
        metros: 250,
        precio: 50000,
        personas: 10,
        habitaciones: 5,
        banos: 4,
        mascotas: "si",
        tipo: "casa",
        contacto: "Javier Montes",
        telefonos: ["+53 5 777 9900", "+53 7 123 9876"],
        fotos: ["salon8.png", "bano7.png", "cuarto7.png"],
        detalles: "Piscina grande con jardín, parrillera, terraza con hamacas, cocina industrial, ideal para grupos grandes o eventos pequeños."
    },
    {
        id: 7,
        nombre: "El Rincón Tranquilo",
        direccion: "Calle 19 #808, entre 4 y 6, El Vedado",
        metros: 85,
        precio: 20000,
        personas: 4,
        habitaciones: 2,
        banos: 1,
        mascotas: "si",
        tipo: "apartamento",
        contacto: "Patricia Díaz",
        telefonos: ["+53 5 888 1122", "+53 7 444 5566"],
        fotos: ["salon4.png", "cuarto4.png", "bano4.png"],
        detalles: "Muy iluminado, ventilado, cerca del cine Yara y del Hotel Nacional, Wifi 40 Mbps, terraza compartida."
    },
    {
        id: 8,
        nombre: "Skyline Vedado",
        direccion: "Calle Línea #307, esquina G, El Vedado",
        metros: 140,
        precio: 48000,
        personas: 5,
        habitaciones: 3,
        banos: 3,
        mascotas: "no",
        tipo: "apartamento",
        contacto: "Sofía Herrera",
        telefonos: ["+53 5 123 9874", "+53 7 876 5432"],
        fotos: ["salon5.png", "cuarto5.png", "bano5.png"],
        detalles: "Terraza en la azotea con jacuzzi, vistas panorámicas de la ciudad, garaje privado, decoración de diseño, Smart TV 65'."
    },
    {
        id: 9,
        nombre: "EL Encanto",
        direccion: "Calle 15 #220, entre F y G, El Vedado",
        metros: 160,
        precio: 32000,
        personas: 6,
        habitaciones: 3,
        banos: 2,
        mascotas: "si",
        tipo: "casa",
        contacto: "Manuel Ortega",
        telefonos: ["+53 5 334 4556", "+53 7 223 3445"],
        fotos: ["salon7.png", "cuarto9.png", "cuarto6.png", "bano14.png"],
        detalles: "Dos niveles, sala independiente, cocina amplia, patio trasero con plantas, parqueo para 1 auto, Wi-Fi 50 Mbps."
    },
    {
        id: 10,
        nombre: "Esquina 28",
        direccion: "Calle 27 #1010, entre 2 y 4, El Vedado",
        metros: 55,
        precio: 16000,
        personas: 2,
        habitaciones: 1,
        banos: 1,
        mascotas: "no",
        tipo: "estudio",
        contacto: "Daniela Rojas",
        telefonos: ["+53 5 990 1122", "+53 7 567 8901"],
        fotos: ["salon11.png", "cicina11.png", "bano9.png", "cuarto8.png"],
        detalles: "Decorado con obras de artistas cubanos, mucha luz natural, cocineta, ideal para parejas creativas, WiFi 100 Mbps."
    },
    {
        id: 11,
        nombre: "Vedado Centro",
        direccion: "Calle 4 #36, entre 17 y 19, El Vedado",
        metros: 70,
        precio: 14000,
        personas: 3,
        habitaciones: 2,
        banos: 1,
        mascotas: "si",
        tipo: "apartamento",
        contacto: "Luis Montero",
        telefonos: ["+53 5 345 6781", "+53 7 234 5670"],
        fotos: ["salon9.png", "bano10.png", "cocina14.png"],
        detalles: "Céntrico, cerca de la Universidad de La Habana, balcón pequeño, aire en sala y habitación principal, perfecto para presupuestos ajustados."
    },
    {
        id: 12,
        nombre: "Villa Los Laureles",
        direccion: "Calle 8 #318, entre 3 y 5, El Vedado",
        metros: 200,
        precio: 38000,
        personas: 7,
        habitaciones: 4,
        banos: 2,
        mascotas: "si",
        tipo: "casa",
        contacto: "Teresa Ramírez",
        telefonos: ["+53 5 456 7890", "+53 7 987 6543"],
        fotos: ["laurel2.jpg", "bano6.png", "laurel1.jpg"],
        detalles: "Jardín grande con árboles frutales, parqueo para 2 autos, terraza con barbacoa, ideal para familias y mascotas."
    },
    {
        id: 13,
        nombre: "Paseo",
        direccion: "Calle Paseo #602, entre 21 y 23, El Vedado",
        metros: 110,
        precio: 45000,
        personas: 4,
        habitaciones: 2,
        banos: 2,
        mascotas: "no",
        tipo: "apartamento",
        contacto: "Fernando Padilla",
        telefonos: ["+53 5 555 1234", "+53 7 555 5678"],
        fotos: ["salon0.jpg", "cocina0.jpg", "cuarto0.1.jpg", "cuarto0.jpg", "bano13.png"],
        detalles: "Totalmente reformado, electrodomésticos nuevos, balcón grande, ascensor, vigilancia 24/7, parqueo subterráneo incluido."
    },
    {
        id: 14,
        nombre: "Casa Blanca",
        direccion: "Calle 11 #1004, entre 2 y 4, El Vedado",
        metros: 130,
        precio: 30000,
        personas: 5,
        habitaciones: 3,
        banos: 2,
        mascotas: "si",
        tipo: "casa",
        contacto: "Camila Suárez",
        telefonos: ["+53 5 777 3333", "+53 7 444 8888"],
        fotos: ["blanca.jpg", "blanca2.jpg", "bano12.png", "cocina8.png"],
        detalles: "Diseño minimalista, piscina pequeña, terraza con solárium, acabados de lujo, aire split en toda la casa, WiFi 70 Mbps."
    }
];

// ==================== VARIABLES GLOBALES MODAL ====================
let currentProperty = null;
let currentPhotoIndex = 0;

// ==================== RENDERIZAR TARJETAS ====================
function renderizarTarjetas(propiedadesMostrar, esBusqueda = false) {
    const container = document.getElementById('propiedadesContainer');
    const noResults = document.getElementById('noResults');
    const descubreMasDiv = document.getElementById('descubreMasContainer');
    
    if (propiedadesMostrar.length === 0) {
        container.innerHTML = '';
        noResults.style.display = 'block';
        descubreMasDiv.innerHTML = '';
        return;
    }
    
    noResults.style.display = 'none';
    
    let tarjetasAMostrar = propiedadesMostrar;
    let hayMasPropiedades = false;
    
    if (!esBusqueda && propiedadesMostrar.length > 6) {
        tarjetasAMostrar = propiedadesMostrar.slice(0, 6);
        hayMasPropiedades = true;
    }
    
    let html = '<div class="properties-grid">';
    tarjetasAMostrar.forEach(prop => {
        const mascotasTexto = prop.mascotas === 'si' ? '🐾 Sí' : '🚫 No';
        const tipoTexto = prop.tipo === 'apartamento' ? '🏢 Apartamento' : (prop.tipo === 'casa' ? '🏡 Casa' : '🎨 Estudio');
        
        html += `
            <div class="property-card" onclick="abrirModal(${prop.id})">
                <div class="property-image-card" style="background-image: url('${prop.fotos[0]}')">
                    <span class="property-type-card">${tipoTexto}</span>
                    <span class="property-pets-card">${mascotasTexto}</span>
                </div>
                <div class="property-info-card">
                    <h3 class="property-title-card">${prop.nombre}</h3>
                    <p class="property-address-card"><i class="fas fa-map-marker-alt"></i> ${prop.direccion.substring(0, 35)}...</p>
                    <div class="property-details-card">
                        <span><i class="fas fa-bed"></i> ${prop.habitaciones} habitaciones</span>
                        <span><i class="fas fa-arrows-alt"></i> ${prop.metros} m²</span>
                        <span><i class="fas fa-users"></i> ${prop.personas} personas</span>
                    </div>
                    <div class="property-price-card">${prop.precio.toLocaleString()} <span>CUP/mes</span></div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
    
    // Botón "Ver todas las propiedades"
    if (hayMasPropiedades && !esBusqueda) {
        descubreMasDiv.innerHTML = `
            <button id="btnVerTodas" class="btn btn-primary" style="background-color: #1E3A5F;">
                <i class="fas fa-building"></i> Ver todas las propiedades (${propiedadesMostrar.length})
            </button>
            <p style="font-size: 0.85rem; margin-top: 12px; color: #4A5568;">¿No encuentras lo que buscas? Ajusta los filtros o contacta con nosotros.</p>
        `;
        document.getElementById('btnVerTodas')?.addEventListener('click', () => {
            renderizarTarjetas(propiedades, true);
            descubreMasDiv.innerHTML = `
                <p style="font-size: 0.85rem; color: #4A5568;">Mostrando las ${propiedades.length} propiedades que ofrecemos actualmente. Usa los filtros para encontrar tu hogar ideal.</p>
            `;
        });
    } else {
        descubreMasDiv.innerHTML = '';
    }
}

// ==================== ABRIR MODAL ====================
function abrirModal(id) {
    currentProperty = propiedades.find(p => p.id === id);
    if (!currentProperty) return;
    
    currentPhotoIndex = 0;
    actualizarModal();
    document.getElementById('propertyModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function actualizarModal() {
    if (!currentProperty) return;
    
    document.getElementById('modalTitle').textContent = currentProperty.nombre;
    document.getElementById('modalAddress').textContent = currentProperty.direccion;
    document.getElementById('modalPrice').innerHTML = `${currentProperty.precio.toLocaleString()} <span>CUP / mes</span>`;
    document.getElementById('modalMetros').textContent = currentProperty.metros;
    document.getElementById('modalHabitaciones').textContent = currentProperty.habitaciones;
    document.getElementById('modalBanos').textContent = currentProperty.banos;
    document.getElementById('modalPersonas').textContent = currentProperty.personas;
    document.getElementById('modalMascotas').textContent = currentProperty.mascotas === 'si' ? 'Sí aceptan' : 'No aceptan';
    document.getElementById('modalTipo').textContent = currentProperty.tipo === 'apartamento' ? 'Apartamento' : (currentProperty.tipo === 'casa' ? 'Casa' : 'Estudio/Loft');
    document.getElementById('modalDetalles').textContent = currentProperty.detalles;
    document.getElementById('modalContacto').textContent = currentProperty.contacto;
    
    const telefono = currentProperty.telefonos[0].replace(/\s/g, '');
    const mensaje = `Hola%2C%20vi%20tu%20propiedad%20%22${encodeURIComponent(currentProperty.nombre)}%22%20en%20Alquileres%20Vedado%20y%20estoy%20interesado%2Fa`;
    document.getElementById('modalWhatsappBtn').href = `https://wa.me/${telefono}?text=${mensaje}`;
    
    document.getElementById('modalImage').src = currentProperty.fotos[currentPhotoIndex];
    document.getElementById('carouselCounter').textContent = `${currentPhotoIndex + 1} / ${currentProperty.fotos.length}`;
}

// ==================== CARRUSEL ====================
function nextPhoto() {
    if (!currentProperty) return;
    if (currentPhotoIndex < currentProperty.fotos.length - 1) {
        currentPhotoIndex++;
        actualizarModal();
    }
}

function prevPhoto() {
    if (!currentProperty) return;
    if (currentPhotoIndex > 0) {
        currentPhotoIndex--;
        actualizarModal();
    }
}

// ==================== FILTRAR PROPIEDADES ====================
function filtrarPropiedades() {
    const precioMax = parseInt(document.getElementById('precioMax').value) || 1000000;
    const habitacionesFiltro = document.getElementById('habitaciones').value;
    const mascotasFiltro = document.getElementById('mascotas').value;
    const tipoFiltro = document.getElementById('tipo').value;
    
    const filtradas = propiedades.filter(prop => {
        if (prop.precio > precioMax) return false;
        
        if (habitacionesFiltro !== 'cualquiera') {
            const habNum = parseInt(habitacionesFiltro);
            if (habNum === 4) {
                if (prop.habitaciones < 4) return false;
            } else {
                if (prop.habitaciones !== habNum) return false;
            }
        }
        
        if (mascotasFiltro !== 'cualquiera' && prop.mascotas !== mascotasFiltro) return false;
        if (tipoFiltro !== 'cualquiera' && prop.tipo !== tipoFiltro) return false;
        
        return true;
    });
    
    renderizarTarjetas(filtradas, true);
}

function limpiarFiltros() {
    document.getElementById('precioMax').value = '100000';
    document.getElementById('habitaciones').value = 'cualquiera';
    document.getElementById('mascotas').value = 'cualquiera';
    document.getElementById('tipo').value = 'cualquiera';
    filtrarPropiedades();
}

// ==================== FORMULARIO ANUNCIAR ====================
document.getElementById('formAnunciar').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = this.querySelector('input[placeholder="Tu nombre completo"]').value;
    const direccion = this.querySelector('input[placeholder="Dirección de la propiedad"]').value;
    const descripcion = this.querySelector('textarea').value;
    
    const mensaje = `Hola, quiero anunciar mi propiedad en Alquileres Vedado.%0A%0A*Datos del contacto:*%0ANombre: ${nombre}%0A%0A*Datos de la propiedad:*%0ADirección: ${direccion}%0ADescripción: ${descripcion}`;
    
    const numeroWhatsApp = '5351234567';
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, '_blank');
    
    this.reset();
    alert('¡Gracias! Serás redirigido a WhatsApp para completar tu solicitud.');
});

// ==================== CERRAR MODAL ====================
document.querySelector('.modal-close').addEventListener('click', () => {
    document.getElementById('propertyModal').style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    const modal = document.getElementById('propertyModal');
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

document.querySelector('.prev-btn').addEventListener('click', prevPhoto);
document.querySelector('.next-btn').addEventListener('click', nextPhoto);

// ==================== MENÚ MÓVIL ====================
document.querySelector('.mobile-menu').addEventListener('click', function() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = '#FFFFFF';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        navLinks.style.zIndex = '999';
    }
});

// ==================== EVENT LISTENERS Y CARGA INICIAL ====================
document.getElementById('btnBuscar').addEventListener('click', filtrarPropiedades);
document.getElementById('btnLimpiar').addEventListener('click', limpiarFiltros);

// Cargar 6 propiedades al inicio
renderizarTarjetas(propiedades, false);