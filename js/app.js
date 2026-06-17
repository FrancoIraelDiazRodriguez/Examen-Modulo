const API_URL = '/api/servers';

    
function renderizarTarjeta(server) {

    const tarjeta = `
        <div class="tarjeta" data-id="${server.id}">
            <button class="btn_eliminar" data-id="${server.id}">Eliminar</button>
            <h3>${server.nombre}</h3>
            <p>CPU: <span>${server.cpu} núcleos</span></p>
            <p>RAM: <span>${server.ram} GB</span></p>
            <p>Almacenamiento: <span>${server.almacenamiento}</span></p>
            <p>Presupuesto: <span>${server.presupuesto}€</span></p>
        </div>
    `;

    $('#lista_servers').append(tarjeta);
}


function cargarServers() {
    fetch(API_URL)
        .then(response => response.json())
        .then(servers => {
            $('#lista_servers').empty();
            servers.forEach(server => renderizarTarjeta(server));
        });
}


$('#form_server').on('submit', function (event) {
    event.preventDefault();

    limpiarErrores();

    const nuevoServer = {
        nombre:         $('#nombre').val().trim(),
        cpu:            $('#cpu').val(),
        ram:            $('#ram').val(),
        almacenamiento: $('#almacenamiento').val().trim(),
        presupuesto:    $('#presupuesto').val()
    };

    let esValido = true;

    if (!nuevoServer.nombre) {
        mostrarError('#nombre', 'El nombre es obligatorio');
        esValido = false;
    }
    if (!nuevoServer.ram) {
        mostrarError('#ram', 'La cantidad de memoria ram debe ser mayor que 4');
        esValido = false;
    }
    
    if (nuevoServer.almacenamiento === '') {
        mostrarError('#almacenamiento', 'Debes seleccionar un tipo de almacenamiento para el servidor');
        esValido = false;
    }
    if (nuevoServer.cpu == 0 || nuevoServer.cpu > 2) {
        mostrarError('#cpu', 'La cantidad de núcleos del servidor debe ser mayor que 2');
        esValido = false;
    }
    if (!nuevoServer.presupuesto || nuevoServer.presupuesto >= 700) {
        mostrarError('#presupuesto', 'El presupuesto es obligatorio y debe ser menor que 700 euros');
        esValido = false;
    }

    if (!esValido) return;

    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoServer)
    })
    .then(response => response.json())
    .then(serverGuardado => {
        renderizarTarjeta(serverGuardado);
        $('#form_server')[0].reset();
    });
});

function mostrarError(selector, mensaje) {
    const input = $(selector);
    input.addClass('error');
    $('<span>')
        .addClass('mensaje_error')
        .text(mensaje)
        .appendTo(input.closest('.campo'));
}

function limpiarErrores() {
    $('.error').removeClass('error');
    $('.mensaje_error').remove();
}

$(document).on('click', '.btn_eliminar', function () {
    const id = $(this).data('id');

    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(() => {
            $(`.tarjeta[data-id="${id}"]`).remove();
        });
});


$(document).ready(function () {
    cargarServers();
});
$("#num").on("input", function () {
  const valor = Number($(this).val());
  if ($(this).val() !== "" && valor < 2) {
    $(this).val(2);
  }
});