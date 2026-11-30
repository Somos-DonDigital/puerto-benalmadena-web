/**
 * Previsión a 7 días en el puerto con Open-Meteo (sin clave ni cookies).
 * Rellena <div data-tiempo> y el resumen actual en [data-tiempo-ahora].
 * Si la API no responde, se muestra un enlace a Windy.
 */
const LAT = 36.5966, LNG = -4.5122;
const RUMBOS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
const rumbo = (g: number) => RUMBOS[Math.round(g / 22.5) % 16];
const dec = (n: number) => n.toLocaleString('es-ES', { maximumFractionDigits: 1, minimumFractionDigits: 0 });

export async function iniciarTiempo() {
  const tabla = document.querySelector<HTMLElement>('[data-tiempo]');
  const ahora = document.querySelector<HTMLElement>('[data-tiempo-ahora]');
  if (!tabla && !ahora) return;
  const api = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LNG}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min,wind_speed_10m_max,wind_direction_10m_dominant&wind_speed_unit=kn&timezone=Europe%2FMadrid&forecast_days=7`;
  try {
    const d = await fetch(api).then((r) => { if (!r.ok) throw new Error(); return r.json(); });
    if (ahora) {
      const c = d.current;
      ahora.innerHTML = `
        <div><div class="t-v">${dec(c.temperature_2m)}°</div><div class="t-e">Aire</div></div>
        <div><div class="t-v">${dec(c.wind_speed_10m)}<small> kn</small></div><div class="t-e">Viento ${rumbo(c.wind_direction_10m)}</div></div>
        <div><div class="t-v">${Math.round(c.relative_humidity_2m)}%</div><div class="t-e">Humedad</div></div>`;
      ahora.hidden = false;
    }
    if (tabla) {
      const D = d.daily;
      const min = Math.min(...D.temperature_2m_min), max = Math.max(...D.temperature_2m_max), rango = max - min || 1;
      tabla.innerHTML = D.time.map((t: string, i: number) => {
        const dia = i === 0 ? 'Hoy' : new Date(t + 'T12:00').toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '');
        const l = ((D.temperature_2m_min[i] - min) / rango) * 100;
        const w = ((D.temperature_2m_max[i] - D.temperature_2m_min[i]) / rango) * 100;
        const g = D.wind_direction_10m_dominant[i];
        return `<div class="t-fila">
          <span class="t-dia">${dia}</span>
          <span class="t-rango">${Math.round(D.temperature_2m_min[i])}°<span class="t-barra"><span style="left:${l}%;width:${Math.max(w, 6)}%"></span></span>${Math.round(D.temperature_2m_max[i])}°</span>
          <span class="t-viento">${dec(D.wind_speed_10m_max[i])} kn</span>
          <span class="t-dir"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true" style="transform:rotate(${(g + 180) % 360}deg)"><path d="M12 20V4M6 10l6-6 6 6"/></svg>${rumbo(g)}</span>
        </div>`;
      }).join('');
    }
  } catch {
    if (tabla) tabla.innerHTML = '<p class="t-error">No hemos podido cargar la previsión. Consúltala en <a class="lnk" href="https://www.windy.com/36.599/-4.512?36.525,-4.512,11" target="_blank" rel="noopener">Windy</a>.</p>';
  }
}
