// Catálogo dinámico de Piezas de Comunicación
const baseUrl = "https://www.acercandonos.com.mx/acercandonos/";

const imagesByMonth = {
  viviendas: Array.from({ length: 5 }, (_, i) => {
    const name = `viviendas_deshabitadas_${i + 1}.png`;
    return { image: baseUrl + name, link: baseUrl + name };
  }),
  siniestros: Array.from({ length: 5 }, (_, i) => {
    const name = `siniestro_${i + 1}.png`;
    return { image: baseUrl + name, link: baseUrl + name };
  }),
  despachos: Array.from({ length: 15 }, (_, i) => {
    const name = `despachos_${i + 1}.png`;
    return { image: baseUrl + name, link: baseUrl + name };
  }),
  cv_mayor_m4: Array.from({ length: 5 }, (_, i) => {
    const name = `cv_mayor_m4_${i + 1}.png`;
    return { image: baseUrl + name, link: baseUrl + name };
  }),
  cv_m1_m4: Array.from({ length: 5 }, (_, i) => {
    const name = `cv_m1_m4_${i + 1}.png`;
    return { image: baseUrl + name, link: baseUrl + name };
  })
};

const catalog = document.getElementById("catalog");
const monthSelector = document.getElementById("monthSelector");

function loadImages(key) {
  catalog.innerHTML = "";
  const images = imagesByMonth[key];
  if (!images) return;

  images.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "catalog-item";
    wrapper.innerHTML = `
      <a href="${item.link}" target="_blank" rel="noopener noreferrer" aria-label="Ver imagen en nueva pestaña">
        <img src="${item.image}" alt="Pieza de comunicación" loading="lazy" />
        <div class="overlay">Ver más</div>
      </a>
    `;
    catalog.appendChild(wrapper);
  });
}

// Carga inicial (por defecto: viviendas deshabitadas)
loadImages(monthSelector.value);

// Cambio de categoría
monthSelector.addEventListener("change", (event) => {
  const selectedValue = event.target.value;

  if (selectedValue === "sms") {
    // PDF hosteado en Drive (usar /preview para embeber)
    const originalPdfUrl = "https://drive.google.com/file/d/1QU2d2oyuN1nyXUsatISC5acLIo-Q9CNZ/view?usp=drive_link";
    const embedUrl = originalPdfUrl.replace("/view?usp=drive_link", "/preview");

    catalog.innerHTML = `
      <iframe
        src="${embedUrl}"
        title="Mensajes SMS (PDF)">
      </iframe>
    `;
  } else {
    loadImages(selectedValue);
  }
});
