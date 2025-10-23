// _components/top-bar.js

const topBarTemplate = document.createElement('template');
topBarTemplate.innerHTML = `
<style>
/* 🚀 AJUSTE CLAVE: Estilos para las líneas de la hamburguesa INYECTADAS en el Custom Element */
#boton-hamburguesa .line {
 width: 30px;
 height: 3px;
 background-color: #fff; 
 margin: 5px 0;
 transition: all 0.3s ease;
 display: block;
}

/* Estilos extraídos de general.css y adaptados */
/* :host es el nuevo #top-bar */
:host {
display: block;
color: #FFFFFF;
position: fixed;
font-family: 'BSBold', sans-serif;
width: 96%;
padding: 1.5vh 2%;
height: 5vh;
display: flex;
align-items: center;
z-index: 1000;
}
#logo_bar {
width: 18%;
cursor: pointer;
position: relative;
z-index: 10000;
}
#logo_bar img {
width: 100%;
}
#dv-avatar {
text-align: right;
}
#dv-avatar img {
margin-left: 2%;
vertical-align: middle;
cursor: pointer;
max-height: 5vh;
max-width: 5vh;
border-radius: 50px;
}
#menu-avatar {
position: absolute;
right: 2%;
top: 8vh;
background-color: #85C8FF;
color: #001391;
border-radius: 0px 0px 10px 10px;
text-align: center;
padding: 0 2%;
display: none; /* Inicia oculto */
}
#menu-avatar ul {
list-style: none;
padding: 0;
margin: 0;
}
#menu-avatar li {
padding: 5% 0;
cursor: pointer;
}
#menu-avatar li.linea {
border-bottom: 1px solid #FFFFFF;
}
#boton-hamburguesa {
background-color: transparent;
color: #fff;
font-size: 24px;
font-family: sans-serif;
border: none;
cursor: pointer;
outline: none;
}

/* --- Estilos de Escritorio (min-width: 768px) --- */
@media only screen and (min-width: 768px) {
:host {
 background-color: #001391;
}
#dv-avatar {
 width: 40%;
 font-size: 1.2vw;
 /* Aplicar posición absoluta SÓLO en ESCRITORIO */
 position: absolute;
 right: 2%;
 top: 18%;
}
#dv-avatar img {
 width: 8%;
}
#menu-avatar {
 font-size: 1.1vw;
}
#boton-hamburguesa {
 display: none;
}
}

/* --- Estilos Móviles (max-width: 767px) --- */
@media only screen and (min-width:320px) and (max-width:767px) {
:host {
 background-color: #004481;
 align-items: center;
 justify-content: space-between;
 padding: 0 2%; 
 height: 8vh; 
 width: 96%; 
}
#logo_bar {
 width: 50%; 
 flex-grow: 0; 
 text-align: center;
 z-index: 10000;
}
#dv-avatar {
 display: flex;
 align-items: center;
 justify-content: flex-end;
 position: static;
 width: auto;
 flex-shrink: 0;
 font-size: 2.5vw; 
}
 #dv-avatar span {
 max-width: 80px;
 white-space: nowrap;
 overflow: hidden;
 text-overflow: ellipsis;
 margin-right: 5px;
 }
#dv-avatar img {
 max-height: 5vh; 
 max-width: 5vh;
}
#menu-avatar {       
        top: 6vh;
        right: 2%;
        width: 150px;
        background-color: #85C8FF;
        border-radius: 10px;
        padding: 0; 
        font-size: 14px;
        text-align: center;
    }
    #menu-avatar li {
        padding: 10px 0;
        border-bottom: none;       
        background-color: #85C8FF; 
        color: #001391; 
        border-radius: 10px;
        font-weight: bold; 
    }        
        #menu-avatar li.linea {
        border-bottom: none;
    }
#boton-hamburguesa {
 position: static;
 flex-shrink: 0;
 margin-left: 5px; 
}
}
</style>

<button id="boton-hamburguesa">☰</button>
`;