// Fechas de Sobre mí con su duración entre paréntesis, con guion normal:
//   "02/2025 — 02/2026" → "02/2025 - 02/2026 (12 meses)"
//   "2022 — 2024"       → "2022 - 2024 (2 años aprox.)"
//   "02/2026 — presente" se cuenta hasta hoy (por eso recibe la fecha actual).
// Con mes y año cuenta meses (diferencia, no inclusiva); sobre 12 meses pasa a "X años y Y meses".
// Con solo años dice "aprox.".

const TXT = {
  es: { mes: 'mes', meses: 'meses', anio: 'año', anios: 'años', y: 'y', aprox: 'aprox.' },
  en: { mes: 'month', meses: 'months', anio: 'year', anios: 'years', y: 'and', aprox: 'approx.' }
};

function leer(s, hoy) {
  s = s.trim();
  if (/^(presente|present|actual|hoy|now)$/i.test(s)) return { y: hoy.getFullYear(), m: hoy.getMonth() + 1, mes: true };
  const m = s.match(/^(\d{1,2})\/(\d{4})$/);
  if (m) return { y: +m[2], m: +m[1], mes: true };
  const a = s.match(/^(\d{4})$/);
  return a ? { y: +a[1], mes: false } : null;
}

export function conDuracion(texto, lang = 'es', hoy = new Date()) {
  const t = TXT[lang] ?? TXT.es;
  const partes = texto.split(/\s*[—–]\s*|\s+-\s+/);
  if (partes.length !== 2) return texto;
  const [a, b] = partes.map((p) => p.trim());
  const A = leer(a, hoy), B = leer(b, hoy);
  if (!A || !B) return `${a} - ${b}`;
  const pl = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  let d;
  if (A.mes && B.mes) {
    const n = (B.y - A.y) * 12 + (B.m - A.m);
    if (n <= 12) d = pl(Math.max(n, 1), t.mes, t.meses);
    else {
      const anios = Math.floor(n / 12), resto = n % 12;
      d = pl(anios, t.anio, t.anios) + (resto ? ` ${t.y} ${pl(resto, t.mes, t.meses)}` : '');
    }
  } else {
    d = `${pl(B.y - A.y, t.anio, t.anios)} ${t.aprox}`;
  }
  return `${a} - ${b} (${d})`;
}
