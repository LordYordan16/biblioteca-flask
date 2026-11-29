function guardarSesion(data) {
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("rol", data.rol);
    localStorage.setItem("username", data.username);
}

function cerrarSesion() {
    localStorage.clear();
    window.location.href = "/";
}

function authFetch(url, options) {
    options = options || {};
    options.headers = Object.assign({}, options.headers || {});
    let token = localStorage.getItem("token");
    if (token) {
        options.headers["Authorization"] = "Bearer " + token;
    }
    return fetch(url, options).then(response => {
        if (response.status === 401 || response.status === 422) {
            localStorage.clear();
            alert("Debe iniciar sesión (o su sesión expiró)");
            window.location.href = "/ingresar";
        }
        return response;
    });
}

document.addEventListener("DOMContentLoaded", function () {
    let zona = document.getElementById("zonaUsuario");
    if (!zona) return;

    let username = localStorage.getItem("username");
    if (username) {
        zona.innerHTML = '<span class="me-3">👤 ' + username +
            ' <span class="badge bg-secondary">' + localStorage.getItem("rol") + '</span></span>' +
            '<button class="btn btn-outline-light btn-sm" onclick="cerrarSesion()">Cerrar sesión</button>';
    } else {
        zona.innerHTML = '<a class="btn btn-outline-light btn-sm" href="/ingresar">Iniciar sesión</a>';
    }
});