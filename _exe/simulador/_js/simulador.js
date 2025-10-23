/* Simulador: lógica de cálculo y UI accesible */
(function () {
  const $saldo = document.getElementById("saldo");
  const $capacidad = document.getElementById("capacidad");
  const $sumaSaldos = document.getElementById("sumaSaldos");
  const $sumaCapacidad = document.getElementById("sumaCapacidad");
  const $bloqueParams = document.getElementById("bloque-parametros");
  const $periodos = document.getElementById("periodos");
  const $interes = document.getElementById("interes");
  const $tablaBody = document.querySelector("#tablaResultados tbody");

  const fmt = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

  let saldoTotal = 0;
  let capacidadTotal = 0;

  // Botones
  document.getElementById("agregarSaldo").addEventListener("click", onAgregar);
  document.getElementById("generarTabla").addEventListener("click", onGenerar);
  document.getElementById("limpiarTodo").addEventListener("click", onLimpiar);

  // Enter en inputs = clic en Agregar
  ["saldo", "capacidad"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        onAgregar();
      }
    });
  });

  function onAgregar() {
    const saldo = parseFloat($saldo.value);
    const capacidad = parseFloat($capacidad.value);

    if (Number.isNaN(saldo) || saldo <= 0 || Number.isNaN(capacidad) || capacidad <= 0) {
      alert("Por favor, ingresa valores válidos (mayores a 0) para saldo y capacidad.");
      return;
    }

    saldoTotal += saldo;
    capacidadTotal += capacidad;

    $sumaSaldos.textContent = fmt.format(saldoTotal);
    $sumaCapacidad.textContent = fmt.format(capacidadTotal);

    // Mostrar y habilitar parámetros
    $bloqueParams.hidden = false;
    $periodos.disabled = false;
    $interes.disabled = false;
    document.getElementById("generarTabla").disabled = false;

    // Limpiar inputs
    $saldo.value = "";
    $capacidad.value = "";

    // Llevar foco al primer parámetro
    $periodos.focus();
  }

  function onGenerar() {
    const periodos = parseInt($periodos.value, 10);
    const tasa = parseFloat($interes.value);

    if (!saldoTotal || !capacidadTotal || Number.isNaN(periodos) || Number.isNaN(tasa)) {
      alert("Completa todos los campos antes de generar la tabla.");
      return;
    }

    // Tasa mensual (anual / 12)
    const i = (tasa / 100) / 12;
    let saldo = saldoTotal;

    // Pago mensual teórico por annuity
    const pagoMensual = i === 0
      ? saldo / periodos
      : (saldo * i) / (1 - Math.pow(1 + i, -periodos));

    // Si el pago excede capacidad total, avisamos (no detenemos)
    if (pagoMensual > capacidadTotal) {
      console.warn("El pago teórico excede la capacidad total declarada.");
    }

    // Pintar tabla
    $tablaBody.innerHTML = "";
    for (let p = 1; p <= periodos; p++) {
      const intereses = saldo * i;
      const iva = intereses * 0.16;
      const pagoConIva = pagoMensual + iva;
      const reduccionCapital = pagoMensual - intereses;
      saldo = Math.max(0, saldo - reduccionCapital);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p}</td>
        <td>${fmtNum(pagoMensual)}</td>
        <td>${fmtNum(intereses)}</td>
        <td>${fmtNum(iva)}</td>
        <td>${fmtNum(pagoConIva)}</td>
        <td>${fmtNum(reduccionCapital)}</td>
        <td>${fmtNum(saldo)}</td>
      `;
      $tablaBody.appendChild(tr);
    }

    // Mover foco a la tabla para lector de pantalla
    document.getElementById("tablaResultados").focus({ preventScroll: false });
  }

  function onLimpiar() {
    saldoTotal = 0;
    capacidadTotal = 0;

    // Inputs
    $saldo.value = "";
    $capacidad.value = "";

    // Parámetros
    $periodos.value = "";
    $interes.value = "";
    $periodos.disabled = true;
    $interes.disabled = true;
    document.getElementById("generarTabla").disabled = true;

    // Resumen y tabla
    $sumaSaldos.textContent = "$0.00";
    $sumaCapacidad.textContent = "$0.00";
    $tablaBody.innerHTML = "";

    // Ocultar bloque de parámetros
    $bloqueParams.hidden = true;

    // Foco de vuelta al primer campo
    $saldo.focus();
  }

  function fmtNum(n) {
    return fmt.format(Number.isFinite(n) ? n : 0);
  }
})();
