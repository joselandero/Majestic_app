$( document ).ready(function() {

    window.onload = function () {
        if (typeof history.pushState === "function") {
            history.pushState("jibberish", null, null);
            window.onpopstate = function () {
                history.pushState('newjibberish', null, null);
                // Handle the back (or forward) buttons here
                // Will NOT handle refresh, use onbeforeunload for this.

                if($('.fondo-popup-zoom').length > 0){
                    $('.back-popup').click();
                }else{
                    $('.volver-index').click();
                }


                return;
            };
        }
        else {
            var ignoreHashChange = true;
            window.onhashchange = function () {
                if (!ignoreHashChange) {
                    ignoreHashChange = true;
                    window.location.hash = Math.random();
                    // Detect and redirect change here
                    // Works in older FF and IE9
                    // * it does mess with your hash symbol (anchor?) pound sign
                    // delimiter on the end of the URL
                    // alert(2222);
                }
                else {
                    // alert(3333);
                    ignoreHashChange = false;
                }
            };
        }
    }

    $("body").on("click", ".js_contenidos_masinfo_scroll", function(event){

        var ruta = $(this).attr('data-rutamovil');

        if(!ruta){
            ruta = $(this).attr('src');
        }

        $(this).attr('href',ruta);
        var url = $(this).attr('href');
        //window.open(url,'_blank');
        console.log(url);


        $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');

        //user-scalable=no, initial-scale=1.0, maximum-scale=1.0

        var texto_html = '<div class="fondo-popup-zoom"><div class="content-popup"><img class="img-popup" src="'+url+'"></div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('body').append(texto_html);

    });

    $("body").on("click", ".js_contenido_zoom", function(event){

        var id = $(this).attr('id');

        var contenido_totem = $(id).html();

        if(!$(this).hasClass('no_zoom')){
            $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');
        }

        var texto_html = '<div class="fondo-popup-zoom"><div class="content-popup">' + contenido_totem + '</div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('body').append(texto_html);

    });

    $("body").on("click", ".js_contenidos_masinfo_scroll", function(event){

        var ruta = $(this).attr('data-rutamovil');

        $(this).attr('href',ruta);
        var url = $(this).attr('href');
        //window.open(url,'_blank');
        console.log(url);


        $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');

        //user-scalable=no, initial-scale=1.0, maximum-scale=1.0

        var texto_html = '<div class="fondo-popup-zoom"><div class="content-popup"><img class="img-popup" src="'+url+'"></div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('body').append(texto_html);

    });

    $('body').on('click','a.volver-index,a.header-logo,a.sidebar-logo',function (e) {

        e.preventDefault();
        //location.reload();
        var si_url = $('#si_url').val();

        if(si_url == 1){
            document.location.href="/";
        }else{
            location.href ="./";
        }

    });

    $('body').on('click','.back-popup',function(){
        $('.fondo-popup-zoom').remove();
        $('meta[name=viewport]').attr('content', 'user-scalable=no, initial-scale=1.0, maximum-scale=1.0');
    });

    $("body").on("click", ".js_contenidos_masinfo,.restaurante_ficha_carta_botton", function(event){

        var img = $(this).attr('data-imagen');

        if(img.indexOf(".png") == '-1' || img.indexOf(".PNG") == '-1'){
            img = img + '.png';
        }

        if(img.indexOf(".jpg.png") > '-1'){
            img = $(this).attr('data-imagen');
        }

        //alert(img);
        var id_centro = $('#id_centro_general').val();

        var url = 'https://live.feeltourist.com/majestic/contenido/centro_'+id_centro+'/mas_info/'+img;

        $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');

        var texto_html = '<div style="display: none" class="fondo-popup-zoom"><div class="content-popup content-img-zoom-scroll"><img class="img-popup" src="'+url+'"></div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('.fondo-popup-zoom').remove();
        $('body').append(texto_html);
        $('.fondo-popup-zoom').fadeIn(500);

    });

    $("body").on("click", ".js_contenidos_masinfo_jpg", function(event){

        var img = $(this).attr('data-imagen')+'.jpg';

        //alert(img);
        var id_centro = $('#id_centro_general').val();

        var url = 'https://live.feeltourist.com/majestic/contenido/centro_'+id_centro+'/mas_info/'+img;

        $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');

        var texto_html = '<div style="display: none" class="fondo-popup-zoom"><div class="content-popup content-img-zoom-scroll"><img class="img-popup" src="'+url+'"></div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('.fondo-popup-zoom').remove();
        $('body').append(texto_html);
        $('.fondo-popup-zoom').fadeIn(500);

    });


    $("body").on("click", ".js_contenidos_masinfo_jpg_idiomas", function(event){

        event.preventDefault();

        var imagen = $(this).attr('data-imagen');
        var id_centro = $('#id_centro_input').val();

        var datos = {'nombre_imagen': imagen};

        $.ajax({
            url: './index.php?pagina=cartas_idiomas',
            data: datos,
            type:'POST',
            beforeSend: function(xhr) {
                //xhr.setRequestHeader("Authorization", "Basic "+btoa(username+':'+password));
            },
            success: function(response) {

                $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');
                $('body').append(response);

            },error: function(err) {
                //alert(JSON.stringify(err));
            }
        });

    });

    $('body').on('click','.content_carta_izquierda',function(e){

        var id = $(this).attr('id');

        $('.content_carta_izquierda').removeClass('active');
        $(this).addClass('active');

        $('.img-popup-carta').stop();
        $('.img-popup-carta').fadeOut(500).promise().done(function(){
            $(id).fadeIn(500);
        });

    });


    $("body").on("click", ".js_contenidos_masinfo_idioma,.content_carta_franja", function(event){

        var idioma = $('#id_idioma_general').val();
        var img = $(this).attr('data-imagen')+'_'+idioma+'.jpg';

        //alert(img);
        var id_centro = $('#id_centro_general').val();

        var url = 'https://live.feeltourist.com/majestic/contenido/centro_'+id_centro+'/mas_info/'+img+'?v=3';

        $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');

        var texto_html = '<div style="display: none" class="fondo-popup-zoom"><div class="content-popup content-img-zoom-scroll"><img class="img-popup" src="'+url+'"></div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('.fondo-popup-zoom').remove();
        $('body').append(texto_html);
        $('.fondo-popup-zoom').fadeIn(500);

    });

    //$(".enlace-pagina").click(function(e){
    $( "body" ).on( "click", ".enlace-pagina", function(e){

            e.preventDefault();

            var id = $(this).attr('data-enlace');

            if(id != '#'){

                $('#sidebar-tap-close').click();

                var id_contenido = id.split('-');

                var id_contenido_secundario = $(this).attr('data-contenido');

                if(!id_contenido_secundario){
                    id_contenido_secundario = 0;
                }

                /*if(id == 'calendario'){
                    var datos = {'pagina':'calendario'};
                }else{
                    var datos = {'pagina':'contenidos','id_contenido': id_contenido[1]};
                }*/

                if(id.indexOf("categoria") > -1){
                    var datos = {'pagina':'contenidos','id_contenido': id_contenido[1],'id_contenido_secundario':id_contenido_secundario};
                }else{
                    var datos = {'pagina':id};
                }

                $.ajax({
                    url: './index.php',
                    data: datos,
                    type:'GET',
                    beforeSend: function(xhr) {
                        //xhr.setRequestHeader("Authorization", "Basic "+btoa(username+':'+password));
                    },
                    success: function(json){
                        //console.log(json);
                        $('#content-general').html(json);
                        $('body').scrollTop(0);
                    },
                    error: function(err) {
                        //alert(JSON.stringify(err));
                    }
                });
            }

            return false;

        });


    //$(".enlace-pagina").click(function(e){
    $( "body" ).on( "click", ".enlace-totem", function(e){

        e.preventDefault();

        var id = $(this).attr('data-enlace');

        $('#sidebar-tap-close').click();

        var id_contenido = id.split('-');
        var id_contenido_secundario = $(this).attr('data-contenido');

        /**
         * If titulo_seccion data is present we use it.
         * Else we use children div html content as before.
         */
        var titulo_seccion = $(this).attr('data-titulo_seccion');
        if (titulo_seccion === undefined){
            titulo_seccion = $(this).children('div').html();
        }

        var carpeta = $(this).attr('data-carpeta');

        var datos = {'pagina':'contenidos_totem','id_contenido': id_contenido[1],'id_contenido_secundario':id_contenido_secundario,'titulo_seccion':titulo_seccion,'carpeta':carpeta};

        $.ajax({
            url: './index.php',
            data: datos,
            type:'GET',
            beforeSend: function(xhr) {
                //xhr.setRequestHeader("Authorization", "Basic "+btoa(username+':'+password));
            },
            success: function(json){
                //console.log(json);
                $('#content-general').html(json);
                $('body').scrollTop(0);
            },
            error: function(err) {
                //alert(JSON.stringify(err));
            }
        });


        return false;

    });


    $( "body" ).on( "click", ".actividad-popup", function(e){
        e.preventDefault();

        var id_actividad = $(this).attr('id');
        console.log(id_actividad);

        return false;
    });

    $( "body" ).on( "click", ".dia-semana-actividades", function(e){
        e.preventDefault();

        var id_fecha_actividad = $(this).attr('id');

        $('.calendar-hours').addClass('displaynone');
        $(id_fecha_actividad).removeClass('displaynone');

        var fecha_calendario = $(this).attr('data-fecha_texto');
        $('#fecha_actual_calendario').html(fecha_calendario);

        $('.dia-semana-actividades').removeClass('taken-day');
        $('.dia-semana-actividades').removeClass('clear-day');
        $('.dia-semana-actividades').addClass('clear-day');

        $(this).removeClass('clear-day');
        $(this).addClass('taken-day');


        return false;

    });

    $( "body" ).on( "click", ".content-destinos", function(e){
        e.preventDefault();

        var id_destino = $(this).attr('id');

        $('.content-paises').css('display','none');
        $(id_destino).css('display','block');
        $('.btn-atras-destinos').css('display','block');
        $('.content-destinos').css('display','none');
        $('.content-absolute').addClass('content-hoteles-paises');

        return false;

    });

    $( "body" ).on( "click", ".btn-atras-destinos", function(e){
        e.preventDefault();

        var id_destino = $(this).attr('id');

        $('.content-paises').css('display','none');
        $('.content-destinos').css('display','block');
        $('.btn-atras-destinos').css('display','none');
        $('.content-absolute').removeClass('content-hoteles-paises');


        return false;

    });


    $( "body" ).on( "click", ".content-idioma", function(e){

        e.preventDefault();

        var id = $(this).attr('id');
        var id_idioma = id.split('_');

        var datos = {'id_idioma': id_idioma[1]};

        var id_hotel = $(this).attr('data-hotel');

        $.ajax({
            url: './index.php',
            data: datos,
            type:'POST',
            beforeSend: function(xhr) {
                //xhr.setRequestHeader("Authorization", "Basic "+btoa(username+':'+password));
            },
            success: function(json){
                //window.location.href = "index.php?id_hotel=" + id_hotel;
                window.location.href = "";
                /*console.log(json);*/
            },
            error: function(err) {
                //alert(JSON.stringify(err));
            }
        });

        return false;

    });

    /********** Cartas Menu Restaurantes *************/

    $("body").on("click", ".js_contenidos_masinfo_sinestilos", function(event){

        event.preventDefault();

        var img = $(this).attr('data-imagen') + '.jpg';
        var id_centro = $('#id_centro_general').val();

        var url = 'https://live.feeltourist.com/majestic/contenido/centro_'+id_centro+'/mas_info/'+img;

        var contenido = $(this).attr('data-contenido');

        if(contenido){
            var texto_contenido = '<div class="texto_contenido_popup">'+contenido+'</div>';
        }else{
            var texto_contenido = '';
        }

        $('meta[name=viewport]').attr('content', 'user-scalable=yes, initial-scale=1.0, maximum-scale=3.0');

        var texto_html = '<div style="display: none" class="fondo-popup-zoom"><div class="content-popup content-img-zoom-scroll"><img class="img-popup" src="'+url+'">'+texto_contenido+'</div>' +
            '<div class="back-popup"><img src="https://live.feeltourist.com/majestic/contenido/_general/iconos/back.svg" alt=""></div>' +
            '</div>';

        $('.fondo-popup-zoom').remove();
        $('body').append(texto_html);
        $('.fondo-popup-zoom').fadeIn(500);

    });


});

function onBackKeyDown() {
    console.log('jkdaskjdhahs');
}

let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener('beforeInstall', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'block';
});

installBtn.addEventListener('click', async () => {
    console.log("---");
    if(deferredPrompt){
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log({ outcome });
        deferredPrompt = null;
        installBtn.style.display = 'none';
    }
})