// =====================================
// Manejo de links internos y externos
// =====================================
$('.link').click(function () {
  var vrUrl = $(this).attr('data-site');

  // Si es externo (http/https), abre en nueva pestaña
  if (vrUrl.startsWith("http://") || vrUrl.startsWith("https://")) {
    window.open(vrUrl, "_blank");
  } else {
    // Si es interno, sigue la lógica habitual
    location.href = "_exe/" + vrUrl;
  }
});

// =====================================
// Animación del carrusel
// =====================================
var interval = setInterval(fnSlide, 10000);

$('#nav .nav-circ').click(function () {
  var vrMostrar = $(this).attr('data-mostrar');
  var vrActual = $('#box-slide').attr('data-actual');

  $('#slide' + vrActual).fadeOut(2000);
  $('.slide, .nav-circ').removeClass('active');

  $('#box-slide').attr('data-actual', vrMostrar);
  $('#slide' + vrMostrar + ',#nav' + vrMostrar).addClass('active');
  $('.slide.active').fadeIn(1000);

  clearInterval(interval);
  interval = setInterval(fnSlide, 10000);
});

function fnSlide() {
  var divs = document.getElementsByClassName("slide").length;
  var vrActual = $('#box-slide').attr('data-actual');

  $('#slide' + vrActual).fadeOut(2000);
  $('.slide, .nav-circ').removeClass('active');

  if (vrActual == divs) {
    vrActual = 1;
  } else {
    vrActual++;
  }

  $('#box-slide').attr('data-actual', vrActual);
  $('#slide' + vrActual + ',#nav' + vrActual).addClass('active');
  $('.slide.active').fadeIn(1000);
}
// FIN función Slide
