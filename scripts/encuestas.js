$( document ).ready(function() {

    //Load para las encuestas
    $("body").on("click", ".loadEncuestas", function(event) {
        event.preventDefault();

        var href = $(this).attr('href');

        $.ajax({
            url:   'index.php?ajax='+href,
            type:  'post',
            beforeSend: function () {
                //$("#resultado").html("Procesando, espere por favor...");
            },
            success:  function (response) {
                $('body').append('<div class="fondo_encuesta">'+response+'</div>');
            },
            error: function (request, status, error) {
                //recibo la respuesta del servidor.
                removeOverlayContentLoadingGif();
                $("body").append("<div id='overlayLoadingContent' class='loadingBg closeWrapper back'><span class='back'>Sin conexión</span></div>");

                setTimeout(function() {
                    $("#overlayLoadingContent").fadeOut("200", function() {
                        $(this).find(".back").click();
                    });
                }, 2000);
            }
        });

    });

    $('body').on('click','.circulo-opinion',function(){

        var id_pregunta = $(this).parent().attr('data-id_pregunta');
        var valor_respuesta = $(this).attr('data-id-respuesta');

        if($(this).hasClass('selected')){
            $(this).parent().children().removeClass('selected');
            $('#pregunta_'+id_pregunta).val("");
            return;
        }

        $(this).parent().children().removeClass('selected');
        $(this).addClass('selected');

        $('#pregunta_'+id_pregunta).val(valor_respuesta);

    });

    $('body').on('click','.content-palabra-tipo3',function(){

        var id_pregunta = $(this).parent().parent().attr('data-pregid');
        var valor_respuesta = $(this).attr('data-id-respuesta');

        if($(this).hasClass('selected')){
            $(this).parent().children().removeClass('selected');
            $('#pregunta_'+id_pregunta).val("");
            return;
        }

        $(this).parent().children().removeClass('selected');
        $(this).addClass('selected');

        $('#pregunta_'+id_pregunta).val(valor_respuesta);

    });

    $('body').on('click','.content-boton-pagina',function(){
        var numero_pagina = $(this).attr('data-numero_pagina');
        $('.pagina_encuesta').css('display','none');
        $('#pagina_encuesta_' + numero_pagina).fadeIn(1000);
        $('.content-encuesta').scrollTo(0);

        // $(".ui-keyboard").attr("style", "display: none !important");

        if(numero_pagina == 'enviada'){

            var array_idiomas = {'1':'es','2':'en','3':'de','4':'pt','5':'it','6':'fr'};
            var idioma_activo = $('.idiomaActivo').html();

            var comentario_encuesta = $('.tipo-comentario-encuesta.selected').children('p').html() + ' ' + $('#comentario_encuesta').val();
            var nombre_encuesta = $('#encuenta_nombre_apellido').val();
            var email_encuesta = $('#encuesta_email').val();
            var telefono_encuesta = '+' + $('#encuesta_codigo_pais').val() + ' ' + $('#encuesta_numero_telefono').val();
            var numero_habitacion_encuesta = $('#encuesta_numero_habitacion').val();

            var fecha_encuesta =  new Date();
            fecha_encuesta = fecha_encuesta.getFullYear() + "-" + ("0" + (fecha_encuesta.getMonth() + 1)).slice(-2) + "-" + ("0" + (fecha_encuesta.getDate() + 1)).slice(-2);

            var numero_encuesta = Math.floor(Math.random() * 100000);

            var arrayPreguntas = [];
            $('.input-encuesta-valor').each(function(){

                if($(this).val()){
                    arrayPreguntas.push({"pregid":$(this).attr('data-id_pregunta'),
                        "tipopregid":$(this).attr('data-tipopregid'),
                        "areanegid":$(this).attr('data-areanid'),
                        "respid":$(this).val(),
                        "score":"",
                        "comentario":""});
                }

            });

            //Por ahora ponemos el id encuesta de forma manual, se lo tendremos que pasar ede forma manual
            var id_encuesta = 1;

            var respuesta = {
                "id_encuesta": id_encuesta,
                "auto":"IB" + numero_encuesta,
                "pin":"cfcd208495d565ef66e7dff9f98764daib",
                "sid":"385",
                "did":"4362067cd871",
                "lang":array_idiomas[idioma_activo],
                "date":fecha_encuesta,
                "origen":"10",
                "comentario":comentario_encuesta,
                "nombre":nombre_encuesta,
                "email":email_encuesta,
                "tfno":telefono_encuesta,
                "aux1":numero_habitacion_encuesta,
                "aux2":"",
                "survey":arrayPreguntas
            };

            $.ajax({
                type: "POST",
                dataType: 'json',
                url: "lib/add_encuesta.php",
                data: {
                    surveyres: JSON.stringify(respuesta)
                },
                success: function(response) {
                    var parametros = {'actualizar_estadisticas': '1','seccion':'encuestas','subseccion':'enviado','identificador':''};


                    alert(response);

                    // $.ajax({
                    //     data:  parametros,
                    //     url:   '../totem/lib/lib_estadisticas.php',
                    //     type:  'post',
                    //     beforeSend: function () {
                    //         //$("#resultado").html("Procesando, espere por favor...");
                    //     },
                    //     success:  function (response) {
                    //         alert(response);
                    //     },
                    //     error: function (request, status, error) {
                    //         //alert('sdasd');
                    //     }
                    // });
                }
            });

            // $.ajax({
            //     type: "POST",
            //     dataType: 'json',
            //     url: "https://www.evalnova.com/h4oPlus/_extacc/setagnostic.php",
            //     data: {
            //         surveyres: JSON.stringify(respuesta)
            //     },
            //     success: function(response) {
            //         var parametros = {'actualizar_estadisticas': '1','seccion':'encuestas','subseccion':'enviado','identificador':''};
            //
            //         $.ajax({
            //             data:  parametros,
            //             url:   '../totem/lib/lib_estadisticas.php',
            //             type:  'post',
            //             beforeSend: function () {
            //                 //$("#resultado").html("Procesando, espere por favor...");
            //             },
            //             success:  function (response) {
            //                 //alert(response);
            //             },
            //             error: function (request, status, error) {
            //                 //alert('sdasd');
            //             }
            //         });
            //     }
            // });

            setTimeout(function(){
                $('.fondo_encuesta').remove();
            }, 3000);
        }

    });

    $('body').on('click','.tipo-comentario-encuesta',function(){

        $('.tipo-comentario-encuesta').removeClass('selected');
        $(this).addClass('selected');


    });

    $("body").on('click','.fondo_encuesta',function(e){
        if(e.target == this){
            $('.fondo_encuesta').remove();
        }
    });

});