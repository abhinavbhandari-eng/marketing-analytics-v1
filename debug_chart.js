// Chart Debug: 18 Aug 2003, 11:45 AM IST, Nahan (30.56, 77.30)
const RASHIS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];

function deg2rad(d){ return d*Math.PI/180; }
function rad2deg(r){ return r*180/Math.PI; }
function norm360(d){ return ((d % 360) + 360) % 360; }

function julianDay(year, month, day, utcHours) {
  let Y = year, M = month;
  if (M <= 2) { Y -= 1; M += 12; }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const JD0 = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + day + B - 1524.5;
  return JD0 + utcHours / 24;
}

function lahiriAyanamsa(jd) {
  const year = 2000 + (jd - 2451545.0) / 365.25;
  return 23.85667 + (year - 2000) * (50.2388475 / 3600);
}

const ELEMENTS = {
  Mercury: {a:[0.38709927,0.00000037], e:[0.20563593,0.00001906], I:[7.00497902,-0.00594749], L:[252.25032350,149472.67411175], peri:[77.45779628,0.16047689], node:[48.33076593,-0.12534081]},
  Venus:   {a:[0.72333566,0.00000390], e:[0.00677672,-0.00004107], I:[3.39467605,-0.00078890], L:[181.97909950,58517.81538729], peri:[131.60246718,0.00268329], node:[76.67984255,-0.27769418]},
  Earth:   {a:[1.00000261,0.00000562], e:[0.01671123,-0.00004392], I:[-0.00001531,-0.01294668], L:[100.46457166,35999.37244981], peri:[102.93768193,0.32327364], node:[0.0,0.0]},
  Mars:    {a:[1.52371034,0.00001847], e:[0.09339410,0.00007882], I:[1.84969142,-0.00813131], L:[-4.55343205,19140.30268499], peri:[-23.94362959,0.44441088], node:[49.55953891,-0.29257343]},
  Jupiter: {a:[5.20288700,-0.00011607], e:[0.04838624,-0.00013253], I:[1.30439695,-0.00183714], L:[34.39644051,3034.74612775], peri:[14.72847983,0.21252668], node:[100.47390909,0.20469106]},
  Saturn:  {a:[9.53667594,-0.00125060], e:[0.05386179,-0.00050991], I:[2.48599187,0.00193609], L:[49.95424423,1222.49362201], peri:[92.59887831,-0.41897216], node:[113.66242448,-0.28867794]},
};

function keplerE(Mrad, e, tol = 1e-10) {
  let E = Mrad;
  for (let i = 0; i < 100; i++) {
    const dE = (E - e * Math.sin(E) - Mrad) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < tol) break;
  }
  return E;
}

function heliocentric(planet, T) {
  const el = ELEMENTS[planet];
  const a = el.a[0] + el.a[1]*T;
  const e = el.e[0] + el.e[1]*T;
  const I = el.I[0] + el.I[1]*T;
  const L = el.L[0] + el.L[1]*T;
  const peri = el.peri[0] + el.peri[1]*T;
  const node = el.node[0] + el.node[1]*T;
  const w = peri - node;
  let M = norm360(L - peri);
  let Mrad = deg2rad(M);
  if (Mrad > Math.PI) Mrad -= 2*Math.PI;
  if (Mrad < -Math.PI) Mrad += 2*Math.PI;
  const E = keplerE(Mrad, e);
  const xOrb = a*(Math.cos(E) - e);
  const yOrb = a*Math.sqrt(1-e*e)*Math.sin(E);
  const wR = deg2rad(w), IR = deg2rad(I), nodeR = deg2rad(node);
  const x = (Math.cos(wR)*Math.cos(nodeR) - Math.sin(wR)*Math.sin(nodeR)*Math.cos(IR))*xOrb +
            (-Math.sin(wR)*Math.cos(nodeR) - Math.cos(wR)*Math.sin(nodeR)*Math.cos(IR))*yOrb;
  const y = (Math.cos(wR)*Math.sin(nodeR) + Math.sin(wR)*Math.cos(nodeR)*Math.cos(IR))*xOrb +
            (-Math.sin(wR)*Math.sin(nodeR) + Math.cos(wR)*Math.cos(nodeR)*Math.cos(IR))*yOrb;
  return [x, y];
}

function geocentricEclipticLongitude(planet, T) {
  const [xp, yp] = heliocentric(planet, T);
  const [xe, ye] = heliocentric("Earth", T);
  return norm360(rad2deg(Math.atan2(yp-ye, xp-xe)));
}

function sunLongitude(T) {
  const [xe, ye] = heliocentric("Earth", T);
  return norm360(rad2deg(Math.atan2(-ye, -xe)));
}

function moonLongitude(T) {
  const Lp = 218.3164477 + 481267.88123421*T - 0.0015786*T**2 + T**3/538841 - T**4/65194000;
  const D  = deg2rad(norm360(297.8501921 + 445267.1114034*T - 0.0018819*T**2 + T**3/545868 - T**4/113065000));
  const M  = deg2rad(norm360(357.5291092 + 35999.0502909*T  - 0.0001536*T**2 + T**3/24490000));
  const Mp = deg2rad(norm360(134.9633964 + 477198.8675055*T + 0.0087414*T**2 + T**3/69699 - T**4/14712000));
  const F  = deg2rad(norm360(93.2720950  + 483202.0175233*T - 0.0036539*T**2 - T**3/3526000 + T**4/863310000));
  const E = 1 - 0.002516*T - 0.0000074*T**2;
  const terms = [
    [6288774, 0,0,1,0], [1274027, 2,0,-1,0], [658314, 2,0,0,0], [213618, 0,0,2,0],
    [-185116, 0,1,0,0], [-114332, 0,0,0,2], [58793, 2,0,-2,0], [57066, 2,-1,-1,0],
    [53322, 2,0,1,0], [45758, 2,-1,0,0], [-40923, 0,1,-1,0], [-34720, 1,0,0,0],
    [-30383, 0,1,1,0], [15327, 2,0,0,-2], [-12528, 0,0,1,2], [10980, 0,0,1,-2],
  ];
  let sigmaL = 0;
  for (const [coeff, d, m, mp, f] of terms) {
    const arg = d*D + m*M + mp*Mp + f*F;
    let amp = coeff;
    if (Math.abs(m) === 1) amp *= E;
    else if (Math.abs(m) === 2) amp *= E*E;
    sigmaL += amp * Math.sin(arg);
  }
  return norm360(Lp + sigmaL/1e6);
}

function meanNodeLongitude(T) {
  return norm360(125.04452 - 1934.136261*T + 0.0020708*T**2 + T**3/450000);
}

function gmstDeg(jd, T) {
  return norm360(280.46061837 + 360.98564736629*(jd-2451545.0) + 0.000387933*T**2 - T**3/38710000);
}

function obliquity(T) {
  return 23.43929111 - 0.013004167*T - 0.00000016*T**2 + 0.000000504*T**3;
}

function ascendantTropical(jd, T, lat, lonEast) {
  const lst = norm360(gmstDeg(jd, T) + lonEast);
  const ramc = deg2rad(lst);
  const eps = deg2rad(obliquity(T));
  const phi = deg2rad(lat);
  const y = Math.cos(ramc);
  const x = -(Math.sin(ramc)*Math.cos(eps) + Math.tan(phi)*Math.sin(eps));
  return norm360(rad2deg(Math.atan2(y, x)));
}

function rashiAndDegree(longitude) {
  const signIndex = Math.floor(longitude / 30);
  return { sign: RASHIS[signIndex], degreeInSign: Math.round((longitude % 30) * 10000) / 10000 };
}

// ---- Run the computation ----
const year = 2003, month = 8, day = 18;
const localHour = 11 + 45/60;
const utcOffsetHours = 5.5;
const lat = 30.56, lon = 77.30;

const utcHour = localHour - utcOffsetHours;
const jd = julianDay(year, month, day, utcHour);
const T = (jd - 2451545.0) / 36525.0;
const ayanamsa = lahiriAyanamsa(jd);

const ascTrop = ascendantTropical(jd, T, lat, lon);
const ascSid = norm360(ascTrop - ayanamsa);
const ascInfo = rashiAndDegree(ascSid);
const ascSignIndex = RASHIS.indexOf(ascInfo.sign);

console.log(`JD: ${jd}`);
console.log(`T: ${T}`);
console.log(`Ayanamsa: ${ayanamsa.toFixed(4)}`);
console.log(`Asc Tropical: ${ascTrop.toFixed(4)}`);
console.log(`Asc Sidereal: ${ascSid.toFixed(4)}`);
console.log(`Ascendant: ${ascInfo.sign} ${ascInfo.degreeInSign.toFixed(4)} (signIndex=${ascSignIndex})`);
console.log('');

const planetLongitudes = {
  Sun: norm360(sunLongitude(T) - ayanamsa),
  Moon: norm360(moonLongitude(T) - ayanamsa),
  Mercury: norm360(geocentricEclipticLongitude("Mercury", T) - ayanamsa),
  Venus: norm360(geocentricEclipticLongitude("Venus", T) - ayanamsa),
  Mars: norm360(geocentricEclipticLongitude("Mars", T) - ayanamsa),
  Jupiter: norm360(geocentricEclipticLongitude("Jupiter", T) - ayanamsa),
  Saturn: norm360(geocentricEclipticLongitude("Saturn", T) - ayanamsa),
  Rahu: norm360(meanNodeLongitude(T) - ayanamsa),
};
planetLongitudes.Ketu = norm360(planetLongitudes.Rahu + 180);

// Reference values from astrotalk
const reference = {
  Sun:     { sign: 'Leo',       deg: 1.01 },
  Moon:    { sign: 'Aries',     deg: 11.75 },
  Mercury: { sign: 'Cancer',    deg: 28.06 },
  Venus:   { sign: 'Cancer',    deg: 0.87 },
  Mars:    { sign: 'Aquarius',  deg: 13.78 },
  Jupiter: { sign: 'Leo',       deg: 4.10 },
  Saturn:  { sign: 'Gemini',    deg: 15.38 },
  Rahu:    { sign: 'Taurus',    deg: 0.99 },
  Ketu:    { sign: 'Scorpio',   deg: 0.99 },
};

console.log('=== PLANET POSITIONS (Ours vs Reference) ===');
for (const [name, lonDeg] of Object.entries(planetLongitudes)) {
  const { sign, degreeInSign } = rashiAndDegree(lonDeg);
  const signIndex = RASHIS.indexOf(sign);
  const house = ((signIndex - ascSignIndex + 12) % 12) + 1;
  const ref = reference[name];
  const signMatch = ref ? (sign === ref.sign ? 'OK' : 'WRONG') : '?';
  console.log(`${name.padEnd(11)} lon=${lonDeg.toFixed(4).padStart(8)} sign=${sign.padEnd(12)} deg=${degreeInSign.toFixed(2).padStart(6)} H${String(house).padStart(2)}  ref=${ref.sign.padEnd(12)} ${ref.deg.toFixed(2).padStart(6)}  ${signMatch}`);
}

console.log('');
console.log('=== HOUSE MAP (Libra Asc) ===');
for (let h = 1; h <= 12; h++) {
  const signOfHouse = RASHIS[(ascSignIndex + h - 1) % 12];
  console.log(`  House ${String(h).padStart(2)} = ${signOfHouse}`);
}
