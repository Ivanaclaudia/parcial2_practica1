document.addEventListener('DOMContentLoaded', function() {
    const xhttp = new XMLHttpRequest();

    xhttp.open('GET', 'data/data.json', true);
    xhttp.send();

    xhttp.onreadystatechange = function() {
        if (xhttp.readyState === 4 && this.status === 200) {
            const data = JSON.parse(xhttp.responseText);

            //Nav header
            let header = document.getElementById('header');
            if (header && data.nav_in) {
                header.innerHTML = '';

                for (let item of data.nav_in) {
                    header.innerHTML += `
                        <nav class="nav_top">
                            <a href="#"><img src="${item.logo_url}" class="nav_logo"></a>
                            <div class="nav_menu">
                                <a href="${item.first_page}" class="nav_page">Catálogo</a>
                                <a href="${item.second_page}" class="nav_page">Libros Ilustrados</a>
                                <a href="${item.third_page}" class="nav_page">Edición Especial</a>
                                <a href="${item.contact_page}" class="nav_page">Contacto</a>
                            </div>
                        </nav>
                        <div class="img_container">
                            <img src="${item.imagen}" class="header_img">
                        </div>
                    `;
                }
            }

            //Nav footer
            let footer = document.getElementById('footer');
            if (footer && data.nav_in) {
                footer.innerHTML = '';

                for (let item of data.nav_in) {
                    footer.innerHTML += `
                        <nav class="nav_bottom">
                            <a href="#">
                                <img class="nav_logo" src="${item.logo_url}">
                            </a>

                            <div class="nav_column">
                                <h3>Enlaces</h3>
                                <a href="${item.first_page}" class="nav_list">Ofertas</a>
                                <a href="${item.second_page}" class="nav_list">Bestsellers</a>
                                <a href="${item.third_page}" class="nav_list">Colecciones</a>
                                <a href="${item.contact_page}" class="nav_list">Contacto</a>
                            </div>

                            <div class="nav_column">
                                <h3>Ayuda</h3>
                                <a href="${item.sucursales}" class="nav_list">Sucursales</a>
                                <a href="${item.envio}" class="nav_list">Métodos de envío</a>
                                <a href="${item.pago}" class="nav_list">Medios de pago</a>
                                <a href="${item.pago}" class="nav_list nav_custom">Preguntas Frecuentes</a>
                                <a href="${item.preguntas}" class="nav_list nav_custom">Términos y Condiciones</a>
                            </div>

                            <div class="nav_column">
                                <h3>Descarga la App</h3>
                                <a href="${item.appstore}" class="nav_list">App Store</a>
                                <a href="${item.googleplay}" class="nav_list">Google Play</a>
                            </div>
                        </nav>
                    `;
                }
            }

            //Tarjetas de la página principal
            let section_dir = document.getElementById('section_dir');
            if (section_dir && data.homepage) {
                section_dir.innerHTML = '';

                for (let item of data.homepage) {
                    section_dir.innerHTML += `
                        <a class="card_dir" href="${item.href}">
                            <img src="${item.imagen}" class="card_img">
                            <div class="card_overlay">
                                <h4>${item.titulo}</h4>
                            </div>
                        </a>
                    `;
                }
            }
        }
    };
});
