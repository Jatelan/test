import { auth } from './firebaseconfig.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-auth.js";

/* ========= Helpers ========= */
const COLLAPSE_KEY = 'sidebar-collapsed';
const mqDesktop = window.matchMedia('(min-width: 768px)');

function isDesktop() {
return mqDesktop.matches;
}
function applyCollapsedFromStorage() {
const collapsed = localStorage.getItem(COLLAPSE_KEY) === '1';
document.body.classList.toggle('menu-collapsed', collapsed);
}
function updateHamburgerAria() {
const $btn = $('#boton-hamburguesa');
if (!$btn.length) return;
const expanded = isDesktop()
? !$('body').hasClass('menu-collapsed') // desktop: expanded = no colapsado
: $('body').hasClass('menu-open'); // móvil: expanded = abierto
$btn.attr('aria-expanded', expanded);
}
function closeAvatarMenu() {
$('#menu-avatar').attr('hidden', true).hide();
}

/* Aplica estado guardado antes de pintar nada visual */
applyCollapsedFromStorage();

/* ========= Render dinámico del top-bar ========= */
onAuthStateChanged(auth, async (user) => {
const uname = user?.displayName ?? 'Invitado';
const uphoto = user?.photoURL ?? '/_img/avatar.png';

$('#top-bar').html(`
<button id="boton-hamburguesa" aria-expanded="false" aria-controls="side-bar" aria-label="Abrir menú de navegación">
<span class="line"></span>
<span class="line"></span>
<span class="line"></span>
</button>

<div id="logo_bar" role="img" aria-label="aCERcándonos a la Red">
<img src="/_img/logo_topbar.png" alt="logo_topbar">
</div>

${user ? `
<div id="dv-avatar" aria-haspopup="true" aria-controls="menu-avatar">
 <span>${uname}</span>
 <img src="${uphoto}" alt="Avatar">
</div>
<div id="menu-avatar" role="menu" hidden>
 <ul>
 <li class="logout" role="menuitem">Cerrar Sesión</li>
 </ul>
</div>
` : `
<a id="login-btn" href="/login.html" class="btn-login">Iniciar sesión</a>
`}
`);

updateHamburgerAria();
});

/* ========= Delegación de eventos ========= */
$(document).ready(function () {
// Cerrar sesión
$(document).on('click', '.logout', function () {
signOut(auth).then(() => { window.location.href = '/'; });
});

// =========================================================================
// 💡 MÓDULO PARA OCULTAR EL MENÚ AL HACER CLIC EN OPCIÓN
// =========================================================================
// Ocultar menú lateral al hacer clic en un elemento (Móvil y Escritorio)
$(document).on('click', '.menuop', function (e) {
const $link = $(this);

if (isDesktop()) {
// ESCRITORIO: Colapsar menú si no lo está
if (!$('body').hasClass('menu-collapsed')) {
 $('body').addClass('menu-collapsed');
 localStorage.setItem(COLLAPSE_KEY, '1');
}
// El enlace navega automáticamente.
} else {
// MÓVIL: Ocultar menú y navegar
e.preventDefault();
$('body').removeClass('menu-open');
updateHamburgerAria();
window.location.href = $link.attr('href');
}
});
// =========================================================================

// Avatar: toggle usando atributo hidden
$(document).on('click', '#dv-avatar', function (e) {
e.stopPropagation();
const $menu = $('#menu-avatar');
if ($menu.attr('hidden') !== undefined) {
$menu.removeAttr('hidden').show();
} else {
$menu.attr('hidden', true).hide();
}
});
// Cerrar menú avatar al hacer click fuera
$(document).on('click', function (e) {
if (!$(e.target).closest('#dv-avatar, #menu-avatar').length) closeAvatarMenu();
});

// =========================================================================
// 🚀 LÓGICA DE CLIC EN LOGO A HOME (SIMPLIFICADA)
// =========================================================================
// Manejador único para navegación a HOME.
// Captura el clic en #logo_bar (escritorio) O en el componente <top-bar> (móvil)
$(document).on('click', '#logo_bar, top-bar', function (e) {
// Si el elemento clicado NO es uno de los botones interactivos
if (!$(e.target).closest('#boton-hamburguesa, #dv-avatar, #menu-avatar').length) {
 
 // Si el clic ocurrió en el componente top-bar (en móvil), asegura que no sea el botón
 if (e.currentTarget.tagName.toLowerCase() === 'top-bar' && !isDesktop()) {
  window.location.href = '/home.html';
 } 
 // Si el clic ocurrió en el #logo_bar (principalmente escritorio)
 else if (e.currentTarget.id === 'logo_bar') {
  window.location.href = '/home.html';
 }
}
});
// =========================================================================


// Botón hamburguesa (móvil y escritorio)
$(document).on('click', '#boton-hamburguesa', function (e) {
e.preventDefault();

if (isDesktop()) {
$('body').toggleClass('menu-collapsed');
// Guarda preferencia en desktop
const collapsed = $('body').hasClass('menu-collapsed');
localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0');
} else {
$('body').toggleClass('menu-open');
}
updateHamburgerAria();
});

// Responder a cambios de breakpoint
mqDesktop.addEventListener('change', () => {
if (isDesktop()) {
// Al pasar a desktop, cierra overlay móvil y aplica colapso guardado
$('body').removeClass('menu-open');
applyCollapsedFromStorage();
} else {
// Al pasar a móvil, quita colapso desktop
$('body').removeClass('menu-collapsed');
}
updateHamburgerAria();
closeAvatarMenu();
});


});