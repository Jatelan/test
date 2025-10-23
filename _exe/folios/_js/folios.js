// Lógica completa para generar folio, guardar en Firestore y prellenar el Google Form

// 1) Importa tu app Firebase inicializada
//    CAMBIA la ruta si tu firebaseconfig.js está en otro sitio (hemos usado /_src/ como estándar)
import { app } from '/_src/firebaseconfig.js';

// 2) Importa Firestore desde el CDN (v10.3.0 para empatar con tu proyecto)
import {
  getFirestore, collection, query, getCountFromServer,
  addDoc, Timestamp, getDocs, orderBy, limit
} from "https://www.gstatic.com/firebasejs/10.3.0/firebase-firestore.js";

// 3) Conecta a la colección
const db = getFirestore(app);
const colRef = collection(db, 'folios');

// === Constantes del Google Form (prefill) ===
// Base del formulario (hasta .../viewform)
const FORM_VIEW_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfmnOvx4yL_zrH6ox1d8lKLJUu1Wl1p2EYiio8K3l9JMBrdUA/viewform";
// IDs de campos prellenados
const ENTRY_FOLIO         = "entry.1241109453";               // campo del folio
const ENTRY_ATENDIDO_POR  = "entry.685071096";                 // “Titular”
const ENTRY_CANAL         = "entry.488508140";                 // “Presencial (Lectura de QR)”
const PRESET_ATENDIDO_POR = "Titular";
const PRESET_CANAL        = "Presencial (Lectura de QR)";

// === Elementos del DOM ===
const btnGenerar   = document.getElementById('btn-gfolio')
                 || document.getElementById('btn-Gfolio'); // por compatibilidad
const btnRefrescar = document.getElementById('btn-refrescar')
                 || document.getElementById('refrescar');
const btnCopiar    = document.getElementById('btn-copiar');
const pFolio       = document.getElementById('p-newfolio');
const linkBSC      = document.getElementById('linkBSC');
const dvLink       = document.getElementById('dvLink');

// ===== Utilidades =====
function alphaAleatory() {
  const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const idx = Math.floor(Math.random() * alpha.length);
  return alpha[idx];
}

// Construye la URL del Form con parámetros prellenados
function buildFormUrl(folio) {
  const u = new URL(FORM_VIEW_URL);
  u.searchParams.set('usp', 'pp_url');
  u.searchParams.set(ENTRY_FOLIO, folio);
  u.searchParams.set(ENTRY_ATENDIDO_POR, PRESET_ATENDIDO_POR);
  u.searchParams.set(ENTRY_CANAL, PRESET_CANAL);
  return u.toString();
}

// ===== Lógica principal =====
async function GetNumero() {
  if (!btnGenerar) return;

  btnGenerar.disabled = true;
  const oldText = btnGenerar.textContent;
  btnGenerar.textContent = 'Generando…';

  try {
    // Busca el último registro para tomar el consecutivo
    const q1 = query(colRef, orderBy('fecha', 'desc'), limit(1));
    const querySnapshot = await getDocs(q1);
    const snapshot = await getCountFromServer(q1);

    if (snapshot.data().count >= 1) {
      let Nnumero = null;

      querySnapshot.forEach((doc) => {
        const last = doc.data()?.numero ?? 0;
        Nnumero = last + 1;
      });

      const Laleatoria = alphaAleatory();
      const newFolio = `${Laleatoria}${Nnumero}`;

      // Guarda en Firestore
      await addDoc(colRef, {
        numero: Nnumero,
        folio: newFolio,
        fecha: Timestamp.fromDate(new Date())
      });

      // Actualiza UI
      pFolio.textContent = newFolio;
      linkBSC.href = buildFormUrl(newFolio);
      linkBSC.target = '_blank';
      linkBSC.rel = 'noopener';
      dvLink.hidden = false;
      dvLink.style.display = 'block';
    } else {
      alert('Ocurrió un error al generar el folio. Refresca la página e inténtalo de nuevo.');
    }
  } catch (err) {
    console.error(err);
    alert('No fue posible generar el folio. Revisa tu conexión y vuelve a intentar.');
  } finally {
    btnGenerar.disabled = false;
    btnGenerar.textContent = oldText || 'Generar folio';
  }
}

// ===== Listeners =====
if (btnGenerar) {
  btnGenerar.addEventListener('click', GetNumero);
}

if (btnRefrescar) {
  btnRefrescar.addEventListener('click', (e) => {
    e.preventDefault();
    pFolio.textContent = '';
    linkBSC.removeAttribute('href');
    dvLink.hidden = true;
    dvLink.style.display = 'none';
  });
}

if (btnCopiar) {
  btnCopiar.addEventListener('click', async () => {
    try {
      const texto = pFolio.textContent.trim();
      if (!texto) return;
      await navigator.clipboard.writeText(texto);
      btnCopiar.textContent = '¡Copiado!';
      setTimeout(() => (btnCopiar.textContent = 'Copiar folio'), 1200);
    } catch {
      alert('No se pudo copiar el folio.');
    }
  });
}
