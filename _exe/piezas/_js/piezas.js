// Piezas de Comunicación — lógica de catálogo

const baseUrl = "https://www.acercandonos.com.mx/acercandonos/";

// Mapas de imágenes por categoría/mes
const imagesByMonth = {
  septiembre: [
    "sep_at","sep_at2","sep_hp","sep_hp2","sep_cb","sep_cb2",
    "sep_tb","sep_tb2","sep_corresponsal_at","sep_corresponsal_cb",
    "sep_corresponsal_hp","sep_corresponsal_tb","tdc_cv","vc"
  ],
  agosto: [
    "ago_at","ago_at2","ago_hp","ago_hp2","ago_cb","ago_cb2",
    "ago_tb","ago_tb2","ago_corresponsal_at","ago_corresponsal_cb",
    "ago_corresponsal_hp","ago_corresponsal_tb"
  ],
  julio: [
    "jul_at","jul_at2","jul_hp","jul_hp2","jul_cb","jul_cb2",
    "jul_tb","jul_tb2","jul_corresponsal_at","jul_corresponsal_cb",
    "jul_corresponsal_hp","jul_corresponsal_tb"
  ],
  junio: [
    "jun_at","jun_at2","jun_hp","jun_hp2","jun_cb","jun_cb2",
    "jun_tb","jun_tb2","jun_corresponsal_at","jun_corresponsal_cb",
    "jun_corresponsal_hp","jun_corresponsal_tb"
  ],
  mayo: [
    "may_at","may_at2","may_hp","may_hp2","may_cb","may_cb2",
    "may_tb","may_tb2","may_corresponsal_at","may_corresponsal_cb",
    "may_corresponsal_hp","may_corresponsal_tb"
  ],
  abril: [
    "abr_at","abr_at2","abr_hp","abr_hp2","abr_cb","abr_cb2",
    "abr_tb","abr_tb2","abr_corresponsal_at","abr_corresponsal_cb",
    "abr_corresponsal_hp","abr_corresponsal_tb"
  ],
  marzo: [
    "mar_at","mar_at2","mar_hp","mar_hp2","mar_cb","mar_cb2",
    "mar_tb","mar_tb2","mar_corresponsal_at","feb_corresponsal_cb",
    "mar_corresponsal_hp","mar_corresponsal_tb"
  ],
  febrero: [
    "feb_at","feb_at2","feb_hp","feb_hp2","feb_cb","feb_cb2",
    "feb_tb","feb_tb2","feb_corresponsal_at","feb_corresponsal_cb",
    "feb_corresponsal_hp","feb_corresponsal_tb"
  ],
  enero: [
    "Auto-Ene25","AutoG-Ene25","Hipoteca-Ene24-G","Hipoteca-Ene25",
    "Personal-Ene25","Personal-Ene25-G","TDC-Ene25","TDC-Ene25-G",
    "Corresponsal-Auto","Corresponsal-Consumo","Corresponsal-Hipoteca","Corresponsal-TDC"
  ],
  diciembre: [
    "Auto-Dic","Auto-Dic-F","Hipoteca-Dic","Hipoteca-Dic-F",
    "Personal-Dic","Personal-Dic-F","TDC-Dic","TDC-Dic-F",
    "Corresponsal-Auto","Corresponsal-Consumo","Corresponsal-Hipoteca","Corresponsal-TDC"
  ],
  productos: [
    "sep25_subsaldo","sep25_liq_cquita","sep25_dacion"
  ]
};

const catalog = document.getElementById('catalog');
const monthSelector = document.getElementById('monthSelector');

function loadImages(key) {
  catalog.innerHTML = '';
  const images = imagesByMonth[key];
  if (!images) return;

  // Si quieres justificar a la izquierda alguna categoría:
  if (key === 'septiembre') {
    catalog.classList.add('align-left');
  } else {
    catalog.classList.remove('align-left');
  }

  images.forEach(name => {
    const imagePath = `${baseUrl}${name}.jpg`;

    const item = document.createElement('div');
    item.className = 'catalog-item';
    item.innerHTML = `
      <a href="${imagePath}" target="_blank" rel="noopener">
        <img src="${imagePath}" alt="${name.replace(/[-_]/g,' ')}">
        <div class="overlay">Ver más</div>
      </a>
    `;

    catalog.appendChild(item);
  });
}

// Carga inicial
loadImages(monthSelector.value);

// Cambio dinámico
monthSelector.addEventListener('change', (e) => loadImages(e.target.value));
