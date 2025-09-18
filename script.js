function mostrarFormulario() {
  document.getElementById("inicio").classList.add("oculto");
  document.getElementById("formulario").classList.remove("oculto");
}

document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();

  // Recolectar respuestas
  const q1 = parseFloat(document.getElementById("q1").value) || 0;
  const q2 = parseInt(document.getElementById("q2").value);
  const q3 = parseInt(document.getElementById("q3").value);
  const q4 = parseFloat(document.getElementById("q4").value) || 0;
  const q5 = parseInt(document.getElementById("q5").value);
  const q6 = parseInt(document.getElementById("q6").value);
  const q7 = parseInt(document.getElementById("q7").value);
  const q8 = parseInt(document.getElementById("q8").value);

  // Factores de cálculo (kg CO2 aprox. / año)
  const transporte = q1 * 0.21 * 52; // km/semana → anual
  const publico = q2;
  const carne = q3;
  const energia = q4 * 0.4 * 12; // mensual → anual
  const renovables = q5;
  const vuelos = q6;
  const importados = q7;
  const reciclaje = q8;

  const total =
    transporte + publico + carne + energia + renovables + vuelos + importados + reciclaje;

  // Clasificación
  let clasificacion = "";
  if (total < 4000) {
    clasificacion = "🌱 Bajo impacto. ¡Vas por buen camino!";
  } else if (total < 9000) {
    clasificacion = "🌍 Impacto moderado. Tienes margen para mejorar.";
  } else {
    clasificacion = "🔥 Impacto alto. Es importante reducir tu huella.";
  }

  // Sugerencias dinámicas
  let sugerencias = [];
  if (q1 > 100) sugerencias.push("Usa más transporte público, bicicleta o comparte viajes.");
  if (q3 > 0) sugerencias.push("Reduce tu consumo de carne roja e incorpora más vegetales.");
  if (q4 > 250)
    sugerencias.push("Optimiza tu consumo eléctrico usando focos LED y desconectando aparatos.");
  if (q5 > 0) sugerencias.push("Considera migrar a energías renovables en tu hogar.");
  if (q6 > 0) sugerencias.push("Evita vuelos innecesarios o compensa tu huella.");
  if (q7 > 0) sugerencias.push("Prefiere productos locales para reducir emisiones de transporte.");
  if (q8 > 0) sugerencias.push("Mejora tu reciclaje para disminuir residuos.");

  // Limitar a 3 sugerencias
  sugerencias = sugerencias.slice(0, 3);

  // Mostrar resultados
  document.getElementById("formulario").classList.add("oculto");
  document.getElementById("resultado").classList.remove("oculto");
  document.getElementById("valorCO2").innerText = `Tu huella anual estimada es: ${total.toFixed(
    0
  )} kg CO₂`;
  document.getElementById("clasificacion").innerText = clasificacion;
  document.getElementById("sugerencias").innerHTML = sugerencias
    .map((s) => `<li>${s}</li>`)
    .join("");
});

function reiniciar() {
  document.getElementById("resultado").classList.add("oculto");
  document.getElementById("inicio").classList.remove("oculto");
}
