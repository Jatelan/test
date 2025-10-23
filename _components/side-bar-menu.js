// _components/side-bar-menu.js

const sideBarTemplate = document.createElement('template');
sideBarTemplate.innerHTML = `
 <style>
  
  /* ============================================= */
  /* ESTILOS DEL CONTENEDOR (EL FONDO AZUL) */
  /* ============================================= */
  :host {
   display: block; /* Por defecto es un bloque */
   background-color: #001391;
   color: #FFFFFF;
   font-family: 'BSBold', sans-serif;
   
   /* Propiedades base */
   box-sizing: border-box;
   padding: 5vh 0;
   border-radius: 0 30px 30px 0;
   z-index: 1000;
   min-height: 82vh;
   :host {
    /* ... */
    width: 25%; /* Escritorio por defecto */
    flex: 0 0 25%; /* Escritorio por defecto */
    /* ... */
}
  }

  /* ============================================= */
  /* ESTILOS DE LOS ENLACES (EL CONTENIDO) */
  /* ============================================= */
  ::slotted(a.menuop),
    ::slotted(a.menuop:visited) { /* Busca la etiqueta 'A' */
   display: flex !important; 
   align-items: center !important;
   border-bottom: 1px solid #5BBEFF !important;
   width: 80% !important;
   margin: 0 auto !important;
   cursor: pointer;
   padding: 0.4vh 0 !important;
      color: #FFFFFF !important; /* Fuerza el color blanco */
      text-decoration: none !important;
      line-height: 1.1;
  }
  ::slotted(a.menuop:hover) {
   color: #5BBEFF !important;
  }
  ::slotted(a img) {
   display: block !important;
   vertical-align: middle;
   margin-right: 5px;
  }

  /* --- Estilos de Escritorio (min-width: 768px) --- */
  @media only screen and (min-width: 768px) {
   :host {
    width: 25%;
    border-radius: 0px 30px 30px 0px;
    font-size: 0.95vw;
   }
   ::slotted(a img) {
    width: 15% !important;
   }
    /* dentro de @media (min-width: 768px) */
    :host {
        width: 25%;
        font-size: 0.95vw;
        /* ... */
        flex: 0 0 25%; /* Repetir aquí para consistencia */
    }
  }

  /* --- Estilos Móviles (max-width: 767px) --- */
  @media only screen and (min-width:320px) and (max-width:767px) {
   :host {
    width: 100%;
    position: absolute;
    font-size: 3vw;
    max-height: 92vh;
    overflow-y: auto;
    /* Por defecto en móvil está oculto y se muestra con una clase */
    display: none;
   }
   /* Cuando el sidebar tenga la clase 'open', se mostrará */
   :host(.open) {
    display: block;
   }
   ::slotted(a img) {
    width: 12%;
    margin-left: 15%;
   }
  }
 </style>

 <slot></slot>
`;

class SideBarMenu extends HTMLElement {
 constructor() {
  super();
  this.attachShadow({ mode: 'open' });
  this.shadowRoot.appendChild(sideBarTemplate.content.cloneNode(true));
 }
}

window.customElements.define('side-bar-menu', SideBarMenu);

