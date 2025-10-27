document.addEventListener('DOMContentLoaded', function() {
    const xhttp = new XMLHttpRequest();

    xhttp.open('GET', '../data/data.json', true);
    xhttp.send();

    xhttp.onreadystatechange = function() {
        if (xhttp.readyState === 4 && this.status === 200) {
            const data = JSON.parse(xhttp.responseText);

            //Nav header
            let header = document.getElementById('header');
            if (header && data.nav) {
                header.innerHTML = '';

                for (let item of data.nav) {
                    header.innerHTML += `
                        <nav class="nav_top">
                            <a href=".."><img src="${item.logo_url}" class="nav_logo"></a>
                            <div class="nav_menu">
                                <a href="${item.first_page}" class="nav_page">Catálogo</a>
                                <a href="${item.second_page}" class="nav_page">Libros Ilustrados</a>
                                <a href="${item.third_page}" class="nav_page">Edición Especial</a>
                                <a href="${item.contact_page}" class="nav_page">Contacto</a>
                            </div>
                        </nav>
                    `;
                }
            }

            //Nav footer
            let footer = document.getElementById('footer');
            if (footer && data.nav) {
                footer.innerHTML = '';

                for (let item of data.nav) {
                    footer.innerHTML += `
                        <nav class="nav_bottom">
                            <a href="..">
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
                                <a href="${item.preguntas}" class="nav_list nav_custom">Preguntas Frecuentes</a>
                                <a href="${item.legal}" class="nav_list nav_custom">Términos y Condiciones</a>
                            </div>

                            <div class="nav_column">
                                <h3>Descargas</h3>
                                <a href="${item.appstore}" class="nav_list">App Store</a>
                                <a href="${item.googleplay}" class="nav_list">Google Play</a>
                            </div>
                        </nav>
                    `;
                }
            }

            //Contacto y redes
            let contacto = document.getElementById('contacto');
            if (contacto && data.contact_page) {
                contacto.innerHTML = '';

                for (let item of data.contact_page) {
                    contacto.innerHTML += `
                        <div class="container_redes">
                            <h2 class="form_list">Seguinos en las Redes</h2>
                            <a href="${item.url_insta}" class="list_redes"><img class="logo_redes" src="${item.logo_insta}" alt="">Instagram</a>
                            <a href="${item.url_face}" class="list_redes"><img class="logo_redes" src="${item.logo_face}" alt="">Facebook</a>
                            <a href="${item.url_yt}" class="list_redes"><img class="logo_redes" src="${item.logo_yt}" alt="">Youtube</a>
                        </div>

                        <div class="container_contact">
                            <h2 class="form_list">Envíanos un mensaje</h2>
                            <form action="#" method="POST">
                                <div class="form_list"><input placeholder="Nombre" type="text" id="name" name="name" required></div>
                                <div class="form_list"><input placeholder="Correo Electrónico" type="email" id="email" name="email" required></div>
                                <div class="form_list"><textarea placeholder="Mensaje" id="message" name="message" rows="5" required></textarea></div>
                                <div class="button_container"><button class="button shrink" type="submit">Enviar Mensaje</button></div>
                            </form>
                        </div>

                        <div class="container_newsletter">
                            <h2>Suscribíte al Newsletter</h2>
                            <p style="padding-right: 20px;">¡Sé el primero en recibir todas las novedades y ofertas!</p>
                            <div><input type="email" placeholder="Correo Electrónico" required></input></div>
                            <div><button class="button shrink" type="submit">Suscribirme</button></div>
                        </div>
                    `;
                }
            }
        }
    };
});