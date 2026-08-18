const temperaturaElemento = document.getElementById("temperatura");
const humedadElemento = document.getElementById("humedad");
const vientoElemento = document.getElementById("viento");
const sensacionTermicaElemento = document.getElementById("sensacion-termica");
const nombreCiudadElemento = document.getElementById("nombre-ciudad");
const iconoClimaElemento = document.getElementById("icono-clima");

const ciudadInput = document.getElementById("ciudad");
const buscarBtn = document.getElementById("buscar");

function buscarClima(ciudad) {
  fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ciudad)}`,
  )
    .then((response) => response.json())
    .then((data) => {
      if (!data.results || data.results.length === 0) {
        nombreCiudadElemento.textContent = "Ciudad no encontrada";
        temperaturaElemento.textContent = "";
        humedadElemento.textContent = "";
        vientoElemento.textContent = "";
        sensacionTermicaElemento.textContent = "";
        return;
      }
      const lugar = data.results[0];

      const nombreCiudad = lugar.name;
      nombreCiudadElemento.textContent = nombreCiudad;

      const latitud = lugar.latitude;
      const longitud = lugar.longitude;

      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code`,
      )
        .then((response) => response.json())
        .then((data) => {
          const temperatura = data.current.temperature_2m;
          const humedad = data.current.relative_humidity_2m;
          const viento = data.current.wind_speed_10m;
          const sensacionTermica = data.current.apparent_temperature;
          const codigoClima = data.current.weather_code;

          const icono = obtenerIcono(codigoClima);
          iconoClimaElemento.src = icono;

          temperaturaElemento.textContent = `${temperatura}°C`;
          humedadElemento.textContent = `${humedad}%`;
          vientoElemento.textContent = `${viento} km/h`;
          sensacionTermicaElemento.textContent = `${sensacionTermica}°C`;
        });
    });
}
function obtenerIcono(codigoClima) {
  if (codigoClima === 0) {
    return "./img/sol.svg";
  }

  if (codigoClima === 1 || codigoClima === 2) {
    return "./img/parcialmente-nublado.svg";
  }

  if (codigoClima === 3) {
    return "./img/nublado.svg";
  }

  if (codigoClima === 45 || codigoClima === 48) {
    return "./img/niebla.svg";
  }

  if (codigoClima >= 51 && codigoClima <= 67) {
    return "./img/lluvia.svg";
  }

  if (codigoClima >= 71 && codigoClima <= 77) {
    return "./img/nieve.svg";
  }

  if (codigoClima >= 80 && codigoClima <= 82) {
    return "./img/chaparrones.svg";
  }

  if (codigoClima >= 95) {
    return "./img/tormenta.svg";
  }

  return "./img/nublado.svg";
}
buscarBtn.addEventListener("click", () => {
  buscarClima(ciudadInput.value);
});
ciudadInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    buscarClima(ciudadInput.value);
  }
});

buscarClima("Buenos Aires");
