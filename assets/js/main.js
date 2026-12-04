

document.addEventListener('DOMContentLoaded', function () {

  
    var PUNTO_CORTE_MENU = 992; 

    var botonMenu = document.getElementById('btn-menu');
    var menu = document.getElementById('menu-principal');

    if (botonMenu && menu) {
        var icono = botonMenu.querySelector('i');

      
        function establecerMenu(abierto) {
            menu.classList.toggle('abierto', abierto);
            botonMenu.setAttribute('aria-expanded', String(abierto));
            botonMenu.setAttribute(
                'aria-label',
                abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
            );
            if (icono) {
                icono.classList.toggle('fa-bars', !abierto);
                icono.classList.toggle('fa-xmark', abierto);
            }
        }

       
        botonMenu.addEventListener('click', function () {
            establecerMenu(!menu.classList.contains('abierto'));
        });

      
        window.addEventListener('resize', function () {
            if (window.innerWidth > PUNTO_CORTE_MENU) {
                establecerMenu(false);
            }
        });

       
        document.addEventListener('keydown', function (evento) {
            if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
                establecerMenu(false);
                botonMenu.focus();
            }
        });
    }



    var UMBRAL_SCROLL = 500; 

    var botonSubir = document.querySelector('.btn-volver-arriba');

    if (botonSubir) {
       
        function actualizarBotonSubir() {
            var scrollActual = window.pageYOffset || document.documentElement.scrollTop;
            botonSubir.classList.toggle('visible', scrollActual > UMBRAL_SCROLL);
        }

        window.addEventListener('scroll', actualizarBotonSubir, { passive: true });
        window.addEventListener('pageshow', actualizarBotonSubir);

       
        actualizarBotonSubir();
        
    }

});
