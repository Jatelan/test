$( document ).ready(function() {
  const audio=document.getElementById('audio');
  const playBtn = document.getElementById('playPause');
  const progress= document.getElementById('progress');
  const progressContainer= document.getElementById('progressContainer');
  let isPlaying = false;
  playBtn.addEventListener('click', () =>{
      if(!isPlaying){
          audio.play()
          .then(() =>{
              playBtn.innerHTML='<img src="_img/pausa.png" alt="pausa">';
              isPlaying = true;
          })
          .catch(error =>{
              console.log("Error al reproducir", error);
          });
      }else{
          audio.pause();
          playBtn.innerHTML='<img src="_img/play-bco.png" alt="play">';
          isPlaying=false;
      }
  });
  audio.addEventListener('ended', () => {
      isPlaying = false;
      playBtn.innerHTML ='<img src="_img/play-bco.png" alt="play">';
      progress.style.width ='0%';
  })
  audio.addEventListener('timeupdate', () =>{
    const percent = (audio.currentTime / audio.duration)*100;
    progress.style.width = percent+'%';
  });
  progressContainer.addEventListener('click', (e) =>{
    const width= progressContainer.clientWidth;
    const clicX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clicX/width)*duration;
  });
  $('.close').click(function(){
    $('#modal-backdrop, .modal, .info-emocion').hide();
  });
  $('.pboton').click(function(){
    var vrMostrar=$(this).attr('data-mostrar');
    $('#Mdlcol1 div').removeClass();
    $('#Mdlcol1 div').addClass('ptexto');
    if(vrMostrar=='cuido'){
        $('#Mdlcol1 img').attr('src','_img/cuido.png');
        $('#Mdlcol1 div').html('Cuido mi imagen y presencia');
        $('#Mdlcol1 div').addClass('tnaranja');
        $('#Mdlcol2 p').html('¡Tú eres el reflejo de nuestra imagen! Cumplir con nuestro código de vestimenta te ayudará a que <span class="bold">los Clientes te perciban como alguien confiable y profesional.</span>');
        $('#source').attr('src','_mp3/Cuido mi imagen.mp3'); 
    }else if(vrMostrar=='respeto'){
        $('#Mdlcol1 img').attr('src','_img/respeto.png');
        $('#Mdlcol1 div').html('Respeto y soy cordial');
        $('#Mdlcol1 div').addClass('tverde');
        $('#Mdlcol2 p').html(' Una actitud de respeto y cordialidad te abrirá las puertas para llevar una conversación en la que <span class="bold">el Cliente tenga apertura a escucharte y establecer un compromiso</span> de pago.');
        $('#source').attr('src','_mp3/Respeto y soy Cordial.mp3');
    }else if(vrMostrar=='escucho'){
        $('#Mdlcol1 img').attr('src','_img/escucho.png');
        $('#Mdlcol1 div').html('Escucho');
        $('#Mdlcol1 div').addClass('tamarillo');
        $('#Mdlcol2 p').html('Escuchar con atención cada detalle de lo que te cuenta tu Cliente, te permitirá <span class="bold">personalizar la atención</span> que le brindas.');
        $('#source').attr('src','_mp3/Escucho.mp3');
    }else if(vrMostrar=='soyempatico'){
        $('#Mdlcol1 img').attr('src','_img/soy.png');
        $('#Mdlcol1 div').html('Soy Empático');
        $('#Mdlcol1 div').addClass('tagua');
        $('#Mdlcol2 p').html('Ser empático es <span class="bold"> cuidar las emociones de nuestros Clientes.</span> Escucha lo que tiene que decir y muestra interés y comprensión.'); 
        $('#source').attr('src','_mp3/Soy Empático.mp3');
    }else if(vrMostrar=='informo'){
        $('#Mdlcol1 img').attr('src','_img/informo.png');
        $('#Mdlcol1 div').html('Informo');
        $('#Mdlcol1 div').addClass('tnaranja');
        $('#Mdlcol2 p').html('Para brindar la mejor atención, es fundamental que <span class="bold">conozcas a la perfección los productos y servicios</span> que están a la disposición de tu Cliente. <span class="bold">¡Muéstrate como experto y gánate la confianza de tus Clientes!</span>');
        $('#source').attr('src','_mp3/Informo.mp3');
    }else if(vrMostrar=='soluciono'){
        $('#Mdlcol1 img').attr('src','_img/soluciono.png');
        $('#Mdlcol1 div').html('Soluciono');
        $('#Mdlcol1 div').addClass('tamarillo');
        $('#Mdlcol2 p').html('Al ofrecer una solución, asegúrate de que sea viable y realista. Para ello, define promesas de pago <span class="bold">específicas, medibles y alcanzables.</span>');
        $('#source').attr('src','_mp3/Soluciono.mp3');
    }else if(vrMostrar=='soyhonesto'){
        $('#Mdlcol1 img').attr('src','_img/soyhonesto.png');
        $('#Mdlcol1 div').html('Soy honesto y ético');
        $('#Mdlcol1 div').addClass('tnaranja');
        $('#Mdlcol2 p').html('<span class="bold">¡No hay nada más confiable que la honestidad!</span> Demuestra que llevas contigo nuestros valores y <span class="bold">siempre haz lo correcto.</span>');
        $('#source').attr('src','_mp3/Soy honesto y ético .mp3');
    }else if(vrMostrar=='recupero'){
        $('#Mdlcol1 img').attr('src','_img/recupero.png');
        $('#Mdlcol1 div').html('Recupero');
        $('#Mdlcol1 div').addClass('tlila');
        $('#Mdlcol2 p').html('Recuerda que tu objetivo como Asesor Financiero es lograr el bienestar económico de tus Clientes, esto significa que debes <span class="bold">procurar que se pongan al corriente con su Crédito.</span>');
        $('#source').attr('src','_mp3/Recupero.mp3');
    }else if(vrMostrar=='oriento'){
        $('#Mdlcol1 img').attr('src','_img/oriento.png');
        $('#Mdlcol1 div').html('Oriento');
        $('#Mdlcol1 div').addClass('tamarillo');
        $('#Mdlcol2 p').html('Es importante que ofrezcas ayuda y recomendaciones que orienten a tus Clientes a <span class="bold">elegir las mejores soluciones.</span>');
        $('#source').attr('src','_mp3/Oriento.mp3'); 
    }
    var audio = document.getElementById('audio');
    audio.load();
    fnModal('mdlPrincipios');
    window.scrollTo(0, 0);
  });
  $('.clink').click(function(){
    var vrMostrar=$(this).attr('data-mostrar');
    $('#dvMeu').hide();
    $('#'+vrMostrar+',#back').show();
  });

  $('#back').click(function(){
    $('#dvProtocolos, #dvChumana, #dvPrincipios, #back').hide();
    $('#dvMeu').show();
  });

  $('.link').click(function(){
    var vrLink=$(this).attr('data-link');
    window.open(vrLink, "_blank");
  });


  $('.opModal').click(function(){
    var vrMostrar=$(this).attr('data-mostrar');
    if(vrMostrar=='inteligencia'){
      $('#title-calidad').html('Inteligencia emocional');
      $('#title-calidad').css('background-color','#FFB56B');
      $('#Rvideo img.link ').attr('data-link','https://drive.google.com/file/d/1Kj5lFs4_cWFu1E6_3-l1aDtSHE3dihF3/view?usp=sharing');
      $('#cont-body').html('<div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es la inteligencia emocional?</span><br>Es la habilidad de percibir, expresar y valorar sentimientos y emociones de manera adecuada; nos ayuda a comprender, regular y modificar los estados emocionales de uno mismo, familiares, colaboradores y Clientes.</p></div><p class="calidadh-title">Permite autorregular nuestras emociones, lo cual genera una mejor relación con los Clientes, a través de:</p><div class="col2"><img src="_img/duda.png" alt="imagen" class="t2"><p><span class="bold">Conciencia de sí mismo:</span> capacidad de reconocer y comprender estados de ánimo y emociones, a nivel profesional y de nuestro Cliente, así como su efecto sobre la Gestión.</p></div><div class="col2"><img src="_img/duda.png" alt="imagen" class="t2"><p><span class="bold">Autorregulación:</span> capacidad de controlar los impulsos emocionales, suspender el juicio y pensar antes de actuar en una situación de conflicto o con un Cliente difícil.</p></div><div class="col2"><img src="_img/feliz.png" alt="imagen" class="t2"><p><span class="bold">Motivación interna (automotivación):</span> pasión por desarrollar nuestra labor, cumplir objetivos que van más allá del beneficio económico (por ejemplo, ayudar a nuestro Cliente, mejora nuestros resultados en la Recuperación, desarrollarse profesionalmente).</p></div>');
      $('.calidadh-title').css('color','#FFB56B');
    }else if(vrMostrar=='Escucha'){
      $('#title-calidad').html('Escucha activa');
      $('#title-calidad').css('background-color','#88E783');
      $('#Rvideo img.link ').attr('data-link','https://drive.google.com/file/d/1cYf1EVO9O8U3pF-SdVu-VgECknZEPBYF/view?usp=sharing');
      $('#cont-body').html('<div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es la escucha activa?</span><br>Es la habilidad de escuchar a tus Clientes con plena conciencia para la comprensión de lo que está diciendo y comunicarse con asertividad.</p></div><div class="col2"><img src="_img/oreja.png" alt="imagen" class="t2"><p>Una escucha activa nos permite desarrollar experimentar las emociones y pensamientos de forma objetiva para <span class="bold">entender la situación de nuestros Clientes.</span> Así lograremos <span class="bold">conocer sus necesidades financieras e identificar sus problemas</span> para <span class="bold">plantear estrategias de solución a la medida.</span></p></div>');
      $('.calidadh-title').css('color','#88E783');
    }else if(vrMostrar=='objeciones'){
      $('#title-calidad').html('Manejo de objeciones');
      $('#title-calidad').css('background-color','#42D3D8');
      $('#Rvideo img.link ').attr('data-link','https://drive.google.com/file/d/1-VKiNy4p0eFsFv4miGYi48tkOMHUkesC/view?usp=sharing');
      $('#cont-body').html('<div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es el manejo de objeciones?</span><br>Es una etapa del proceso de recuperación, en la cual, se presentan circunstancias o justificaciones por parte de tu Cliente para no pagar la deuda. En ocasiones pueden ser  simplemente excusas para librarse del compromiso y en otras son reales y fundamentadas.</p></div><div class="col2"><img src="_img/duda.png" alt="imagen" class="t2"><p>Esta habilidad es importante <span class="bold">porque debes ofrecer un servicio profesional y respetable a tus Clientes</span>, en el que las estrategias que brindes proyecten una imagen positiva de tu trabajo. Siempre debes <span class="bold">aceptar las objeciones de buena manera, con calma y tomando dominio de la situación</span>, así serás reconocido como un profesional que sabe hacer su trabajo.</p></div>');
      $('.calidadh-title').css('color','#42D3D8');
    }else if(vrMostrar=='persuasivo'){
      $('#title-calidad').html('Lenguaje persuasivo');
      $('#title-calidad').css('background-color','#9694FF');
      $('#Rvideo img.link ').attr('data-link','https://drive.google.com/file/d/1-VKiNy4p0eFsFv4miGYi48tkOMHUkesC/view?usp=sharing');
      $('#cont-body').html('<div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es el lenguaje persuasivo?</span><br>Es el uso de <span class="bold"> lenguaje orientado a conseguir que los Clientes apoyen las decisiones y opiniones de BBVA.</span> Utiliza recursos como el pensamiento lógico, la emotividad y el desviar las justificaciones de impago.</p></div><div class="col2"><img src="_img/mensaje.png" alt="imagen" class="t2"><p>De esta manera se puede <span class="bold">influir en las actitudes, creencias, intenciones, motivaciones y comportamientos de los Clientes para cambiar su perspectiva</span> sobre el origen de impago. La información precisa en el momento adecuado es clave para alcanzar este objetivo.<br></br>La asertividad es una habilidad fundamental para <span class="bold">lograr una comunicación efectiva</span> con los clientes. Al adaptar nuestro lenguaje y enfoque a las particularidades de cada persona, utilizando un lenguaje inclusivo, específico, claro y concreto, podemos construir relaciones sólidas y alcanzar mejores resultados.</p></div>');
      $('.calidadh-title').css('color','#9694FF');
    }else if(vrMostrar=='recomendacion'){
      $('#title-calidad').html('Net Promoter Score');
      $('#title-calidad').css('background-color','#85C8FF');
      $('#Rvideo img.link ').attr('data-link','');
      $('#cont-body').html('<div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es el NPS?</span><br>Es una métrica que mide la lealtad y satisfacción del cliente, indicando la probabilidad de que un cliente recomiende una empresa, producto o servicio a otros.<br>En el CER, el Net Promoter Scrore (o IReNe) no es solo un número, es la voz de nuestros clientes.</p></div><p class="calidadh-title">Sigue estas recomendaciones para lograr un buen indicador de satisfacción.</p><div class="col2"><img src="_img/mensaje.png" alt="imagen" class="t2"><p><span class="bold">Información clara:</span> En cada interacción, asegúrate que la información sea completa y entendible. Un mensaje claro evita frustraciones y construye relaciones duraderas. </p></div><div class="col2"><img src="_img/feliz.png" alt="imagen" class="t2"><p><span class="bold">Contacto Oportuno y Respetuoso:</span> El cuándo y cómo marca la diferencia. Usa el tono adecuado, elige el mejor horario y sé empático.</p></div><div class="col2"><img src="_img/personas.png" alt="imagen" class="t2"><p><span class="bold">Soluciones a medida:</span> No hay soluciones mágicas, pero sí opciones reales. Ofrece alternativas, explica con honestidad y guía al cliente.<br>¡Cuando sienten que los orientas de verdad, ¡nos recomiendan de corazón!  </p></div><div class="col2"><img src="_img/rompecabezas.png" alt="imagen" class="t2"><p><span class="bold">Adaptabilidad:</span> Cada Cliente es único, recuerda que detrás de cada caso hay una historia y una necesidad distinta. Adapta tu enfoque, sé ágil y mantén la claridad. </p></div><div class="col2"><img src="_img/estrella.png" alt="imagen" class="t2"><p><span class="bold">Cultura de buen trato:</span> 62% de los Clientes menciona que el trato influye en su percepción del servicio. Escucha con empatía, mantén un tono amable y muestra disposición.</p></div>');
      $('.calidadh-title').css('color','#85C8FF');
    }else if(vrMostrar=='empatia'){
      $('#title-calidad').html('Empatía y ecpatía');
      $('#title-calidad').css('background-color','#FFE761');
      $('#Rvideo img.link ').attr('data-link','https://drive.google.com/file/d/1cYf1EVO9O8U3pF-SdVu-VgECknZEPBYF/view?usp=sharing');
      $('#cont-body').html('<div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es la empatía?</span><br>Es la capacidad de interactuar con tus Clientes, de construir una relación positiva haciéndolos sentir escuchados, respetados y comprendidos.</p></div><p class="calidadh-title">Esta habilidad te permite comprender las necesidades de tus Clientes para poderles ofrecer soluciones que se adapten a sus necesidades, además podrás:</p><div class="col2"><img src="_img/feliz.png" alt="imagen" class="t2"><div><ul><li>Ganar la confianza.</li><li>Predecir sus reacciones.</li><li>Hacer que sean parte de la solución.</li></li>Evitar confrontaciones.</li></ul></div></div><div class="col2 bottom"><img src="_img/question.png" alt="imagen" class="t1"><p><span class="calidadh-title">¿Qué es la ecpatía?</span><br>Esta habilidad te permite manejar apropiadamente el contagio emocional y los sentimientos inducidos, compensándolos de manera positiva.</p></div><div class="col2"><img src="_img/sonrisa.png" alt="imagen" class="t2"><p>Sirve para protegernos de las emociones ajenas y así, no perder el foco de la recuperación como una acción prioritaria.A veces, las situaciones que nos comparten los Clientes pueden hacernos una sobredosis de contagio emocional. <br> <br><span class="bold">Como Asesor Financiero debes mantener el equilibrio emocional </span>y, sin dejar la empatía de lado, evitar que las emociones compartidas nublen tu juicio.</p></div>');
      $('.calidadh-title').css('color','#FFE761');
    }
    fnModal('mdlCalidadh');
  });
 
});
function fnModal(id){
  $('#modal-backdrop').show();
  $('#'+id).fadeIn();
}