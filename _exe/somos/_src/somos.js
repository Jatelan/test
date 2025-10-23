$( document ).ready(function() {
  $('.btn-ver').click(function(){
    var vrMostrar = $(this).attr('data-mostrar');
    fnModal('mdlActividades');
    $('.area').hide();
    $('#area' + vrMostrar).show();
  });
  
  $('.close').click(function(){
    $('#modal-backdrop, .modal').hide();
    $('.close').hide(); // <<< Agrega esta línea para ocultar el botón CERRAR
  });
});

function fnModal(id){
  $('#modal-backdrop').show();
  $('#'+id).fadeIn();
  $('.close').show();
}