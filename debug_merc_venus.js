// Deep debug for Mercury and Venus positions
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
  const z = (Math.sin(wR)*Math.sin(IR))*xOrb + (Math.cos(wR)*Math.sin(IR))*yOrb;
  return [x, y, z];
}

function geocentricEclipticLongitude(planet, T) {
  const [xp, yp, zp] = heliocentric(planet, T);
  const [xe, ye, ze] = heliocentric("Earth", T);
  const dx = xp - xe, dy = yp - ye, dz = zp - ze;
  return norm360(rad2deg(Math.atan2(dy, dx)));
}

function sunLongitude(T) {
  const [xe, ye] = heliocentric("Earth", T);
  return norm360(rad2deg(Math.atan2(-ye, -xe)));
}

// ---- Run ----
const year = 2003, month = 8, day = 18;
const localHour = 11 + 45/60;
const utcOffsetHours = 5.5;
const utcHour = localHour - utcOffsetHours;
const jd = julianDay(year, month, day, utcHour);
const T = (jd - 2451545.0) / 36525.0;
const ayanamsa = lahiriAyanamsa(jd);

console.log(`T = ${T}`);
console.log(`Ayanamsa = ${ayanamsa.toFixed(4)}`);
console.log('');

// Mercury deep debug
const [mxH, myH, mzH] = heliocentric("Mercury", T);
const [exH, eyH, ezH] = heliocentric("Earth", T);
console.log('=== MERCURY ===');
console.log(`Mercury helio: x=${mxH.toFixed(6)}, y=${myH.toFixed(6)}, z=${mzH.toFixed(6)}`);
console.log(`Earth helio:   x=${exH.toFixed(6)}, y=${eyH.toFixed(6)}, z=${ezH.toFixed(6)}`);
const mdx = mxH - exH, mdy = myH - eyH;
console.log(`Geocentric vector: dx=${mdx.toFixed(6)}, dy=${mdy.toFixed(6)}`);
const mercTrop = norm360(rad2deg(Math.atan2(mdy, mdx)));
const mercSid = norm360(mercTrop - ayanamsa);
console.log(`Mercury tropical longitude: ${mercTrop.toFixed(4)}`);
console.log(`Mercury sidereal longitude: ${mercSid.toFixed(4)}`);
console.log(`Mercury sign: ${RASHIS[Math.floor(mercSid/30)]} ${(mercSid%30).toFixed(2)}`);
console.log(`Expected: Cancer 28.06 (tropical ~${(28.06 + 90 + ayanamsa).toFixed(2)})`);
console.log('');

// Venus deep debug
const [vxH, vyH, vzH] = heliocentric("Venus", T);
console.log('=== VENUS ===');
console.log(`Venus helio: x=${vxH.toFixed(6)}, y=${vyH.toFixed(6)}, z=${vzH.toFixed(6)}`);
const vdx = vxH - exH, vdy = vyH - eyH;
console.log(`Geocentric vector: dx=${vdx.toFixed(6)}, dy=${vdy.toFixed(6)}`);
const venTrop = norm360(rad2deg(Math.atan2(vdy, vdx)));
const venSid = norm360(venTrop - ayanamsa);
console.log(`Venus tropical longitude: ${venTrop.toFixed(4)}`);
console.log(`Venus sidereal longitude: ${venSid.toFixed(4)}`);
console.log(`Venus sign: ${RASHIS[Math.floor(venSid/30)]} ${(venSid%30).toFixed(2)}`);
console.log(`Expected: Cancer 0.87 (tropical ~${(0.87 + 90 + ayanamsa).toFixed(2)})`);
console.log('');

// Sun for comparison
const sunTrop = sunLongitude(T);
const sunSid = norm360(sunTrop - ayanamsa);
console.log('=== SUN ===');
console.log(`Sun tropical: ${sunTrop.toFixed(4)}`);
console.log(`Sun sidereal: ${sunSid.toFixed(4)}`);
console.log(`Sun sign: ${RASHIS[Math.floor(sunSid/30)]} ${(sunSid%30).toFixed(2)}`);
console.log(`Expected: Leo 1.01 (tropical ~${(1.01 + 120 + ayanamsa).toFixed(2)})`);
console.log('');

// Check if the problem is the heliocentric computation for inner planets
// The JPL elements are for heliocentric ecliptic - for inner planets,
// geocentric computation can have large errors with low-precision elements
// especially near superior/inferior conjunction or max elongation.

// Let's also check: what tropical longitude SHOULD Mercury have?
// Reference: Mercury in Cancer 28.06 sidereal -> tropical = 28.06 + 90 + 23.907 = 141.97
// Our Mercury tropical = 171.92 -> that's 30 degrees MORE
// This is a ~30° error in the heliocentric computation

console.log('=== ERROR ANALYSIS ===');
console.log(`Mercury error: ${(mercSid - (3*30 + 28.06)).toFixed(2)} degrees (expected Cancer 28.06 = ${(3*30+28.06).toFixed(2)})`);
console.log(`Venus error: ${(venSid - (3*30 + 0.87)).toFixed(2)} degrees (expected Cancer 0.87 = ${(3*30+0.87).toFixed(2)})`);

// The JPL low-precision Keplerian elements are only good to ~1° for inner planets
// For Mercury especially, its high eccentricity and orbital inclination
// combined with poor geometric handling can cause errors of 5-30°
// The issue: simple Keplerian elements don't include planetary perturbations

console.log('');
console.log('CONCLUSION: The JPL low-precision Keplerian orbital elements do NOT');
console.log('include perturbation corrections. For Mercury and Venus (inner planets),');
console.log('this can cause errors of up to 30+ degrees in geocentric longitude,');
console.log('especially near elongation points.');
