// The 3D library and the shared Pen Island engine (penguins, sky, particles), as built. Not meant to be edited.
var Z2 = Object.defineProperty,
  Qh = (t, e) => {
    for (var i in e) Z2(t, i, {
      get: e[i],
      enumerable: !0
    });
  },
  J2 = 0,
  Df = 1,
  K2 = 2,
  ec = 1,
  $2 = 2,
  Ua = 3,
  un = 0,
  hr = 1,
  Hi = 2,
  dn = 0,
  xs = 1,
  tc = 2,
  Nf = 3,
  Uf = 4,
  Q2 = 5,
  Un = 100,
  ev = 101,
  tv = 102,
  iv = 103,
  rv = 104,
  av = 200,
  nv = 201,
  sv = 202,
  ov = 203,
  ic = 204,
  rc = 205,
  lv = 206,
  hv = 207,
  cv = 208,
  uv = 209,
  dv = 210,
  fv = 211,
  pv = 212,
  mv = 213,
  gv = 214,
  ac = 0,
  nc = 1,
  sc = 2,
  ys = 3,
  oc = 4,
  lc = 5,
  hc = 6,
  cc = 7,
  zf = 0,
  vv = 1,
  _v = 2,
  za = 0,
  xv = 1,
  yv = 2,
  Mv = 3,
  kf = 4,
  bv = 5,
  wv = 6,
  Sv = 7,
  Of = 300,
  Ms = 301,
  bs = 302,
  Jl = 303,
  uc = 304,
  Kl = 306,
  Co = 1e3,
  zn = 1001,
  dc = 1002,
  Er = 1003,
  Ev = 1004,
  $l = 1005,
  zr = 1006,
  fc = 1007,
  fn = 1008,
  ga = 1009,
  Ff = 1010,
  Bf = 1011,
  Io = 1012,
  pc = 1013,
  kn = 1014,
  va = 1015,
  Lo = 1016,
  mc = 1017,
  gc = 1018,
  Po = 1020,
  Vf = 35902,
  Hf = 35899,
  Gf = 1021,
  Wf = 1022,
  Kr = 1023,
  Do = 1026,
  No = 1027,
  vc = 1028,
  _c = 1029,
  Xf = 1030,
  xc = 1031,
  yc = 1033,
  Ql = 33776,
  e0 = 33777,
  t0 = 33778,
  i0 = 33779,
  Mc = 35840,
  bc = 35841,
  wc = 35842,
  Sc = 35843,
  Ec = 36196,
  Tc = 37492,
  Ac = 37496,
  Rc = 37808,
  Cc = 37809,
  Ic = 37810,
  Lc = 37811,
  Pc = 37812,
  Dc = 37813,
  Nc = 37814,
  Uc = 37815,
  zc = 37816,
  kc = 37817,
  Oc = 37818,
  Fc = 37819,
  Bc = 37820,
  Vc = 37821,
  Hc = 36492,
  Gc = 36494,
  Wc = 36495,
  Xc = 36283,
  qc = 36284,
  Yc = 36285,
  jc = 36286,
  r0 = 2300,
  Zc = 2301,
  Jc = 2302,
  qf = 2400,
  Yf = 2401,
  jf = 2402,
  Tv = 3200,
  Av = 3201,
  Zf = 0,
  Rv = 1,
  pn = "",
  $i = "srgb",
  ws = "srgb-linear",
  a0 = "linear",
  Ht = "srgb",
  Ss = 7680,
  Jf = 519,
  Cv = 512,
  Iv = 513,
  Lv = 514,
  Kf = 515,
  Pv = 516,
  Dv = 517,
  Nv = 518,
  Uv = 519,
  Kc = 35044,
  zv = 35048,
  $f = "300 es",
  _a = 2e3,
  n0 = 2001,
  Es = class {
    addEventListener(t, e) {
      this._listeners === void 0 && (this._listeners = {});
      let i = this._listeners;
      i[t] === void 0 && (i[t] = []), i[t].indexOf(e) === -1 && i[t].push(e);
    }
    hasEventListener(t, e) {
      let i = this._listeners;
      return i === void 0 ? !1 : i[t] !== void 0 && i[t].indexOf(e) !== -1;
    }
    removeEventListener(t, e) {
      let i = this._listeners;
      if (i === void 0) return;
      let r = i[t];
      if (r !== void 0) {
        let a = r.indexOf(e);
        a !== -1 && r.splice(a, 1);
      }
    }
    dispatchEvent(t) {
      let e = this._listeners;
      if (e === void 0) return;
      let i = e[t.type];
      if (i !== void 0) {
        t.target = this;
        let r = i.slice(0);
        for (let a = 0, n = r.length; a < n; a++) r[a].call(this, t);
        t.target = null;
      }
    }
  },
  ar = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"],
  Qf = 1234567,
  Uo = Math.PI / 180,
  zo = 180 / Math.PI;
function xa() {
  let t = Math.random() * 4294967295 | 0,
    e = Math.random() * 4294967295 | 0,
    i = Math.random() * 4294967295 | 0,
    r = Math.random() * 4294967295 | 0;
  return (ar[t & 255] + ar[t >> 8 & 255] + ar[t >> 16 & 255] + ar[t >> 24 & 255] + "-" + ar[e & 255] + ar[e >> 8 & 255] + "-" + ar[e >> 16 & 15 | 64] + ar[e >> 24 & 255] + "-" + ar[i & 63 | 128] + ar[i >> 8 & 255] + "-" + ar[i >> 16 & 255] + ar[i >> 24 & 255] + ar[r & 255] + ar[r >> 8 & 255] + ar[r >> 16 & 255] + ar[r >> 24 & 255]).toLowerCase();
}
function xt(t, e, i) {
  return Math.max(e, Math.min(i, t));
}
function $c(t, e) {
  return (t % e + e) % e;
}
function kv(t, e, i, r, a) {
  return r + (t - e) * (a - r) / (i - e);
}
function Ov(t, e, i) {
  return t !== e ? (i - t) / (e - t) : 0;
}
function ko(t, e, i) {
  return (1 - i) * t + i * e;
}
function Fv(t, e, i, r) {
  return ko(t, e, 1 - Math.exp(-i * r));
}
function Bv(t, e = 1) {
  return e - Math.abs($c(t, e * 2) - e);
}
function Vv(t, e, i) {
  return t <= e ? 0 : t >= i ? 1 : (t = (t - e) / (i - e), t * t * (3 - 2 * t));
}
function Hv(t, e, i) {
  return t <= e ? 0 : t >= i ? 1 : (t = (t - e) / (i - e), t * t * t * (t * (t * 6 - 15) + 10));
}
function Gv(t, e) {
  return t + Math.floor(Math.random() * (e - t + 1));
}
function Wv(t, e) {
  return t + Math.random() * (e - t);
}
function Xv(t) {
  return t * (0.5 - Math.random());
}
function qv(t) {
  t !== void 0 && (Qf = t);
  let e = Qf += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function Yv(t) {
  return t * Uo;
}
function jv(t) {
  return t * zo;
}
function Zv(t) {
  return (t & t - 1) === 0 && t !== 0;
}
function Jv(t) {
  return Math.pow(2, Math.ceil(Math.log(t) / Math.LN2));
}
function Kv(t) {
  return Math.pow(2, Math.floor(Math.log(t) / Math.LN2));
}
function $v(t, e, i, r, a) {
  let n = Math.cos,
    s = Math.sin,
    o = n(i / 2),
    l = s(i / 2),
    h = n((e + r) / 2),
    c = s((e + r) / 2),
    u = n((e - r) / 2),
    f = s((e - r) / 2),
    d = n((r - e) / 2),
    _ = s((r - e) / 2);
  switch (a) {
    case "XYX":
      t.set(o * c, l * u, l * f, o * h);
      break;
    case "YZY":
      t.set(l * f, o * c, l * u, o * h);
      break;
    case "ZXZ":
      t.set(l * u, l * f, o * c, o * h);
      break;
    case "XZX":
      t.set(o * c, l * _, l * d, o * h);
      break;
    case "YXY":
      t.set(l * d, o * c, l * _, o * h);
      break;
    case "ZYZ":
      t.set(l * _, l * d, o * c, o * h);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + a);
  }
}
function $r(t, e) {
  switch (e.constructor) {
    case Float32Array:
      return t;
    case Uint32Array:
      return t / 4294967295;
    case Uint16Array:
      return t / 65535;
    case Uint8Array:
      return t / 255;
    case Int32Array:
      return Math.max(t / 2147483647, -1);
    case Int16Array:
      return Math.max(t / 32767, -1);
    case Int8Array:
      return Math.max(t / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Bt(t, e) {
  switch (e.constructor) {
    case Float32Array:
      return t;
    case Uint32Array:
      return Math.round(t * 4294967295);
    case Uint16Array:
      return Math.round(t * 65535);
    case Uint8Array:
      return Math.round(t * 255);
    case Int32Array:
      return Math.round(t * 2147483647);
    case Int16Array:
      return Math.round(t * 32767);
    case Int8Array:
      return Math.round(t * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var Qc = {
    DEG2RAD: Uo,
    RAD2DEG: zo,
    generateUUID: xa,
    clamp: xt,
    euclideanModulo: $c,
    mapLinear: kv,
    inverseLerp: Ov,
    lerp: ko,
    damp: Fv,
    pingpong: Bv,
    smoothstep: Vv,
    smootherstep: Hv,
    randInt: Gv,
    randFloat: Wv,
    randFloatSpread: Xv,
    seededRandom: qv,
    degToRad: Yv,
    radToDeg: jv,
    isPowerOfTwo: Zv,
    ceilPowerOfTwo: Jv,
    floorPowerOfTwo: Kv,
    setQuaternionFromProperEuler: $v,
    normalize: Bt,
    denormalize: $r
  },
  ae = class v2 {
    constructor(e = 0, i = 0) {
      v2.prototype.isVector2 = !0, this.x = e, this.y = i;
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, i) {
      return this.x = e, this.y = i, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setComponent(e, i) {
      switch (e) {
        case 0:
          this.x = i;
          break;
        case 1:
          this.y = i;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this;
    }
    addVectors(e, i) {
      return this.x = e.x + i.x, this.y = e.y + i.y, this;
    }
    addScaledVector(e, i) {
      return this.x += e.x * i, this.y += e.y * i, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this;
    }
    subVectors(e, i) {
      return this.x = e.x - i.x, this.y = e.y - i.y, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      let i = this.x,
        r = this.y,
        a = e.elements;
      return this.x = a[0] * i + a[3] * r + a[6], this.y = a[1] * i + a[4] * r + a[7], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
    }
    clamp(e, i) {
      return this.x = xt(this.x, e.x, i.x), this.y = xt(this.y, e.y, i.y), this;
    }
    clampScalar(e, i) {
      return this.x = xt(this.x, e, i), this.y = xt(this.y, e, i), this;
    }
    clampLength(e, i) {
      let r = this.length();
      return this.divideScalar(r || 1).multiplyScalar(xt(r, e, i));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      let i = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (i === 0) return Math.PI / 2;
      let r = this.dot(e) / i;
      return Math.acos(xt(r, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let i = this.x - e.x,
        r = this.y - e.y;
      return i * i + r * r;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, i) {
      return this.x += (e.x - this.x) * i, this.y += (e.y - this.y) * i, this;
    }
    lerpVectors(e, i, r) {
      return this.x = e.x + (i.x - e.x) * r, this.y = e.y + (i.y - e.y) * r, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, i = 0) {
      return this.x = e[i], this.y = e[i + 1], this;
    }
    toArray(e = [], i = 0) {
      return e[i] = this.x, e[i + 1] = this.y, e;
    }
    fromBufferAttribute(e, i) {
      return this.x = e.getX(i), this.y = e.getY(i), this;
    }
    rotateAround(e, i) {
      let r = Math.cos(i),
        a = Math.sin(i),
        n = this.x - e.x,
        s = this.y - e.y;
      return this.x = n * r - s * a + e.x, this.y = n * a + s * r + e.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  },
  mn = class {
    constructor(t = 0, e = 0, i = 0, r = 1) {
      this.isQuaternion = !0, this._x = t, this._y = e, this._z = i, this._w = r;
    }
    static slerpFlat(t, e, i, r, a, n, s) {
      let o = i[r + 0],
        l = i[r + 1],
        h = i[r + 2],
        c = i[r + 3],
        u = a[n + 0],
        f = a[n + 1],
        d = a[n + 2],
        _ = a[n + 3];
      if (s === 0) {
        t[e + 0] = o, t[e + 1] = l, t[e + 2] = h, t[e + 3] = c;
        return;
      }
      if (s === 1) {
        t[e + 0] = u, t[e + 1] = f, t[e + 2] = d, t[e + 3] = _;
        return;
      }
      if (c !== _ || o !== u || l !== f || h !== d) {
        let p = 1 - s,
          v = o * u + l * f + h * d + c * _,
          m = v >= 0 ? 1 : -1,
          g = 1 - v * v;
        if (g > Number.EPSILON) {
          let y = Math.sqrt(g),
            M = Math.atan2(y, v * m);
          p = Math.sin(p * M) / y, s = Math.sin(s * M) / y;
        }
        let x = s * m;
        if (o = o * p + u * x, l = l * p + f * x, h = h * p + d * x, c = c * p + _ * x, p === 1 - s) {
          let y = 1 / Math.sqrt(o * o + l * l + h * h + c * c);
          o *= y, l *= y, h *= y, c *= y;
        }
      }
      t[e] = o, t[e + 1] = l, t[e + 2] = h, t[e + 3] = c;
    }
    static multiplyQuaternionsFlat(t, e, i, r, a, n) {
      let s = i[r],
        o = i[r + 1],
        l = i[r + 2],
        h = i[r + 3],
        c = a[n],
        u = a[n + 1],
        f = a[n + 2],
        d = a[n + 3];
      return t[e] = s * d + h * c + o * f - l * u, t[e + 1] = o * d + h * u + l * c - s * f, t[e + 2] = l * d + h * f + s * u - o * c, t[e + 3] = h * d - s * c - o * u - l * f, t;
    }
    get x() {
      return this._x;
    }
    set x(t) {
      this._x = t, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t) {
      this._y = t, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t) {
      this._z = t, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(t) {
      this._w = t, this._onChangeCallback();
    }
    set(t, e, i, r) {
      return this._x = t, this._y = e, this._z = i, this._w = r, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t) {
      return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
    }
    setFromEuler(t, e = !0) {
      let i = t._x,
        r = t._y,
        a = t._z,
        n = t._order,
        s = Math.cos,
        o = Math.sin,
        l = s(i / 2),
        h = s(r / 2),
        c = s(a / 2),
        u = o(i / 2),
        f = o(r / 2),
        d = o(a / 2);
      switch (n) {
        case "XYZ":
          this._x = u * h * c + l * f * d, this._y = l * f * c - u * h * d, this._z = l * h * d + u * f * c, this._w = l * h * c - u * f * d;
          break;
        case "YXZ":
          this._x = u * h * c + l * f * d, this._y = l * f * c - u * h * d, this._z = l * h * d - u * f * c, this._w = l * h * c + u * f * d;
          break;
        case "ZXY":
          this._x = u * h * c - l * f * d, this._y = l * f * c + u * h * d, this._z = l * h * d + u * f * c, this._w = l * h * c - u * f * d;
          break;
        case "ZYX":
          this._x = u * h * c - l * f * d, this._y = l * f * c + u * h * d, this._z = l * h * d - u * f * c, this._w = l * h * c + u * f * d;
          break;
        case "YZX":
          this._x = u * h * c + l * f * d, this._y = l * f * c + u * h * d, this._z = l * h * d - u * f * c, this._w = l * h * c - u * f * d;
          break;
        case "XZY":
          this._x = u * h * c - l * f * d, this._y = l * f * c - u * h * d, this._z = l * h * d + u * f * c, this._w = l * h * c + u * f * d;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + n);
      }
      return e === !0 && this._onChangeCallback(), this;
    }
    setFromAxisAngle(t, e) {
      let i = e / 2,
        r = Math.sin(i);
      return this._x = t.x * r, this._y = t.y * r, this._z = t.z * r, this._w = Math.cos(i), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(t) {
      let e = t.elements,
        i = e[0],
        r = e[4],
        a = e[8],
        n = e[1],
        s = e[5],
        o = e[9],
        l = e[2],
        h = e[6],
        c = e[10],
        u = i + s + c;
      if (u > 0) {
        let f = 0.5 / Math.sqrt(u + 1);
        this._w = 0.25 / f, this._x = (h - o) * f, this._y = (a - l) * f, this._z = (n - r) * f;
      } else if (i > s && i > c) {
        let f = 2 * Math.sqrt(1 + i - s - c);
        this._w = (h - o) / f, this._x = 0.25 * f, this._y = (r + n) / f, this._z = (a + l) / f;
      } else if (s > c) {
        let f = 2 * Math.sqrt(1 + s - i - c);
        this._w = (a - l) / f, this._x = (r + n) / f, this._y = 0.25 * f, this._z = (o + h) / f;
      } else {
        let f = 2 * Math.sqrt(1 + c - i - s);
        this._w = (n - r) / f, this._x = (a + l) / f, this._y = (o + h) / f, this._z = 0.25 * f;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(t, e) {
      let i = t.dot(e) + 1;
      return i < 1e-8 ? (i = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = i)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = i), this.normalize();
    }
    angleTo(t) {
      return 2 * Math.acos(Math.abs(xt(this.dot(t), -1, 1)));
    }
    rotateTowards(t, e) {
      let i = this.angleTo(t);
      if (i === 0) return this;
      let r = Math.min(1, e / i);
      return this.slerp(t, r), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(t) {
      return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let t = this.length();
      return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
    }
    multiply(t) {
      return this.multiplyQuaternions(this, t);
    }
    premultiply(t) {
      return this.multiplyQuaternions(t, this);
    }
    multiplyQuaternions(t, e) {
      let i = t._x,
        r = t._y,
        a = t._z,
        n = t._w,
        s = e._x,
        o = e._y,
        l = e._z,
        h = e._w;
      return this._x = i * h + n * s + r * l - a * o, this._y = r * h + n * o + a * s - i * l, this._z = a * h + n * l + i * o - r * s, this._w = n * h - i * s - r * o - a * l, this._onChangeCallback(), this;
    }
    slerp(t, e) {
      if (e === 0) return this;
      if (e === 1) return this.copy(t);
      let i = this._x,
        r = this._y,
        a = this._z,
        n = this._w,
        s = n * t._w + i * t._x + r * t._y + a * t._z;
      if (s < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, s = -s) : this.copy(t), s >= 1) return this._w = n, this._x = i, this._y = r, this._z = a, this;
      let o = 1 - s * s;
      if (o <= Number.EPSILON) {
        let f = 1 - e;
        return this._w = f * n + e * this._w, this._x = f * i + e * this._x, this._y = f * r + e * this._y, this._z = f * a + e * this._z, this.normalize(), this;
      }
      let l = Math.sqrt(o),
        h = Math.atan2(l, s),
        c = Math.sin((1 - e) * h) / l,
        u = Math.sin(e * h) / l;
      return this._w = n * c + this._w * u, this._x = i * c + this._x * u, this._y = r * c + this._y * u, this._z = a * c + this._z * u, this._onChangeCallback(), this;
    }
    slerpQuaternions(t, e, i) {
      return this.copy(t).slerp(e, i);
    }
    random() {
      let t = 2 * Math.PI * Math.random(),
        e = 2 * Math.PI * Math.random(),
        i = Math.random(),
        r = Math.sqrt(1 - i),
        a = Math.sqrt(i);
      return this.set(r * Math.sin(t), r * Math.cos(t), a * Math.sin(e), a * Math.cos(e));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
    }
    fromArray(t, e = 0) {
      return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
    }
    fromBufferAttribute(t, e) {
      return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t) {
      return this._onChangeCallback = t, this;
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  },
  L = class _2 {
    constructor(e = 0, i = 0, r = 0) {
      _2.prototype.isVector3 = !0, this.x = e, this.y = i, this.z = r;
    }
    set(e, i, r) {
      return r === void 0 && (r = this.z), this.x = e, this.y = i, this.z = r, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setComponent(e, i) {
      switch (e) {
        case 0:
          this.x = i;
          break;
        case 1:
          this.y = i;
          break;
        case 2:
          this.z = i;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this;
    }
    addVectors(e, i) {
      return this.x = e.x + i.x, this.y = e.y + i.y, this.z = e.z + i.z, this;
    }
    addScaledVector(e, i) {
      return this.x += e.x * i, this.y += e.y * i, this.z += e.z * i, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this;
    }
    subVectors(e, i) {
      return this.x = e.x - i.x, this.y = e.y - i.y, this.z = e.z - i.z, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this;
    }
    multiplyVectors(e, i) {
      return this.x = e.x * i.x, this.y = e.y * i.y, this.z = e.z * i.z, this;
    }
    applyEuler(e) {
      return this.applyQuaternion(ep.setFromEuler(e));
    }
    applyAxisAngle(e, i) {
      return this.applyQuaternion(ep.setFromAxisAngle(e, i));
    }
    applyMatrix3(e) {
      let i = this.x,
        r = this.y,
        a = this.z,
        n = e.elements;
      return this.x = n[0] * i + n[3] * r + n[6] * a, this.y = n[1] * i + n[4] * r + n[7] * a, this.z = n[2] * i + n[5] * r + n[8] * a, this;
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      let i = this.x,
        r = this.y,
        a = this.z,
        n = e.elements,
        s = 1 / (n[3] * i + n[7] * r + n[11] * a + n[15]);
      return this.x = (n[0] * i + n[4] * r + n[8] * a + n[12]) * s, this.y = (n[1] * i + n[5] * r + n[9] * a + n[13]) * s, this.z = (n[2] * i + n[6] * r + n[10] * a + n[14]) * s, this;
    }
    applyQuaternion(e) {
      let i = this.x,
        r = this.y,
        a = this.z,
        n = e.x,
        s = e.y,
        o = e.z,
        l = e.w,
        h = 2 * (s * a - o * r),
        c = 2 * (o * i - n * a),
        u = 2 * (n * r - s * i);
      return this.x = i + l * h + s * u - o * c, this.y = r + l * c + o * h - n * u, this.z = a + l * u + n * c - s * h, this;
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      let i = this.x,
        r = this.y,
        a = this.z,
        n = e.elements;
      return this.x = n[0] * i + n[4] * r + n[8] * a, this.y = n[1] * i + n[5] * r + n[9] * a, this.z = n[2] * i + n[6] * r + n[10] * a, this.normalize();
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
    }
    clamp(e, i) {
      return this.x = xt(this.x, e.x, i.x), this.y = xt(this.y, e.y, i.y), this.z = xt(this.z, e.z, i.z), this;
    }
    clampScalar(e, i) {
      return this.x = xt(this.x, e, i), this.y = xt(this.y, e, i), this.z = xt(this.z, e, i), this;
    }
    clampLength(e, i) {
      let r = this.length();
      return this.divideScalar(r || 1).multiplyScalar(xt(r, e, i));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, i) {
      return this.x += (e.x - this.x) * i, this.y += (e.y - this.y) * i, this.z += (e.z - this.z) * i, this;
    }
    lerpVectors(e, i, r) {
      return this.x = e.x + (i.x - e.x) * r, this.y = e.y + (i.y - e.y) * r, this.z = e.z + (i.z - e.z) * r, this;
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, i) {
      let r = e.x,
        a = e.y,
        n = e.z,
        s = i.x,
        o = i.y,
        l = i.z;
      return this.x = a * l - n * o, this.y = n * s - r * l, this.z = r * o - a * s, this;
    }
    projectOnVector(e) {
      let i = e.lengthSq();
      if (i === 0) return this.set(0, 0, 0);
      let r = e.dot(this) / i;
      return this.copy(e).multiplyScalar(r);
    }
    projectOnPlane(e) {
      return eu.copy(this).projectOnVector(e), this.sub(eu);
    }
    reflect(e) {
      return this.sub(eu.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      let i = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (i === 0) return Math.PI / 2;
      let r = this.dot(e) / i;
      return Math.acos(xt(r, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let i = this.x - e.x,
        r = this.y - e.y,
        a = this.z - e.z;
      return i * i + r * r + a * a;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, i, r) {
      let a = Math.sin(i) * e;
      return this.x = a * Math.sin(r), this.y = Math.cos(i) * e, this.z = a * Math.cos(r), this;
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, i, r) {
      return this.x = e * Math.sin(i), this.y = r, this.z = e * Math.cos(i), this;
    }
    setFromMatrixPosition(e) {
      let i = e.elements;
      return this.x = i[12], this.y = i[13], this.z = i[14], this;
    }
    setFromMatrixScale(e) {
      let i = this.setFromMatrixColumn(e, 0).length(),
        r = this.setFromMatrixColumn(e, 1).length(),
        a = this.setFromMatrixColumn(e, 2).length();
      return this.x = i, this.y = r, this.z = a, this;
    }
    setFromMatrixColumn(e, i) {
      return this.fromArray(e.elements, i * 4);
    }
    setFromMatrix3Column(e, i) {
      return this.fromArray(e.elements, i * 3);
    }
    setFromEuler(e) {
      return this.x = e._x, this.y = e._y, this.z = e._z, this;
    }
    setFromColor(e) {
      return this.x = e.r, this.y = e.g, this.z = e.b, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, i = 0) {
      return this.x = e[i], this.y = e[i + 1], this.z = e[i + 2], this;
    }
    toArray(e = [], i = 0) {
      return e[i] = this.x, e[i + 1] = this.y, e[i + 2] = this.z, e;
    }
    fromBufferAttribute(e, i) {
      return this.x = e.getX(i), this.y = e.getY(i), this.z = e.getZ(i), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      let e = Math.random() * Math.PI * 2,
        i = Math.random() * 2 - 1,
        r = Math.sqrt(1 - i * i);
      return this.x = r * Math.cos(e), this.y = i, this.z = r * Math.sin(e), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  },
  eu = new L(),
  ep = new mn(),
  yt = class x2 {
    constructor(e, i, r, a, n, s, o, l, h) {
      x2.prototype.isMatrix3 = !0, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, i, r, a, n, s, o, l, h);
    }
    set(e, i, r, a, n, s, o, l, h) {
      let c = this.elements;
      return c[0] = e, c[1] = a, c[2] = o, c[3] = i, c[4] = n, c[5] = l, c[6] = r, c[7] = s, c[8] = h, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(e) {
      let i = this.elements,
        r = e.elements;
      return i[0] = r[0], i[1] = r[1], i[2] = r[2], i[3] = r[3], i[4] = r[4], i[5] = r[5], i[6] = r[6], i[7] = r[7], i[8] = r[8], this;
    }
    extractBasis(e, i, r) {
      return e.setFromMatrix3Column(this, 0), i.setFromMatrix3Column(this, 1), r.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(e) {
      let i = e.elements;
      return this.set(i[0], i[4], i[8], i[1], i[5], i[9], i[2], i[6], i[10]), this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, i) {
      let r = e.elements,
        a = i.elements,
        n = this.elements,
        s = r[0],
        o = r[3],
        l = r[6],
        h = r[1],
        c = r[4],
        u = r[7],
        f = r[2],
        d = r[5],
        _ = r[8],
        p = a[0],
        v = a[3],
        m = a[6],
        g = a[1],
        x = a[4],
        y = a[7],
        M = a[2],
        b = a[5],
        S = a[8];
      return n[0] = s * p + o * g + l * M, n[3] = s * v + o * x + l * b, n[6] = s * m + o * y + l * S, n[1] = h * p + c * g + u * M, n[4] = h * v + c * x + u * b, n[7] = h * m + c * y + u * S, n[2] = f * p + d * g + _ * M, n[5] = f * v + d * x + _ * b, n[8] = f * m + d * y + _ * S, this;
    }
    multiplyScalar(e) {
      let i = this.elements;
      return i[0] *= e, i[3] *= e, i[6] *= e, i[1] *= e, i[4] *= e, i[7] *= e, i[2] *= e, i[5] *= e, i[8] *= e, this;
    }
    determinant() {
      let e = this.elements,
        i = e[0],
        r = e[1],
        a = e[2],
        n = e[3],
        s = e[4],
        o = e[5],
        l = e[6],
        h = e[7],
        c = e[8];
      return i * s * c - i * o * h - r * n * c + r * o * l + a * n * h - a * s * l;
    }
    invert() {
      let e = this.elements,
        i = e[0],
        r = e[1],
        a = e[2],
        n = e[3],
        s = e[4],
        o = e[5],
        l = e[6],
        h = e[7],
        c = e[8],
        u = c * s - o * h,
        f = o * l - c * n,
        d = h * n - s * l,
        _ = i * u + r * f + a * d;
      if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let p = 1 / _;
      return e[0] = u * p, e[1] = (a * h - c * r) * p, e[2] = (o * r - a * s) * p, e[3] = f * p, e[4] = (c * i - a * l) * p, e[5] = (a * n - o * i) * p, e[6] = d * p, e[7] = (r * l - h * i) * p, e[8] = (s * i - r * n) * p, this;
    }
    transpose() {
      let e,
        i = this.elements;
      return e = i[1], i[1] = i[3], i[3] = e, e = i[2], i[2] = i[6], i[6] = e, e = i[5], i[5] = i[7], i[7] = e, this;
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let i = this.elements;
      return e[0] = i[0], e[1] = i[3], e[2] = i[6], e[3] = i[1], e[4] = i[4], e[5] = i[7], e[6] = i[2], e[7] = i[5], e[8] = i[8], this;
    }
    setUvTransform(e, i, r, a, n, s, o) {
      let l = Math.cos(n),
        h = Math.sin(n);
      return this.set(r * l, r * h, -r * (l * s + h * o) + s + e, -a * h, a * l, -a * (-h * s + l * o) + o + i, 0, 0, 1), this;
    }
    scale(e, i) {
      return this.premultiply(tu.makeScale(e, i)), this;
    }
    rotate(e) {
      return this.premultiply(tu.makeRotation(-e)), this;
    }
    translate(e, i) {
      return this.premultiply(tu.makeTranslation(e, i)), this;
    }
    makeTranslation(e, i) {
      return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, i, 0, 0, 1), this;
    }
    makeRotation(e) {
      let i = Math.cos(e),
        r = Math.sin(e);
      return this.set(i, -r, 0, r, i, 0, 0, 0, 1), this;
    }
    makeScale(e, i) {
      return this.set(e, 0, 0, 0, i, 0, 0, 0, 1), this;
    }
    equals(e) {
      let i = this.elements,
        r = e.elements;
      for (let a = 0; a < 9; a++) if (i[a] !== r[a]) return !1;
      return !0;
    }
    fromArray(e, i = 0) {
      for (let r = 0; r < 9; r++) this.elements[r] = e[r + i];
      return this;
    }
    toArray(e = [], i = 0) {
      let r = this.elements;
      return e[i] = r[0], e[i + 1] = r[1], e[i + 2] = r[2], e[i + 3] = r[3], e[i + 4] = r[4], e[i + 5] = r[5], e[i + 6] = r[6], e[i + 7] = r[7], e[i + 8] = r[8], e;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  tu = new yt();
function tp(t) {
  for (let e = t.length - 1; e >= 0; --e) if (t[e] >= 65535) return !0;
  return !1;
}
function s0(t) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", t);
}
function Qv() {
  let t = s0("canvas");
  return t.style.display = "block", t;
}
var ip = {};
function Oo(t) {
  t in ip || (ip[t] = !0, console.warn(t));
}
function e_(t, e, i) {
  return new Promise(function (r, a) {
    function n() {
      switch (t.clientWaitSync(e, t.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case t.WAIT_FAILED:
          a();
          break;
        case t.TIMEOUT_EXPIRED:
          setTimeout(n, i);
          break;
        default:
          r();
      }
    }
    setTimeout(n, i);
  });
}
var rp = new yt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322),
  ap = new yt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function t_() {
  let t = {
      enabled: !0,
      workingColorSpace: ws,
      spaces: {},
      convert: function (a, n, s) {
        return this.enabled === !1 || n === s || !n || !s || (this.spaces[n].transfer === Ht && (a.r = ka(a.r), a.g = ka(a.g), a.b = ka(a.b)), this.spaces[n].primaries !== this.spaces[s].primaries && (a.applyMatrix3(this.spaces[n].toXYZ), a.applyMatrix3(this.spaces[s].fromXYZ)), this.spaces[s].transfer === Ht && (a.r = Ts(a.r), a.g = Ts(a.g), a.b = Ts(a.b))), a;
      },
      workingToColorSpace: function (a, n) {
        return this.convert(a, this.workingColorSpace, n);
      },
      colorSpaceToWorking: function (a, n) {
        return this.convert(a, n, this.workingColorSpace);
      },
      getPrimaries: function (a) {
        return this.spaces[a].primaries;
      },
      getTransfer: function (a) {
        return a === pn ? a0 : this.spaces[a].transfer;
      },
      getToneMappingMode: function (a) {
        return this.spaces[a].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function (a, n = this.workingColorSpace) {
        return a.fromArray(this.spaces[n].luminanceCoefficients);
      },
      define: function (a) {
        Object.assign(this.spaces, a);
      },
      _getMatrix: function (a, n, s) {
        return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (a) {
        return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (a = this.workingColorSpace) {
        return this.spaces[a].workingColorSpaceConfig.unpackColorSpace;
      },
      fromWorkingColorSpace: function (a, n) {
        return Oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), t.workingToColorSpace(a, n);
      },
      toWorkingColorSpace: function (a, n) {
        return Oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), t.colorSpaceToWorking(a, n);
      }
    },
    e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    i = [0.2126, 0.7152, 0.0722],
    r = [0.3127, 0.329];
  return t.define({
    [ws]: {
      primaries: e,
      whitePoint: r,
      transfer: a0,
      toXYZ: rp,
      fromXYZ: ap,
      luminanceCoefficients: i,
      workingColorSpaceConfig: {
        unpackColorSpace: $i
      },
      outputColorSpaceConfig: {
        drawingBufferColorSpace: $i
      }
    },
    [$i]: {
      primaries: e,
      whitePoint: r,
      transfer: Ht,
      toXYZ: rp,
      fromXYZ: ap,
      luminanceCoefficients: i,
      outputColorSpaceConfig: {
        drawingBufferColorSpace: $i
      }
    }
  }), t;
}
var zt = t_();
function ka(t) {
  return t < 0.04045 ? t * 0.0773993808 : Math.pow(t * 0.9478672986 + 0.0521327014, 2.4);
}
function Ts(t) {
  return t < 0.0031308 ? t * 12.92 : 1.055 * Math.pow(t, 0.41666) - 0.055;
}
var As,
  i_ = class {
    static getDataURL(t, e = "image/png") {
      if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
      let i;
      if (t instanceof HTMLCanvasElement) i = t;else {
        As === void 0 && (As = s0("canvas")), As.width = t.width, As.height = t.height;
        let r = As.getContext("2d");
        t instanceof ImageData ? r.putImageData(t, 0, 0) : r.drawImage(t, 0, 0, t.width, t.height), i = As;
      }
      return i.toDataURL(e);
    }
    static sRGBToLinear(t) {
      if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
        let e = s0("canvas");
        e.width = t.width, e.height = t.height;
        let i = e.getContext("2d");
        i.drawImage(t, 0, 0, t.width, t.height);
        let r = i.getImageData(0, 0, t.width, t.height),
          a = r.data;
        for (let n = 0; n < a.length; n++) a[n] = ka(a[n] / 255) * 255;
        return i.putImageData(r, 0, 0), e;
      } else if (t.data) {
        let e = t.data.slice(0);
        for (let i = 0; i < e.length; i++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[i] = Math.floor(ka(e[i] / 255) * 255) : e[i] = ka(e[i]);
        return {
          data: e,
          width: t.width,
          height: t.height
        };
      } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
    }
  },
  r_ = 0,
  iu = class {
    constructor(t = null) {
      this.isSource = !0, Object.defineProperty(this, "id", {
        value: r_++
      }), this.uuid = xa(), this.data = t, this.dataReady = !0, this.version = 0;
    }
    getSize(t) {
      let e = this.data;
      return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : e instanceof VideoFrame ? t.set(e.displayHeight, e.displayWidth, 0) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t;
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
      let i = {
          uuid: this.uuid,
          url: ""
        },
        r = this.data;
      if (r !== null) {
        let a;
        if (Array.isArray(r)) {
          a = [];
          for (let n = 0, s = r.length; n < s; n++) r[n].isDataTexture ? a.push(ru(r[n].image)) : a.push(ru(r[n]));
        } else a = ru(r);
        i.url = a;
      }
      return e || (t.images[this.uuid] = i), i;
    }
  };
function ru(t) {
  return typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap ? i_.getDataURL(t) : t.data ? {
    data: Array.from(t.data),
    width: t.width,
    height: t.height,
    type: t.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var a_ = 0,
  au = new L(),
  vr = class Zh extends Es {
    constructor(e = Zh.DEFAULT_IMAGE, i = Zh.DEFAULT_MAPPING, r = zn, a = zn, n = zr, s = fn, o = Kr, l = ga, h = Zh.DEFAULT_ANISOTROPY, c = pn) {
      super(), this.isTexture = !0, Object.defineProperty(this, "id", {
        value: a_++
      }), this.uuid = xa(), this.name = "", this.source = new iu(e), this.mipmaps = [], this.mapping = i, this.channel = 0, this.wrapS = r, this.wrapT = a, this.magFilter = n, this.minFilter = s, this.anisotropy = h, this.format = o, this.internalFormat = null, this.type = l, this.offset = new ae(0, 0), this.repeat = new ae(1, 1), this.center = new ae(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new yt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
    }
    get width() {
      return this.source.getSize(au).x;
    }
    get height() {
      return this.source.getSize(au).y;
    }
    get depth() {
      return this.source.getSize(au).z;
    }
    get image() {
      return this.source.data;
    }
    set image(e = null) {
      this.source.data = e;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    addUpdateRange(e, i) {
      this.updateRanges.push({
        start: e,
        count: i
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
    }
    setValues(e) {
      for (let i in e) {
        let r = e[i];
        if (r === void 0) {
          console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);
          continue;
        }
        let a = this[i];
        if (a === void 0) {
          console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);
          continue;
        }
        a && r && a.isVector2 && r.isVector2 || a && r && a.isVector3 && r.isVector3 || a && r && a.isMatrix3 && r.isMatrix3 ? a.copy(r) : this[i] = r;
      }
    }
    toJSON(e) {
      let i = e === void 0 || typeof e == "string";
      if (!i && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
      let r = {
        metadata: {
          version: 4.7,
          type: "Texture",
          generator: "Texture.toJSON"
        },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(e).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment
      };
      return Object.keys(this.userData).length > 0 && (r.userData = this.userData), i || (e.textures[this.uuid] = r), r;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
    transformUv(e) {
      if (this.mapping !== Of) return e;
      if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
        case Co:
          e.x = e.x - Math.floor(e.x);
          break;
        case zn:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case dc:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
      if (e.y < 0 || e.y > 1) switch (this.wrapT) {
        case Co:
          e.y = e.y - Math.floor(e.y);
          break;
        case zn:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case dc:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
      return this.flipY && (e.y = 1 - e.y), e;
    }
    set needsUpdate(e) {
      e === !0 && (this.version++, this.source.needsUpdate = !0);
    }
    set needsPMREMUpdate(e) {
      e === !0 && this.pmremVersion++;
    }
  };
vr.DEFAULT_IMAGE = null, vr.DEFAULT_MAPPING = Of, vr.DEFAULT_ANISOTROPY = 1;
var wi = class y2 {
    constructor(e = 0, i = 0, r = 0, a = 1) {
      y2.prototype.isVector4 = !0, this.x = e, this.y = i, this.z = r, this.w = a;
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, i, r, a) {
      return this.x = e, this.y = i, this.z = r, this.w = a, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this.w = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setW(e) {
      return this.w = e, this;
    }
    setComponent(e, i) {
      switch (e) {
        case 0:
          this.x = i;
          break;
        case 1:
          this.y = i;
          break;
        case 2:
          this.z = i;
          break;
        case 3:
          this.w = i;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
    }
    add(e) {
      return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this.w += e, this;
    }
    addVectors(e, i) {
      return this.x = e.x + i.x, this.y = e.y + i.y, this.z = e.z + i.z, this.w = e.w + i.w, this;
    }
    addScaledVector(e, i) {
      return this.x += e.x * i, this.y += e.y * i, this.z += e.z * i, this.w += e.w * i, this;
    }
    sub(e) {
      return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
    }
    subVectors(e, i) {
      return this.x = e.x - i.x, this.y = e.y - i.y, this.z = e.z - i.z, this.w = e.w - i.w, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
    }
    applyMatrix4(e) {
      let i = this.x,
        r = this.y,
        a = this.z,
        n = this.w,
        s = e.elements;
      return this.x = s[0] * i + s[4] * r + s[8] * a + s[12] * n, this.y = s[1] * i + s[5] * r + s[9] * a + s[13] * n, this.z = s[2] * i + s[6] * r + s[10] * a + s[14] * n, this.w = s[3] * i + s[7] * r + s[11] * a + s[15] * n, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      this.w = 2 * Math.acos(e.w);
      let i = Math.sqrt(1 - e.w * e.w);
      return i < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / i, this.y = e.y / i, this.z = e.z / i), this;
    }
    setAxisAngleFromRotationMatrix(e) {
      let i,
        r,
        a,
        n,
        s = e.elements,
        o = s[0],
        l = s[4],
        h = s[8],
        c = s[1],
        u = s[5],
        f = s[9],
        d = s[2],
        _ = s[6],
        p = s[10];
      if (Math.abs(l - c) < 0.01 && Math.abs(h - d) < 0.01 && Math.abs(f - _) < 0.01) {
        if (Math.abs(l + c) < 0.1 && Math.abs(h + d) < 0.1 && Math.abs(f + _) < 0.1 && Math.abs(o + u + p - 3) < 0.1) return this.set(1, 0, 0, 0), this;
        i = Math.PI;
        let m = (o + 1) / 2,
          g = (u + 1) / 2,
          x = (p + 1) / 2,
          y = (l + c) / 4,
          M = (h + d) / 4,
          b = (f + _) / 4;
        return m > g && m > x ? m < 0.01 ? (r = 0, a = 0.707106781, n = 0.707106781) : (r = Math.sqrt(m), a = y / r, n = M / r) : g > x ? g < 0.01 ? (r = 0.707106781, a = 0, n = 0.707106781) : (a = Math.sqrt(g), r = y / a, n = b / a) : x < 0.01 ? (r = 0.707106781, a = 0.707106781, n = 0) : (n = Math.sqrt(x), r = M / n, a = b / n), this.set(r, a, n, i), this;
      }
      let v = Math.sqrt((_ - f) * (_ - f) + (h - d) * (h - d) + (c - l) * (c - l));
      return Math.abs(v) < 0.001 && (v = 1), this.x = (_ - f) / v, this.y = (h - d) / v, this.z = (c - l) / v, this.w = Math.acos((o + u + p - 1) / 2), this;
    }
    setFromMatrixPosition(e) {
      let i = e.elements;
      return this.x = i[12], this.y = i[13], this.z = i[14], this.w = i[15], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
    }
    clamp(e, i) {
      return this.x = xt(this.x, e.x, i.x), this.y = xt(this.y, e.y, i.y), this.z = xt(this.z, e.z, i.z), this.w = xt(this.w, e.w, i.w), this;
    }
    clampScalar(e, i) {
      return this.x = xt(this.x, e, i), this.y = xt(this.y, e, i), this.z = xt(this.z, e, i), this.w = xt(this.w, e, i), this;
    }
    clampLength(e, i) {
      let r = this.length();
      return this.divideScalar(r || 1).multiplyScalar(xt(r, e, i));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, i) {
      return this.x += (e.x - this.x) * i, this.y += (e.y - this.y) * i, this.z += (e.z - this.z) * i, this.w += (e.w - this.w) * i, this;
    }
    lerpVectors(e, i, r) {
      return this.x = e.x + (i.x - e.x) * r, this.y = e.y + (i.y - e.y) * r, this.z = e.z + (i.z - e.z) * r, this.w = e.w + (i.w - e.w) * r, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, i = 0) {
      return this.x = e[i], this.y = e[i + 1], this.z = e[i + 2], this.w = e[i + 3], this;
    }
    toArray(e = [], i = 0) {
      return e[i] = this.x, e[i + 1] = this.y, e[i + 2] = this.z, e[i + 3] = this.w, e;
    }
    fromBufferAttribute(e, i) {
      return this.x = e.getX(i), this.y = e.getY(i), this.z = e.getZ(i), this.w = e.getW(i), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  },
  n_ = class extends Es {
    constructor(t = 1, e = 1, i = {}) {
      super(), i = Object.assign({
        generateMipmaps: !1,
        internalFormat: null,
        minFilter: zr,
        depthBuffer: !0,
        stencilBuffer: !1,
        resolveDepthBuffer: !0,
        resolveStencilBuffer: !0,
        depthTexture: null,
        samples: 0,
        count: 1,
        depth: 1,
        multiview: !1
      }, i), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = i.depth, this.scissor = new wi(0, 0, t, e), this.scissorTest = !1, this.viewport = new wi(0, 0, t, e);
      let r = {
          width: t,
          height: e,
          depth: i.depth
        },
        a = new vr(r);
      this.textures = [];
      let n = i.count;
      for (let s = 0; s < n; s++) this.textures[s] = a.clone(), this.textures[s].isRenderTargetTexture = !0, this.textures[s].renderTarget = this;
      this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview;
    }
    _setTextureOptions(t = {}) {
      let e = {
        minFilter: zr,
        generateMipmaps: !1,
        flipY: !1,
        internalFormat: null
      };
      t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
      for (let i = 0; i < this.textures.length; i++) this.textures[i].setValues(e);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(t) {
      this.textures[0] = t;
    }
    set depthTexture(t) {
      this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(t, e, i = 1) {
      if (this.width !== t || this.height !== e || this.depth !== i) {
        this.width = t, this.height = e, this.depth = i;
        for (let r = 0, a = this.textures.length; r < a; r++) this.textures[r].image.width = t, this.textures[r].image.height = e, this.textures[r].image.depth = i, this.textures[r].isArrayTexture = this.textures[r].image.depth > 1;
        this.dispose();
      }
      this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
      for (let e = 0, i = t.textures.length; e < i; e++) {
        this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
        let r = Object.assign({}, t.textures[e].image);
        this.textures[e].source = new iu(r);
      }
      return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  },
  On = class extends n_ {
    constructor(t = 1, e = 1, i = {}) {
      super(t, e, i), this.isWebGLRenderTarget = !0;
    }
  },
  np = class extends vr {
    constructor(t = null, e = 1, i = 1, r = 1) {
      super(null), this.isDataArrayTexture = !0, this.image = {
        data: t,
        width: e,
        height: i,
        depth: r
      }, this.magFilter = Er, this.minFilter = Er, this.wrapR = zn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set();
    }
    addLayerUpdate(t) {
      this.layerUpdates.add(t);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  },
  s_ = class extends vr {
    constructor(t = null, e = 1, i = 1, r = 1) {
      super(null), this.isData3DTexture = !0, this.image = {
        data: t,
        width: e,
        height: i,
        depth: r
      }, this.magFilter = Er, this.minFilter = Er, this.wrapR = zn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
    }
  },
  Fn = class {
    constructor(t = new L(1 / 0, 1 / 0, 1 / 0), e = new L(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = !0, this.min = t, this.max = e;
    }
    set(t, e) {
      return this.min.copy(t), this.max.copy(e), this;
    }
    setFromArray(t) {
      this.makeEmpty();
      for (let e = 0, i = t.length; e < i; e += 3) this.expandByPoint(Qr.fromArray(t, e));
      return this;
    }
    setFromBufferAttribute(t) {
      this.makeEmpty();
      for (let e = 0, i = t.count; e < i; e++) this.expandByPoint(Qr.fromBufferAttribute(t, e));
      return this;
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, i = t.length; e < i; e++) this.expandByPoint(t[e]);
      return this;
    }
    setFromCenterAndSize(t, e) {
      let i = Qr.copy(e).multiplyScalar(0.5);
      return this.min.copy(t).sub(i), this.max.copy(t).add(i), this;
    }
    setFromObject(t, e = !1) {
      return this.makeEmpty(), this.expandByObject(t, e);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return this.min.copy(t.min), this.max.copy(t.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
      return this.min.min(t), this.max.max(t), this;
    }
    expandByVector(t) {
      return this.min.sub(t), this.max.add(t), this;
    }
    expandByScalar(t) {
      return this.min.addScalar(-t), this.max.addScalar(t), this;
    }
    expandByObject(t, e = !1) {
      t.updateWorldMatrix(!1, !1);
      let i = t.geometry;
      if (i !== void 0) {
        let a = i.getAttribute("position");
        if (e === !0 && a !== void 0 && t.isInstancedMesh !== !0) for (let n = 0, s = a.count; n < s; n++) t.isMesh === !0 ? t.getVertexPosition(n, Qr) : Qr.fromBufferAttribute(a, n), Qr.applyMatrix4(t.matrixWorld), this.expandByPoint(Qr);else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), o0.copy(t.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), o0.copy(i.boundingBox)), o0.applyMatrix4(t.matrixWorld), this.union(o0);
      }
      let r = t.children;
      for (let a = 0, n = r.length; a < n; a++) this.expandByObject(r[a], e);
      return this;
    }
    containsPoint(t) {
      return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
    }
    containsBox(t) {
      return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
    }
    getParameter(t, e) {
      return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(t) {
      return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
    }
    intersectsSphere(t) {
      return this.clampPoint(t.center, Qr), Qr.distanceToSquared(t.center) <= t.radius * t.radius;
    }
    intersectsPlane(t) {
      let e, i;
      return t.normal.x > 0 ? (e = t.normal.x * this.min.x, i = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, i = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, i += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, i += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, i += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, i += t.normal.z * this.min.z), e <= -t.constant && i >= -t.constant;
    }
    intersectsTriangle(t) {
      if (this.isEmpty()) return !1;
      this.getCenter(Fo), l0.subVectors(this.max, Fo), Rs.subVectors(t.a, Fo), Cs.subVectors(t.b, Fo), Is.subVectors(t.c, Fo), gn.subVectors(Cs, Rs), vn.subVectors(Is, Cs), Bn.subVectors(Rs, Is);
      let e = [0, -gn.z, gn.y, 0, -vn.z, vn.y, 0, -Bn.z, Bn.y, gn.z, 0, -gn.x, vn.z, 0, -vn.x, Bn.z, 0, -Bn.x, -gn.y, gn.x, 0, -vn.y, vn.x, 0, -Bn.y, Bn.x, 0];
      return !nu(e, Rs, Cs, Is, l0) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !nu(e, Rs, Cs, Is, l0)) ? !1 : (h0.crossVectors(gn, vn), e = [h0.x, h0.y, h0.z], nu(e, Rs, Cs, Is, l0));
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
      return this.clampPoint(t, Qr).distanceTo(t);
    }
    getBoundingSphere(t) {
      return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Qr).length() * 0.5), t;
    }
    intersect(t) {
      return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(t) {
      return this.min.min(t.min), this.max.max(t.max), this;
    }
    applyMatrix4(t) {
      return this.isEmpty() ? this : (Oa[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Oa[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Oa[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Oa[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Oa[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Oa[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Oa[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Oa[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Oa), this);
    }
    translate(t) {
      return this.min.add(t), this.max.add(t), this;
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max);
    }
    toJSON() {
      return {
        min: this.min.toArray(),
        max: this.max.toArray()
      };
    }
    fromJSON(t) {
      return this.min.fromArray(t.min), this.max.fromArray(t.max), this;
    }
  },
  Oa = [new L(), new L(), new L(), new L(), new L(), new L(), new L(), new L()],
  Qr = new L(),
  o0 = new Fn(),
  Rs = new L(),
  Cs = new L(),
  Is = new L(),
  gn = new L(),
  vn = new L(),
  Bn = new L(),
  Fo = new L(),
  l0 = new L(),
  h0 = new L(),
  Vn = new L();
function nu(t, e, i, r, a) {
  for (let n = 0, s = t.length - 3; n <= s; n += 3) {
    Vn.fromArray(t, n);
    let o = a.x * Math.abs(Vn.x) + a.y * Math.abs(Vn.y) + a.z * Math.abs(Vn.z),
      l = e.dot(Vn),
      h = i.dot(Vn),
      c = r.dot(Vn);
    if (Math.max(-Math.max(l, h, c), Math.min(l, h, c)) > o) return !1;
  }
  return !0;
}
var o_ = new Fn(),
  Bo = new L(),
  su = new L(),
  Ls = class {
    constructor(t = new L(), e = -1) {
      this.isSphere = !0, this.center = t, this.radius = e;
    }
    set(t, e) {
      return this.center.copy(t), this.radius = e, this;
    }
    setFromPoints(t, e) {
      let i = this.center;
      e !== void 0 ? i.copy(e) : o_.setFromPoints(t).getCenter(i);
      let r = 0;
      for (let a = 0, n = t.length; a < n; a++) r = Math.max(r, i.distanceToSquared(t[a]));
      return this.radius = Math.sqrt(r), this;
    }
    copy(t) {
      return this.center.copy(t.center), this.radius = t.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(t) {
      return t.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t) {
      return t.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t) {
      let e = this.radius + t.radius;
      return t.center.distanceToSquared(this.center) <= e * e;
    }
    intersectsBox(t) {
      return t.intersectsSphere(this);
    }
    intersectsPlane(t) {
      return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t, e) {
      let i = this.center.distanceToSquared(t);
      return e.copy(t), i > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
    }
    getBoundingBox(t) {
      return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
    }
    applyMatrix4(t) {
      return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
    }
    translate(t) {
      return this.center.add(t), this;
    }
    expandByPoint(t) {
      if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
      Bo.subVectors(t, this.center);
      let e = Bo.lengthSq();
      if (e > this.radius * this.radius) {
        let i = Math.sqrt(e),
          r = (i - this.radius) * 0.5;
        this.center.addScaledVector(Bo, r / i), this.radius += r;
      }
      return this;
    }
    union(t) {
      return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (su.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Bo.copy(t.center).add(su)), this.expandByPoint(Bo.copy(t.center).sub(su))), this);
    }
    equals(t) {
      return t.center.equals(this.center) && t.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return {
        radius: this.radius,
        center: this.center.toArray()
      };
    }
    fromJSON(t) {
      return this.radius = t.radius, this.center.fromArray(t.center), this;
    }
  },
  Fa = new L(),
  ou = new L(),
  c0 = new L(),
  _n = new L(),
  lu = new L(),
  u0 = new L(),
  hu = new L(),
  cu = class {
    constructor(t = new L(), e = new L(0, 0, -1)) {
      this.origin = t, this.direction = e;
    }
    set(t, e) {
      return this.origin.copy(t), this.direction.copy(e), this;
    }
    copy(t) {
      return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
    }
    at(t, e) {
      return e.copy(this.origin).addScaledVector(this.direction, t);
    }
    lookAt(t) {
      return this.direction.copy(t).sub(this.origin).normalize(), this;
    }
    recast(t) {
      return this.origin.copy(this.at(t, Fa)), this;
    }
    closestPointToPoint(t, e) {
      e.subVectors(t, this.origin);
      let i = e.dot(this.direction);
      return i < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, i);
    }
    distanceToPoint(t) {
      return Math.sqrt(this.distanceSqToPoint(t));
    }
    distanceSqToPoint(t) {
      let e = Fa.subVectors(t, this.origin).dot(this.direction);
      return e < 0 ? this.origin.distanceToSquared(t) : (Fa.copy(this.origin).addScaledVector(this.direction, e), Fa.distanceToSquared(t));
    }
    distanceSqToSegment(t, e, i, r) {
      ou.copy(t).add(e).multiplyScalar(0.5), c0.copy(e).sub(t).normalize(), _n.copy(this.origin).sub(ou);
      let a = t.distanceTo(e) * 0.5,
        n = -this.direction.dot(c0),
        s = _n.dot(this.direction),
        o = -_n.dot(c0),
        l = _n.lengthSq(),
        h = Math.abs(1 - n * n),
        c,
        u,
        f,
        d;
      if (h > 0) {
        if (c = n * o - s, u = n * s - o, d = a * h, c >= 0) {
          if (u >= -d) {
            if (u <= d) {
              let _ = 1 / h;
              c *= _, u *= _, f = c * (c + n * u + 2 * s) + u * (n * c + u + 2 * o) + l;
            } else u = a, c = Math.max(0, -(n * u + s)), f = -c * c + u * (u + 2 * o) + l;
          } else u = -a, c = Math.max(0, -(n * u + s)), f = -c * c + u * (u + 2 * o) + l;
        } else u <= -d ? (c = Math.max(0, -(-n * a + s)), u = c > 0 ? -a : Math.min(Math.max(-a, -o), a), f = -c * c + u * (u + 2 * o) + l) : u <= d ? (c = 0, u = Math.min(Math.max(-a, -o), a), f = u * (u + 2 * o) + l) : (c = Math.max(0, -(n * a + s)), u = c > 0 ? a : Math.min(Math.max(-a, -o), a), f = -c * c + u * (u + 2 * o) + l);
      } else u = n > 0 ? -a : a, c = Math.max(0, -(n * u + s)), f = -c * c + u * (u + 2 * o) + l;
      return i && i.copy(this.origin).addScaledVector(this.direction, c), r && r.copy(ou).addScaledVector(c0, u), f;
    }
    intersectSphere(t, e) {
      Fa.subVectors(t.center, this.origin);
      let i = Fa.dot(this.direction),
        r = Fa.dot(Fa) - i * i,
        a = t.radius * t.radius;
      if (r > a) return null;
      let n = Math.sqrt(a - r),
        s = i - n,
        o = i + n;
      return o < 0 ? null : s < 0 ? this.at(o, e) : this.at(s, e);
    }
    intersectsSphere(t) {
      return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
    }
    distanceToPlane(t) {
      let e = t.normal.dot(this.direction);
      if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
      let i = -(this.origin.dot(t.normal) + t.constant) / e;
      return i >= 0 ? i : null;
    }
    intersectPlane(t, e) {
      let i = this.distanceToPlane(t);
      return i === null ? null : this.at(i, e);
    }
    intersectsPlane(t) {
      let e = t.distanceToPoint(this.origin);
      return e === 0 || t.normal.dot(this.direction) * e < 0;
    }
    intersectBox(t, e) {
      let i,
        r,
        a,
        n,
        s,
        o,
        l = 1 / this.direction.x,
        h = 1 / this.direction.y,
        c = 1 / this.direction.z,
        u = this.origin;
      return l >= 0 ? (i = (t.min.x - u.x) * l, r = (t.max.x - u.x) * l) : (i = (t.max.x - u.x) * l, r = (t.min.x - u.x) * l), h >= 0 ? (a = (t.min.y - u.y) * h, n = (t.max.y - u.y) * h) : (a = (t.max.y - u.y) * h, n = (t.min.y - u.y) * h), i > n || a > r || ((a > i || isNaN(i)) && (i = a), (n < r || isNaN(r)) && (r = n), c >= 0 ? (s = (t.min.z - u.z) * c, o = (t.max.z - u.z) * c) : (s = (t.max.z - u.z) * c, o = (t.min.z - u.z) * c), i > o || s > r) || ((s > i || i !== i) && (i = s), (o < r || r !== r) && (r = o), r < 0) ? null : this.at(i >= 0 ? i : r, e);
    }
    intersectsBox(t) {
      return this.intersectBox(t, Fa) !== null;
    }
    intersectTriangle(t, e, i, r, a) {
      lu.subVectors(e, t), u0.subVectors(i, t), hu.crossVectors(lu, u0);
      let n = this.direction.dot(hu),
        s;
      if (n > 0) {
        if (r) return null;
        s = 1;
      } else if (n < 0) s = -1, n = -n;else return null;
      _n.subVectors(this.origin, t);
      let o = s * this.direction.dot(u0.crossVectors(_n, u0));
      if (o < 0) return null;
      let l = s * this.direction.dot(lu.cross(_n));
      if (l < 0 || o + l > n) return null;
      let h = -s * _n.dot(hu);
      return h < 0 ? null : this.at(h / n, a);
    }
    applyMatrix4(t) {
      return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
    }
    equals(t) {
      return t.origin.equals(this.origin) && t.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Qt = class Af {
    constructor(e, i, r, a, n, s, o, l, h, c, u, f, d, _, p, v) {
      Af.prototype.isMatrix4 = !0, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, i, r, a, n, s, o, l, h, c, u, f, d, _, p, v);
    }
    set(e, i, r, a, n, s, o, l, h, c, u, f, d, _, p, v) {
      let m = this.elements;
      return m[0] = e, m[4] = i, m[8] = r, m[12] = a, m[1] = n, m[5] = s, m[9] = o, m[13] = l, m[2] = h, m[6] = c, m[10] = u, m[14] = f, m[3] = d, m[7] = _, m[11] = p, m[15] = v, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new Af().fromArray(this.elements);
    }
    copy(e) {
      let i = this.elements,
        r = e.elements;
      return i[0] = r[0], i[1] = r[1], i[2] = r[2], i[3] = r[3], i[4] = r[4], i[5] = r[5], i[6] = r[6], i[7] = r[7], i[8] = r[8], i[9] = r[9], i[10] = r[10], i[11] = r[11], i[12] = r[12], i[13] = r[13], i[14] = r[14], i[15] = r[15], this;
    }
    copyPosition(e) {
      let i = this.elements,
        r = e.elements;
      return i[12] = r[12], i[13] = r[13], i[14] = r[14], this;
    }
    setFromMatrix3(e) {
      let i = e.elements;
      return this.set(i[0], i[3], i[6], 0, i[1], i[4], i[7], 0, i[2], i[5], i[8], 0, 0, 0, 0, 1), this;
    }
    extractBasis(e, i, r) {
      return e.setFromMatrixColumn(this, 0), i.setFromMatrixColumn(this, 1), r.setFromMatrixColumn(this, 2), this;
    }
    makeBasis(e, i, r) {
      return this.set(e.x, i.x, r.x, 0, e.y, i.y, r.y, 0, e.z, i.z, r.z, 0, 0, 0, 0, 1), this;
    }
    extractRotation(e) {
      let i = this.elements,
        r = e.elements,
        a = 1 / Ps.setFromMatrixColumn(e, 0).length(),
        n = 1 / Ps.setFromMatrixColumn(e, 1).length(),
        s = 1 / Ps.setFromMatrixColumn(e, 2).length();
      return i[0] = r[0] * a, i[1] = r[1] * a, i[2] = r[2] * a, i[3] = 0, i[4] = r[4] * n, i[5] = r[5] * n, i[6] = r[6] * n, i[7] = 0, i[8] = r[8] * s, i[9] = r[9] * s, i[10] = r[10] * s, i[11] = 0, i[12] = 0, i[13] = 0, i[14] = 0, i[15] = 1, this;
    }
    makeRotationFromEuler(e) {
      let i = this.elements,
        r = e.x,
        a = e.y,
        n = e.z,
        s = Math.cos(r),
        o = Math.sin(r),
        l = Math.cos(a),
        h = Math.sin(a),
        c = Math.cos(n),
        u = Math.sin(n);
      if (e.order === "XYZ") {
        let f = s * c,
          d = s * u,
          _ = o * c,
          p = o * u;
        i[0] = l * c, i[4] = -l * u, i[8] = h, i[1] = d + _ * h, i[5] = f - p * h, i[9] = -o * l, i[2] = p - f * h, i[6] = _ + d * h, i[10] = s * l;
      } else if (e.order === "YXZ") {
        let f = l * c,
          d = l * u,
          _ = h * c,
          p = h * u;
        i[0] = f + p * o, i[4] = _ * o - d, i[8] = s * h, i[1] = s * u, i[5] = s * c, i[9] = -o, i[2] = d * o - _, i[6] = p + f * o, i[10] = s * l;
      } else if (e.order === "ZXY") {
        let f = l * c,
          d = l * u,
          _ = h * c,
          p = h * u;
        i[0] = f - p * o, i[4] = -s * u, i[8] = _ + d * o, i[1] = d + _ * o, i[5] = s * c, i[9] = p - f * o, i[2] = -s * h, i[6] = o, i[10] = s * l;
      } else if (e.order === "ZYX") {
        let f = s * c,
          d = s * u,
          _ = o * c,
          p = o * u;
        i[0] = l * c, i[4] = _ * h - d, i[8] = f * h + p, i[1] = l * u, i[5] = p * h + f, i[9] = d * h - _, i[2] = -h, i[6] = o * l, i[10] = s * l;
      } else if (e.order === "YZX") {
        let f = s * l,
          d = s * h,
          _ = o * l,
          p = o * h;
        i[0] = l * c, i[4] = p - f * u, i[8] = _ * u + d, i[1] = u, i[5] = s * c, i[9] = -o * c, i[2] = -h * c, i[6] = d * u + _, i[10] = f - p * u;
      } else if (e.order === "XZY") {
        let f = s * l,
          d = s * h,
          _ = o * l,
          p = o * h;
        i[0] = l * c, i[4] = -u, i[8] = h * c, i[1] = f * u + p, i[5] = s * c, i[9] = d * u - _, i[2] = _ * u - d, i[6] = o * c, i[10] = p * u + f;
      }
      return i[3] = 0, i[7] = 0, i[11] = 0, i[12] = 0, i[13] = 0, i[14] = 0, i[15] = 1, this;
    }
    makeRotationFromQuaternion(e) {
      return this.compose(l_, e, h_);
    }
    lookAt(e, i, r) {
      let a = this.elements;
      return Tr.subVectors(e, i), Tr.lengthSq() === 0 && (Tr.z = 1), Tr.normalize(), xn.crossVectors(r, Tr), xn.lengthSq() === 0 && (Math.abs(r.z) === 1 ? Tr.x += 1e-4 : Tr.z += 1e-4, Tr.normalize(), xn.crossVectors(r, Tr)), xn.normalize(), d0.crossVectors(Tr, xn), a[0] = xn.x, a[4] = d0.x, a[8] = Tr.x, a[1] = xn.y, a[5] = d0.y, a[9] = Tr.y, a[2] = xn.z, a[6] = d0.z, a[10] = Tr.z, this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, i) {
      let r = e.elements,
        a = i.elements,
        n = this.elements,
        s = r[0],
        o = r[4],
        l = r[8],
        h = r[12],
        c = r[1],
        u = r[5],
        f = r[9],
        d = r[13],
        _ = r[2],
        p = r[6],
        v = r[10],
        m = r[14],
        g = r[3],
        x = r[7],
        y = r[11],
        M = r[15],
        b = a[0],
        S = a[4],
        T = a[8],
        w = a[12],
        E = a[1],
        A = a[5],
        D = a[9],
        N = a[13],
        z = a[2],
        G = a[6],
        V = a[10],
        k = a[14],
        H = a[3],
        $ = a[7],
        K = a[11],
        Te = a[15];
      return n[0] = s * b + o * E + l * z + h * H, n[4] = s * S + o * A + l * G + h * $, n[8] = s * T + o * D + l * V + h * K, n[12] = s * w + o * N + l * k + h * Te, n[1] = c * b + u * E + f * z + d * H, n[5] = c * S + u * A + f * G + d * $, n[9] = c * T + u * D + f * V + d * K, n[13] = c * w + u * N + f * k + d * Te, n[2] = _ * b + p * E + v * z + m * H, n[6] = _ * S + p * A + v * G + m * $, n[10] = _ * T + p * D + v * V + m * K, n[14] = _ * w + p * N + v * k + m * Te, n[3] = g * b + x * E + y * z + M * H, n[7] = g * S + x * A + y * G + M * $, n[11] = g * T + x * D + y * V + M * K, n[15] = g * w + x * N + y * k + M * Te, this;
    }
    multiplyScalar(e) {
      let i = this.elements;
      return i[0] *= e, i[4] *= e, i[8] *= e, i[12] *= e, i[1] *= e, i[5] *= e, i[9] *= e, i[13] *= e, i[2] *= e, i[6] *= e, i[10] *= e, i[14] *= e, i[3] *= e, i[7] *= e, i[11] *= e, i[15] *= e, this;
    }
    determinant() {
      let e = this.elements,
        i = e[0],
        r = e[4],
        a = e[8],
        n = e[12],
        s = e[1],
        o = e[5],
        l = e[9],
        h = e[13],
        c = e[2],
        u = e[6],
        f = e[10],
        d = e[14],
        _ = e[3],
        p = e[7],
        v = e[11],
        m = e[15];
      return _ * (+n * l * u - a * h * u - n * o * f + r * h * f + a * o * d - r * l * d) + p * (+i * l * d - i * h * f + n * s * f - a * s * d + a * h * c - n * l * c) + v * (+i * h * u - i * o * d - n * s * u + r * s * d + n * o * c - r * h * c) + m * (-a * o * c - i * l * u + i * o * f + a * s * u - r * s * f + r * l * c);
    }
    transpose() {
      let e = this.elements,
        i;
      return i = e[1], e[1] = e[4], e[4] = i, i = e[2], e[2] = e[8], e[8] = i, i = e[6], e[6] = e[9], e[9] = i, i = e[3], e[3] = e[12], e[12] = i, i = e[7], e[7] = e[13], e[13] = i, i = e[11], e[11] = e[14], e[14] = i, this;
    }
    setPosition(e, i, r) {
      let a = this.elements;
      return e.isVector3 ? (a[12] = e.x, a[13] = e.y, a[14] = e.z) : (a[12] = e, a[13] = i, a[14] = r), this;
    }
    invert() {
      let e = this.elements,
        i = e[0],
        r = e[1],
        a = e[2],
        n = e[3],
        s = e[4],
        o = e[5],
        l = e[6],
        h = e[7],
        c = e[8],
        u = e[9],
        f = e[10],
        d = e[11],
        _ = e[12],
        p = e[13],
        v = e[14],
        m = e[15],
        g = u * v * h - p * f * h + p * l * d - o * v * d - u * l * m + o * f * m,
        x = _ * f * h - c * v * h - _ * l * d + s * v * d + c * l * m - s * f * m,
        y = c * p * h - _ * u * h + _ * o * d - s * p * d - c * o * m + s * u * m,
        M = _ * u * l - c * p * l - _ * o * f + s * p * f + c * o * v - s * u * v,
        b = i * g + r * x + a * y + n * M;
      if (b === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let S = 1 / b;
      return e[0] = g * S, e[1] = (p * f * n - u * v * n - p * a * d + r * v * d + u * a * m - r * f * m) * S, e[2] = (o * v * n - p * l * n + p * a * h - r * v * h - o * a * m + r * l * m) * S, e[3] = (u * l * n - o * f * n - u * a * h + r * f * h + o * a * d - r * l * d) * S, e[4] = x * S, e[5] = (c * v * n - _ * f * n + _ * a * d - i * v * d - c * a * m + i * f * m) * S, e[6] = (_ * l * n - s * v * n - _ * a * h + i * v * h + s * a * m - i * l * m) * S, e[7] = (s * f * n - c * l * n + c * a * h - i * f * h - s * a * d + i * l * d) * S, e[8] = y * S, e[9] = (_ * u * n - c * p * n - _ * r * d + i * p * d + c * r * m - i * u * m) * S, e[10] = (s * p * n - _ * o * n + _ * r * h - i * p * h - s * r * m + i * o * m) * S, e[11] = (c * o * n - s * u * n - c * r * h + i * u * h + s * r * d - i * o * d) * S, e[12] = M * S, e[13] = (c * p * a - _ * u * a + _ * r * f - i * p * f - c * r * v + i * u * v) * S, e[14] = (_ * o * a - s * p * a - _ * r * l + i * p * l + s * r * v - i * o * v) * S, e[15] = (s * u * a - c * o * a + c * r * l - i * u * l - s * r * f + i * o * f) * S, this;
    }
    scale(e) {
      let i = this.elements,
        r = e.x,
        a = e.y,
        n = e.z;
      return i[0] *= r, i[4] *= a, i[8] *= n, i[1] *= r, i[5] *= a, i[9] *= n, i[2] *= r, i[6] *= a, i[10] *= n, i[3] *= r, i[7] *= a, i[11] *= n, this;
    }
    getMaxScaleOnAxis() {
      let e = this.elements,
        i = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
        r = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
        a = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
      return Math.sqrt(Math.max(i, r, a));
    }
    makeTranslation(e, i, r) {
      return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, i, 0, 0, 1, r, 0, 0, 0, 1), this;
    }
    makeRotationX(e) {
      let i = Math.cos(e),
        r = Math.sin(e);
      return this.set(1, 0, 0, 0, 0, i, -r, 0, 0, r, i, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(e) {
      let i = Math.cos(e),
        r = Math.sin(e);
      return this.set(i, 0, r, 0, 0, 1, 0, 0, -r, 0, i, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(e) {
      let i = Math.cos(e),
        r = Math.sin(e);
      return this.set(i, -r, 0, 0, r, i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(e, i) {
      let r = Math.cos(i),
        a = Math.sin(i),
        n = 1 - r,
        s = e.x,
        o = e.y,
        l = e.z,
        h = n * s,
        c = n * o;
      return this.set(h * s + r, h * o - a * l, h * l + a * o, 0, h * o + a * l, c * o + r, c * l - a * s, 0, h * l - a * o, c * l + a * s, n * l * l + r, 0, 0, 0, 0, 1), this;
    }
    makeScale(e, i, r) {
      return this.set(e, 0, 0, 0, 0, i, 0, 0, 0, 0, r, 0, 0, 0, 0, 1), this;
    }
    makeShear(e, i, r, a, n, s) {
      return this.set(1, r, n, 0, e, 1, s, 0, i, a, 1, 0, 0, 0, 0, 1), this;
    }
    compose(e, i, r) {
      let a = this.elements,
        n = i._x,
        s = i._y,
        o = i._z,
        l = i._w,
        h = n + n,
        c = s + s,
        u = o + o,
        f = n * h,
        d = n * c,
        _ = n * u,
        p = s * c,
        v = s * u,
        m = o * u,
        g = l * h,
        x = l * c,
        y = l * u,
        M = r.x,
        b = r.y,
        S = r.z;
      return a[0] = (1 - (p + m)) * M, a[1] = (d + y) * M, a[2] = (_ - x) * M, a[3] = 0, a[4] = (d - y) * b, a[5] = (1 - (f + m)) * b, a[6] = (v + g) * b, a[7] = 0, a[8] = (_ + x) * S, a[9] = (v - g) * S, a[10] = (1 - (f + p)) * S, a[11] = 0, a[12] = e.x, a[13] = e.y, a[14] = e.z, a[15] = 1, this;
    }
    decompose(e, i, r) {
      let a = this.elements,
        n = Ps.set(a[0], a[1], a[2]).length(),
        s = Ps.set(a[4], a[5], a[6]).length(),
        o = Ps.set(a[8], a[9], a[10]).length();
      this.determinant() < 0 && (n = -n), e.x = a[12], e.y = a[13], e.z = a[14], ea.copy(this);
      let l = 1 / n,
        h = 1 / s,
        c = 1 / o;
      return ea.elements[0] *= l, ea.elements[1] *= l, ea.elements[2] *= l, ea.elements[4] *= h, ea.elements[5] *= h, ea.elements[6] *= h, ea.elements[8] *= c, ea.elements[9] *= c, ea.elements[10] *= c, i.setFromRotationMatrix(ea), r.x = n, r.y = s, r.z = o, this;
    }
    makePerspective(e, i, r, a, n, s, o = _a, l = !1) {
      let h = this.elements,
        c = 2 * n / (i - e),
        u = 2 * n / (r - a),
        f = (i + e) / (i - e),
        d = (r + a) / (r - a),
        _,
        p;
      if (l) _ = n / (s - n), p = s * n / (s - n);else if (o === _a) _ = -(s + n) / (s - n), p = -2 * s * n / (s - n);else if (o === n0) _ = -s / (s - n), p = -s * n / (s - n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
      return h[0] = c, h[4] = 0, h[8] = f, h[12] = 0, h[1] = 0, h[5] = u, h[9] = d, h[13] = 0, h[2] = 0, h[6] = 0, h[10] = _, h[14] = p, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this;
    }
    makeOrthographic(e, i, r, a, n, s, o = _a, l = !1) {
      let h = this.elements,
        c = 2 / (i - e),
        u = 2 / (r - a),
        f = -(i + e) / (i - e),
        d = -(r + a) / (r - a),
        _,
        p;
      if (l) _ = 1 / (s - n), p = s / (s - n);else if (o === _a) _ = -2 / (s - n), p = -(s + n) / (s - n);else if (o === n0) _ = -1 / (s - n), p = -n / (s - n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
      return h[0] = c, h[4] = 0, h[8] = 0, h[12] = f, h[1] = 0, h[5] = u, h[9] = 0, h[13] = d, h[2] = 0, h[6] = 0, h[10] = _, h[14] = p, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this;
    }
    equals(e) {
      let i = this.elements,
        r = e.elements;
      for (let a = 0; a < 16; a++) if (i[a] !== r[a]) return !1;
      return !0;
    }
    fromArray(e, i = 0) {
      for (let r = 0; r < 16; r++) this.elements[r] = e[r + i];
      return this;
    }
    toArray(e = [], i = 0) {
      let r = this.elements;
      return e[i] = r[0], e[i + 1] = r[1], e[i + 2] = r[2], e[i + 3] = r[3], e[i + 4] = r[4], e[i + 5] = r[5], e[i + 6] = r[6], e[i + 7] = r[7], e[i + 8] = r[8], e[i + 9] = r[9], e[i + 10] = r[10], e[i + 11] = r[11], e[i + 12] = r[12], e[i + 13] = r[13], e[i + 14] = r[14], e[i + 15] = r[15], e;
    }
  },
  Ps = new L(),
  ea = new Qt(),
  l_ = new L(0, 0, 0),
  h_ = new L(1, 1, 1),
  xn = new L(),
  d0 = new L(),
  Tr = new L(),
  sp = new Qt(),
  op = new mn(),
  Ba = class M2 {
    constructor(e = 0, i = 0, r = 0, a = M2.DEFAULT_ORDER) {
      this.isEuler = !0, this._x = e, this._y = i, this._z = r, this._order = a;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(e) {
      this._order = e, this._onChangeCallback();
    }
    set(e, i, r, a = this._order) {
      return this._x = e, this._y = i, this._z = r, this._order = a, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e, i = this._order, r = !0) {
      let a = e.elements,
        n = a[0],
        s = a[4],
        o = a[8],
        l = a[1],
        h = a[5],
        c = a[9],
        u = a[2],
        f = a[6],
        d = a[10];
      switch (i) {
        case "XYZ":
          this._y = Math.asin(xt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-c, d), this._z = Math.atan2(-s, n)) : (this._x = Math.atan2(f, h), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-xt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._y = Math.atan2(o, d), this._z = Math.atan2(l, h)) : (this._y = Math.atan2(-u, n), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(xt(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, d), this._z = Math.atan2(-s, h)) : (this._y = 0, this._z = Math.atan2(l, n));
          break;
        case "ZYX":
          this._y = Math.asin(-xt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(l, n)) : (this._x = 0, this._z = Math.atan2(-s, h));
          break;
        case "YZX":
          this._z = Math.asin(xt(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-c, h), this._y = Math.atan2(-u, n)) : (this._x = 0, this._y = Math.atan2(o, d));
          break;
        case "XZY":
          this._z = Math.asin(-xt(s, -1, 1)), Math.abs(s) < 0.9999999 ? (this._x = Math.atan2(f, h), this._y = Math.atan2(o, n)) : (this._x = Math.atan2(-c, d), this._y = 0);
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + i);
      }
      return this._order = i, r === !0 && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, i, r) {
      return sp.makeRotationFromQuaternion(e), this.setFromRotationMatrix(sp, i, r);
    }
    setFromVector3(e, i = this._order) {
      return this.set(e.x, e.y, e.z, i);
    }
    reorder(e) {
      return op.setFromEuler(this), this.setFromQuaternion(op, e);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
    }
    toArray(e = [], i = 0) {
      return e[i] = this._x, e[i + 1] = this._y, e[i + 2] = this._z, e[i + 3] = this._order, e;
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
Ba.DEFAULT_ORDER = "XYZ";
var uu = class {
    constructor() {
      this.mask = 1;
    }
    set(t) {
      this.mask = (1 << t | 0) >>> 0;
    }
    enable(t) {
      this.mask |= 1 << t | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t) {
      this.mask ^= 1 << t | 0;
    }
    disable(t) {
      this.mask &= ~(1 << t | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t) {
      return (this.mask & t.mask) !== 0;
    }
    isEnabled(t) {
      return (this.mask & (1 << t | 0)) !== 0;
    }
  },
  c_ = 0,
  lp = new L(),
  Ds = new mn(),
  Va = new Qt(),
  f0 = new L(),
  Vo = new L(),
  u_ = new L(),
  d_ = new mn(),
  hp = new L(1, 0, 0),
  cp = new L(0, 1, 0),
  up = new L(0, 0, 1),
  dp = {
    type: "added"
  },
  f_ = {
    type: "removed"
  },
  Ns = {
    type: "childadded",
    child: null
  },
  du = {
    type: "childremoved",
    child: null
  },
  Qi = class Jh extends Es {
    constructor() {
      super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
        value: c_++
      }), this.uuid = xa(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Jh.DEFAULT_UP.clone();
      let e = new L(),
        i = new Ba(),
        r = new mn(),
        a = new L(1, 1, 1);
      function n() {
        r.setFromEuler(i, !1);
      }
      function s() {
        i.setFromQuaternion(r, void 0, !1);
      }
      i._onChange(n), r._onChange(s), Object.defineProperties(this, {
        position: {
          configurable: !0,
          enumerable: !0,
          value: e
        },
        rotation: {
          configurable: !0,
          enumerable: !0,
          value: i
        },
        quaternion: {
          configurable: !0,
          enumerable: !0,
          value: r
        },
        scale: {
          configurable: !0,
          enumerable: !0,
          value: a
        },
        modelViewMatrix: {
          value: new Qt()
        },
        normalMatrix: {
          value: new yt()
        }
      }), this.matrix = new Qt(), this.matrixWorld = new Qt(), this.matrixAutoUpdate = Jh.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Jh.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new uu(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(e) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(e) {
      return this.quaternion.premultiply(e), this;
    }
    setRotationFromAxisAngle(e, i) {
      this.quaternion.setFromAxisAngle(e, i);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, !0);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, i) {
      return Ds.setFromAxisAngle(e, i), this.quaternion.multiply(Ds), this;
    }
    rotateOnWorldAxis(e, i) {
      return Ds.setFromAxisAngle(e, i), this.quaternion.premultiply(Ds), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(hp, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(cp, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(up, e);
    }
    translateOnAxis(e, i) {
      return lp.copy(e).applyQuaternion(this.quaternion), this.position.add(lp.multiplyScalar(i)), this;
    }
    translateX(e) {
      return this.translateOnAxis(hp, e);
    }
    translateY(e) {
      return this.translateOnAxis(cp, e);
    }
    translateZ(e) {
      return this.translateOnAxis(up, e);
    }
    localToWorld(e) {
      return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Va.copy(this.matrixWorld).invert());
    }
    lookAt(e, i, r) {
      e.isVector3 ? f0.copy(e) : f0.set(e, i, r);
      let a = this.parent;
      this.updateWorldMatrix(!0, !1), Vo.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Va.lookAt(Vo, f0, this.up) : Va.lookAt(f0, Vo, this.up), this.quaternion.setFromRotationMatrix(Va), a && (Va.extractRotation(a.matrixWorld), Ds.setFromRotationMatrix(Va), this.quaternion.premultiply(Ds.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
        return this;
      }
      return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(dp), Ns.child = e, this.dispatchEvent(Ns), Ns.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let r = 0; r < arguments.length; r++) this.remove(arguments[r]);
        return this;
      }
      let i = this.children.indexOf(e);
      return i !== -1 && (e.parent = null, this.children.splice(i, 1), e.dispatchEvent(f_), du.child = e, this.dispatchEvent(du), du.child = null), this;
    }
    removeFromParent() {
      let e = this.parent;
      return e !== null && e.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(e) {
      return this.updateWorldMatrix(!0, !1), Va.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Va.multiply(e.parent.matrixWorld)), e.applyMatrix4(Va), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(dp), Ns.child = e, this.dispatchEvent(Ns), Ns.child = null, this;
    }
    getObjectById(e) {
      return this.getObjectByProperty("id", e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty("name", e);
    }
    getObjectByProperty(e, i) {
      if (this[e] === i) return this;
      for (let r = 0, a = this.children.length; r < a; r++) {
        let n = this.children[r].getObjectByProperty(e, i);
        if (n !== void 0) return n;
      }
    }
    getObjectsByProperty(e, i, r = []) {
      this[e] === i && r.push(this);
      let a = this.children;
      for (let n = 0, s = a.length; n < s; n++) a[n].getObjectsByProperty(e, i, r);
      return r;
    }
    getWorldPosition(e) {
      return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(e) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vo, e, u_), e;
    }
    getWorldScale(e) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vo, d_, e), e;
    }
    getWorldDirection(e) {
      this.updateWorldMatrix(!0, !1);
      let i = this.matrixWorld.elements;
      return e.set(i[8], i[9], i[10]).normalize();
    }
    raycast() {}
    traverse(e) {
      e(this);
      let i = this.children;
      for (let r = 0, a = i.length; r < a; r++) i[r].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === !1) return;
      e(this);
      let i = this.children;
      for (let r = 0, a = i.length; r < a; r++) i[r].traverseVisible(e);
    }
    traverseAncestors(e) {
      let i = this.parent;
      i !== null && (e(i), i.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
    }
    updateMatrixWorld(e) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
      let i = this.children;
      for (let r = 0, a = i.length; r < a; r++) i[r].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, i) {
      let r = this.parent;
      if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), i === !0) {
        let a = this.children;
        for (let n = 0, s = a.length; n < s; n++) a[n].updateWorldMatrix(!1, !0);
      }
    }
    toJSON(e) {
      let i = e === void 0 || typeof e == "string",
        r = {};
      i && (e = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {}
      }, r.metadata = {
        version: 4.7,
        type: "Object",
        generator: "Object3D.toJSON"
      });
      let a = {};
      a.uuid = this.uuid, a.type = this.type, this.name !== "" && (a.name = this.name), this.castShadow === !0 && (a.castShadow = !0), this.receiveShadow === !0 && (a.receiveShadow = !0), this.visible === !1 && (a.visible = !1), this.frustumCulled === !1 && (a.frustumCulled = !1), this.renderOrder !== 0 && (a.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (a.userData = this.userData), a.layers = this.layers.mask, a.matrix = this.matrix.toArray(), a.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (a.matrixAutoUpdate = !1), this.isInstancedMesh && (a.type = "InstancedMesh", a.count = this.count, a.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (a.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (a.type = "BatchedMesh", a.perObjectFrustumCulled = this.perObjectFrustumCulled, a.sortObjects = this.sortObjects, a.drawRanges = this._drawRanges, a.reservedRanges = this._reservedRanges, a.geometryInfo = this._geometryInfo.map(o => ({
        ...o,
        boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
        boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0
      })), a.instanceInfo = this._instanceInfo.map(o => ({
        ...o
      })), a.availableInstanceIds = this._availableInstanceIds.slice(), a.availableGeometryIds = this._availableGeometryIds.slice(), a.nextIndexStart = this._nextIndexStart, a.nextVertexStart = this._nextVertexStart, a.geometryCount = this._geometryCount, a.maxInstanceCount = this._maxInstanceCount, a.maxVertexCount = this._maxVertexCount, a.maxIndexCount = this._maxIndexCount, a.geometryInitialized = this._geometryInitialized, a.matricesTexture = this._matricesTexture.toJSON(e), a.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (a.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (a.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (a.boundingBox = this.boundingBox.toJSON()));
      function n(o, l) {
        return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
      }
      if (this.isScene) this.background && (this.background.isColor ? a.background = this.background.toJSON() : this.background.isTexture && (a.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (a.environment = this.environment.toJSON(e).uuid);else if (this.isMesh || this.isLine || this.isPoints) {
        a.geometry = n(e.geometries, this.geometry);
        let o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          let l = o.shapes;
          if (Array.isArray(l)) for (let h = 0, c = l.length; h < c; h++) {
            let u = l[h];
            n(e.shapes, u);
          } else n(e.shapes, l);
        }
      }
      if (this.isSkinnedMesh && (a.bindMode = this.bindMode, a.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(e.skeletons, this.skeleton), a.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
        let o = [];
        for (let l = 0, h = this.material.length; l < h; l++) o.push(n(e.materials, this.material[l]));
        a.material = o;
      } else a.material = n(e.materials, this.material);
      if (this.children.length > 0) {
        a.children = [];
        for (let o = 0; o < this.children.length; o++) a.children.push(this.children[o].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        a.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          let l = this.animations[o];
          a.animations.push(n(e.animations, l));
        }
      }
      if (i) {
        let o = s(e.geometries),
          l = s(e.materials),
          h = s(e.textures),
          c = s(e.images),
          u = s(e.shapes),
          f = s(e.skeletons),
          d = s(e.animations),
          _ = s(e.nodes);
        o.length > 0 && (r.geometries = o), l.length > 0 && (r.materials = l), h.length > 0 && (r.textures = h), c.length > 0 && (r.images = c), u.length > 0 && (r.shapes = u), f.length > 0 && (r.skeletons = f), d.length > 0 && (r.animations = d), _.length > 0 && (r.nodes = _);
      }
      return r.object = a, r;
      function s(o) {
        let l = [];
        for (let h in o) {
          let c = o[h];
          delete c.metadata, l.push(c);
        }
        return l;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, i = !0) {
      if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), i === !0) for (let r = 0; r < e.children.length; r++) {
        let a = e.children[r];
        this.add(a.clone());
      }
      return this;
    }
  };
Qi.DEFAULT_UP = new L(0, 1, 0), Qi.DEFAULT_MATRIX_AUTO_UPDATE = !0, Qi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var ta = new L(),
  Ha = new L(),
  fu = new L(),
  Ga = new L(),
  Us = new L(),
  zs = new L(),
  fp = new L(),
  pu = new L(),
  mu = new L(),
  gu = new L(),
  vu = new wi(),
  _u = new wi(),
  xu = new wi(),
  ks = class To {
    constructor(e = new L(), i = new L(), r = new L()) {
      this.a = e, this.b = i, this.c = r;
    }
    static getNormal(e, i, r, a) {
      a.subVectors(r, i), ta.subVectors(e, i), a.cross(ta);
      let n = a.lengthSq();
      return n > 0 ? a.multiplyScalar(1 / Math.sqrt(n)) : a.set(0, 0, 0);
    }
    static getBarycoord(e, i, r, a, n) {
      ta.subVectors(a, i), Ha.subVectors(r, i), fu.subVectors(e, i);
      let s = ta.dot(ta),
        o = ta.dot(Ha),
        l = ta.dot(fu),
        h = Ha.dot(Ha),
        c = Ha.dot(fu),
        u = s * h - o * o;
      if (u === 0) return n.set(0, 0, 0), null;
      let f = 1 / u,
        d = (h * l - o * c) * f,
        _ = (s * c - o * l) * f;
      return n.set(1 - d - _, _, d);
    }
    static containsPoint(e, i, r, a) {
      return this.getBarycoord(e, i, r, a, Ga) === null ? !1 : Ga.x >= 0 && Ga.y >= 0 && Ga.x + Ga.y <= 1;
    }
    static getInterpolation(e, i, r, a, n, s, o, l) {
      return this.getBarycoord(e, i, r, a, Ga) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(n, Ga.x), l.addScaledVector(s, Ga.y), l.addScaledVector(o, Ga.z), l);
    }
    static getInterpolatedAttribute(e, i, r, a, n, s) {
      return vu.setScalar(0), _u.setScalar(0), xu.setScalar(0), vu.fromBufferAttribute(e, i), _u.fromBufferAttribute(e, r), xu.fromBufferAttribute(e, a), s.setScalar(0), s.addScaledVector(vu, n.x), s.addScaledVector(_u, n.y), s.addScaledVector(xu, n.z), s;
    }
    static isFrontFacing(e, i, r, a) {
      return ta.subVectors(r, i), Ha.subVectors(e, i), ta.cross(Ha).dot(a) < 0;
    }
    set(e, i, r) {
      return this.a.copy(e), this.b.copy(i), this.c.copy(r), this;
    }
    setFromPointsAndIndices(e, i, r, a) {
      return this.a.copy(e[i]), this.b.copy(e[r]), this.c.copy(e[a]), this;
    }
    setFromAttributeAndIndices(e, i, r, a) {
      return this.a.fromBufferAttribute(e, i), this.b.fromBufferAttribute(e, r), this.c.fromBufferAttribute(e, a), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
    }
    getArea() {
      return ta.subVectors(this.c, this.b), Ha.subVectors(this.a, this.b), ta.cross(Ha).length() * 0.5;
    }
    getMidpoint(e) {
      return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(e) {
      return To.getNormal(this.a, this.b, this.c, e);
    }
    getPlane(e) {
      return e.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(e, i) {
      return To.getBarycoord(e, this.a, this.b, this.c, i);
    }
    getInterpolation(e, i, r, a, n) {
      return To.getInterpolation(e, this.a, this.b, this.c, i, r, a, n);
    }
    containsPoint(e) {
      return To.containsPoint(e, this.a, this.b, this.c);
    }
    isFrontFacing(e) {
      return To.isFrontFacing(this.a, this.b, this.c, e);
    }
    intersectsBox(e) {
      return e.intersectsTriangle(this);
    }
    closestPointToPoint(e, i) {
      let r = this.a,
        a = this.b,
        n = this.c,
        s,
        o;
      Us.subVectors(a, r), zs.subVectors(n, r), pu.subVectors(e, r);
      let l = Us.dot(pu),
        h = zs.dot(pu);
      if (l <= 0 && h <= 0) return i.copy(r);
      mu.subVectors(e, a);
      let c = Us.dot(mu),
        u = zs.dot(mu);
      if (c >= 0 && u <= c) return i.copy(a);
      let f = l * u - c * h;
      if (f <= 0 && l >= 0 && c <= 0) return s = l / (l - c), i.copy(r).addScaledVector(Us, s);
      gu.subVectors(e, n);
      let d = Us.dot(gu),
        _ = zs.dot(gu);
      if (_ >= 0 && d <= _) return i.copy(n);
      let p = d * h - l * _;
      if (p <= 0 && h >= 0 && _ <= 0) return o = h / (h - _), i.copy(r).addScaledVector(zs, o);
      let v = c * _ - d * u;
      if (v <= 0 && u - c >= 0 && d - _ >= 0) return fp.subVectors(n, a), o = (u - c) / (u - c + (d - _)), i.copy(a).addScaledVector(fp, o);
      let m = 1 / (v + p + f);
      return s = p * m, o = f * m, i.copy(r).addScaledVector(Us, s).addScaledVector(zs, o);
    }
    equals(e) {
      return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
    }
  },
  pp = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  },
  yn = {
    h: 0,
    s: 0,
    l: 0
  },
  p0 = {
    h: 0,
    s: 0,
    l: 0
  };
function yu(t, e, i) {
  return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? t + (e - t) * 6 * i : i < 1 / 2 ? e : i < 2 / 3 ? t + (e - t) * 6 * (2 / 3 - i) : t;
}
var ie = class {
    constructor(t, e, i) {
      return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, i);
    }
    set(t, e, i) {
      if (e === void 0 && i === void 0) {
        let r = t;
        r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
      } else this.setRGB(t, e, i);
      return this;
    }
    setScalar(t) {
      return this.r = t, this.g = t, this.b = t, this;
    }
    setHex(t, e = $i) {
      return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, zt.colorSpaceToWorking(this, e), this;
    }
    setRGB(t, e, i, r = zt.workingColorSpace) {
      return this.r = t, this.g = e, this.b = i, zt.colorSpaceToWorking(this, r), this;
    }
    setHSL(t, e, i, r = zt.workingColorSpace) {
      if (t = $c(t, 1), e = xt(e, 0, 1), i = xt(i, 0, 1), e === 0) this.r = this.g = this.b = i;else {
        let a = i <= 0.5 ? i * (1 + e) : i + e - i * e,
          n = 2 * i - a;
        this.r = yu(n, a, t + 1 / 3), this.g = yu(n, a, t), this.b = yu(n, a, t - 1 / 3);
      }
      return zt.colorSpaceToWorking(this, r), this;
    }
    setStyle(t, e = $i) {
      function i(a) {
        a !== void 0 && parseFloat(a) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
      }
      let r;
      if (r = /^(\w+)\(([^\)]*)\)/.exec(t)) {
        let a,
          n = r[1],
          s = r[2];
        switch (n) {
          case "rgb":
          case "rgba":
            if (a = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return i(a[4]), this.setRGB(Math.min(255, parseInt(a[1], 10)) / 255, Math.min(255, parseInt(a[2], 10)) / 255, Math.min(255, parseInt(a[3], 10)) / 255, e);
            if (a = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return i(a[4]), this.setRGB(Math.min(100, parseInt(a[1], 10)) / 100, Math.min(100, parseInt(a[2], 10)) / 100, Math.min(100, parseInt(a[3], 10)) / 100, e);
            break;
          case "hsl":
          case "hsla":
            if (a = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return i(a[4]), this.setHSL(parseFloat(a[1]) / 360, parseFloat(a[2]) / 100, parseFloat(a[3]) / 100, e);
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + t);
        }
      } else if (r = /^\#([A-Fa-f\d]+)$/.exec(t)) {
        let a = r[1],
          n = a.length;
        if (n === 3) return this.setRGB(parseInt(a.charAt(0), 16) / 15, parseInt(a.charAt(1), 16) / 15, parseInt(a.charAt(2), 16) / 15, e);
        if (n === 6) return this.setHex(parseInt(a, 16), e);
        console.warn("THREE.Color: Invalid hex color " + t);
      } else if (t && t.length > 0) return this.setColorName(t, e);
      return this;
    }
    setColorName(t, e = $i) {
      let i = pp[t.toLowerCase()];
      return i !== void 0 ? this.setHex(i, e) : console.warn("THREE.Color: Unknown color " + t), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t) {
      return this.r = t.r, this.g = t.g, this.b = t.b, this;
    }
    copySRGBToLinear(t) {
      return this.r = ka(t.r), this.g = ka(t.g), this.b = ka(t.b), this;
    }
    copyLinearToSRGB(t) {
      return this.r = Ts(t.r), this.g = Ts(t.g), this.b = Ts(t.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(t = $i) {
      return zt.workingToColorSpace(nr.copy(this), t), Math.round(xt(nr.r * 255, 0, 255)) * 65536 + Math.round(xt(nr.g * 255, 0, 255)) * 256 + Math.round(xt(nr.b * 255, 0, 255));
    }
    getHexString(t = $i) {
      return ("000000" + this.getHex(t).toString(16)).slice(-6);
    }
    getHSL(t, e = zt.workingColorSpace) {
      zt.workingToColorSpace(nr.copy(this), e);
      let i = nr.r,
        r = nr.g,
        a = nr.b,
        n = Math.max(i, r, a),
        s = Math.min(i, r, a),
        o,
        l,
        h = (s + n) / 2;
      if (s === n) o = 0, l = 0;else {
        let c = n - s;
        switch (l = h <= 0.5 ? c / (n + s) : c / (2 - n - s), n) {
          case i:
            o = (r - a) / c + (r < a ? 6 : 0);
            break;
          case r:
            o = (a - i) / c + 2;
            break;
          case a:
            o = (i - r) / c + 4;
            break;
        }
        o /= 6;
      }
      return t.h = o, t.s = l, t.l = h, t;
    }
    getRGB(t, e = zt.workingColorSpace) {
      return zt.workingToColorSpace(nr.copy(this), e), t.r = nr.r, t.g = nr.g, t.b = nr.b, t;
    }
    getStyle(t = $i) {
      zt.workingToColorSpace(nr.copy(this), t);
      let e = nr.r,
        i = nr.g,
        r = nr.b;
      return t !== $i ? `color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(i * 255)},${Math.round(r * 255)})`;
    }
    offsetHSL(t, e, i) {
      return this.getHSL(yn), this.setHSL(yn.h + t, yn.s + e, yn.l + i);
    }
    add(t) {
      return this.r += t.r, this.g += t.g, this.b += t.b, this;
    }
    addColors(t, e) {
      return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
    }
    addScalar(t) {
      return this.r += t, this.g += t, this.b += t, this;
    }
    sub(t) {
      return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
    }
    multiply(t) {
      return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
    }
    multiplyScalar(t) {
      return this.r *= t, this.g *= t, this.b *= t, this;
    }
    lerp(t, e) {
      return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
    }
    lerpColors(t, e, i) {
      return this.r = t.r + (e.r - t.r) * i, this.g = t.g + (e.g - t.g) * i, this.b = t.b + (e.b - t.b) * i, this;
    }
    lerpHSL(t, e) {
      this.getHSL(yn), t.getHSL(p0);
      let i = ko(yn.h, p0.h, e),
        r = ko(yn.s, p0.s, e),
        a = ko(yn.l, p0.l, e);
      return this.setHSL(i, r, a), this;
    }
    setFromVector3(t) {
      return this.r = t.x, this.g = t.y, this.b = t.z, this;
    }
    applyMatrix3(t) {
      let e = this.r,
        i = this.g,
        r = this.b,
        a = t.elements;
      return this.r = a[0] * e + a[3] * i + a[6] * r, this.g = a[1] * e + a[4] * i + a[7] * r, this.b = a[2] * e + a[5] * i + a[8] * r, this;
    }
    equals(t) {
      return t.r === this.r && t.g === this.g && t.b === this.b;
    }
    fromArray(t, e = 0) {
      return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
    }
    fromBufferAttribute(t, e) {
      return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  },
  nr = new ie();
ie.NAMES = pp;
var p_ = 0,
  Hn = class extends Es {
    constructor() {
      super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
        value: p_++
      }), this.uuid = xa(), this.name = "", this.type = "Material", this.blending = xs, this.side = un, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = ic, this.blendDst = rc, this.blendEquation = Un, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ie(0, 0, 0), this.blendAlpha = 0, this.depthFunc = ys, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Jf, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Ss, this.stencilZFail = Ss, this.stencilZPass = Ss, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t) {
      this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t) {
      if (t !== void 0) for (let e in t) {
        let i = t[e];
        if (i === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        let r = this[e];
        if (r === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(i) : r && r.isVector3 && i && i.isVector3 ? r.copy(i) : this[e] = i;
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      e && (t = {
        textures: {},
        images: {}
      });
      let i = {
        metadata: {
          version: 4.7,
          type: "Material",
          generator: "Material.toJSON"
        }
      };
      i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(t).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(t).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(t).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(t).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(t).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.shadowSide !== null && (i.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), this.blending !== xs && (i.blending = this.blending), this.side !== un && (i.side = this.side), this.vertexColors === !0 && (i.vertexColors = !0), this.opacity < 1 && (i.opacity = this.opacity), this.transparent === !0 && (i.transparent = !0), this.blendSrc !== ic && (i.blendSrc = this.blendSrc), this.blendDst !== rc && (i.blendDst = this.blendDst), this.blendEquation !== Un && (i.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (i.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (i.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (i.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (i.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (i.blendAlpha = this.blendAlpha), this.depthFunc !== ys && (i.depthFunc = this.depthFunc), this.depthTest === !1 && (i.depthTest = this.depthTest), this.depthWrite === !1 && (i.depthWrite = this.depthWrite), this.colorWrite === !1 && (i.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (i.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Jf && (i.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (i.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (i.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Ss && (i.stencilFail = this.stencilFail), this.stencilZFail !== Ss && (i.stencilZFail = this.stencilZFail), this.stencilZPass !== Ss && (i.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (i.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (i.rotation = this.rotation), this.polygonOffset === !0 && (i.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (i.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (i.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (i.linewidth = this.linewidth), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.dithering === !0 && (i.dithering = !0), this.alphaTest > 0 && (i.alphaTest = this.alphaTest), this.alphaHash === !0 && (i.alphaHash = !0), this.alphaToCoverage === !0 && (i.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (i.premultipliedAlpha = !0), this.forceSinglePass === !0 && (i.forceSinglePass = !0), this.wireframe === !0 && (i.wireframe = !0), this.wireframeLinewidth > 1 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (i.flatShading = !0), this.visible === !1 && (i.visible = !1), this.toneMapped === !1 && (i.toneMapped = !1), this.fog === !1 && (i.fog = !1), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
      function r(a) {
        let n = [];
        for (let s in a) {
          let o = a[s];
          delete o.metadata, n.push(o);
        }
        return n;
      }
      if (e) {
        let a = r(t.textures),
          n = r(t.images);
        a.length > 0 && (i.textures = a), n.length > 0 && (i.images = n);
      }
      return i;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
      let e = t.clippingPlanes,
        i = null;
      if (e !== null) {
        let r = e.length;
        i = new Array(r);
        for (let a = 0; a !== r; ++a) i[a] = e[a].clone();
      }
      return this.clippingPlanes = i, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
  },
  ai = class extends Hn {
    constructor(t) {
      super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new ie(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ba(), this.combine = zf, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
    }
  },
  Li = new L(),
  m0 = new ae(),
  m_ = 0,
  ei = class {
    constructor(t, e, i = !1) {
      if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
        value: m_++
      }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = i, this.usage = Kc, this.updateRanges = [], this.gpuType = va, this.version = 0;
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setUsage(t) {
      return this.usage = t, this;
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
    }
    copyAt(t, e, i) {
      t *= this.itemSize, i *= e.itemSize;
      for (let r = 0, a = this.itemSize; r < a; r++) this.array[t + r] = e.array[i + r];
      return this;
    }
    copyArray(t) {
      return this.array.set(t), this;
    }
    applyMatrix3(t) {
      if (this.itemSize === 2) for (let e = 0, i = this.count; e < i; e++) m0.fromBufferAttribute(this, e), m0.applyMatrix3(t), this.setXY(e, m0.x, m0.y);else if (this.itemSize === 3) for (let e = 0, i = this.count; e < i; e++) Li.fromBufferAttribute(this, e), Li.applyMatrix3(t), this.setXYZ(e, Li.x, Li.y, Li.z);
      return this;
    }
    applyMatrix4(t) {
      for (let e = 0, i = this.count; e < i; e++) Li.fromBufferAttribute(this, e), Li.applyMatrix4(t), this.setXYZ(e, Li.x, Li.y, Li.z);
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, i = this.count; e < i; e++) Li.fromBufferAttribute(this, e), Li.applyNormalMatrix(t), this.setXYZ(e, Li.x, Li.y, Li.z);
      return this;
    }
    transformDirection(t) {
      for (let e = 0, i = this.count; e < i; e++) Li.fromBufferAttribute(this, e), Li.transformDirection(t), this.setXYZ(e, Li.x, Li.y, Li.z);
      return this;
    }
    set(t, e = 0) {
      return this.array.set(t, e), this;
    }
    getComponent(t, e) {
      let i = this.array[t * this.itemSize + e];
      return this.normalized && (i = $r(i, this.array)), i;
    }
    setComponent(t, e, i) {
      return this.normalized && (i = Bt(i, this.array)), this.array[t * this.itemSize + e] = i, this;
    }
    getX(t) {
      let e = this.array[t * this.itemSize];
      return this.normalized && (e = $r(e, this.array)), e;
    }
    setX(t, e) {
      return this.normalized && (e = Bt(e, this.array)), this.array[t * this.itemSize] = e, this;
    }
    getY(t) {
      let e = this.array[t * this.itemSize + 1];
      return this.normalized && (e = $r(e, this.array)), e;
    }
    setY(t, e) {
      return this.normalized && (e = Bt(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
    }
    getZ(t) {
      let e = this.array[t * this.itemSize + 2];
      return this.normalized && (e = $r(e, this.array)), e;
    }
    setZ(t, e) {
      return this.normalized && (e = Bt(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
    }
    getW(t) {
      let e = this.array[t * this.itemSize + 3];
      return this.normalized && (e = $r(e, this.array)), e;
    }
    setW(t, e) {
      return this.normalized && (e = Bt(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
    }
    setXY(t, e, i) {
      return t *= this.itemSize, this.normalized && (e = Bt(e, this.array), i = Bt(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this;
    }
    setXYZ(t, e, i, r) {
      return t *= this.itemSize, this.normalized && (e = Bt(e, this.array), i = Bt(i, this.array), r = Bt(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = r, this;
    }
    setXYZW(t, e, i, r, a) {
      return t *= this.itemSize, this.normalized && (e = Bt(e, this.array), i = Bt(i, this.array), r = Bt(r, this.array), a = Bt(a, this.array)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = r, this.array[t + 3] = a, this;
    }
    onUpload(t) {
      return this.onUploadCallback = t, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let t = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized
      };
      return this.name !== "" && (t.name = this.name), this.usage !== Kc && (t.usage = this.usage), t;
    }
  },
  mp = class extends ei {
    constructor(t, e, i) {
      super(new Uint16Array(t), e, i);
    }
  },
  gp = class extends ei {
    constructor(t, e, i) {
      super(new Uint32Array(t), e, i);
    }
  },
  ht = class extends ei {
    constructor(t, e, i) {
      super(new Float32Array(t), e, i);
    }
  },
  g_ = 0,
  kr = new Qt(),
  Mu = new Qi(),
  Os = new L(),
  Ar = new Fn(),
  Ho = new Fn(),
  Gi = new L(),
  ci = class b2 extends Es {
    constructor() {
      super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
        value: g_++
      }), this.uuid = xa(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
        start: 0,
        count: 1 / 0
      }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(e) {
      return Array.isArray(e) ? this.index = new (tp(e) ? gp : mp)(e, 1) : this.index = e, this;
    }
    setIndirect(e) {
      return this.indirect = e, this;
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(e) {
      return this.attributes[e];
    }
    setAttribute(e, i) {
      return this.attributes[e] = i, this;
    }
    deleteAttribute(e) {
      return delete this.attributes[e], this;
    }
    hasAttribute(e) {
      return this.attributes[e] !== void 0;
    }
    addGroup(e, i, r = 0) {
      this.groups.push({
        start: e,
        count: i,
        materialIndex: r
      });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(e, i) {
      this.drawRange.start = e, this.drawRange.count = i;
    }
    applyMatrix4(e) {
      let i = this.attributes.position;
      i !== void 0 && (i.applyMatrix4(e), i.needsUpdate = !0);
      let r = this.attributes.normal;
      if (r !== void 0) {
        let n = new yt().getNormalMatrix(e);
        r.applyNormalMatrix(n), r.needsUpdate = !0;
      }
      let a = this.attributes.tangent;
      return a !== void 0 && (a.transformDirection(e), a.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
    }
    applyQuaternion(e) {
      return kr.makeRotationFromQuaternion(e), this.applyMatrix4(kr), this;
    }
    rotateX(e) {
      return kr.makeRotationX(e), this.applyMatrix4(kr), this;
    }
    rotateY(e) {
      return kr.makeRotationY(e), this.applyMatrix4(kr), this;
    }
    rotateZ(e) {
      return kr.makeRotationZ(e), this.applyMatrix4(kr), this;
    }
    translate(e, i, r) {
      return kr.makeTranslation(e, i, r), this.applyMatrix4(kr), this;
    }
    scale(e, i, r) {
      return kr.makeScale(e, i, r), this.applyMatrix4(kr), this;
    }
    lookAt(e) {
      return Mu.lookAt(e), Mu.updateMatrix(), this.applyMatrix4(Mu.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(Os).negate(), this.translate(Os.x, Os.y, Os.z), this;
    }
    setFromPoints(e) {
      let i = this.getAttribute("position");
      if (i === void 0) {
        let r = [];
        for (let a = 0, n = e.length; a < n; a++) {
          let s = e[a];
          r.push(s.x, s.y, s.z || 0);
        }
        this.setAttribute("position", new ht(r, 3));
      } else {
        let r = Math.min(e.length, i.count);
        for (let a = 0; a < r; a++) {
          let n = e[a];
          i.setXYZ(a, n.x, n.y, n.z || 0);
        }
        e.length > i.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), i.needsUpdate = !0;
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new Fn());
      let e = this.attributes.position,
        i = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new L(-1 / 0, -1 / 0, -1 / 0), new L(1 / 0, 1 / 0, 1 / 0));
        return;
      }
      if (e !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(e), i) for (let r = 0, a = i.length; r < a; r++) {
          let n = i[r];
          Ar.setFromBufferAttribute(n), this.morphTargetsRelative ? (Gi.addVectors(this.boundingBox.min, Ar.min), this.boundingBox.expandByPoint(Gi), Gi.addVectors(this.boundingBox.max, Ar.max), this.boundingBox.expandByPoint(Gi)) : (this.boundingBox.expandByPoint(Ar.min), this.boundingBox.expandByPoint(Ar.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new Ls());
      let e = this.attributes.position,
        i = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new L(), 1 / 0);
        return;
      }
      if (e) {
        let r = this.boundingSphere.center;
        if (Ar.setFromBufferAttribute(e), i) for (let n = 0, s = i.length; n < s; n++) {
          let o = i[n];
          Ho.setFromBufferAttribute(o), this.morphTargetsRelative ? (Gi.addVectors(Ar.min, Ho.min), Ar.expandByPoint(Gi), Gi.addVectors(Ar.max, Ho.max), Ar.expandByPoint(Gi)) : (Ar.expandByPoint(Ho.min), Ar.expandByPoint(Ho.max));
        }
        Ar.getCenter(r);
        let a = 0;
        for (let n = 0, s = e.count; n < s; n++) Gi.fromBufferAttribute(e, n), a = Math.max(a, r.distanceToSquared(Gi));
        if (i) for (let n = 0, s = i.length; n < s; n++) {
          let o = i[n],
            l = this.morphTargetsRelative;
          for (let h = 0, c = o.count; h < c; h++) Gi.fromBufferAttribute(o, h), l && (Os.fromBufferAttribute(e, h), Gi.add(Os)), a = Math.max(a, r.distanceToSquared(Gi));
        }
        this.boundingSphere.radius = Math.sqrt(a), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      let e = this.index,
        i = this.attributes;
      if (e === null || i.position === void 0 || i.normal === void 0 || i.uv === void 0) {
        console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      let r = i.position,
        a = i.normal,
        n = i.uv;
      this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new ei(new Float32Array(4 * r.count), 4));
      let s = this.getAttribute("tangent"),
        o = [],
        l = [];
      for (let T = 0; T < r.count; T++) o[T] = new L(), l[T] = new L();
      let h = new L(),
        c = new L(),
        u = new L(),
        f = new ae(),
        d = new ae(),
        _ = new ae(),
        p = new L(),
        v = new L();
      function m(T, w, E) {
        h.fromBufferAttribute(r, T), c.fromBufferAttribute(r, w), u.fromBufferAttribute(r, E), f.fromBufferAttribute(n, T), d.fromBufferAttribute(n, w), _.fromBufferAttribute(n, E), c.sub(h), u.sub(h), d.sub(f), _.sub(f);
        let A = 1 / (d.x * _.y - _.x * d.y);
        isFinite(A) && (p.copy(c).multiplyScalar(_.y).addScaledVector(u, -d.y).multiplyScalar(A), v.copy(u).multiplyScalar(d.x).addScaledVector(c, -_.x).multiplyScalar(A), o[T].add(p), o[w].add(p), o[E].add(p), l[T].add(v), l[w].add(v), l[E].add(v));
      }
      let g = this.groups;
      g.length === 0 && (g = [{
        start: 0,
        count: e.count
      }]);
      for (let T = 0, w = g.length; T < w; ++T) {
        let E = g[T],
          A = E.start,
          D = E.count;
        for (let N = A, z = A + D; N < z; N += 3) m(e.getX(N + 0), e.getX(N + 1), e.getX(N + 2));
      }
      let x = new L(),
        y = new L(),
        M = new L(),
        b = new L();
      function S(T) {
        M.fromBufferAttribute(a, T), b.copy(M);
        let w = o[T];
        x.copy(w), x.sub(M.multiplyScalar(M.dot(w))).normalize(), y.crossVectors(b, w);
        let E = y.dot(l[T]) < 0 ? -1 : 1;
        s.setXYZW(T, x.x, x.y, x.z, E);
      }
      for (let T = 0, w = g.length; T < w; ++T) {
        let E = g[T],
          A = E.start,
          D = E.count;
        for (let N = A, z = A + D; N < z; N += 3) S(e.getX(N + 0)), S(e.getX(N + 1)), S(e.getX(N + 2));
      }
    }
    computeVertexNormals() {
      let e = this.index,
        i = this.getAttribute("position");
      if (i !== void 0) {
        let r = this.getAttribute("normal");
        if (r === void 0) r = new ei(new Float32Array(i.count * 3), 3), this.setAttribute("normal", r);else for (let f = 0, d = r.count; f < d; f++) r.setXYZ(f, 0, 0, 0);
        let a = new L(),
          n = new L(),
          s = new L(),
          o = new L(),
          l = new L(),
          h = new L(),
          c = new L(),
          u = new L();
        if (e) for (let f = 0, d = e.count; f < d; f += 3) {
          let _ = e.getX(f + 0),
            p = e.getX(f + 1),
            v = e.getX(f + 2);
          a.fromBufferAttribute(i, _), n.fromBufferAttribute(i, p), s.fromBufferAttribute(i, v), c.subVectors(s, n), u.subVectors(a, n), c.cross(u), o.fromBufferAttribute(r, _), l.fromBufferAttribute(r, p), h.fromBufferAttribute(r, v), o.add(c), l.add(c), h.add(c), r.setXYZ(_, o.x, o.y, o.z), r.setXYZ(p, l.x, l.y, l.z), r.setXYZ(v, h.x, h.y, h.z);
        } else for (let f = 0, d = i.count; f < d; f += 3) a.fromBufferAttribute(i, f + 0), n.fromBufferAttribute(i, f + 1), s.fromBufferAttribute(i, f + 2), c.subVectors(s, n), u.subVectors(a, n), c.cross(u), r.setXYZ(f + 0, c.x, c.y, c.z), r.setXYZ(f + 1, c.x, c.y, c.z), r.setXYZ(f + 2, c.x, c.y, c.z);
        this.normalizeNormals(), r.needsUpdate = !0;
      }
    }
    normalizeNormals() {
      let e = this.attributes.normal;
      for (let i = 0, r = e.count; i < r; i++) Gi.fromBufferAttribute(e, i), Gi.normalize(), e.setXYZ(i, Gi.x, Gi.y, Gi.z);
    }
    toNonIndexed() {
      function e(o, l) {
        let h = o.array,
          c = o.itemSize,
          u = o.normalized,
          f = new h.constructor(l.length * c),
          d = 0,
          _ = 0;
        for (let p = 0, v = l.length; p < v; p++) {
          o.isInterleavedBufferAttribute ? d = l[p] * o.data.stride + o.offset : d = l[p] * c;
          for (let m = 0; m < c; m++) f[_++] = h[d++];
        }
        return new ei(f, c, u);
      }
      if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      let i = new b2(),
        r = this.index.array,
        a = this.attributes;
      for (let o in a) {
        let l = a[o],
          h = e(l, r);
        i.setAttribute(o, h);
      }
      let n = this.morphAttributes;
      for (let o in n) {
        let l = [],
          h = n[o];
        for (let c = 0, u = h.length; c < u; c++) {
          let f = h[c],
            d = e(f, r);
          l.push(d);
        }
        i.morphAttributes[o] = l;
      }
      i.morphTargetsRelative = this.morphTargetsRelative;
      let s = this.groups;
      for (let o = 0, l = s.length; o < l; o++) {
        let h = s[o];
        i.addGroup(h.start, h.count, h.materialIndex);
      }
      return i;
    }
    toJSON() {
      let e = {
        metadata: {
          version: 4.7,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON"
        }
      };
      if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
        let l = this.parameters;
        for (let h in l) l[h] !== void 0 && (e[h] = l[h]);
        return e;
      }
      e.data = {
        attributes: {}
      };
      let i = this.index;
      i !== null && (e.data.index = {
        type: i.array.constructor.name,
        array: Array.prototype.slice.call(i.array)
      });
      let r = this.attributes;
      for (let l in r) {
        let h = r[l];
        e.data.attributes[l] = h.toJSON(e.data);
      }
      let a = {},
        n = !1;
      for (let l in this.morphAttributes) {
        let h = this.morphAttributes[l],
          c = [];
        for (let u = 0, f = h.length; u < f; u++) {
          let d = h[u];
          c.push(d.toJSON(e.data));
        }
        c.length > 0 && (a[l] = c, n = !0);
      }
      n && (e.data.morphAttributes = a, e.data.morphTargetsRelative = this.morphTargetsRelative);
      let s = this.groups;
      s.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(s)));
      let o = this.boundingSphere;
      return o !== null && (e.data.boundingSphere = o.toJSON()), e;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      let i = {};
      this.name = e.name;
      let r = e.index;
      r !== null && this.setIndex(r.clone());
      let a = e.attributes;
      for (let h in a) {
        let c = a[h];
        this.setAttribute(h, c.clone(i));
      }
      let n = e.morphAttributes;
      for (let h in n) {
        let c = [],
          u = n[h];
        for (let f = 0, d = u.length; f < d; f++) c.push(u[f].clone(i));
        this.morphAttributes[h] = c;
      }
      this.morphTargetsRelative = e.morphTargetsRelative;
      let s = e.groups;
      for (let h = 0, c = s.length; h < c; h++) {
        let u = s[h];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      let o = e.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      let l = e.boundingSphere;
      return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  },
  vp = new Qt(),
  Gn = new cu(),
  g0 = new Ls(),
  _p = new L(),
  v0 = new L(),
  _0 = new L(),
  x0 = new L(),
  bu = new L(),
  y0 = new L(),
  xp = new L(),
  M0 = new L(),
  It = class extends Qi {
    constructor(t = new ci(), e = new ai()) {
      super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
    }
    copy(t, e) {
      return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes,
        e = Object.keys(t);
      if (e.length > 0) {
        let i = t[e[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = i.length; r < a; r++) {
            let n = i[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = r;
          }
        }
      }
    }
    getVertexPosition(t, e) {
      let i = this.geometry,
        r = i.attributes.position,
        a = i.morphAttributes.position,
        n = i.morphTargetsRelative;
      e.fromBufferAttribute(r, t);
      let s = this.morphTargetInfluences;
      if (a && s) {
        y0.set(0, 0, 0);
        for (let o = 0, l = a.length; o < l; o++) {
          let h = s[o],
            c = a[o];
          h !== 0 && (bu.fromBufferAttribute(c, t), n ? y0.addScaledVector(bu, h) : y0.addScaledVector(bu.sub(e), h));
        }
        e.add(y0);
      }
      return e;
    }
    raycast(t, e) {
      let i = this.geometry,
        r = this.material,
        a = this.matrixWorld;
      r !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), g0.copy(i.boundingSphere), g0.applyMatrix4(a), Gn.copy(t.ray).recast(t.near), !(g0.containsPoint(Gn.origin) === !1 && (Gn.intersectSphere(g0, _p) === null || Gn.origin.distanceToSquared(_p) > (t.far - t.near) ** 2)) && (vp.copy(a).invert(), Gn.copy(t.ray).applyMatrix4(vp), !(i.boundingBox !== null && Gn.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(t, e, Gn)));
    }
    _computeIntersections(t, e, i) {
      let r,
        a = this.geometry,
        n = this.material,
        s = a.index,
        o = a.attributes.position,
        l = a.attributes.uv,
        h = a.attributes.uv1,
        c = a.attributes.normal,
        u = a.groups,
        f = a.drawRange;
      if (s !== null) {
        if (Array.isArray(n)) for (let d = 0, _ = u.length; d < _; d++) {
          let p = u[d],
            v = n[p.materialIndex],
            m = Math.max(p.start, f.start),
            g = Math.min(s.count, Math.min(p.start + p.count, f.start + f.count));
          for (let x = m, y = g; x < y; x += 3) {
            let M = s.getX(x),
              b = s.getX(x + 1),
              S = s.getX(x + 2);
            r = b0(this, v, t, i, l, h, c, M, b, S), r && (r.faceIndex = Math.floor(x / 3), r.face.materialIndex = p.materialIndex, e.push(r));
          }
        } else {
          let d = Math.max(0, f.start),
            _ = Math.min(s.count, f.start + f.count);
          for (let p = d, v = _; p < v; p += 3) {
            let m = s.getX(p),
              g = s.getX(p + 1),
              x = s.getX(p + 2);
            r = b0(this, n, t, i, l, h, c, m, g, x), r && (r.faceIndex = Math.floor(p / 3), e.push(r));
          }
        }
      } else if (o !== void 0) if (Array.isArray(n)) for (let d = 0, _ = u.length; d < _; d++) {
        let p = u[d],
          v = n[p.materialIndex],
          m = Math.max(p.start, f.start),
          g = Math.min(o.count, Math.min(p.start + p.count, f.start + f.count));
        for (let x = m, y = g; x < y; x += 3) {
          let M = x,
            b = x + 1,
            S = x + 2;
          r = b0(this, v, t, i, l, h, c, M, b, S), r && (r.faceIndex = Math.floor(x / 3), r.face.materialIndex = p.materialIndex, e.push(r));
        }
      } else {
        let d = Math.max(0, f.start),
          _ = Math.min(o.count, f.start + f.count);
        for (let p = d, v = _; p < v; p += 3) {
          let m = p,
            g = p + 1,
            x = p + 2;
          r = b0(this, n, t, i, l, h, c, m, g, x), r && (r.faceIndex = Math.floor(p / 3), e.push(r));
        }
      }
    }
  };
function v_(t, e, i, r, a, n, s, o) {
  let l;
  if (e.side === hr ? l = r.intersectTriangle(s, n, a, !0, o) : l = r.intersectTriangle(a, n, s, e.side === un, o), l === null) return null;
  M0.copy(o), M0.applyMatrix4(t.matrixWorld);
  let h = i.ray.origin.distanceTo(M0);
  return h < i.near || h > i.far ? null : {
    distance: h,
    point: M0.clone(),
    object: t
  };
}
function b0(t, e, i, r, a, n, s, o, l, h) {
  t.getVertexPosition(o, v0), t.getVertexPosition(l, _0), t.getVertexPosition(h, x0);
  let c = v_(t, e, i, r, v0, _0, x0, xp);
  if (c) {
    let u = new L();
    ks.getBarycoord(xp, v0, _0, x0, u), a && (c.uv = ks.getInterpolatedAttribute(a, o, l, h, u, new ae())), n && (c.uv1 = ks.getInterpolatedAttribute(n, o, l, h, u, new ae())), s && (c.normal = ks.getInterpolatedAttribute(s, o, l, h, u, new L()), c.normal.dot(r.direction) > 0 && c.normal.multiplyScalar(-1));
    let f = {
      a: o,
      b: l,
      c: h,
      normal: new L(),
      materialIndex: 0
    };
    ks.getNormal(v0, _0, x0, f.normal), c.face = f, c.barycoord = u;
  }
  return c;
}
var Pi = class w2 extends ci {
  constructor(e = 1, i = 1, r = 1, a = 1, n = 1, s = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: i,
      depth: r,
      widthSegments: a,
      heightSegments: n,
      depthSegments: s
    };
    let o = this;
    a = Math.floor(a), n = Math.floor(n), s = Math.floor(s);
    let l = [],
      h = [],
      c = [],
      u = [],
      f = 0,
      d = 0;
    _("z", "y", "x", -1, -1, r, i, e, s, n, 0), _("z", "y", "x", 1, -1, r, i, -e, s, n, 1), _("x", "z", "y", 1, 1, e, r, i, a, s, 2), _("x", "z", "y", 1, -1, e, r, -i, a, s, 3), _("x", "y", "z", 1, -1, e, i, r, a, n, 4), _("x", "y", "z", -1, -1, e, i, -r, a, n, 5), this.setIndex(l), this.setAttribute("position", new ht(h, 3)), this.setAttribute("normal", new ht(c, 3)), this.setAttribute("uv", new ht(u, 2));
    function _(p, v, m, g, x, y, M, b, S, T, w) {
      let E = y / S,
        A = M / T,
        D = y / 2,
        N = M / 2,
        z = b / 2,
        G = S + 1,
        V = T + 1,
        k = 0,
        H = 0,
        $ = new L();
      for (let K = 0; K < V; K++) {
        let Te = K * A - N;
        for (let ze = 0; ze < G; ze++) {
          let Ie = ze * E - D;
          $[p] = Ie * g, $[v] = Te * x, $[m] = z, h.push($.x, $.y, $.z), $[p] = 0, $[v] = 0, $[m] = b > 0 ? 1 : -1, c.push($.x, $.y, $.z), u.push(ze / S), u.push(1 - K / T), k += 1;
        }
      }
      for (let K = 0; K < T; K++) for (let Te = 0; Te < S; Te++) {
        let ze = f + Te + G * K,
          Ie = f + Te + G * (K + 1),
          Oe = f + (Te + 1) + G * (K + 1),
          Z = f + (Te + 1) + G * K;
        l.push(ze, Ie, Z), l.push(Ie, Oe, Z), H += 6;
      }
      o.addGroup(d, H, w), d += H, f += k;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new w2(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
function Fs(t) {
  let e = {};
  for (let i in t) {
    e[i] = {};
    for (let r in t[i]) {
      let a = t[i][r];
      a && (a.isColor || a.isMatrix3 || a.isMatrix4 || a.isVector2 || a.isVector3 || a.isVector4 || a.isTexture || a.isQuaternion) ? a.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[i][r] = null) : e[i][r] = a.clone() : Array.isArray(a) ? e[i][r] = a.slice() : e[i][r] = a;
    }
  }
  return e;
}
function cr(t) {
  let e = {};
  for (let i = 0; i < t.length; i++) {
    let r = Fs(t[i]);
    for (let a in r) e[a] = r[a];
  }
  return e;
}
function __(t) {
  let e = [];
  for (let i = 0; i < t.length; i++) e.push(t[i].clone());
  return e;
}
function yp(t) {
  let e = t.getRenderTarget();
  return e === null ? t.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : zt.workingColorSpace;
}
var x_ = {
    clone: Fs,
    merge: cr
  },
  y_ = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  M_ = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
  ya = class extends Hn {
    constructor(t) {
      super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = y_, this.fragmentShader = M_, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
        clipCullDistance: !1,
        multiDraw: !1
      }, this.defaultAttributeValues = {
        color: [1, 1, 1],
        uv: [0, 0],
        uv1: [0, 0]
      }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Fs(t.uniforms), this.uniformsGroups = __(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      e.glslVersion = this.glslVersion, e.uniforms = {};
      for (let r in this.uniforms) {
        let a = this.uniforms[r].value;
        a && a.isTexture ? e.uniforms[r] = {
          type: "t",
          value: a.toJSON(t).uuid
        } : a && a.isColor ? e.uniforms[r] = {
          type: "c",
          value: a.getHex()
        } : a && a.isVector2 ? e.uniforms[r] = {
          type: "v2",
          value: a.toArray()
        } : a && a.isVector3 ? e.uniforms[r] = {
          type: "v3",
          value: a.toArray()
        } : a && a.isVector4 ? e.uniforms[r] = {
          type: "v4",
          value: a.toArray()
        } : a && a.isMatrix3 ? e.uniforms[r] = {
          type: "m3",
          value: a.toArray()
        } : a && a.isMatrix4 ? e.uniforms[r] = {
          type: "m4",
          value: a.toArray()
        } : e.uniforms[r] = {
          value: a
        };
      }
      Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
      let i = {};
      for (let r in this.extensions) this.extensions[r] === !0 && (i[r] = !0);
      return Object.keys(i).length > 0 && (e.extensions = i), e;
    }
  },
  Mp = class extends Qi {
    constructor() {
      super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Qt(), this.projectionMatrix = new Qt(), this.projectionMatrixInverse = new Qt(), this.coordinateSystem = _a, this._reversedDepth = !1;
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(t, e) {
      return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
    }
    getWorldDirection(t) {
      return super.getWorldDirection(t).negate();
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(t, e) {
      super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Mn = new L(),
  bp = new ae(),
  wp = new ae(),
  Rr = class extends Mp {
    constructor(t = 50, e = 1, i = 0.1, r = 2e3) {
      super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = i, this.far = r, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(t, e) {
      return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
    }
    setFocalLength(t) {
      let e = 0.5 * this.getFilmHeight() / t;
      this.fov = zo * 2 * Math.atan(e), this.updateProjectionMatrix();
    }
    getFocalLength() {
      let t = Math.tan(Uo * 0.5 * this.fov);
      return 0.5 * this.getFilmHeight() / t;
    }
    getEffectiveFOV() {
      return zo * 2 * Math.atan(Math.tan(Uo * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t, e, i) {
      Mn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Mn.x, Mn.y).multiplyScalar(-t / Mn.z), Mn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(Mn.x, Mn.y).multiplyScalar(-t / Mn.z);
    }
    getViewSize(t, e) {
      return this.getViewBounds(t, bp, wp), e.subVectors(wp, bp);
    }
    setViewOffset(t, e, i, r, a, n) {
      this.aspect = t / e, this.view === null && (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = r, this.view.width = a, this.view.height = n, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let t = this.near,
        e = t * Math.tan(Uo * 0.5 * this.fov) / this.zoom,
        i = 2 * e,
        r = this.aspect * i,
        a = -0.5 * r,
        n = this.view;
      if (this.view !== null && this.view.enabled) {
        let o = n.fullWidth,
          l = n.fullHeight;
        a += n.offsetX * r / o, e -= n.offsetY * i / l, r *= n.width / o, i *= n.height / l;
      }
      let s = this.filmOffset;
      s !== 0 && (a += t * s / this.getFilmWidth()), this.projectionMatrix.makePerspective(a, a + r, e, e - i, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
    }
  },
  Bs = -90,
  Vs = 1,
  b_ = class extends Qi {
    constructor(t, e, i) {
      super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      let r = new Rr(Bs, Vs, t, e);
      r.layers = this.layers, this.add(r);
      let a = new Rr(Bs, Vs, t, e);
      a.layers = this.layers, this.add(a);
      let n = new Rr(Bs, Vs, t, e);
      n.layers = this.layers, this.add(n);
      let s = new Rr(Bs, Vs, t, e);
      s.layers = this.layers, this.add(s);
      let o = new Rr(Bs, Vs, t, e);
      o.layers = this.layers, this.add(o);
      let l = new Rr(Bs, Vs, t, e);
      l.layers = this.layers, this.add(l);
    }
    updateCoordinateSystem() {
      let t = this.coordinateSystem,
        e = this.children.concat(),
        [i, r, a, n, s, o] = e;
      for (let l of e) this.remove(l);
      if (t === _a) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), a.up.set(0, 0, -1), a.lookAt(0, 1, 0), n.up.set(0, 0, 1), n.lookAt(0, -1, 0), s.up.set(0, 1, 0), s.lookAt(0, 0, 1), o.up.set(0, 1, 0), o.lookAt(0, 0, -1);else if (t === n0) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), a.up.set(0, 0, 1), a.lookAt(0, 1, 0), n.up.set(0, 0, -1), n.lookAt(0, -1, 0), s.up.set(0, -1, 0), s.lookAt(0, 0, 1), o.up.set(0, -1, 0), o.lookAt(0, 0, -1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
      for (let l of e) this.add(l), l.updateMatrixWorld();
    }
    update(t, e) {
      this.parent === null && this.updateMatrixWorld();
      let {
        renderTarget: i,
        activeMipmapLevel: r
      } = this;
      this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
      let [a, n, s, o, l, h] = this.children,
        c = t.getRenderTarget(),
        u = t.getActiveCubeFace(),
        f = t.getActiveMipmapLevel(),
        d = t.xr.enabled;
      t.xr.enabled = !1;
      let _ = i.texture.generateMipmaps;
      i.texture.generateMipmaps = !1, t.setRenderTarget(i, 0, r), t.render(e, a), t.setRenderTarget(i, 1, r), t.render(e, n), t.setRenderTarget(i, 2, r), t.render(e, s), t.setRenderTarget(i, 3, r), t.render(e, o), t.setRenderTarget(i, 4, r), t.render(e, l), i.texture.generateMipmaps = _, t.setRenderTarget(i, 5, r), t.render(e, h), t.setRenderTarget(c, u, f), t.xr.enabled = d, i.texture.needsPMREMUpdate = !0;
    }
  },
  Sp = class extends vr {
    constructor(t = [], e = Ms, i, r, a, n, s, o, l, h) {
      super(t, e, i, r, a, n, s, o, l, h), this.isCubeTexture = !0, this.flipY = !1;
    }
    get images() {
      return this.image;
    }
    set images(t) {
      this.image = t;
    }
  },
  w_ = class extends On {
    constructor(t = 1, e = {}) {
      super(t, t, e), this.isWebGLCubeRenderTarget = !0;
      let i = {
          width: t,
          height: t,
          depth: 1
        },
        r = [i, i, i, i, i, i];
      this.texture = new Sp(r), this._setTextureOptions(e), this.texture.isRenderTargetTexture = !0;
    }
    fromEquirectangularTexture(t, e) {
      this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
      let i = {
          uniforms: {
            tEquirect: {
              value: null
            }
          },
          vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
          fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
        },
        r = new Pi(5, 5, 5),
        a = new ya({
          name: "CubemapFromEquirect",
          uniforms: Fs(i.uniforms),
          vertexShader: i.vertexShader,
          fragmentShader: i.fragmentShader,
          side: hr,
          blending: dn
        });
      a.uniforms.tEquirect.value = e;
      let n = new It(r, a),
        s = e.minFilter;
      return e.minFilter === fn && (e.minFilter = zr), new b_(1, 10, this).update(t, n), e.minFilter = s, n.geometry.dispose(), n.material.dispose(), this;
    }
    clear(t, e = !0, i = !0, r = !0) {
      let a = t.getRenderTarget();
      for (let n = 0; n < 6; n++) t.setRenderTarget(this, n), t.clear(e, i, r);
      t.setRenderTarget(a);
    }
  },
  Mt = class extends Qi {
    constructor() {
      super(), this.isGroup = !0, this.type = "Group";
    }
  },
  S_ = {
    type: "move"
  },
  wu = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return this._hand === null && (this._hand = new Mt(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
        pinching: !1
      }), this._hand;
    }
    getTargetRaySpace() {
      return this._targetRay === null && (this._targetRay = new Mt(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new L(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new L()), this._targetRay;
    }
    getGripSpace() {
      return this._grip === null && (this._grip = new Mt(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new L(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new L()), this._grip;
    }
    dispatchEvent(t) {
      return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
    }
    connect(t) {
      if (t && t.hand) {
        let e = this._hand;
        if (e) for (let i of t.hand.values()) this._getHandJoint(e, i);
      }
      return this.dispatchEvent({
        type: "connected",
        data: t
      }), this;
    }
    disconnect(t) {
      return this.dispatchEvent({
        type: "disconnected",
        data: t
      }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
    }
    update(t, e, i) {
      let r = null,
        a = null,
        n = null,
        s = this._targetRay,
        o = this._grip,
        l = this._hand;
      if (t && e.session.visibilityState !== "visible-blurred") {
        if (l && t.hand) {
          n = !0;
          for (let _ of t.hand.values()) {
            let p = e.getJointPose(_, i),
              v = this._getHandJoint(l, _);
            p !== null && (v.matrix.fromArray(p.transform.matrix), v.matrix.decompose(v.position, v.rotation, v.scale), v.matrixWorldNeedsUpdate = !0, v.jointRadius = p.radius), v.visible = p !== null;
          }
          let h = l.joints["index-finger-tip"],
            c = l.joints["thumb-tip"],
            u = h.position.distanceTo(c.position),
            f = 0.02,
            d = 0.005;
          l.inputState.pinching && u > f + d ? (l.inputState.pinching = !1, this.dispatchEvent({
            type: "pinchend",
            handedness: t.handedness,
            target: this
          })) : !l.inputState.pinching && u <= f - d && (l.inputState.pinching = !0, this.dispatchEvent({
            type: "pinchstart",
            handedness: t.handedness,
            target: this
          }));
        } else o !== null && t.gripSpace && (a = e.getPose(t.gripSpace, i), a !== null && (o.matrix.fromArray(a.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, a.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(a.linearVelocity)) : o.hasLinearVelocity = !1, a.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(a.angularVelocity)) : o.hasAngularVelocity = !1));
        s !== null && (r = e.getPose(t.targetRaySpace, i), r === null && a !== null && (r = a), r !== null && (s.matrix.fromArray(r.transform.matrix), s.matrix.decompose(s.position, s.rotation, s.scale), s.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(r.linearVelocity)) : s.hasLinearVelocity = !1, r.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(r.angularVelocity)) : s.hasAngularVelocity = !1, this.dispatchEvent(S_)));
      }
      return s !== null && (s.visible = r !== null), o !== null && (o.visible = a !== null), l !== null && (l.visible = n !== null), this;
    }
    _getHandJoint(t, e) {
      if (t.joints[e.jointName] === void 0) {
        let i = new Mt();
        i.matrixAutoUpdate = !1, i.visible = !1, t.joints[e.jointName] = i, t.add(i);
      }
      return t.joints[e.jointName];
    }
  },
  E_ = class S2 {
    constructor(e, i = 1, r = 1e3) {
      this.isFog = !0, this.name = "", this.color = new ie(e), this.near = i, this.far = r;
    }
    clone() {
      return new S2(this.color, this.near, this.far);
    }
    toJSON() {
      return {
        type: "Fog",
        name: this.name,
        color: this.color.getHex(),
        near: this.near,
        far: this.far
      };
    }
  },
  T_ = class extends Qi {
    constructor() {
      super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Ba(), this.environmentIntensity = 1, this.environmentRotation = new Ba(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }));
    }
    copy(t, e) {
      return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
    }
  },
  A_ = class {
    constructor(t, e) {
      this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = Kc, this.updateRanges = [], this.version = 0, this.uuid = xa();
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setUsage(t) {
      return this.usage = t, this;
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
    }
    copyAt(t, e, i) {
      t *= this.stride, i *= e.stride;
      for (let r = 0, a = this.stride; r < a; r++) this.array[t + r] = e.array[i + r];
      return this;
    }
    set(t, e = 0) {
      return this.array.set(t, e), this;
    }
    clone(t) {
      t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = xa()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),
        i = new this.constructor(e, this.stride);
      return i.setUsage(this.usage), i;
    }
    onUpload(t) {
      return this.onUploadCallback = t, this;
    }
    toJSON(t) {
      return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = xa()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride
      };
    }
  },
  ur = new L(),
  Ep = class E2 {
    constructor(e, i, r, a = !1) {
      this.isInterleavedBufferAttribute = !0, this.name = "", this.data = e, this.itemSize = i, this.offset = r, this.normalized = a;
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(e) {
      this.data.needsUpdate = e;
    }
    applyMatrix4(e) {
      for (let i = 0, r = this.data.count; i < r; i++) ur.fromBufferAttribute(this, i), ur.applyMatrix4(e), this.setXYZ(i, ur.x, ur.y, ur.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let i = 0, r = this.count; i < r; i++) ur.fromBufferAttribute(this, i), ur.applyNormalMatrix(e), this.setXYZ(i, ur.x, ur.y, ur.z);
      return this;
    }
    transformDirection(e) {
      for (let i = 0, r = this.count; i < r; i++) ur.fromBufferAttribute(this, i), ur.transformDirection(e), this.setXYZ(i, ur.x, ur.y, ur.z);
      return this;
    }
    getComponent(e, i) {
      let r = this.array[e * this.data.stride + this.offset + i];
      return this.normalized && (r = $r(r, this.array)), r;
    }
    setComponent(e, i, r) {
      return this.normalized && (r = Bt(r, this.array)), this.data.array[e * this.data.stride + this.offset + i] = r, this;
    }
    setX(e, i) {
      return this.normalized && (i = Bt(i, this.array)), this.data.array[e * this.data.stride + this.offset] = i, this;
    }
    setY(e, i) {
      return this.normalized && (i = Bt(i, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = i, this;
    }
    setZ(e, i) {
      return this.normalized && (i = Bt(i, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = i, this;
    }
    setW(e, i) {
      return this.normalized && (i = Bt(i, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = i, this;
    }
    getX(e) {
      let i = this.data.array[e * this.data.stride + this.offset];
      return this.normalized && (i = $r(i, this.array)), i;
    }
    getY(e) {
      let i = this.data.array[e * this.data.stride + this.offset + 1];
      return this.normalized && (i = $r(i, this.array)), i;
    }
    getZ(e) {
      let i = this.data.array[e * this.data.stride + this.offset + 2];
      return this.normalized && (i = $r(i, this.array)), i;
    }
    getW(e) {
      let i = this.data.array[e * this.data.stride + this.offset + 3];
      return this.normalized && (i = $r(i, this.array)), i;
    }
    setXY(e, i, r) {
      return e = e * this.data.stride + this.offset, this.normalized && (i = Bt(i, this.array), r = Bt(r, this.array)), this.data.array[e + 0] = i, this.data.array[e + 1] = r, this;
    }
    setXYZ(e, i, r, a) {
      return e = e * this.data.stride + this.offset, this.normalized && (i = Bt(i, this.array), r = Bt(r, this.array), a = Bt(a, this.array)), this.data.array[e + 0] = i, this.data.array[e + 1] = r, this.data.array[e + 2] = a, this;
    }
    setXYZW(e, i, r, a, n) {
      return e = e * this.data.stride + this.offset, this.normalized && (i = Bt(i, this.array), r = Bt(r, this.array), a = Bt(a, this.array), n = Bt(n, this.array)), this.data.array[e + 0] = i, this.data.array[e + 1] = r, this.data.array[e + 2] = a, this.data.array[e + 3] = n, this;
    }
    clone(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        let i = [];
        for (let r = 0; r < this.count; r++) {
          let a = r * this.data.stride + this.offset;
          for (let n = 0; n < this.itemSize; n++) i.push(this.data.array[a + n]);
        }
        return new ei(new this.array.constructor(i), this.itemSize, this.normalized);
      } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new E2(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
    }
    toJSON(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        let i = [];
        for (let r = 0; r < this.count; r++) {
          let a = r * this.data.stride + this.offset;
          for (let n = 0; n < this.itemSize; n++) i.push(this.data.array[a + n]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: i,
          normalized: this.normalized
        };
      } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
    }
  },
  Su = class extends Hn {
    constructor(t) {
      super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new ie(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
    }
  },
  Hs,
  Go = new L(),
  Gs = new L(),
  Ws = new L(),
  Xs = new ae(),
  Wo = new ae(),
  Tp = new Qt(),
  w0 = new L(),
  Xo = new L(),
  S0 = new L(),
  Ap = new ae(),
  Eu = new ae(),
  Rp = new ae(),
  Cp = class extends Qi {
    constructor(t = new Su()) {
      if (super(), this.isSprite = !0, this.type = "Sprite", Hs === void 0) {
        Hs = new ci();
        let e = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]),
          i = new A_(e, 5);
        Hs.setIndex([0, 1, 2, 0, 2, 3]), Hs.setAttribute("position", new Ep(i, 3, 0, !1)), Hs.setAttribute("uv", new Ep(i, 2, 3, !1));
      }
      this.geometry = Hs, this.material = t, this.center = new ae(0.5, 0.5), this.count = 1;
    }
    raycast(t, e) {
      t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Gs.setFromMatrixScale(this.matrixWorld), Tp.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Ws.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Gs.multiplyScalar(-Ws.z);
      let i = this.material.rotation,
        r,
        a;
      i !== 0 && (a = Math.cos(i), r = Math.sin(i));
      let n = this.center;
      E0(w0.set(-0.5, -0.5, 0), Ws, n, Gs, r, a), E0(Xo.set(0.5, -0.5, 0), Ws, n, Gs, r, a), E0(S0.set(0.5, 0.5, 0), Ws, n, Gs, r, a), Ap.set(0, 0), Eu.set(1, 0), Rp.set(1, 1);
      let s = t.ray.intersectTriangle(w0, Xo, S0, !1, Go);
      if (s === null && (E0(Xo.set(-0.5, 0.5, 0), Ws, n, Gs, r, a), Eu.set(0, 1), s = t.ray.intersectTriangle(w0, S0, Xo, !1, Go), s === null)) return;
      let o = t.ray.origin.distanceTo(Go);
      o < t.near || o > t.far || e.push({
        distance: o,
        point: Go.clone(),
        uv: ks.getInterpolation(Go, w0, Xo, S0, Ap, Eu, Rp, new ae()),
        face: null,
        object: this
      });
    }
    copy(t, e) {
      return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
    }
  };
function E0(t, e, i, r, a, n) {
  Xs.subVectors(t, i).addScalar(0.5).multiply(r), a !== void 0 ? (Wo.x = n * Xs.x - a * Xs.y, Wo.y = a * Xs.x + n * Xs.y) : Wo.copy(Xs), t.copy(e), t.x += Wo.x, t.y += Wo.y, t.applyMatrix4(Tp);
}
var Ip = class extends vr {
    constructor(t = null, e = 1, i = 1, r, a, n, s, o, l = Er, h = Er, c, u) {
      super(null, n, s, o, l, h, r, a, c, u), this.isDataTexture = !0, this.image = {
        data: t,
        width: e,
        height: i
      }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
    }
  },
  Lp = class extends ei {
    constructor(t, e, i, r = 1) {
      super(t, e, i), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = r;
    }
    copy(t) {
      return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
    }
  },
  qs = new Qt(),
  Pp = new Qt(),
  T0 = [],
  Dp = new Fn(),
  R_ = new Qt(),
  qo = new It(),
  Yo = new Ls(),
  Ys = class extends It {
    constructor(t, e, i) {
      super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Lp(new Float32Array(i * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = i, this.boundingBox = null, this.boundingSphere = null;
      for (let r = 0; r < i; r++) this.setMatrixAt(r, R_);
    }
    computeBoundingBox() {
      let t = this.geometry,
        e = this.count;
      this.boundingBox === null && (this.boundingBox = new Fn()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
      for (let i = 0; i < e; i++) this.getMatrixAt(i, qs), Dp.copy(t.boundingBox).applyMatrix4(qs), this.boundingBox.union(Dp);
    }
    computeBoundingSphere() {
      let t = this.geometry,
        e = this.count;
      this.boundingSphere === null && (this.boundingSphere = new Ls()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
      for (let i = 0; i < e; i++) this.getMatrixAt(i, qs), Yo.copy(t.boundingSphere).applyMatrix4(qs), this.boundingSphere.union(Yo);
    }
    copy(t, e) {
      return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
    }
    getColorAt(t, e) {
      e.fromArray(this.instanceColor.array, t * 3);
    }
    getMatrixAt(t, e) {
      e.fromArray(this.instanceMatrix.array, t * 16);
    }
    getMorphAt(t, e) {
      let i = e.morphTargetInfluences,
        r = this.morphTexture.source.data.data,
        a = i.length + 1,
        n = t * a + 1;
      for (let s = 0; s < i.length; s++) i[s] = r[n + s];
    }
    raycast(t, e) {
      let i = this.matrixWorld,
        r = this.count;
      if (qo.geometry = this.geometry, qo.material = this.material, qo.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Yo.copy(this.boundingSphere), Yo.applyMatrix4(i), t.ray.intersectsSphere(Yo) !== !1)) for (let a = 0; a < r; a++) {
        this.getMatrixAt(a, qs), Pp.multiplyMatrices(i, qs), qo.matrixWorld = Pp, qo.raycast(t, T0);
        for (let n = 0, s = T0.length; n < s; n++) {
          let o = T0[n];
          o.instanceId = a, o.object = this, e.push(o);
        }
        T0.length = 0;
      }
    }
    setColorAt(t, e) {
      this.instanceColor === null && (this.instanceColor = new Lp(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
    }
    setMatrixAt(t, e) {
      e.toArray(this.instanceMatrix.array, t * 16);
    }
    setMorphAt(t, e) {
      let i = e.morphTargetInfluences,
        r = i.length + 1;
      this.morphTexture === null && (this.morphTexture = new Ip(new Float32Array(r * this.count), r, this.count, vc, va));
      let a = this.morphTexture.source.data.data,
        n = 0;
      for (let l = 0; l < i.length; l++) n += i[l];
      let s = this.geometry.morphTargetsRelative ? 1 : 1 - n,
        o = r * t;
      a[o] = s, a.set(i, o + 1);
    }
    updateMorphTargets() {}
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
    }
  },
  Tu = new L(),
  C_ = new L(),
  I_ = new yt(),
  bn = class {
    constructor(t = new L(1, 0, 0), e = 0) {
      this.isPlane = !0, this.normal = t, this.constant = e;
    }
    set(t, e) {
      return this.normal.copy(t), this.constant = e, this;
    }
    setComponents(t, e, i, r) {
      return this.normal.set(t, e, i), this.constant = r, this;
    }
    setFromNormalAndCoplanarPoint(t, e) {
      return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
    }
    setFromCoplanarPoints(t, e, i) {
      let r = Tu.subVectors(i, e).cross(C_.subVectors(t, e)).normalize();
      return this.setFromNormalAndCoplanarPoint(r, t), this;
    }
    copy(t) {
      return this.normal.copy(t.normal), this.constant = t.constant, this;
    }
    normalize() {
      let t = 1 / this.normal.length();
      return this.normal.multiplyScalar(t), this.constant *= t, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(t) {
      return this.normal.dot(t) + this.constant;
    }
    distanceToSphere(t) {
      return this.distanceToPoint(t.center) - t.radius;
    }
    projectPoint(t, e) {
      return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
    }
    intersectLine(t, e) {
      let i = t.delta(Tu),
        r = this.normal.dot(i);
      if (r === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
      let a = -(t.start.dot(this.normal) + this.constant) / r;
      return a < 0 || a > 1 ? null : e.copy(t.start).addScaledVector(i, a);
    }
    intersectsLine(t) {
      let e = this.distanceToPoint(t.start),
        i = this.distanceToPoint(t.end);
      return e < 0 && i > 0 || i < 0 && e > 0;
    }
    intersectsBox(t) {
      return t.intersectsPlane(this);
    }
    intersectsSphere(t) {
      return t.intersectsPlane(this);
    }
    coplanarPoint(t) {
      return t.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t, e) {
      let i = e || I_.getNormalMatrix(t),
        r = this.coplanarPoint(Tu).applyMatrix4(t),
        a = this.normal.applyMatrix3(i).normalize();
      return this.constant = -r.dot(a), this;
    }
    translate(t) {
      return this.constant -= t.dot(this.normal), this;
    }
    equals(t) {
      return t.normal.equals(this.normal) && t.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Wn = new Ls(),
  L_ = new ae(0.5, 0.5),
  A0 = new L(),
  Au = class {
    constructor(t = new bn(), e = new bn(), i = new bn(), r = new bn(), a = new bn(), n = new bn()) {
      this.planes = [t, e, i, r, a, n];
    }
    set(t, e, i, r, a, n) {
      let s = this.planes;
      return s[0].copy(t), s[1].copy(e), s[2].copy(i), s[3].copy(r), s[4].copy(a), s[5].copy(n), this;
    }
    copy(t) {
      let e = this.planes;
      for (let i = 0; i < 6; i++) e[i].copy(t.planes[i]);
      return this;
    }
    setFromProjectionMatrix(t, e = _a, i = !1) {
      let r = this.planes,
        a = t.elements,
        n = a[0],
        s = a[1],
        o = a[2],
        l = a[3],
        h = a[4],
        c = a[5],
        u = a[6],
        f = a[7],
        d = a[8],
        _ = a[9],
        p = a[10],
        v = a[11],
        m = a[12],
        g = a[13],
        x = a[14],
        y = a[15];
      if (r[0].setComponents(l - n, f - h, v - d, y - m).normalize(), r[1].setComponents(l + n, f + h, v + d, y + m).normalize(), r[2].setComponents(l + s, f + c, v + _, y + g).normalize(), r[3].setComponents(l - s, f - c, v - _, y - g).normalize(), i) r[4].setComponents(o, u, p, x).normalize(), r[5].setComponents(l - o, f - u, v - p, y - x).normalize();else if (r[4].setComponents(l - o, f - u, v - p, y - x).normalize(), e === _a) r[5].setComponents(l + o, f + u, v + p, y + x).normalize();else if (e === n0) r[5].setComponents(o, u, p, x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
      return this;
    }
    intersectsObject(t) {
      if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else {
        let e = t.geometry;
        e.boundingSphere === null && e.computeBoundingSphere(), Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
      }
      return this.intersectsSphere(Wn);
    }
    intersectsSprite(t) {
      Wn.center.set(0, 0, 0);
      let e = L_.distanceTo(t.center);
      return Wn.radius = 0.7071067811865476 + e, Wn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Wn);
    }
    intersectsSphere(t) {
      let e = this.planes,
        i = t.center,
        r = -t.radius;
      for (let a = 0; a < 6; a++) if (e[a].distanceToPoint(i) < r) return !1;
      return !0;
    }
    intersectsBox(t) {
      let e = this.planes;
      for (let i = 0; i < 6; i++) {
        let r = e[i];
        if (A0.x = r.normal.x > 0 ? t.max.x : t.min.x, A0.y = r.normal.y > 0 ? t.max.y : t.min.y, A0.z = r.normal.z > 0 ? t.max.z : t.min.z, r.distanceToPoint(A0) < 0) return !1;
      }
      return !0;
    }
    containsPoint(t) {
      let e = this.planes;
      for (let i = 0; i < 6; i++) if (e[i].distanceToPoint(t) < 0) return !1;
      return !0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  P_ = class extends Hn {
    constructor(t) {
      super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new ie(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
    }
  },
  Np = new Qt(),
  Ru = new cu(),
  R0 = new Ls(),
  C0 = new L(),
  Up = class extends Qi {
    constructor(t = new ci(), e = new P_()) {
      super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
    }
    copy(t, e) {
      return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
    }
    raycast(t, e) {
      let i = this.geometry,
        r = this.matrixWorld,
        a = t.params.Points.threshold,
        n = i.drawRange;
      if (i.boundingSphere === null && i.computeBoundingSphere(), R0.copy(i.boundingSphere), R0.applyMatrix4(r), R0.radius += a, t.ray.intersectsSphere(R0) === !1) return;
      Np.copy(r).invert(), Ru.copy(t.ray).applyMatrix4(Np);
      let s = a / ((this.scale.x + this.scale.y + this.scale.z) / 3),
        o = s * s,
        l = i.index,
        h = i.attributes.position;
      if (l !== null) {
        let c = Math.max(0, n.start),
          u = Math.min(l.count, n.start + n.count);
        for (let f = c, d = u; f < d; f++) {
          let _ = l.getX(f);
          C0.fromBufferAttribute(h, _), zp(C0, _, o, r, t, e, this);
        }
      } else {
        let c = Math.max(0, n.start),
          u = Math.min(h.count, n.start + n.count);
        for (let f = c, d = u; f < d; f++) C0.fromBufferAttribute(h, f), zp(C0, f, o, r, t, e, this);
      }
    }
    updateMorphTargets() {
      let t = this.geometry.morphAttributes,
        e = Object.keys(t);
      if (e.length > 0) {
        let i = t[e[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let r = 0, a = i.length; r < a; r++) {
            let n = i[r].name || String(r);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = r;
          }
        }
      }
    }
  };
function zp(t, e, i, r, a, n, s) {
  let o = Ru.distanceSqToPoint(t);
  if (o < i) {
    let l = new L();
    Ru.closestPointToPoint(t, l), l.applyMatrix4(r);
    let h = a.ray.origin.distanceTo(l);
    if (h < a.near || h > a.far) return;
    n.push({
      distance: h,
      distanceToRay: Math.sqrt(o),
      point: l,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s
    });
  }
}
var js = class extends vr {
    constructor(t, e, i, r, a, n, s, o, l) {
      super(t, e, i, r, a, n, s, o, l), this.isCanvasTexture = !0, this.needsUpdate = !0;
    }
  },
  kp = class extends vr {
    constructor(t, e, i = kn, r, a, n, s = Er, o = Er, l, h = Do, c = 1) {
      if (h !== Do && h !== No) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      let u = {
        width: t,
        height: e,
        depth: c
      };
      super(u, r, a, n, s, o, h, i, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
    }
    copy(t) {
      return super.copy(t), this.source = new iu(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
    }
  },
  Op = class extends vr {
    constructor(t = null) {
      super(), this.sourceTexture = t, this.isExternalTexture = !0;
    }
    copy(t) {
      return super.copy(t), this.sourceTexture = t.sourceTexture, this;
    }
  },
  dr = class T2 extends ci {
    constructor(e = 1, i = 1, r = 4, a = 8, n = 1) {
      super(), this.type = "CapsuleGeometry", this.parameters = {
        radius: e,
        height: i,
        capSegments: r,
        radialSegments: a,
        heightSegments: n
      }, i = Math.max(0, i), r = Math.max(1, Math.floor(r)), a = Math.max(3, Math.floor(a)), n = Math.max(1, Math.floor(n));
      let s = [],
        o = [],
        l = [],
        h = [],
        c = i / 2,
        u = Math.PI / 2 * e,
        f = i,
        d = 2 * u + f,
        _ = r * 2 + n,
        p = a + 1,
        v = new L(),
        m = new L();
      for (let g = 0; g <= _; g++) {
        let x = 0,
          y = 0,
          M = 0,
          b = 0;
        if (g <= r) {
          let w = g / r,
            E = w * Math.PI / 2;
          y = -c - e * Math.cos(E), M = e * Math.sin(E), b = -e * Math.cos(E), x = w * u;
        } else if (g <= r + n) {
          let w = (g - r) / n;
          y = -c + w * i, M = e, b = 0, x = u + w * f;
        } else {
          let w = (g - r - n) / r,
            E = w * Math.PI / 2;
          y = c + e * Math.sin(E), M = e * Math.cos(E), b = e * Math.sin(E), x = u + f + w * u;
        }
        let S = Math.max(0, Math.min(1, x / d)),
          T = 0;
        g === 0 ? T = 0.5 / a : g === _ && (T = -0.5 / a);
        for (let w = 0; w <= a; w++) {
          let E = w / a,
            A = E * Math.PI * 2,
            D = Math.sin(A),
            N = Math.cos(A);
          m.x = -M * N, m.y = y, m.z = M * D, o.push(m.x, m.y, m.z), v.set(-M * N, b, M * D), v.normalize(), l.push(v.x, v.y, v.z), h.push(E + T, S);
        }
        if (g > 0) {
          let w = (g - 1) * p;
          for (let E = 0; E < a; E++) {
            let A = w + E,
              D = w + E + 1,
              N = g * p + E,
              z = g * p + E + 1;
            s.push(A, D, N), s.push(D, z, N);
          }
        }
      }
      this.setIndex(s), this.setAttribute("position", new ht(o, 3)), this.setAttribute("normal", new ht(l, 3)), this.setAttribute("uv", new ht(h, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new T2(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments);
    }
  },
  Fp = class A2 extends ci {
    constructor(e = 1, i = 32, r = 0, a = Math.PI * 2) {
      super(), this.type = "CircleGeometry", this.parameters = {
        radius: e,
        segments: i,
        thetaStart: r,
        thetaLength: a
      }, i = Math.max(3, i);
      let n = [],
        s = [],
        o = [],
        l = [],
        h = new L(),
        c = new ae();
      s.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
      for (let u = 0, f = 3; u <= i; u++, f += 3) {
        let d = r + u / i * a;
        h.x = e * Math.cos(d), h.y = e * Math.sin(d), s.push(h.x, h.y, h.z), o.push(0, 0, 1), c.x = (s[f] / e + 1) / 2, c.y = (s[f + 1] / e + 1) / 2, l.push(c.x, c.y);
      }
      for (let u = 1; u <= i; u++) n.push(u, u + 1, 0);
      this.setIndex(n), this.setAttribute("position", new ht(s, 3)), this.setAttribute("normal", new ht(o, 3)), this.setAttribute("uv", new ht(l, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new A2(e.radius, e.segments, e.thetaStart, e.thetaLength);
    }
  },
  ge = class R2 extends ci {
    constructor(e = 1, i = 1, r = 1, a = 32, n = 1, s = !1, o = 0, l = Math.PI * 2) {
      super(), this.type = "CylinderGeometry", this.parameters = {
        radiusTop: e,
        radiusBottom: i,
        height: r,
        radialSegments: a,
        heightSegments: n,
        openEnded: s,
        thetaStart: o,
        thetaLength: l
      };
      let h = this;
      a = Math.floor(a), n = Math.floor(n);
      let c = [],
        u = [],
        f = [],
        d = [],
        _ = 0,
        p = [],
        v = r / 2,
        m = 0;
      g(), s === !1 && (e > 0 && x(!0), i > 0 && x(!1)), this.setIndex(c), this.setAttribute("position", new ht(u, 3)), this.setAttribute("normal", new ht(f, 3)), this.setAttribute("uv", new ht(d, 2));
      function g() {
        let y = new L(),
          M = new L(),
          b = 0,
          S = (i - e) / r;
        for (let T = 0; T <= n; T++) {
          let w = [],
            E = T / n,
            A = E * (i - e) + e;
          for (let D = 0; D <= a; D++) {
            let N = D / a,
              z = N * l + o,
              G = Math.sin(z),
              V = Math.cos(z);
            M.x = A * G, M.y = -E * r + v, M.z = A * V, u.push(M.x, M.y, M.z), y.set(G, S, V).normalize(), f.push(y.x, y.y, y.z), d.push(N, 1 - E), w.push(_++);
          }
          p.push(w);
        }
        for (let T = 0; T < a; T++) for (let w = 0; w < n; w++) {
          let E = p[w][T],
            A = p[w + 1][T],
            D = p[w + 1][T + 1],
            N = p[w][T + 1];
          (e > 0 || w !== 0) && (c.push(E, A, N), b += 3), (i > 0 || w !== n - 1) && (c.push(A, D, N), b += 3);
        }
        h.addGroup(m, b, 0), m += b;
      }
      function x(y) {
        let M = _,
          b = new ae(),
          S = new L(),
          T = 0,
          w = y === !0 ? e : i,
          E = y === !0 ? 1 : -1;
        for (let D = 1; D <= a; D++) u.push(0, v * E, 0), f.push(0, E, 0), d.push(0.5, 0.5), _++;
        let A = _;
        for (let D = 0; D <= a; D++) {
          let N = D / a * l + o,
            z = Math.cos(N),
            G = Math.sin(N);
          S.x = w * G, S.y = v * E, S.z = w * z, u.push(S.x, S.y, S.z), f.push(0, E, 0), b.x = z * 0.5 + 0.5, b.y = G * 0.5 * E + 0.5, d.push(b.x, b.y), _++;
        }
        for (let D = 0; D < a; D++) {
          let N = M + D,
            z = A + D;
          y === !0 ? c.push(z, z + 1, N) : c.push(z + 1, z, N), T += 3;
        }
        h.addGroup(m, T, y === !0 ? 1 : 2), m += T;
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new R2(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
    }
  },
  Gt = class C2 extends ge {
    constructor(e = 1, i = 1, r = 32, a = 1, n = !1, s = 0, o = Math.PI * 2) {
      super(0, e, i, r, a, n, s, o), this.type = "ConeGeometry", this.parameters = {
        radius: e,
        height: i,
        radialSegments: r,
        heightSegments: a,
        openEnded: n,
        thetaStart: s,
        thetaLength: o
      };
    }
    static fromJSON(e) {
      return new C2(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
    }
  },
  Bp = class I2 extends ci {
    constructor(e = [], i = [], r = 1, a = 0) {
      super(), this.type = "PolyhedronGeometry", this.parameters = {
        vertices: e,
        indices: i,
        radius: r,
        detail: a
      };
      let n = [],
        s = [];
      o(a), h(r), c(), this.setAttribute("position", new ht(n, 3)), this.setAttribute("normal", new ht(n.slice(), 3)), this.setAttribute("uv", new ht(s, 2)), a === 0 ? this.computeVertexNormals() : this.normalizeNormals();
      function o(g) {
        let x = new L(),
          y = new L(),
          M = new L();
        for (let b = 0; b < i.length; b += 3) d(i[b + 0], x), d(i[b + 1], y), d(i[b + 2], M), l(x, y, M, g);
      }
      function l(g, x, y, M) {
        let b = M + 1,
          S = [];
        for (let T = 0; T <= b; T++) {
          S[T] = [];
          let w = g.clone().lerp(y, T / b),
            E = x.clone().lerp(y, T / b),
            A = b - T;
          for (let D = 0; D <= A; D++) D === 0 && T === b ? S[T][D] = w : S[T][D] = w.clone().lerp(E, D / A);
        }
        for (let T = 0; T < b; T++) for (let w = 0; w < 2 * (b - T) - 1; w++) {
          let E = Math.floor(w / 2);
          w % 2 === 0 ? (f(S[T][E + 1]), f(S[T + 1][E]), f(S[T][E])) : (f(S[T][E + 1]), f(S[T + 1][E + 1]), f(S[T + 1][E]));
        }
      }
      function h(g) {
        let x = new L();
        for (let y = 0; y < n.length; y += 3) x.x = n[y + 0], x.y = n[y + 1], x.z = n[y + 2], x.normalize().multiplyScalar(g), n[y + 0] = x.x, n[y + 1] = x.y, n[y + 2] = x.z;
      }
      function c() {
        let g = new L();
        for (let x = 0; x < n.length; x += 3) {
          g.x = n[x + 0], g.y = n[x + 1], g.z = n[x + 2];
          let y = v(g) / 2 / Math.PI + 0.5,
            M = m(g) / Math.PI + 0.5;
          s.push(y, 1 - M);
        }
        _(), u();
      }
      function u() {
        for (let g = 0; g < s.length; g += 6) {
          let x = s[g + 0],
            y = s[g + 2],
            M = s[g + 4],
            b = Math.max(x, y, M),
            S = Math.min(x, y, M);
          b > 0.9 && S < 0.1 && (x < 0.2 && (s[g + 0] += 1), y < 0.2 && (s[g + 2] += 1), M < 0.2 && (s[g + 4] += 1));
        }
      }
      function f(g) {
        n.push(g.x, g.y, g.z);
      }
      function d(g, x) {
        let y = g * 3;
        x.x = e[y + 0], x.y = e[y + 1], x.z = e[y + 2];
      }
      function _() {
        let g = new L(),
          x = new L(),
          y = new L(),
          M = new L(),
          b = new ae(),
          S = new ae(),
          T = new ae();
        for (let w = 0, E = 0; w < n.length; w += 9, E += 6) {
          g.set(n[w + 0], n[w + 1], n[w + 2]), x.set(n[w + 3], n[w + 4], n[w + 5]), y.set(n[w + 6], n[w + 7], n[w + 8]), b.set(s[E + 0], s[E + 1]), S.set(s[E + 2], s[E + 3]), T.set(s[E + 4], s[E + 5]), M.copy(g).add(x).add(y).divideScalar(3);
          let A = v(M);
          p(b, E + 0, g, A), p(S, E + 2, x, A), p(T, E + 4, y, A);
        }
      }
      function p(g, x, y, M) {
        M < 0 && g.x === 1 && (s[x] = g.x - 1), y.x === 0 && y.z === 0 && (s[x] = M / 2 / Math.PI + 0.5);
      }
      function v(g) {
        return Math.atan2(g.z, -g.x);
      }
      function m(g) {
        return Math.atan2(-g.y, Math.sqrt(g.x * g.x + g.z * g.z));
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new I2(e.vertices, e.indices, e.radius, e.details);
    }
  },
  Ma = class {
    constructor() {
      this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
    }
    getPoint() {
      console.warn("THREE.Curve: .getPoint() not implemented.");
    }
    getPointAt(t, e) {
      let i = this.getUtoTmapping(t);
      return this.getPoint(i, e);
    }
    getPoints(t = 5) {
      let e = [];
      for (let i = 0; i <= t; i++) e.push(this.getPoint(i / t));
      return e;
    }
    getSpacedPoints(t = 5) {
      let e = [];
      for (let i = 0; i <= t; i++) e.push(this.getPointAt(i / t));
      return e;
    }
    getLength() {
      let t = this.getLengths();
      return t[t.length - 1];
    }
    getLengths(t = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
      this.needsUpdate = !1;
      let e = [],
        i,
        r = this.getPoint(0),
        a = 0;
      e.push(0);
      for (let n = 1; n <= t; n++) i = this.getPoint(n / t), a += i.distanceTo(r), e.push(a), r = i;
      return this.cacheArcLengths = e, e;
    }
    updateArcLengths() {
      this.needsUpdate = !0, this.getLengths();
    }
    getUtoTmapping(t, e = null) {
      let i = this.getLengths(),
        r = 0,
        a = i.length,
        n;
      e ? n = e : n = t * i[a - 1];
      let s = 0,
        o = a - 1,
        l;
      for (; s <= o;) if (r = Math.floor(s + (o - s) / 2), l = i[r] - n, l < 0) s = r + 1;else if (l > 0) o = r - 1;else {
        o = r;
        break;
      }
      if (r = o, i[r] === n) return r / (a - 1);
      let h = i[r],
        c = i[r + 1] - h,
        u = (n - h) / c;
      return (r + u) / (a - 1);
    }
    getTangent(t, e) {
      let i = t - 1e-4,
        r = t + 1e-4;
      i < 0 && (i = 0), r > 1 && (r = 1);
      let a = this.getPoint(i),
        n = this.getPoint(r),
        s = e || (a.isVector2 ? new ae() : new L());
      return s.copy(n).sub(a).normalize(), s;
    }
    getTangentAt(t, e) {
      let i = this.getUtoTmapping(t);
      return this.getTangent(i, e);
    }
    computeFrenetFrames(t, e = !1) {
      let i = new L(),
        r = [],
        a = [],
        n = [],
        s = new L(),
        o = new Qt();
      for (let f = 0; f <= t; f++) {
        let d = f / t;
        r[f] = this.getTangentAt(d, new L());
      }
      a[0] = new L(), n[0] = new L();
      let l = Number.MAX_VALUE,
        h = Math.abs(r[0].x),
        c = Math.abs(r[0].y),
        u = Math.abs(r[0].z);
      h <= l && (l = h, i.set(1, 0, 0)), c <= l && (l = c, i.set(0, 1, 0)), u <= l && i.set(0, 0, 1), s.crossVectors(r[0], i).normalize(), a[0].crossVectors(r[0], s), n[0].crossVectors(r[0], a[0]);
      for (let f = 1; f <= t; f++) {
        if (a[f] = a[f - 1].clone(), n[f] = n[f - 1].clone(), s.crossVectors(r[f - 1], r[f]), s.length() > Number.EPSILON) {
          s.normalize();
          let d = Math.acos(xt(r[f - 1].dot(r[f]), -1, 1));
          a[f].applyMatrix4(o.makeRotationAxis(s, d));
        }
        n[f].crossVectors(r[f], a[f]);
      }
      if (e === !0) {
        let f = Math.acos(xt(a[0].dot(a[t]), -1, 1));
        f /= t, r[0].dot(s.crossVectors(a[0], a[t])) > 0 && (f = -f);
        for (let d = 1; d <= t; d++) a[d].applyMatrix4(o.makeRotationAxis(r[d], f * d)), n[d].crossVectors(r[d], a[d]);
      }
      return {
        tangents: r,
        normals: a,
        binormals: n
      };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return this.arcLengthDivisions = t.arcLengthDivisions, this;
    }
    toJSON() {
      let t = {
        metadata: {
          version: 4.7,
          type: "Curve",
          generator: "Curve.toJSON"
        }
      };
      return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
    }
    fromJSON(t) {
      return this.arcLengthDivisions = t.arcLengthDivisions, this;
    }
  },
  Cu = class extends Ma {
    constructor(t = 0, e = 0, i = 1, r = 1, a = 0, n = Math.PI * 2, s = !1, o = 0) {
      super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = i, this.yRadius = r, this.aStartAngle = a, this.aEndAngle = n, this.aClockwise = s, this.aRotation = o;
    }
    getPoint(t, e = new ae()) {
      let i = e,
        r = Math.PI * 2,
        a = this.aEndAngle - this.aStartAngle,
        n = Math.abs(a) < Number.EPSILON;
      for (; a < 0;) a += r;
      for (; a > r;) a -= r;
      a < Number.EPSILON && (n ? a = 0 : a = r), this.aClockwise === !0 && !n && (a === r ? a = -r : a = a - r);
      let s = this.aStartAngle + t * a,
        o = this.aX + this.xRadius * Math.cos(s),
        l = this.aY + this.yRadius * Math.sin(s);
      if (this.aRotation !== 0) {
        let h = Math.cos(this.aRotation),
          c = Math.sin(this.aRotation),
          u = o - this.aX,
          f = l - this.aY;
        o = u * h - f * c + this.aX, l = u * c + f * h + this.aY;
      }
      return i.set(o, l);
    }
    copy(t) {
      return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
    }
  },
  D_ = class extends Cu {
    constructor(t, e, i, r, a, n) {
      super(t, e, i, i, r, a, n), this.isArcCurve = !0, this.type = "ArcCurve";
    }
  };
function Iu() {
  let t = 0,
    e = 0,
    i = 0,
    r = 0;
  function a(n, s, o, l) {
    t = n, e = o, i = -3 * n + 3 * s - 2 * o - l, r = 2 * n - 2 * s + o + l;
  }
  return {
    initCatmullRom: function (n, s, o, l, h) {
      a(s, o, h * (o - n), h * (l - s));
    },
    initNonuniformCatmullRom: function (n, s, o, l, h, c, u) {
      let f = (s - n) / h - (o - n) / (h + c) + (o - s) / c,
        d = (o - s) / c - (l - s) / (c + u) + (l - o) / u;
      f *= c, d *= c, a(s, o, f, d);
    },
    calc: function (n) {
      let s = n * n,
        o = s * n;
      return t + e * n + i * s + r * o;
    }
  };
}
var I0 = new L(),
  Lu = new Iu(),
  Pu = new Iu(),
  Du = new Iu(),
  Xn = class extends Ma {
    constructor(t = [], e = !1, i = "centripetal", r = 0.5) {
      super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = i, this.tension = r;
    }
    getPoint(t, e = new L()) {
      let i = e,
        r = this.points,
        a = r.length,
        n = (a - (this.closed ? 0 : 1)) * t,
        s = Math.floor(n),
        o = n - s;
      this.closed ? s += s > 0 ? 0 : (Math.floor(Math.abs(s) / a) + 1) * a : o === 0 && s === a - 1 && (s = a - 2, o = 1);
      let l, h;
      this.closed || s > 0 ? l = r[(s - 1) % a] : (I0.subVectors(r[0], r[1]).add(r[0]), l = I0);
      let c = r[s % a],
        u = r[(s + 1) % a];
      if (this.closed || s + 2 < a ? h = r[(s + 2) % a] : (I0.subVectors(r[a - 1], r[a - 2]).add(r[a - 1]), h = I0), this.curveType === "centripetal" || this.curveType === "chordal") {
        let f = this.curveType === "chordal" ? 0.5 : 0.25,
          d = Math.pow(l.distanceToSquared(c), f),
          _ = Math.pow(c.distanceToSquared(u), f),
          p = Math.pow(u.distanceToSquared(h), f);
        _ < 1e-4 && (_ = 1), d < 1e-4 && (d = _), p < 1e-4 && (p = _), Lu.initNonuniformCatmullRom(l.x, c.x, u.x, h.x, d, _, p), Pu.initNonuniformCatmullRom(l.y, c.y, u.y, h.y, d, _, p), Du.initNonuniformCatmullRom(l.z, c.z, u.z, h.z, d, _, p);
      } else this.curveType === "catmullrom" && (Lu.initCatmullRom(l.x, c.x, u.x, h.x, this.tension), Pu.initCatmullRom(l.y, c.y, u.y, h.y, this.tension), Du.initCatmullRom(l.z, c.z, u.z, h.z, this.tension));
      return i.set(Lu.calc(o), Pu.calc(o), Du.calc(o)), i;
    }
    copy(t) {
      super.copy(t), this.points = [];
      for (let e = 0, i = t.points.length; e < i; e++) {
        let r = t.points[e];
        this.points.push(r.clone());
      }
      return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
    }
    toJSON() {
      let t = super.toJSON();
      t.points = [];
      for (let e = 0, i = this.points.length; e < i; e++) {
        let r = this.points[e];
        t.points.push(r.toArray());
      }
      return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.points = [];
      for (let e = 0, i = t.points.length; e < i; e++) {
        let r = t.points[e];
        this.points.push(new L().fromArray(r));
      }
      return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
    }
  };
function Vp(t, e, i, r, a) {
  let n = (r - e) * 0.5,
    s = (a - i) * 0.5,
    o = t * t,
    l = t * o;
  return (2 * i - 2 * r + n + s) * l + (-3 * i + 3 * r - 2 * n - s) * o + n * t + i;
}
function N_(t, e) {
  let i = 1 - t;
  return i * i * e;
}
function U_(t, e) {
  return 2 * (1 - t) * t * e;
}
function z_(t, e) {
  return t * t * e;
}
function jo(t, e, i, r) {
  return N_(t, e) + U_(t, i) + z_(t, r);
}
function k_(t, e) {
  let i = 1 - t;
  return i * i * i * e;
}
function O_(t, e) {
  let i = 1 - t;
  return 3 * i * i * t * e;
}
function F_(t, e) {
  return 3 * (1 - t) * t * t * e;
}
function B_(t, e) {
  return t * t * t * e;
}
function Zo(t, e, i, r, a) {
  return k_(t, e) + O_(t, i) + F_(t, r) + B_(t, a);
}
var Hp = class extends Ma {
    constructor(t = new ae(), e = new ae(), i = new ae(), r = new ae()) {
      super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = i, this.v3 = r;
    }
    getPoint(t, e = new ae()) {
      let i = e,
        r = this.v0,
        a = this.v1,
        n = this.v2,
        s = this.v3;
      return i.set(Zo(t, r.x, a.x, n.x, s.x), Zo(t, r.y, a.y, n.y, s.y)), i;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
    }
  },
  V_ = class extends Ma {
    constructor(t = new L(), e = new L(), i = new L(), r = new L()) {
      super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = i, this.v3 = r;
    }
    getPoint(t, e = new L()) {
      let i = e,
        r = this.v0,
        a = this.v1,
        n = this.v2,
        s = this.v3;
      return i.set(Zo(t, r.x, a.x, n.x, s.x), Zo(t, r.y, a.y, n.y, s.y), Zo(t, r.z, a.z, n.z, s.z)), i;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
    }
  },
  Gp = class extends Ma {
    constructor(t = new ae(), e = new ae()) {
      super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
    }
    getPoint(t, e = new ae()) {
      let i = e;
      return t === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(t).add(this.v1)), i;
    }
    getPointAt(t, e) {
      return this.getPoint(t, e);
    }
    getTangent(t, e = new ae()) {
      return e.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e);
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
    }
  },
  H_ = class extends Ma {
    constructor(t = new L(), e = new L()) {
      super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
    }
    getPoint(t, e = new L()) {
      let i = e;
      return t === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(t).add(this.v1)), i;
    }
    getPointAt(t, e) {
      return this.getPoint(t, e);
    }
    getTangent(t, e = new L()) {
      return e.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e);
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
    }
  },
  Wp = class extends Ma {
    constructor(t = new ae(), e = new ae(), i = new ae()) {
      super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = i;
    }
    getPoint(t, e = new ae()) {
      let i = e,
        r = this.v0,
        a = this.v1,
        n = this.v2;
      return i.set(jo(t, r.x, a.x, n.x), jo(t, r.y, a.y, n.y)), i;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
    }
  },
  Xp = class extends Ma {
    constructor(t = new L(), e = new L(), i = new L()) {
      super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = i;
    }
    getPoint(t, e = new L()) {
      let i = e,
        r = this.v0,
        a = this.v1,
        n = this.v2;
      return i.set(jo(t, r.x, a.x, n.x), jo(t, r.y, a.y, n.y), jo(t, r.z, a.z, n.z)), i;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
    }
  },
  qp = class extends Ma {
    constructor(t = []) {
      super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
    }
    getPoint(t, e = new ae()) {
      let i = e,
        r = this.points,
        a = (r.length - 1) * t,
        n = Math.floor(a),
        s = a - n,
        o = r[n === 0 ? n : n - 1],
        l = r[n],
        h = r[n > r.length - 2 ? r.length - 1 : n + 1],
        c = r[n > r.length - 3 ? r.length - 1 : n + 2];
      return i.set(Vp(s, o.x, l.x, h.x, c.x), Vp(s, o.y, l.y, h.y, c.y)), i;
    }
    copy(t) {
      super.copy(t), this.points = [];
      for (let e = 0, i = t.points.length; e < i; e++) {
        let r = t.points[e];
        this.points.push(r.clone());
      }
      return this;
    }
    toJSON() {
      let t = super.toJSON();
      t.points = [];
      for (let e = 0, i = this.points.length; e < i; e++) {
        let r = this.points[e];
        t.points.push(r.toArray());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.points = [];
      for (let e = 0, i = t.points.length; e < i; e++) {
        let r = t.points[e];
        this.points.push(new ae().fromArray(r));
      }
      return this;
    }
  },
  L0 = Object.freeze({
    __proto__: null,
    ArcCurve: D_,
    CatmullRomCurve3: Xn,
    CubicBezierCurve: Hp,
    CubicBezierCurve3: V_,
    EllipseCurve: Cu,
    LineCurve: Gp,
    LineCurve3: H_,
    QuadraticBezierCurve: Wp,
    QuadraticBezierCurve3: Xp,
    SplineCurve: qp
  }),
  G_ = class extends Ma {
    constructor() {
      super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
    }
    add(t) {
      this.curves.push(t);
    }
    closePath() {
      let t = this.curves[0].getPoint(0),
        e = this.curves[this.curves.length - 1].getPoint(1);
      if (!t.equals(e)) {
        let i = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
        this.curves.push(new L0[i](e, t));
      }
      return this;
    }
    getPoint(t, e) {
      let i = t * this.getLength(),
        r = this.getCurveLengths(),
        a = 0;
      for (; a < r.length;) {
        if (r[a] >= i) {
          let n = r[a] - i,
            s = this.curves[a],
            o = s.getLength(),
            l = o === 0 ? 0 : 1 - n / o;
          return s.getPointAt(l, e);
        }
        a++;
      }
      return null;
    }
    getLength() {
      let t = this.getCurveLengths();
      return t[t.length - 1];
    }
    updateArcLengths() {
      this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
      let t = [],
        e = 0;
      for (let i = 0, r = this.curves.length; i < r; i++) e += this.curves[i].getLength(), t.push(e);
      return this.cacheLengths = t, t;
    }
    getSpacedPoints(t = 40) {
      let e = [];
      for (let i = 0; i <= t; i++) e.push(this.getPoint(i / t));
      return this.autoClose && e.push(e[0]), e;
    }
    getPoints(t = 12) {
      let e = [],
        i;
      for (let r = 0, a = this.curves; r < a.length; r++) {
        let n = a[r],
          s = n.isEllipseCurve ? t * 2 : n.isLineCurve || n.isLineCurve3 ? 1 : n.isSplineCurve ? t * n.points.length : t,
          o = n.getPoints(s);
        for (let l = 0; l < o.length; l++) {
          let h = o[l];
          i && i.equals(h) || (e.push(h), i = h);
        }
      }
      return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
    }
    copy(t) {
      super.copy(t), this.curves = [];
      for (let e = 0, i = t.curves.length; e < i; e++) {
        let r = t.curves[e];
        this.curves.push(r.clone());
      }
      return this.autoClose = t.autoClose, this;
    }
    toJSON() {
      let t = super.toJSON();
      t.autoClose = this.autoClose, t.curves = [];
      for (let e = 0, i = this.curves.length; e < i; e++) {
        let r = this.curves[e];
        t.curves.push(r.toJSON());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
      for (let e = 0, i = t.curves.length; e < i; e++) {
        let r = t.curves[e];
        this.curves.push(new L0[r.type]().fromJSON(r));
      }
      return this;
    }
  },
  Yp = class extends G_ {
    constructor(t) {
      super(), this.type = "Path", this.currentPoint = new ae(), t && this.setFromPoints(t);
    }
    setFromPoints(t) {
      this.moveTo(t[0].x, t[0].y);
      for (let e = 1, i = t.length; e < i; e++) this.lineTo(t[e].x, t[e].y);
      return this;
    }
    moveTo(t, e) {
      return this.currentPoint.set(t, e), this;
    }
    lineTo(t, e) {
      let i = new Gp(this.currentPoint.clone(), new ae(t, e));
      return this.curves.push(i), this.currentPoint.set(t, e), this;
    }
    quadraticCurveTo(t, e, i, r) {
      let a = new Wp(this.currentPoint.clone(), new ae(t, e), new ae(i, r));
      return this.curves.push(a), this.currentPoint.set(i, r), this;
    }
    bezierCurveTo(t, e, i, r, a, n) {
      let s = new Hp(this.currentPoint.clone(), new ae(t, e), new ae(i, r), new ae(a, n));
      return this.curves.push(s), this.currentPoint.set(a, n), this;
    }
    splineThru(t) {
      let e = [this.currentPoint.clone()].concat(t),
        i = new qp(e);
      return this.curves.push(i), this.currentPoint.copy(t[t.length - 1]), this;
    }
    arc(t, e, i, r, a, n) {
      let s = this.currentPoint.x,
        o = this.currentPoint.y;
      return this.absarc(t + s, e + o, i, r, a, n), this;
    }
    absarc(t, e, i, r, a, n) {
      return this.absellipse(t, e, i, i, r, a, n), this;
    }
    ellipse(t, e, i, r, a, n, s, o) {
      let l = this.currentPoint.x,
        h = this.currentPoint.y;
      return this.absellipse(t + l, e + h, i, r, a, n, s, o), this;
    }
    absellipse(t, e, i, r, a, n, s, o) {
      let l = new Cu(t, e, i, r, a, n, s, o);
      if (this.curves.length > 0) {
        let c = l.getPoint(0);
        c.equals(this.currentPoint) || this.lineTo(c.x, c.y);
      }
      this.curves.push(l);
      let h = l.getPoint(1);
      return this.currentPoint.copy(h), this;
    }
    copy(t) {
      return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.currentPoint = this.currentPoint.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
    }
  },
  Wa = class extends Yp {
    constructor(t) {
      super(t), this.uuid = xa(), this.type = "Shape", this.holes = [];
    }
    getPointsHoles(t) {
      let e = [];
      for (let i = 0, r = this.holes.length; i < r; i++) e[i] = this.holes[i].getPoints(t);
      return e;
    }
    extractPoints(t) {
      return {
        shape: this.getPoints(t),
        holes: this.getPointsHoles(t)
      };
    }
    copy(t) {
      super.copy(t), this.holes = [];
      for (let e = 0, i = t.holes.length; e < i; e++) {
        let r = t.holes[e];
        this.holes.push(r.clone());
      }
      return this;
    }
    toJSON() {
      let t = super.toJSON();
      t.uuid = this.uuid, t.holes = [];
      for (let e = 0, i = this.holes.length; e < i; e++) {
        let r = this.holes[e];
        t.holes.push(r.toJSON());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
      for (let e = 0, i = t.holes.length; e < i; e++) {
        let r = t.holes[e];
        this.holes.push(new Yp().fromJSON(r));
      }
      return this;
    }
  };
function W_(t, e, i = 2) {
  let r = e && e.length,
    a = r ? e[0] * i : t.length,
    n = jp(t, 0, a, i, !0),
    s = [];
  if (!n || n.next === n.prev) return s;
  let o, l, h;
  if (r && (n = Z_(t, e, n, i)), t.length > 80 * i) {
    o = 1 / 0, l = 1 / 0;
    let c = -1 / 0,
      u = -1 / 0;
    for (let f = i; f < a; f += i) {
      let d = t[f],
        _ = t[f + 1];
      d < o && (o = d), _ < l && (l = _), d > c && (c = d), _ > u && (u = _);
    }
    h = Math.max(c - o, u - l), h = h !== 0 ? 32767 / h : 0;
  }
  return Jo(n, s, i, o, l, h, 0), s;
}
function jp(t, e, i, r, a) {
  let n;
  if (a === sx(t, e, i, r) > 0) for (let s = e; s < i; s += r) n = $p(s / r | 0, t[s], t[s + 1], n);else for (let s = i - r; s >= e; s -= r) n = $p(s / r | 0, t[s], t[s + 1], n);
  return n && Zs(n, n.next) && (Qo(n), n = n.next), n;
}
function qn(t, e) {
  if (!t) return t;
  e || (e = t);
  let i = t,
    r;
  do if (r = !1, !i.steiner && (Zs(i, i.next) || mi(i.prev, i, i.next) === 0)) {
    if (Qo(i), i = e = i.prev, i === i.next) break;
    r = !0;
  } else i = i.next; while (r || i !== e);
  return e;
}
function Jo(t, e, i, r, a, n, s) {
  if (!t) return;
  !s && n && ex(t, r, a, n);
  let o = t;
  for (; t.prev !== t.next;) {
    let l = t.prev,
      h = t.next;
    if (n ? q_(t, r, a, n) : X_(t)) {
      e.push(l.i, t.i, h.i), Qo(t), t = h.next, o = h.next;
      continue;
    }
    if (t = h, t === o) {
      s ? s === 1 ? (t = Y_(qn(t), e), Jo(t, e, i, r, a, n, 2)) : s === 2 && j_(t, e, i, r, a, n) : Jo(qn(t), e, i, r, a, n, 1);
      break;
    }
  }
}
function X_(t) {
  let e = t.prev,
    i = t,
    r = t.next;
  if (mi(e, i, r) >= 0) return !1;
  let a = e.x,
    n = i.x,
    s = r.x,
    o = e.y,
    l = i.y,
    h = r.y,
    c = Math.min(a, n, s),
    u = Math.min(o, l, h),
    f = Math.max(a, n, s),
    d = Math.max(o, l, h),
    _ = r.next;
  for (; _ !== e;) {
    if (_.x >= c && _.x <= f && _.y >= u && _.y <= d && Ko(a, o, n, l, s, h, _.x, _.y) && mi(_.prev, _, _.next) >= 0) return !1;
    _ = _.next;
  }
  return !0;
}
function q_(t, e, i, r) {
  let a = t.prev,
    n = t,
    s = t.next;
  if (mi(a, n, s) >= 0) return !1;
  let o = a.x,
    l = n.x,
    h = s.x,
    c = a.y,
    u = n.y,
    f = s.y,
    d = Math.min(o, l, h),
    _ = Math.min(c, u, f),
    p = Math.max(o, l, h),
    v = Math.max(c, u, f),
    m = Nu(d, _, e, i, r),
    g = Nu(p, v, e, i, r),
    x = t.prevZ,
    y = t.nextZ;
  for (; x && x.z >= m && y && y.z <= g;) {
    if (x.x >= d && x.x <= p && x.y >= _ && x.y <= v && x !== a && x !== s && Ko(o, c, l, u, h, f, x.x, x.y) && mi(x.prev, x, x.next) >= 0 || (x = x.prevZ, y.x >= d && y.x <= p && y.y >= _ && y.y <= v && y !== a && y !== s && Ko(o, c, l, u, h, f, y.x, y.y) && mi(y.prev, y, y.next) >= 0)) return !1;
    y = y.nextZ;
  }
  for (; x && x.z >= m;) {
    if (x.x >= d && x.x <= p && x.y >= _ && x.y <= v && x !== a && x !== s && Ko(o, c, l, u, h, f, x.x, x.y) && mi(x.prev, x, x.next) >= 0) return !1;
    x = x.prevZ;
  }
  for (; y && y.z <= g;) {
    if (y.x >= d && y.x <= p && y.y >= _ && y.y <= v && y !== a && y !== s && Ko(o, c, l, u, h, f, y.x, y.y) && mi(y.prev, y, y.next) >= 0) return !1;
    y = y.nextZ;
  }
  return !0;
}
function Y_(t, e) {
  let i = t;
  do {
    let r = i.prev,
      a = i.next.next;
    !Zs(r, a) && Jp(r, i, i.next, a) && $o(r, a) && $o(a, r) && (e.push(r.i, i.i, a.i), Qo(i), Qo(i.next), i = t = a), i = i.next;
  } while (i !== t);
  return qn(i);
}
function j_(t, e, i, r, a, n) {
  let s = t;
  do {
    let o = s.next.next;
    for (; o !== s.prev;) {
      if (s.i !== o.i && rx(s, o)) {
        let l = Kp(s, o);
        s = qn(s, s.next), l = qn(l, l.next), Jo(s, e, i, r, a, n, 0), Jo(l, e, i, r, a, n, 0);
        return;
      }
      o = o.next;
    }
    s = s.next;
  } while (s !== t);
}
function Z_(t, e, i, r) {
  let a = [];
  for (let n = 0, s = e.length; n < s; n++) {
    let o = e[n] * r,
      l = n < s - 1 ? e[n + 1] * r : t.length,
      h = jp(t, o, l, r, !1);
    h === h.next && (h.steiner = !0), a.push(ix(h));
  }
  a.sort(J_);
  for (let n = 0; n < a.length; n++) i = K_(a[n], i);
  return i;
}
function J_(t, e) {
  let i = t.x - e.x;
  if (i === 0 && (i = t.y - e.y, i === 0)) {
    let r = (t.next.y - t.y) / (t.next.x - t.x),
      a = (e.next.y - e.y) / (e.next.x - e.x);
    i = r - a;
  }
  return i;
}
function K_(t, e) {
  let i = $_(t, e);
  if (!i) return e;
  let r = Kp(i, t);
  return qn(r, r.next), qn(i, i.next);
}
function $_(t, e) {
  let i = e,
    r = t.x,
    a = t.y,
    n = -1 / 0,
    s;
  if (Zs(t, i)) return i;
  do {
    if (Zs(t, i.next)) return i.next;
    if (a <= i.y && a >= i.next.y && i.next.y !== i.y) {
      let u = i.x + (a - i.y) * (i.next.x - i.x) / (i.next.y - i.y);
      if (u <= r && u > n && (n = u, s = i.x < i.next.x ? i : i.next, u === r)) return s;
    }
    i = i.next;
  } while (i !== e);
  if (!s) return null;
  let o = s,
    l = s.x,
    h = s.y,
    c = 1 / 0;
  i = s;
  do {
    if (r >= i.x && i.x >= l && r !== i.x && Zp(a < h ? r : n, a, l, h, a < h ? n : r, a, i.x, i.y)) {
      let u = Math.abs(a - i.y) / (r - i.x);
      $o(i, t) && (u < c || u === c && (i.x > s.x || i.x === s.x && Q_(s, i))) && (s = i, c = u);
    }
    i = i.next;
  } while (i !== o);
  return s;
}
function Q_(t, e) {
  return mi(t.prev, t, e.prev) < 0 && mi(e.next, t, t.next) < 0;
}
function ex(t, e, i, r) {
  let a = t;
  do a.z === 0 && (a.z = Nu(a.x, a.y, e, i, r)), a.prevZ = a.prev, a.nextZ = a.next, a = a.next; while (a !== t);
  a.prevZ.nextZ = null, a.prevZ = null, tx(a);
}
function tx(t) {
  let e,
    i = 1;
  do {
    let r = t,
      a;
    t = null;
    let n = null;
    for (e = 0; r;) {
      e++;
      let s = r,
        o = 0;
      for (let h = 0; h < i && (o++, s = s.nextZ, !!s); h++);
      let l = i;
      for (; o > 0 || l > 0 && s;) o !== 0 && (l === 0 || !s || r.z <= s.z) ? (a = r, r = r.nextZ, o--) : (a = s, s = s.nextZ, l--), n ? n.nextZ = a : t = a, a.prevZ = n, n = a;
      r = s;
    }
    n.nextZ = null, i *= 2;
  } while (e > 1);
  return t;
}
function Nu(t, e, i, r, a) {
  return t = (t - i) * a | 0, e = (e - r) * a | 0, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, t | e << 1;
}
function ix(t) {
  let e = t,
    i = t;
  do (e.x < i.x || e.x === i.x && e.y < i.y) && (i = e), e = e.next; while (e !== t);
  return i;
}
function Zp(t, e, i, r, a, n, s, o) {
  return (a - s) * (e - o) >= (t - s) * (n - o) && (t - s) * (r - o) >= (i - s) * (e - o) && (i - s) * (n - o) >= (a - s) * (r - o);
}
function Ko(t, e, i, r, a, n, s, o) {
  return !(t === s && e === o) && Zp(t, e, i, r, a, n, s, o);
}
function rx(t, e) {
  return t.next.i !== e.i && t.prev.i !== e.i && !ax(t, e) && ($o(t, e) && $o(e, t) && nx(t, e) && (mi(t.prev, t, e.prev) || mi(t, e.prev, e)) || Zs(t, e) && mi(t.prev, t, t.next) > 0 && mi(e.prev, e, e.next) > 0);
}
function mi(t, e, i) {
  return (e.y - t.y) * (i.x - e.x) - (e.x - t.x) * (i.y - e.y);
}
function Zs(t, e) {
  return t.x === e.x && t.y === e.y;
}
function Jp(t, e, i, r) {
  let a = D0(mi(t, e, i)),
    n = D0(mi(t, e, r)),
    s = D0(mi(i, r, t)),
    o = D0(mi(i, r, e));
  return !!(a !== n && s !== o || a === 0 && P0(t, i, e) || n === 0 && P0(t, r, e) || s === 0 && P0(i, t, r) || o === 0 && P0(i, e, r));
}
function P0(t, e, i) {
  return e.x <= Math.max(t.x, i.x) && e.x >= Math.min(t.x, i.x) && e.y <= Math.max(t.y, i.y) && e.y >= Math.min(t.y, i.y);
}
function D0(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function ax(t, e) {
  let i = t;
  do {
    if (i.i !== t.i && i.next.i !== t.i && i.i !== e.i && i.next.i !== e.i && Jp(i, i.next, t, e)) return !0;
    i = i.next;
  } while (i !== t);
  return !1;
}
function $o(t, e) {
  return mi(t.prev, t, t.next) < 0 ? mi(t, e, t.next) >= 0 && mi(t, t.prev, e) >= 0 : mi(t, e, t.prev) < 0 || mi(t, t.next, e) < 0;
}
function nx(t, e) {
  let i = t,
    r = !1,
    a = (t.x + e.x) / 2,
    n = (t.y + e.y) / 2;
  do i.y > n != i.next.y > n && i.next.y !== i.y && a < (i.next.x - i.x) * (n - i.y) / (i.next.y - i.y) + i.x && (r = !r), i = i.next; while (i !== t);
  return r;
}
function Kp(t, e) {
  let i = Uu(t.i, t.x, t.y),
    r = Uu(e.i, e.x, e.y),
    a = t.next,
    n = e.prev;
  return t.next = e, e.prev = t, i.next = a, a.prev = i, r.next = i, i.prev = r, n.next = r, r.prev = n, r;
}
function $p(t, e, i, r) {
  let a = Uu(t, e, i);
  return r ? (a.next = r.next, a.prev = r, r.next.prev = a, r.next = a) : (a.prev = a, a.next = a), a;
}
function Qo(t) {
  t.next.prev = t.prev, t.prev.next = t.next, t.prevZ && (t.prevZ.nextZ = t.nextZ), t.nextZ && (t.nextZ.prevZ = t.prevZ);
}
function Uu(t, e, i) {
  return {
    i: t,
    x: e,
    y: i,
    prev: null,
    next: null,
    z: 0,
    prevZ: null,
    nextZ: null,
    steiner: !1
  };
}
function sx(t, e, i, r) {
  let a = 0;
  for (let n = e, s = i - r; n < i; n += r) a += (t[s] - t[n]) * (t[n + 1] + t[s + 1]), s = n;
  return a;
}
var ox = class {
    static triangulate(t, e, i = 2) {
      return W_(t, e, i);
    }
  },
  Yn = class L2 {
    static area(e) {
      let i = e.length,
        r = 0;
      for (let a = i - 1, n = 0; n < i; a = n++) r += e[a].x * e[n].y - e[n].x * e[a].y;
      return r * 0.5;
    }
    static isClockWise(e) {
      return L2.area(e) < 0;
    }
    static triangulateShape(e, i) {
      let r = [],
        a = [],
        n = [];
      Qp(e), em(r, e);
      let s = e.length;
      i.forEach(Qp);
      for (let l = 0; l < i.length; l++) a.push(s), s += i[l].length, em(r, i[l]);
      let o = ox.triangulate(r, a);
      for (let l = 0; l < o.length; l += 3) n.push(o.slice(l, l + 3));
      return n;
    }
  };
function Qp(t) {
  let e = t.length;
  e > 2 && t[e - 1].equals(t[0]) && t.pop();
}
function em(t, e) {
  for (let i = 0; i < e.length; i++) t.push(e[i].x), t.push(e[i].y);
}
var Js = class P2 extends ci {
    constructor(e = new Wa([new ae(0.5, 0.5), new ae(-0.5, 0.5), new ae(-0.5, -0.5), new ae(0.5, -0.5)]), i = {}) {
      super(), this.type = "ExtrudeGeometry", this.parameters = {
        shapes: e,
        options: i
      }, e = Array.isArray(e) ? e : [e];
      let r = this,
        a = [],
        n = [];
      for (let o = 0, l = e.length; o < l; o++) {
        let h = e[o];
        s(h);
      }
      this.setAttribute("position", new ht(a, 3)), this.setAttribute("uv", new ht(n, 2)), this.computeVertexNormals();
      function s(o) {
        let l = [],
          h = i.curveSegments !== void 0 ? i.curveSegments : 12,
          c = i.steps !== void 0 ? i.steps : 1,
          u = i.depth !== void 0 ? i.depth : 1,
          f = i.bevelEnabled !== void 0 ? i.bevelEnabled : !0,
          d = i.bevelThickness !== void 0 ? i.bevelThickness : 0.2,
          _ = i.bevelSize !== void 0 ? i.bevelSize : d - 0.1,
          p = i.bevelOffset !== void 0 ? i.bevelOffset : 0,
          v = i.bevelSegments !== void 0 ? i.bevelSegments : 3,
          m = i.extrudePath,
          g = i.UVGenerator !== void 0 ? i.UVGenerator : lx,
          x,
          y = !1,
          M,
          b,
          S,
          T;
        m && (x = m.getSpacedPoints(c), y = !0, f = !1, M = m.computeFrenetFrames(c, !1), b = new L(), S = new L(), T = new L()), f || (v = 0, d = 0, _ = 0, p = 0);
        let w = o.extractPoints(h),
          E = w.shape,
          A = w.holes;
        if (!Yn.isClockWise(E)) {
          E = E.reverse();
          for (let te = 0, oe = A.length; te < oe; te++) {
            let he = A[te];
            Yn.isClockWise(he) && (A[te] = he.reverse());
          }
        }
        function D(te) {
          let oe = 10000000000000001e-36,
            he = te[0];
          for (let j = 1; j <= te.length; j++) {
            let ce = j % te.length,
              le = te[ce],
              _e = le.x - he.x,
              ft = le.y - he.y,
              mt = _e * _e + ft * ft,
              pt = Math.max(Math.abs(le.x), Math.abs(le.y), Math.abs(he.x), Math.abs(he.y)),
              I = oe * pt * pt;
            if (mt <= I) {
              te.splice(ce, 1), j--;
              continue;
            }
            he = le;
          }
        }
        D(E), A.forEach(D);
        let N = A.length,
          z = E;
        for (let te = 0; te < N; te++) {
          let oe = A[te];
          E = E.concat(oe);
        }
        function G(te, oe, he) {
          return oe || console.error("THREE.ExtrudeGeometry: vec does not exist"), te.clone().addScaledVector(oe, he);
        }
        let V = E.length;
        function k(te, oe, he) {
          let j,
            ce,
            le,
            _e = te.x - oe.x,
            ft = te.y - oe.y,
            mt = he.x - te.x,
            pt = he.y - te.y,
            I = _e * _e + ft * ft,
            R = _e * pt - ft * mt;
          if (Math.abs(R) > Number.EPSILON) {
            let F = Math.sqrt(I),
              ee = Math.sqrt(mt * mt + pt * pt),
              ne = oe.x - ft / F,
              Q = oe.y + _e / F,
              Fe = he.x - pt / ee,
              be = he.y + mt / ee,
              He = ((Fe - ne) * pt - (be - Q) * mt) / (_e * pt - ft * mt);
            j = ne + _e * He - te.x, ce = Q + ft * He - te.y;
            let Ye = j * j + ce * ce;
            if (Ye <= 2) return new ae(j, ce);
            le = Math.sqrt(Ye / 2);
          } else {
            let F = !1;
            _e > Number.EPSILON ? mt > Number.EPSILON && (F = !0) : _e < -Number.EPSILON ? mt < -Number.EPSILON && (F = !0) : Math.sign(ft) === Math.sign(pt) && (F = !0), F ? (j = -ft, ce = _e, le = Math.sqrt(I)) : (j = _e, ce = ft, le = Math.sqrt(I / 2));
          }
          return new ae(j / le, ce / le);
        }
        let H = [];
        for (let te = 0, oe = z.length, he = oe - 1, j = te + 1; te < oe; te++, he++, j++) he === oe && (he = 0), j === oe && (j = 0), H[te] = k(z[te], z[he], z[j]);
        let $ = [],
          K,
          Te = H.concat();
        for (let te = 0, oe = N; te < oe; te++) {
          let he = A[te];
          K = [];
          for (let j = 0, ce = he.length, le = ce - 1, _e = j + 1; j < ce; j++, le++, _e++) le === ce && (le = 0), _e === ce && (_e = 0), K[j] = k(he[j], he[le], he[_e]);
          $.push(K), Te = Te.concat(K);
        }
        let ze;
        if (v === 0) ze = Yn.triangulateShape(z, A);else {
          let te = [],
            oe = [];
          for (let he = 0; he < v; he++) {
            let j = he / v,
              ce = d * Math.cos(j * Math.PI / 2),
              le = _ * Math.sin(j * Math.PI / 2) + p;
            for (let _e = 0, ft = z.length; _e < ft; _e++) {
              let mt = G(z[_e], H[_e], le);
              Ee(mt.x, mt.y, -ce), j === 0 && te.push(mt);
            }
            for (let _e = 0, ft = N; _e < ft; _e++) {
              let mt = A[_e];
              K = $[_e];
              let pt = [];
              for (let I = 0, R = mt.length; I < R; I++) {
                let F = G(mt[I], K[I], le);
                Ee(F.x, F.y, -ce), j === 0 && pt.push(F);
              }
              j === 0 && oe.push(pt);
            }
          }
          ze = Yn.triangulateShape(te, oe);
        }
        let Ie = ze.length,
          Oe = _ + p;
        for (let te = 0; te < V; te++) {
          let oe = f ? G(E[te], Te[te], Oe) : E[te];
          y ? (S.copy(M.normals[0]).multiplyScalar(oe.x), b.copy(M.binormals[0]).multiplyScalar(oe.y), T.copy(x[0]).add(S).add(b), Ee(T.x, T.y, T.z)) : Ee(oe.x, oe.y, 0);
        }
        for (let te = 1; te <= c; te++) for (let oe = 0; oe < V; oe++) {
          let he = f ? G(E[oe], Te[oe], Oe) : E[oe];
          y ? (S.copy(M.normals[te]).multiplyScalar(he.x), b.copy(M.binormals[te]).multiplyScalar(he.y), T.copy(x[te]).add(S).add(b), Ee(T.x, T.y, T.z)) : Ee(he.x, he.y, u / c * te);
        }
        for (let te = v - 1; te >= 0; te--) {
          let oe = te / v,
            he = d * Math.cos(oe * Math.PI / 2),
            j = _ * Math.sin(oe * Math.PI / 2) + p;
          for (let ce = 0, le = z.length; ce < le; ce++) {
            let _e = G(z[ce], H[ce], j);
            Ee(_e.x, _e.y, u + he);
          }
          for (let ce = 0, le = A.length; ce < le; ce++) {
            let _e = A[ce];
            K = $[ce];
            for (let ft = 0, mt = _e.length; ft < mt; ft++) {
              let pt = G(_e[ft], K[ft], j);
              y ? Ee(pt.x, pt.y + x[c - 1].y, x[c - 1].x + he) : Ee(pt.x, pt.y, u + he);
            }
          }
        }
        Z(), fe();
        function Z() {
          let te = a.length / 3;
          if (f) {
            let oe = 0,
              he = V * oe;
            for (let j = 0; j < Ie; j++) {
              let ce = ze[j];
              Le(ce[2] + he, ce[1] + he, ce[0] + he);
            }
            oe = c + v * 2, he = V * oe;
            for (let j = 0; j < Ie; j++) {
              let ce = ze[j];
              Le(ce[0] + he, ce[1] + he, ce[2] + he);
            }
          } else {
            for (let oe = 0; oe < Ie; oe++) {
              let he = ze[oe];
              Le(he[2], he[1], he[0]);
            }
            for (let oe = 0; oe < Ie; oe++) {
              let he = ze[oe];
              Le(he[0] + V * c, he[1] + V * c, he[2] + V * c);
            }
          }
          r.addGroup(te, a.length / 3 - te, 0);
        }
        function fe() {
          let te = a.length / 3,
            oe = 0;
          ue(z, oe), oe += z.length;
          for (let he = 0, j = A.length; he < j; he++) {
            let ce = A[he];
            ue(ce, oe), oe += ce.length;
          }
          r.addGroup(te, a.length / 3 - te, 1);
        }
        function ue(te, oe) {
          let he = te.length;
          for (; --he >= 0;) {
            let j = he,
              ce = he - 1;
            ce < 0 && (ce = te.length - 1);
            for (let le = 0, _e = c + v * 2; le < _e; le++) {
              let ft = V * le,
                mt = V * (le + 1),
                pt = oe + j + ft,
                I = oe + ce + ft,
                R = oe + ce + mt,
                F = oe + j + mt;
              Me(pt, I, R, F);
            }
          }
        }
        function Ee(te, oe, he) {
          l.push(te), l.push(oe), l.push(he);
        }
        function Le(te, oe, he) {
          it(te), it(oe), it(he);
          let j = a.length / 3,
            ce = g.generateTopUV(r, a, j - 3, j - 2, j - 1);
          P(ce[0]), P(ce[1]), P(ce[2]);
        }
        function Me(te, oe, he, j) {
          it(te), it(oe), it(j), it(oe), it(he), it(j);
          let ce = a.length / 3,
            le = g.generateSideWallUV(r, a, ce - 6, ce - 3, ce - 2, ce - 1);
          P(le[0]), P(le[1]), P(le[3]), P(le[1]), P(le[2]), P(le[3]);
        }
        function it(te) {
          a.push(l[te * 3 + 0]), a.push(l[te * 3 + 1]), a.push(l[te * 3 + 2]);
        }
        function P(te) {
          n.push(te.x), n.push(te.y);
        }
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    toJSON() {
      let e = super.toJSON(),
        i = this.parameters.shapes,
        r = this.parameters.options;
      return hx(i, r, e);
    }
    static fromJSON(e, i) {
      let r = [];
      for (let n = 0, s = e.shapes.length; n < s; n++) {
        let o = i[e.shapes[n]];
        r.push(o);
      }
      let a = e.options.extrudePath;
      return a !== void 0 && (e.options.extrudePath = new L0[a.type]().fromJSON(a)), new P2(r, e.options);
    }
  },
  lx = {
    generateTopUV: function (t, e, i, r, a) {
      let n = e[i * 3],
        s = e[i * 3 + 1],
        o = e[r * 3],
        l = e[r * 3 + 1],
        h = e[a * 3],
        c = e[a * 3 + 1];
      return [new ae(n, s), new ae(o, l), new ae(h, c)];
    },
    generateSideWallUV: function (t, e, i, r, a, n) {
      let s = e[i * 3],
        o = e[i * 3 + 1],
        l = e[i * 3 + 2],
        h = e[r * 3],
        c = e[r * 3 + 1],
        u = e[r * 3 + 2],
        f = e[a * 3],
        d = e[a * 3 + 1],
        _ = e[a * 3 + 2],
        p = e[n * 3],
        v = e[n * 3 + 1],
        m = e[n * 3 + 2];
      return Math.abs(o - c) < Math.abs(s - h) ? [new ae(s, 1 - l), new ae(h, 1 - u), new ae(f, 1 - _), new ae(p, 1 - m)] : [new ae(o, 1 - l), new ae(c, 1 - u), new ae(d, 1 - _), new ae(v, 1 - m)];
    }
  };
function hx(t, e, i) {
  if (i.shapes = [], Array.isArray(t)) for (let r = 0, a = t.length; r < a; r++) {
    let n = t[r];
    i.shapes.push(n.uuid);
  } else i.shapes.push(t.uuid);
  return i.options = Object.assign({}, e), e.extrudePath !== void 0 && (i.options.extrudePath = e.extrudePath.toJSON()), i;
}
var Ks = class D2 extends Bp {
    constructor(e = 1, i = 0) {
      let r = (1 + Math.sqrt(5)) / 2,
        a = [-1, r, 0, 1, r, 0, -1, -r, 0, 1, -r, 0, 0, -1, r, 0, 1, r, 0, -1, -r, 0, 1, -r, r, 0, -1, r, 0, 1, -r, 0, -1, -r, 0, 1],
        n = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
      super(a, n, e, i), this.type = "IcosahedronGeometry", this.parameters = {
        radius: e,
        detail: i
      };
    }
    static fromJSON(e) {
      return new D2(e.radius, e.detail);
    }
  },
  zu = class N2 extends ci {
    constructor(e = [new ae(0, -0.5), new ae(0.5, 0), new ae(0, 0.5)], i = 12, r = 0, a = Math.PI * 2) {
      super(), this.type = "LatheGeometry", this.parameters = {
        points: e,
        segments: i,
        phiStart: r,
        phiLength: a
      }, i = Math.floor(i), a = xt(a, 0, Math.PI * 2);
      let n = [],
        s = [],
        o = [],
        l = [],
        h = [],
        c = 1 / i,
        u = new L(),
        f = new ae(),
        d = new L(),
        _ = new L(),
        p = new L(),
        v = 0,
        m = 0;
      for (let g = 0; g <= e.length - 1; g++) switch (g) {
        case 0:
          v = e[g + 1].x - e[g].x, m = e[g + 1].y - e[g].y, d.x = m * 1, d.y = -v, d.z = m * 0, p.copy(d), d.normalize(), l.push(d.x, d.y, d.z);
          break;
        case e.length - 1:
          l.push(p.x, p.y, p.z);
          break;
        default:
          v = e[g + 1].x - e[g].x, m = e[g + 1].y - e[g].y, d.x = m * 1, d.y = -v, d.z = m * 0, _.copy(d), d.x += p.x, d.y += p.y, d.z += p.z, d.normalize(), l.push(d.x, d.y, d.z), p.copy(_);
      }
      for (let g = 0; g <= i; g++) {
        let x = r + g * c * a,
          y = Math.sin(x),
          M = Math.cos(x);
        for (let b = 0; b <= e.length - 1; b++) {
          u.x = e[b].x * y, u.y = e[b].y, u.z = e[b].x * M, s.push(u.x, u.y, u.z), f.x = g / i, f.y = b / (e.length - 1), o.push(f.x, f.y);
          let S = l[3 * b + 0] * y,
            T = l[3 * b + 1],
            w = l[3 * b + 0] * M;
          h.push(S, T, w);
        }
      }
      for (let g = 0; g < i; g++) for (let x = 0; x < e.length - 1; x++) {
        let y = x + g * e.length,
          M = y,
          b = y + e.length,
          S = y + e.length + 1,
          T = y + 1;
        n.push(M, b, T), n.push(S, T, b);
      }
      this.setIndex(n), this.setAttribute("position", new ht(s, 3)), this.setAttribute("uv", new ht(o, 2)), this.setAttribute("normal", new ht(h, 3));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new N2(e.points, e.segments, e.phiStart, e.phiLength);
    }
  },
  ku = class U2 extends Bp {
    constructor(e = 1, i = 0) {
      let r = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1],
        a = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2];
      super(r, a, e, i), this.type = "OctahedronGeometry", this.parameters = {
        radius: e,
        detail: i
      };
    }
    static fromJSON(e) {
      return new U2(e.radius, e.detail);
    }
  },
  ia = class z2 extends ci {
    constructor(e = 1, i = 1, r = 1, a = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = {
        width: e,
        height: i,
        widthSegments: r,
        heightSegments: a
      };
      let n = e / 2,
        s = i / 2,
        o = Math.floor(r),
        l = Math.floor(a),
        h = o + 1,
        c = l + 1,
        u = e / o,
        f = i / l,
        d = [],
        _ = [],
        p = [],
        v = [];
      for (let m = 0; m < c; m++) {
        let g = m * f - s;
        for (let x = 0; x < h; x++) {
          let y = x * u - n;
          _.push(y, -g, 0), p.push(0, 0, 1), v.push(x / o), v.push(1 - m / l);
        }
      }
      for (let m = 0; m < l; m++) for (let g = 0; g < o; g++) {
        let x = g + h * m,
          y = g + h * (m + 1),
          M = g + 1 + h * (m + 1),
          b = g + 1 + h * m;
        d.push(x, y, b), d.push(y, M, b);
      }
      this.setIndex(d), this.setAttribute("position", new ht(_, 3)), this.setAttribute("normal", new ht(p, 3)), this.setAttribute("uv", new ht(v, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new z2(e.width, e.height, e.widthSegments, e.heightSegments);
    }
  },
  Ou = class k2 extends ci {
    constructor(e = 0.5, i = 1, r = 32, a = 1, n = 0, s = Math.PI * 2) {
      super(), this.type = "RingGeometry", this.parameters = {
        innerRadius: e,
        outerRadius: i,
        thetaSegments: r,
        phiSegments: a,
        thetaStart: n,
        thetaLength: s
      }, r = Math.max(3, r), a = Math.max(1, a);
      let o = [],
        l = [],
        h = [],
        c = [],
        u = e,
        f = (i - e) / a,
        d = new L(),
        _ = new ae();
      for (let p = 0; p <= a; p++) {
        for (let v = 0; v <= r; v++) {
          let m = n + v / r * s;
          d.x = u * Math.cos(m), d.y = u * Math.sin(m), l.push(d.x, d.y, d.z), h.push(0, 0, 1), _.x = (d.x / i + 1) / 2, _.y = (d.y / i + 1) / 2, c.push(_.x, _.y);
        }
        u += f;
      }
      for (let p = 0; p < a; p++) {
        let v = p * (r + 1);
        for (let m = 0; m < r; m++) {
          let g = m + v,
            x = g,
            y = g + r + 1,
            M = g + r + 2,
            b = g + 1;
          o.push(x, y, b), o.push(y, M, b);
        }
      }
      this.setIndex(o), this.setAttribute("position", new ht(l, 3)), this.setAttribute("normal", new ht(h, 3)), this.setAttribute("uv", new ht(c, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new k2(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
    }
  },
  cx = class O2 extends ci {
    constructor(e = new Wa([new ae(0, 0.5), new ae(-0.5, -0.5), new ae(0.5, -0.5)]), i = 12) {
      super(), this.type = "ShapeGeometry", this.parameters = {
        shapes: e,
        curveSegments: i
      };
      let r = [],
        a = [],
        n = [],
        s = [],
        o = 0,
        l = 0;
      if (Array.isArray(e) === !1) h(e);else for (let c = 0; c < e.length; c++) h(e[c]), this.addGroup(o, l, c), o += l, l = 0;
      this.setIndex(r), this.setAttribute("position", new ht(a, 3)), this.setAttribute("normal", new ht(n, 3)), this.setAttribute("uv", new ht(s, 2));
      function h(c) {
        let u = a.length / 3,
          f = c.extractPoints(i),
          d = f.shape,
          _ = f.holes;
        Yn.isClockWise(d) === !1 && (d = d.reverse());
        for (let v = 0, m = _.length; v < m; v++) {
          let g = _[v];
          Yn.isClockWise(g) === !0 && (_[v] = g.reverse());
        }
        let p = Yn.triangulateShape(d, _);
        for (let v = 0, m = _.length; v < m; v++) {
          let g = _[v];
          d = d.concat(g);
        }
        for (let v = 0, m = d.length; v < m; v++) {
          let g = d[v];
          a.push(g.x, g.y, 0), n.push(0, 0, 1), s.push(g.x, g.y);
        }
        for (let v = 0, m = p.length; v < m; v++) {
          let g = p[v],
            x = g[0] + u,
            y = g[1] + u,
            M = g[2] + u;
          r.push(x, y, M), l += 3;
        }
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    toJSON() {
      let e = super.toJSON(),
        i = this.parameters.shapes;
      return ux(i, e);
    }
    static fromJSON(e, i) {
      let r = [];
      for (let a = 0, n = e.shapes.length; a < n; a++) {
        let s = i[e.shapes[a]];
        r.push(s);
      }
      return new O2(r, e.curveSegments);
    }
  };
function ux(t, e) {
  if (e.shapes = [], Array.isArray(t)) for (let i = 0, r = t.length; i < r; i++) {
    let a = t[i];
    e.shapes.push(a.uuid);
  } else e.shapes.push(t.uuid);
  return e;
}
var xe = class F2 extends ci {
    constructor(e = 1, i = 32, r = 16, a = 0, n = Math.PI * 2, s = 0, o = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = {
        radius: e,
        widthSegments: i,
        heightSegments: r,
        phiStart: a,
        phiLength: n,
        thetaStart: s,
        thetaLength: o
      }, i = Math.max(3, Math.floor(i)), r = Math.max(2, Math.floor(r));
      let l = Math.min(s + o, Math.PI),
        h = 0,
        c = [],
        u = new L(),
        f = new L(),
        d = [],
        _ = [],
        p = [],
        v = [];
      for (let m = 0; m <= r; m++) {
        let g = [],
          x = m / r,
          y = 0;
        m === 0 && s === 0 ? y = 0.5 / i : m === r && l === Math.PI && (y = -0.5 / i);
        for (let M = 0; M <= i; M++) {
          let b = M / i;
          u.x = -e * Math.cos(a + b * n) * Math.sin(s + x * o), u.y = e * Math.cos(s + x * o), u.z = e * Math.sin(a + b * n) * Math.sin(s + x * o), _.push(u.x, u.y, u.z), f.copy(u).normalize(), p.push(f.x, f.y, f.z), v.push(b + y, 1 - x), g.push(h++);
        }
        c.push(g);
      }
      for (let m = 0; m < r; m++) for (let g = 0; g < i; g++) {
        let x = c[m][g + 1],
          y = c[m][g],
          M = c[m + 1][g],
          b = c[m + 1][g + 1];
        (m !== 0 || s > 0) && d.push(x, y, b), (m !== r - 1 || l < Math.PI) && d.push(y, M, b);
      }
      this.setIndex(d), this.setAttribute("position", new ht(_, 3)), this.setAttribute("normal", new ht(p, 3)), this.setAttribute("uv", new ht(v, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new F2(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
    }
  },
  Ke = class B2 extends ci {
    constructor(e = 1, i = 0.4, r = 12, a = 48, n = Math.PI * 2) {
      super(), this.type = "TorusGeometry", this.parameters = {
        radius: e,
        tube: i,
        radialSegments: r,
        tubularSegments: a,
        arc: n
      }, r = Math.floor(r), a = Math.floor(a);
      let s = [],
        o = [],
        l = [],
        h = [],
        c = new L(),
        u = new L(),
        f = new L();
      for (let d = 0; d <= r; d++) for (let _ = 0; _ <= a; _++) {
        let p = _ / a * n,
          v = d / r * Math.PI * 2;
        u.x = (e + i * Math.cos(v)) * Math.cos(p), u.y = (e + i * Math.cos(v)) * Math.sin(p), u.z = i * Math.sin(v), o.push(u.x, u.y, u.z), c.x = e * Math.cos(p), c.y = e * Math.sin(p), f.subVectors(u, c).normalize(), l.push(f.x, f.y, f.z), h.push(_ / a), h.push(d / r);
      }
      for (let d = 1; d <= r; d++) for (let _ = 1; _ <= a; _++) {
        let p = (a + 1) * d + _ - 1,
          v = (a + 1) * (d - 1) + _ - 1,
          m = (a + 1) * (d - 1) + _,
          g = (a + 1) * d + _;
        s.push(p, v, g), s.push(v, m, g);
      }
      this.setIndex(s), this.setAttribute("position", new ht(o, 3)), this.setAttribute("normal", new ht(l, 3)), this.setAttribute("uv", new ht(h, 2));
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    static fromJSON(e) {
      return new B2(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
    }
  },
  tm = class V2 extends ci {
    constructor(e = new Xp(new L(-1, -1, 0), new L(-1, 1, 0), new L(1, 1, 0)), i = 64, r = 1, a = 8, n = !1) {
      super(), this.type = "TubeGeometry", this.parameters = {
        path: e,
        tubularSegments: i,
        radius: r,
        radialSegments: a,
        closed: n
      };
      let s = e.computeFrenetFrames(i, n);
      this.tangents = s.tangents, this.normals = s.normals, this.binormals = s.binormals;
      let o = new L(),
        l = new L(),
        h = new ae(),
        c = new L(),
        u = [],
        f = [],
        d = [],
        _ = [];
      p(), this.setIndex(_), this.setAttribute("position", new ht(u, 3)), this.setAttribute("normal", new ht(f, 3)), this.setAttribute("uv", new ht(d, 2));
      function p() {
        for (let x = 0; x < i; x++) v(x);
        v(n === !1 ? i : 0), g(), m();
      }
      function v(x) {
        c = e.getPointAt(x / i, c);
        let y = s.normals[x],
          M = s.binormals[x];
        for (let b = 0; b <= a; b++) {
          let S = b / a * Math.PI * 2,
            T = Math.sin(S),
            w = -Math.cos(S);
          l.x = w * y.x + T * M.x, l.y = w * y.y + T * M.y, l.z = w * y.z + T * M.z, l.normalize(), f.push(l.x, l.y, l.z), o.x = c.x + r * l.x, o.y = c.y + r * l.y, o.z = c.z + r * l.z, u.push(o.x, o.y, o.z);
        }
      }
      function m() {
        for (let x = 1; x <= i; x++) for (let y = 1; y <= a; y++) {
          let M = (a + 1) * (x - 1) + (y - 1),
            b = (a + 1) * x + (y - 1),
            S = (a + 1) * x + y,
            T = (a + 1) * (x - 1) + y;
          _.push(M, b, T), _.push(b, S, T);
        }
      }
      function g() {
        for (let x = 0; x <= i; x++) for (let y = 0; y <= a; y++) h.x = x / i, h.y = y / a, d.push(h.x, h.y);
      }
    }
    copy(e) {
      return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.path = this.parameters.path.toJSON(), e;
    }
    static fromJSON(e) {
      return new V2(new L0[e.path.type]().fromJSON(e.path), e.tubularSegments, e.radius, e.radialSegments, e.closed);
    }
  },
  at = class extends Hn {
    constructor(t) {
      super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = {
        STANDARD: ""
      }, this.color = new ie(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ie(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Zf, this.normalScale = new ae(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ba(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.defines = {
        STANDARD: ""
      }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
    }
  },
  dx = class extends Hn {
    constructor(t) {
      super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Tv, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
    }
  },
  fx = class extends Hn {
    constructor(t) {
      super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
    }
  };
function N0(t, e) {
  return !t || t.constructor === e ? t : typeof e.BYTES_PER_ELEMENT == "number" ? new e(t) : Array.prototype.slice.call(t);
}
function px(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
var U0 = class {
    constructor(t, e, i, r) {
      this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = r !== void 0 ? r : new e.constructor(i), this.sampleValues = e, this.valueSize = i, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(t) {
      let e = this.parameterPositions,
        i = this._cachedIndex,
        r = e[i],
        a = e[i - 1];
      i: {
        e: {
          let n;
          t: {
            r: if (!(t < r)) {
              for (let s = i + 2;;) {
                if (r === void 0) {
                  if (t < a) break r;
                  return i = e.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
                }
                if (i === s) break;
                if (a = r, r = e[++i], t < r) break e;
              }
              n = e.length;
              break t;
            }
            if (!(t >= a)) {
              let s = e[1];
              t < s && (i = 2, a = s);
              for (let o = i - 2;;) {
                if (a === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (i === o) break;
                if (r = a, a = e[--i - 1], t >= a) break e;
              }
              n = i, i = 0;
              break t;
            }
            break i;
          }
          for (; i < n;) {
            let s = i + n >>> 1;
            t < e[s] ? n = s : i = s + 1;
          }
          if (r = e[i], a = e[i - 1], a === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (r === void 0) return i = e.length, this._cachedIndex = i, this.copySampleValue_(i - 1);
        }
        this._cachedIndex = i, this.intervalChanged_(i, a, r);
      }
      return this.interpolate_(i, a, t, r);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t) {
      let e = this.resultBuffer,
        i = this.sampleValues,
        r = this.valueSize,
        a = t * r;
      for (let n = 0; n !== r; ++n) e[n] = i[a + n];
      return e;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {}
  },
  mx = class extends U0 {
    constructor(t, e, i, r) {
      super(t, e, i, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
        endingStart: qf,
        endingEnd: qf
      };
    }
    intervalChanged_(t, e, i) {
      let r = this.parameterPositions,
        a = t - 2,
        n = t + 1,
        s = r[a],
        o = r[n];
      if (s === void 0) switch (this.getSettings_().endingStart) {
        case Yf:
          a = t, s = 2 * e - i;
          break;
        case jf:
          a = r.length - 2, s = e + r[a] - r[a + 1];
          break;
        default:
          a = t, s = i;
      }
      if (o === void 0) switch (this.getSettings_().endingEnd) {
        case Yf:
          n = t, o = 2 * i - e;
          break;
        case jf:
          n = 1, o = i + r[1] - r[0];
          break;
        default:
          n = t - 1, o = e;
      }
      let l = (i - e) * 0.5,
        h = this.valueSize;
      this._weightPrev = l / (e - s), this._weightNext = l / (o - i), this._offsetPrev = a * h, this._offsetNext = n * h;
    }
    interpolate_(t, e, i, r) {
      let a = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        o = t * s,
        l = o - s,
        h = this._offsetPrev,
        c = this._offsetNext,
        u = this._weightPrev,
        f = this._weightNext,
        d = (i - e) / (r - e),
        _ = d * d,
        p = _ * d,
        v = -u * p + 2 * u * _ - u * d,
        m = (1 + u) * p + (-1.5 - 2 * u) * _ + (-0.5 + u) * d + 1,
        g = (-1 - f) * p + (1.5 + f) * _ + 0.5 * d,
        x = f * p - f * _;
      for (let y = 0; y !== s; ++y) a[y] = v * n[h + y] + m * n[l + y] + g * n[o + y] + x * n[c + y];
      return a;
    }
  },
  gx = class extends U0 {
    constructor(t, e, i, r) {
      super(t, e, i, r);
    }
    interpolate_(t, e, i, r) {
      let a = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        o = t * s,
        l = o - s,
        h = (i - e) / (r - e),
        c = 1 - h;
      for (let u = 0; u !== s; ++u) a[u] = n[l + u] * c + n[o + u] * h;
      return a;
    }
  },
  vx = class extends U0 {
    constructor(t, e, i, r) {
      super(t, e, i, r);
    }
    interpolate_(t) {
      return this.copySampleValue_(t - 1);
    }
  },
  ba = class {
    constructor(t, e, i, r) {
      if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
      this.name = t, this.times = N0(e, this.TimeBufferType), this.values = N0(i, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
    }
    static toJSON(t) {
      let e = t.constructor,
        i;
      if (e.toJSON !== this.toJSON) i = e.toJSON(t);else {
        i = {
          name: t.name,
          times: N0(t.times, Array),
          values: N0(t.values, Array)
        };
        let r = t.getInterpolation();
        r !== t.DefaultInterpolation && (i.interpolation = r);
      }
      return i.type = t.ValueTypeName, i;
    }
    InterpolantFactoryMethodDiscrete(t) {
      return new vx(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodLinear(t) {
      return new gx(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodSmooth(t) {
      return new mx(this.times, this.values, this.getValueSize(), t);
    }
    setInterpolation(t) {
      let e;
      switch (t) {
        case r0:
          e = this.InterpolantFactoryMethodDiscrete;
          break;
        case Zc:
          e = this.InterpolantFactoryMethodLinear;
          break;
        case Jc:
          e = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (e === void 0) {
        let i = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);
        return console.warn("THREE.KeyframeTrack:", i), this;
      }
      return this.createInterpolant = e, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return r0;
        case this.InterpolantFactoryMethodLinear:
          return Zc;
        case this.InterpolantFactoryMethodSmooth:
          return Jc;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(t) {
      if (t !== 0) {
        let e = this.times;
        for (let i = 0, r = e.length; i !== r; ++i) e[i] += t;
      }
      return this;
    }
    scale(t) {
      if (t !== 1) {
        let e = this.times;
        for (let i = 0, r = e.length; i !== r; ++i) e[i] *= t;
      }
      return this;
    }
    trim(t, e) {
      let i = this.times,
        r = i.length,
        a = 0,
        n = r - 1;
      for (; a !== r && i[a] < t;) ++a;
      for (; n !== -1 && i[n] > e;) --n;
      if (++n, a !== 0 || n !== r) {
        a >= n && (n = Math.max(n, 1), a = n - 1);
        let s = this.getValueSize();
        this.times = i.slice(a, n), this.values = this.values.slice(a * s, n * s);
      }
      return this;
    }
    validate() {
      let t = !0,
        e = this.getValueSize();
      e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = !1);
      let i = this.times,
        r = this.values,
        a = i.length;
      a === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1);
      let n = null;
      for (let s = 0; s !== a; s++) {
        let o = i[s];
        if (typeof o == "number" && isNaN(o)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, s, o), t = !1;
          break;
        }
        if (n !== null && n > o) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, s, o, n), t = !1;
          break;
        }
        n = o;
      }
      if (r !== void 0 && px(r)) for (let s = 0, o = r.length; s !== o; ++s) {
        let l = r[s];
        if (isNaN(l)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, s, l), t = !1;
          break;
        }
      }
      return t;
    }
    optimize() {
      let t = this.times.slice(),
        e = this.values.slice(),
        i = this.getValueSize(),
        r = this.getInterpolation() === Jc,
        a = t.length - 1,
        n = 1;
      for (let s = 1; s < a; ++s) {
        let o = !1,
          l = t[s],
          h = t[s + 1];
        if (l !== h && (s !== 1 || l !== t[0])) if (r) o = !0;else {
          let c = s * i,
            u = c - i,
            f = c + i;
          for (let d = 0; d !== i; ++d) {
            let _ = e[c + d];
            if (_ !== e[u + d] || _ !== e[f + d]) {
              o = !0;
              break;
            }
          }
        }
        if (o) {
          if (s !== n) {
            t[n] = t[s];
            let c = s * i,
              u = n * i;
            for (let f = 0; f !== i; ++f) e[u + f] = e[c + f];
          }
          ++n;
        }
      }
      if (a > 0) {
        t[n] = t[a];
        for (let s = a * i, o = n * i, l = 0; l !== i; ++l) e[o + l] = e[s + l];
        ++n;
      }
      return n !== t.length ? (this.times = t.slice(0, n), this.values = e.slice(0, n * i)) : (this.times = t, this.values = e), this;
    }
    clone() {
      let t = this.times.slice(),
        e = this.values.slice(),
        i = this.constructor,
        r = new i(this.name, t, e);
      return r.createInterpolant = this.createInterpolant, r;
    }
  };
ba.prototype.ValueTypeName = "", ba.prototype.TimeBufferType = Float32Array, ba.prototype.ValueBufferType = Float32Array, ba.prototype.DefaultInterpolation = Zc;
var el = class extends ba {
  constructor(t, e, i) {
    super(t, e, i);
  }
};
el.prototype.ValueTypeName = "bool", el.prototype.ValueBufferType = Array, el.prototype.DefaultInterpolation = r0, el.prototype.InterpolantFactoryMethodLinear = void 0, el.prototype.InterpolantFactoryMethodSmooth = void 0;
var _x = class extends ba {
  constructor(t, e, i, r) {
    super(t, e, i, r);
  }
};
_x.prototype.ValueTypeName = "color";
var xx = class extends ba {
  constructor(t, e, i, r) {
    super(t, e, i, r);
  }
};
xx.prototype.ValueTypeName = "number";
var yx = class extends U0 {
    constructor(t, e, i, r) {
      super(t, e, i, r);
    }
    interpolate_(t, e, i, r) {
      let a = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        o = (i - e) / (r - e),
        l = t * s;
      for (let h = l + s; l !== h; l += 4) mn.slerpFlat(a, 0, n, l - s, n, l, o);
      return a;
    }
  },
  im = class extends ba {
    constructor(t, e, i, r) {
      super(t, e, i, r);
    }
    InterpolantFactoryMethodLinear(t) {
      return new yx(this.times, this.values, this.getValueSize(), t);
    }
  };
im.prototype.ValueTypeName = "quaternion", im.prototype.InterpolantFactoryMethodSmooth = void 0;
var tl = class extends ba {
  constructor(t, e, i) {
    super(t, e, i);
  }
};
tl.prototype.ValueTypeName = "string", tl.prototype.ValueBufferType = Array, tl.prototype.DefaultInterpolation = r0, tl.prototype.InterpolantFactoryMethodLinear = void 0, tl.prototype.InterpolantFactoryMethodSmooth = void 0;
var Mx = class extends ba {
  constructor(t, e, i, r) {
    super(t, e, i, r);
  }
};
Mx.prototype.ValueTypeName = "vector";
var bx = class {
    constructor(t, e, i) {
      let r = this,
        a = !1,
        n = 0,
        s = 0,
        o,
        l = [];
      this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = i, this.abortController = new AbortController(), this.itemStart = function (h) {
        s++, a === !1 && r.onStart !== void 0 && r.onStart(h, n, s), a = !0;
      }, this.itemEnd = function (h) {
        n++, r.onProgress !== void 0 && r.onProgress(h, n, s), n === s && (a = !1, r.onLoad !== void 0 && r.onLoad());
      }, this.itemError = function (h) {
        r.onError !== void 0 && r.onError(h);
      }, this.resolveURL = function (h) {
        return o ? o(h) : h;
      }, this.setURLModifier = function (h) {
        return o = h, this;
      }, this.addHandler = function (h, c) {
        return l.push(h, c), this;
      }, this.removeHandler = function (h) {
        let c = l.indexOf(h);
        return c !== -1 && l.splice(c, 2), this;
      }, this.getHandler = function (h) {
        for (let c = 0, u = l.length; c < u; c += 2) {
          let f = l[c],
            d = l[c + 1];
          if (f.global && (f.lastIndex = 0), f.test(h)) return d;
        }
        return null;
      }, this.abort = function () {
        return this.abortController.abort(), this.abortController = new AbortController(), this;
      };
    }
  },
  wx = new bx(),
  Sx = class {
    constructor(t) {
      this.manager = t !== void 0 ? t : wx, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {}
    loadAsync(t, e) {
      let i = this;
      return new Promise(function (r, a) {
        i.load(t, r, e, a);
      });
    }
    parse() {}
    setCrossOrigin(t) {
      return this.crossOrigin = t, this;
    }
    setWithCredentials(t) {
      return this.withCredentials = t, this;
    }
    setPath(t) {
      return this.path = t, this;
    }
    setResourcePath(t) {
      return this.resourcePath = t, this;
    }
    setRequestHeader(t) {
      return this.requestHeader = t, this;
    }
    abort() {
      return this;
    }
  };
Sx.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Ex = class extends Qi {
    constructor(t, e = 1) {
      super(), this.isLight = !0, this.type = "Light", this.color = new ie(t), this.intensity = e;
    }
    dispose() {}
    copy(t, e) {
      return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
    }
  },
  Fu = new Qt(),
  rm = new L(),
  am = new L(),
  Tx = class {
    constructor(t) {
      this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ae(512, 512), this.mapType = ga, this.map = null, this.mapPass = null, this.matrix = new Qt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Au(), this._frameExtents = new ae(1, 1), this._viewportCount = 1, this._viewports = [new wi(0, 0, 1, 1)];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(t) {
      let e = this.camera,
        i = this.matrix;
      rm.setFromMatrixPosition(t.matrixWorld), e.position.copy(rm), am.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(am), e.updateMatrixWorld(), Fu.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Fu, e.coordinateSystem, e.reversedDepth), e.reversedDepth ? i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : i.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), i.multiply(Fu);
    }
    getViewport(t) {
      return this._viewports[t];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(t) {
      return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let t = {};
      return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
    }
  },
  nm = class extends Mp {
    constructor(t = -1, e = 1, i = 1, r = -1, a = 0.1, n = 2e3) {
      super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = i, this.bottom = r, this.near = a, this.far = n, this.updateProjectionMatrix();
    }
    copy(t, e) {
      return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
    }
    setViewOffset(t, e, i, r, a, n) {
      this.view === null && (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = i, this.view.offsetY = r, this.view.width = a, this.view.height = n, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let t = (this.right - this.left) / (2 * this.zoom),
        e = (this.top - this.bottom) / (2 * this.zoom),
        i = (this.right + this.left) / 2,
        r = (this.top + this.bottom) / 2,
        a = i - t,
        n = i + t,
        s = r + e,
        o = r - e;
      if (this.view !== null && this.view.enabled) {
        let l = (this.right - this.left) / this.view.fullWidth / this.zoom,
          h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        a += l * this.view.offsetX, n = a + l * this.view.width, s -= h * this.view.offsetY, o = s - h * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(a, n, s, o, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
    }
  },
  Ax = class extends Tx {
    constructor() {
      super(new nm(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
    }
  },
  Rx = class extends Ex {
    constructor(t, e) {
      super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Qi.DEFAULT_UP), this.updateMatrix(), this.target = new Qi(), this.shadow = new Ax();
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t) {
      return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
    }
  },
  Cx = class extends Rr {
    constructor(t = []) {
      super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = t;
    }
  },
  Bu = "\\[\\]\\.:\\/",
  Ix = new RegExp("[" + Bu + "]", "g"),
  Vu = "[^" + Bu + "]",
  Lx = "[^" + Bu.replace("\\.", "") + "]",
  Px = /((?:WC+[\/:])*)/.source.replace("WC", Vu),
  Dx = /(WCOD+)?/.source.replace("WCOD", Lx),
  Nx = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Vu),
  Ux = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Vu),
  zx = new RegExp("^" + Px + Dx + Nx + Ux + "$"),
  kx = ["material", "materials", "bones", "map"],
  Ox = class {
    constructor(t, e, i) {
      let r = i || yi.parseTrackName(e);
      this._targetGroup = t, this._bindings = t.subscribe_(e, r);
    }
    getValue(t, e) {
      this.bind();
      let i = this._targetGroup.nCachedObjects_,
        r = this._bindings[i];
      r !== void 0 && r.getValue(t, e);
    }
    setValue(t, e) {
      let i = this._bindings;
      for (let r = this._targetGroup.nCachedObjects_, a = i.length; r !== a; ++r) i[r].setValue(t, e);
    }
    bind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e) t[e].bind();
    }
    unbind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, i = t.length; e !== i; ++e) t[e].unbind();
    }
  },
  yi = class Ao {
    constructor(e, i, r) {
      this.path = i, this.parsedPath = r || Ao.parseTrackName(i), this.node = Ao.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(e, i, r) {
      return e && e.isAnimationObjectGroup ? new Ao.Composite(e, i, r) : new Ao(e, i, r);
    }
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, "_").replace(Ix, "");
    }
    static parseTrackName(e) {
      let i = zx.exec(e);
      if (i === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
      let r = {
          nodeName: i[2],
          objectName: i[3],
          objectIndex: i[4],
          propertyName: i[5],
          propertyIndex: i[6]
        },
        a = r.nodeName && r.nodeName.lastIndexOf(".");
      if (a !== void 0 && a !== -1) {
        let n = r.nodeName.substring(a + 1);
        kx.indexOf(n) !== -1 && (r.nodeName = r.nodeName.substring(0, a), r.objectName = n);
      }
      if (r.propertyName === null || r.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
      return r;
    }
    static findNode(e, i) {
      if (i === void 0 || i === "" || i === "." || i === -1 || i === e.name || i === e.uuid) return e;
      if (e.skeleton) {
        let r = e.skeleton.getBoneByName(i);
        if (r !== void 0) return r;
      }
      if (e.children) {
        let r = function (n) {
            for (let s = 0; s < n.length; s++) {
              let o = n[s];
              if (o.name === i || o.uuid === i) return o;
              let l = r(o.children);
              if (l) return l;
            }
            return null;
          },
          a = r(e.children);
        if (a) return a;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(e, i) {
      e[i] = this.targetObject[this.propertyName];
    }
    _getValue_array(e, i) {
      let r = this.resolvedProperty;
      for (let a = 0, n = r.length; a !== n; ++a) e[i++] = r[a];
    }
    _getValue_arrayElement(e, i) {
      e[i] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, i) {
      this.resolvedProperty.toArray(e, i);
    }
    _setValue_direct(e, i) {
      this.targetObject[this.propertyName] = e[i];
    }
    _setValue_direct_setNeedsUpdate(e, i) {
      this.targetObject[this.propertyName] = e[i], this.targetObject.needsUpdate = !0;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, i) {
      this.targetObject[this.propertyName] = e[i], this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_array(e, i) {
      let r = this.resolvedProperty;
      for (let a = 0, n = r.length; a !== n; ++a) r[a] = e[i++];
    }
    _setValue_array_setNeedsUpdate(e, i) {
      let r = this.resolvedProperty;
      for (let a = 0, n = r.length; a !== n; ++a) r[a] = e[i++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, i) {
      let r = this.resolvedProperty;
      for (let a = 0, n = r.length; a !== n; ++a) r[a] = e[i++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(e, i) {
      this.resolvedProperty[this.propertyIndex] = e[i];
    }
    _setValue_arrayElement_setNeedsUpdate(e, i) {
      this.resolvedProperty[this.propertyIndex] = e[i], this.targetObject.needsUpdate = !0;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, i) {
      this.resolvedProperty[this.propertyIndex] = e[i], this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_fromArray(e, i) {
      this.resolvedProperty.fromArray(e, i);
    }
    _setValue_fromArray_setNeedsUpdate(e, i) {
      this.resolvedProperty.fromArray(e, i), this.targetObject.needsUpdate = !0;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, i) {
      this.resolvedProperty.fromArray(e, i), this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _getValue_unbound(e, i) {
      this.bind(), this.getValue(e, i);
    }
    _setValue_unbound(e, i) {
      this.bind(), this.setValue(e, i);
    }
    bind() {
      let e = this.node,
        i = this.parsedPath,
        r = i.objectName,
        a = i.propertyName,
        n = i.propertyIndex;
      if (e || (e = Ao.findNode(this.rootNode, i.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
        console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (r) {
        let h = i.objectIndex;
        switch (r) {
          case "materials":
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.materials) {
              console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) {
              console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            e = e.skeleton.bones;
            for (let c = 0; c < e.length; c++) if (e[c].name === h) {
              h = c;
              break;
            }
            break;
          case "map":
            if ("map" in e) {
              e = e.map;
              break;
            }
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.map) {
              console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
              return;
            }
            e = e.material.map;
            break;
          default:
            if (e[r] === void 0) {
              console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            e = e[r];
        }
        if (h !== void 0) {
          if (e[h] === void 0) {
            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
            return;
          }
          e = e[h];
        }
      }
      let s = e[a];
      if (s === void 0) {
        let h = i.nodeName;
        console.error("THREE.PropertyBinding: Trying to update property for track: " + h + "." + a + " but it wasn't found.", e);
        return;
      }
      let o = this.Versioning.None;
      this.targetObject = e, e.isMaterial === !0 ? o = this.Versioning.NeedsUpdate : e.isObject3D === !0 && (o = this.Versioning.MatrixWorldNeedsUpdate);
      let l = this.BindingType.Direct;
      if (n !== void 0) {
        if (a === "morphTargetInfluences") {
          if (!e.geometry) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!e.geometry.morphAttributes) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          e.morphTargetDictionary[n] !== void 0 && (n = e.morphTargetDictionary[n]);
        }
        l = this.BindingType.ArrayElement, this.resolvedProperty = s, this.propertyIndex = n;
      } else s.fromArray !== void 0 && s.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = s) : Array.isArray(s) ? (l = this.BindingType.EntireArray, this.resolvedProperty = s) : this.propertyName = a;
      this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
yi.Composite = Ox, yi.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3
}, yi.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2
}, yi.prototype.GetterByBindingType = [yi.prototype._getValue_direct, yi.prototype._getValue_array, yi.prototype._getValue_arrayElement, yi.prototype._getValue_toArray], yi.prototype.SetterByBindingTypeAndVersioning = [[yi.prototype._setValue_direct, yi.prototype._setValue_direct_setNeedsUpdate, yi.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [yi.prototype._setValue_array, yi.prototype._setValue_array_setNeedsUpdate, yi.prototype._setValue_array_setMatrixWorldNeedsUpdate], [yi.prototype._setValue_arrayElement, yi.prototype._setValue_arrayElement_setNeedsUpdate, yi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [yi.prototype._setValue_fromArray, yi.prototype._setValue_fromArray_setNeedsUpdate, yi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var ZE = new Float32Array(1),
  sm = new Qt(),
  Fx = class {
    constructor(t, e, i = 0, r = 1 / 0) {
      this.ray = new cu(t, e), this.near = i, this.far = r, this.camera = null, this.layers = new uu(), this.params = {
        Mesh: {},
        Line: {
          threshold: 1
        },
        LOD: {},
        Points: {
          threshold: 1
        },
        Sprite: {}
      };
    }
    set(t, e) {
      this.ray.set(t, e);
    }
    setFromCamera(t, e) {
      e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
    }
    setFromXRController(t) {
      return sm.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(sm), this;
    }
    intersectObject(t, e = !0, i = []) {
      return Hu(t, this, i, e), i.sort(om), i;
    }
    intersectObjects(t, e = !0, i = []) {
      for (let r = 0, a = t.length; r < a; r++) Hu(t[r], this, i, e);
      return i.sort(om), i;
    }
  };
function om(t, e) {
  return t.distance - e.distance;
}
function Hu(t, e, i, r) {
  let a = !0;
  if (t.layers.test(e.layers) && t.raycast(e, i) === !1 && (a = !1), a === !0 && r === !0) {
    let n = t.children;
    for (let s = 0, o = n.length; s < o; s++) Hu(n[s], e, i, !0);
  }
}
function lm(t, e, i, r) {
  let a = Bx(r);
  switch (i) {
    case Gf:
      return t * e;
    case vc:
      return t * e / a.components * a.byteLength;
    case _c:
      return t * e / a.components * a.byteLength;
    case Xf:
      return t * e * 2 / a.components * a.byteLength;
    case xc:
      return t * e * 2 / a.components * a.byteLength;
    case Wf:
      return t * e * 3 / a.components * a.byteLength;
    case Kr:
      return t * e * 4 / a.components * a.byteLength;
    case yc:
      return t * e * 4 / a.components * a.byteLength;
    case Ql:
    case e0:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case t0:
    case i0:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case bc:
    case Sc:
      return Math.max(t, 16) * Math.max(e, 8) / 4;
    case Mc:
    case wc:
      return Math.max(t, 8) * Math.max(e, 8) / 2;
    case Ec:
    case Tc:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ac:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Rc:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Cc:
      return Math.floor((t + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Ic:
      return Math.floor((t + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Lc:
      return Math.floor((t + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Pc:
      return Math.floor((t + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Dc:
      return Math.floor((t + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Nc:
      return Math.floor((t + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Uc:
      return Math.floor((t + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case zc:
      return Math.floor((t + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case kc:
      return Math.floor((t + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Oc:
      return Math.floor((t + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Fc:
      return Math.floor((t + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Bc:
      return Math.floor((t + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Vc:
      return Math.floor((t + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Hc:
    case Gc:
    case Wc:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
    case Xc:
    case qc:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 8;
    case Yc:
    case jc:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${i} format.`);
}
function Bx(t) {
  switch (t) {
    case ga:
    case Ff:
      return {
        byteLength: 1,
        components: 1
      };
    case Io:
    case Bf:
    case Lo:
      return {
        byteLength: 2,
        components: 1
      };
    case mc:
    case gc:
      return {
        byteLength: 2,
        components: 4
      };
    case kn:
    case pc:
    case va:
      return {
        byteLength: 4,
        components: 1
      };
    case Vf:
    case Hf:
      return {
        byteLength: 4,
        components: 3
      };
  }
  throw new Error(`Unknown texture type ${t}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
  detail: {
    revision: "180"
  }
})), typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function hm() {
  let t = null,
    e = !1,
    i = null,
    r = null;
  function a(n, s) {
    i(n, s), r = t.requestAnimationFrame(a);
  }
  return {
    start: function () {
      e !== !0 && i !== null && (r = t.requestAnimationFrame(a), e = !0);
    },
    stop: function () {
      t.cancelAnimationFrame(r), e = !1;
    },
    setAnimationLoop: function (n) {
      i = n;
    },
    setContext: function (n) {
      t = n;
    }
  };
}
function Vx(t) {
  let e = new WeakMap();
  function i(o, l) {
    let h = o.array,
      c = o.usage,
      u = h.byteLength,
      f = t.createBuffer();
    t.bindBuffer(l, f), t.bufferData(l, h, c), o.onUploadCallback();
    let d;
    if (h instanceof Float32Array) d = t.FLOAT;else if (typeof Float16Array < "u" && h instanceof Float16Array) d = t.HALF_FLOAT;else if (h instanceof Uint16Array) o.isFloat16BufferAttribute ? d = t.HALF_FLOAT : d = t.UNSIGNED_SHORT;else if (h instanceof Int16Array) d = t.SHORT;else if (h instanceof Uint32Array) d = t.UNSIGNED_INT;else if (h instanceof Int32Array) d = t.INT;else if (h instanceof Int8Array) d = t.BYTE;else if (h instanceof Uint8Array) d = t.UNSIGNED_BYTE;else if (h instanceof Uint8ClampedArray) d = t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
    return {
      buffer: f,
      type: d,
      bytesPerElement: h.BYTES_PER_ELEMENT,
      version: o.version,
      size: u
    };
  }
  function r(o, l, h) {
    let c = l.array,
      u = l.updateRanges;
    if (t.bindBuffer(h, o), u.length === 0) t.bufferSubData(h, 0, c);else {
      u.sort((d, _) => d.start - _.start);
      let f = 0;
      for (let d = 1; d < u.length; d++) {
        let _ = u[f],
          p = u[d];
        p.start <= _.start + _.count + 1 ? _.count = Math.max(_.count, p.start + p.count - _.start) : (++f, u[f] = p);
      }
      u.length = f + 1;
      for (let d = 0, _ = u.length; d < _; d++) {
        let p = u[d];
        t.bufferSubData(h, p.start * c.BYTES_PER_ELEMENT, c, p.start, p.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function a(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function n(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = e.get(o);
    l && (t.deleteBuffer(l.buffer), e.delete(o));
  }
  function s(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let c = e.get(o);
      (!c || c.version < o.version) && e.set(o, {
        buffer: o.buffer,
        type: o.type,
        bytesPerElement: o.elementSize,
        version: o.version
      });
      return;
    }
    let h = e.get(o);
    if (h === void 0) e.set(o, i(o, l));else if (h.version < o.version) {
      if (h.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      r(h.buffer, o, l), h.version = o.version;
    }
  }
  return {
    get: a,
    remove: n,
    update: s
  };
}
var Hx = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  Gx = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  Wx = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  Xx = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  qx = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  Yx = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  jx = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  Zx = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  Jx = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  Kx = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  $x = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  Qx = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  ey = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  ty = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  iy = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  ry = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  ay = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  ny = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  sy = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  oy = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  ly = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  hy = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  cy = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  uy = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  dy = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  fy = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  py = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  my = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  gy = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  vy = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  _y = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  xy = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  yy = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  My = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
  by = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  wy = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  Sy = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  Ey = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  Ty = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  Ay = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  Ry = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  Cy = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  Iy = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  Ly = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  Py = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  Dy = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  Ny = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  Uy = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  zy = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  ky = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  Oy = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  Fy = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  By = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  Vy = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  Hy = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  Gy = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  Wy = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  Xy = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  qy = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Yy = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  jy = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  Zy = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  Jy = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  Ky = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  $y = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  Qy = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  e5 = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  t5 = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  i5 = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  r5 = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  a5 = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  n5 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  s5 = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  o5 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  l5 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  h5 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  c5 = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  u5 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  d5 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  f5 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  p5 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  m5 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  g5 = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  v5 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  _5 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  x5 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  y5 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  M5 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  b5 = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  w5 = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  S5 = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  E5 = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  T5 = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  A5 = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  R5 = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  C5 = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  I5 = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  L5 = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  P5 = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  D5 = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  N5 = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  U5 = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  z5 = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  k5 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  O5 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  F5 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  B5 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  V5 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  H5 = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  G5 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  W5 = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  X5 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  q5 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Y5 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  j5 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  Z5 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  J5 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  K5 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  $5 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Q5 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  eM = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  tM = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  iM = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  rM = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  aM = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  nM = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  sM = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  oM = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  lM = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  hM = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  cM = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  uM = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  dM = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  fM = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  pM = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  mM = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  gM = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  vM = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  _M = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  xM = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  yM = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  gt = {
    alphahash_fragment: Hx,
    alphahash_pars_fragment: Gx,
    alphamap_fragment: Wx,
    alphamap_pars_fragment: Xx,
    alphatest_fragment: qx,
    alphatest_pars_fragment: Yx,
    aomap_fragment: jx,
    aomap_pars_fragment: Zx,
    batching_pars_vertex: Jx,
    batching_vertex: Kx,
    begin_vertex: $x,
    beginnormal_vertex: Qx,
    bsdfs: ey,
    iridescence_fragment: ty,
    bumpmap_pars_fragment: iy,
    clipping_planes_fragment: ry,
    clipping_planes_pars_fragment: ay,
    clipping_planes_pars_vertex: ny,
    clipping_planes_vertex: sy,
    color_fragment: oy,
    color_pars_fragment: ly,
    color_pars_vertex: hy,
    color_vertex: cy,
    common: uy,
    cube_uv_reflection_fragment: dy,
    defaultnormal_vertex: fy,
    displacementmap_pars_vertex: py,
    displacementmap_vertex: my,
    emissivemap_fragment: gy,
    emissivemap_pars_fragment: vy,
    colorspace_fragment: _y,
    colorspace_pars_fragment: xy,
    envmap_fragment: yy,
    envmap_common_pars_fragment: My,
    envmap_pars_fragment: by,
    envmap_pars_vertex: wy,
    envmap_physical_pars_fragment: Ny,
    envmap_vertex: Sy,
    fog_vertex: Ey,
    fog_pars_vertex: Ty,
    fog_fragment: Ay,
    fog_pars_fragment: Ry,
    gradientmap_pars_fragment: Cy,
    lightmap_pars_fragment: Iy,
    lights_lambert_fragment: Ly,
    lights_lambert_pars_fragment: Py,
    lights_pars_begin: Dy,
    lights_toon_fragment: Uy,
    lights_toon_pars_fragment: zy,
    lights_phong_fragment: ky,
    lights_phong_pars_fragment: Oy,
    lights_physical_fragment: Fy,
    lights_physical_pars_fragment: By,
    lights_fragment_begin: Vy,
    lights_fragment_maps: Hy,
    lights_fragment_end: Gy,
    logdepthbuf_fragment: Wy,
    logdepthbuf_pars_fragment: Xy,
    logdepthbuf_pars_vertex: qy,
    logdepthbuf_vertex: Yy,
    map_fragment: jy,
    map_pars_fragment: Zy,
    map_particle_fragment: Jy,
    map_particle_pars_fragment: Ky,
    metalnessmap_fragment: $y,
    metalnessmap_pars_fragment: Qy,
    morphinstance_vertex: e5,
    morphcolor_vertex: t5,
    morphnormal_vertex: i5,
    morphtarget_pars_vertex: r5,
    morphtarget_vertex: a5,
    normal_fragment_begin: n5,
    normal_fragment_maps: s5,
    normal_pars_fragment: o5,
    normal_pars_vertex: l5,
    normal_vertex: h5,
    normalmap_pars_fragment: c5,
    clearcoat_normal_fragment_begin: u5,
    clearcoat_normal_fragment_maps: d5,
    clearcoat_pars_fragment: f5,
    iridescence_pars_fragment: p5,
    opaque_fragment: m5,
    packing: g5,
    premultiplied_alpha_fragment: v5,
    project_vertex: _5,
    dithering_fragment: x5,
    dithering_pars_fragment: y5,
    roughnessmap_fragment: M5,
    roughnessmap_pars_fragment: b5,
    shadowmap_pars_fragment: w5,
    shadowmap_pars_vertex: S5,
    shadowmap_vertex: E5,
    shadowmask_pars_fragment: T5,
    skinbase_vertex: A5,
    skinning_pars_vertex: R5,
    skinning_vertex: C5,
    skinnormal_vertex: I5,
    specularmap_fragment: L5,
    specularmap_pars_fragment: P5,
    tonemapping_fragment: D5,
    tonemapping_pars_fragment: N5,
    transmission_fragment: U5,
    transmission_pars_fragment: z5,
    uv_pars_fragment: k5,
    uv_pars_vertex: O5,
    uv_vertex: F5,
    worldpos_vertex: B5,
    background_vert: V5,
    background_frag: H5,
    backgroundCube_vert: G5,
    backgroundCube_frag: W5,
    cube_vert: X5,
    cube_frag: q5,
    depth_vert: Y5,
    depth_frag: j5,
    distanceRGBA_vert: Z5,
    distanceRGBA_frag: J5,
    equirect_vert: K5,
    equirect_frag: $5,
    linedashed_vert: Q5,
    linedashed_frag: eM,
    meshbasic_vert: tM,
    meshbasic_frag: iM,
    meshlambert_vert: rM,
    meshlambert_frag: aM,
    meshmatcap_vert: nM,
    meshmatcap_frag: sM,
    meshnormal_vert: oM,
    meshnormal_frag: lM,
    meshphong_vert: hM,
    meshphong_frag: cM,
    meshphysical_vert: uM,
    meshphysical_frag: dM,
    meshtoon_vert: fM,
    meshtoon_frag: pM,
    points_vert: mM,
    points_frag: gM,
    shadow_vert: vM,
    shadow_frag: _M,
    sprite_vert: xM,
    sprite_frag: yM
  },
  Ce = {
    common: {
      diffuse: {
        value: new ie(16777215)
      },
      opacity: {
        value: 1
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new yt()
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new yt()
      },
      alphaTest: {
        value: 0
      }
    },
    specularmap: {
      specularMap: {
        value: null
      },
      specularMapTransform: {
        value: new yt()
      }
    },
    envmap: {
      envMap: {
        value: null
      },
      envMapRotation: {
        value: new yt()
      },
      flipEnvMap: {
        value: -1
      },
      reflectivity: {
        value: 1
      },
      ior: {
        value: 1.5
      },
      refractionRatio: {
        value: 0.98
      }
    },
    aomap: {
      aoMap: {
        value: null
      },
      aoMapIntensity: {
        value: 1
      },
      aoMapTransform: {
        value: new yt()
      }
    },
    lightmap: {
      lightMap: {
        value: null
      },
      lightMapIntensity: {
        value: 1
      },
      lightMapTransform: {
        value: new yt()
      }
    },
    bumpmap: {
      bumpMap: {
        value: null
      },
      bumpMapTransform: {
        value: new yt()
      },
      bumpScale: {
        value: 1
      }
    },
    normalmap: {
      normalMap: {
        value: null
      },
      normalMapTransform: {
        value: new yt()
      },
      normalScale: {
        value: new ae(1, 1)
      }
    },
    displacementmap: {
      displacementMap: {
        value: null
      },
      displacementMapTransform: {
        value: new yt()
      },
      displacementScale: {
        value: 1
      },
      displacementBias: {
        value: 0
      }
    },
    emissivemap: {
      emissiveMap: {
        value: null
      },
      emissiveMapTransform: {
        value: new yt()
      }
    },
    metalnessmap: {
      metalnessMap: {
        value: null
      },
      metalnessMapTransform: {
        value: new yt()
      }
    },
    roughnessmap: {
      roughnessMap: {
        value: null
      },
      roughnessMapTransform: {
        value: new yt()
      }
    },
    gradientmap: {
      gradientMap: {
        value: null
      }
    },
    fog: {
      fogDensity: {
        value: 25e-5
      },
      fogNear: {
        value: 1
      },
      fogFar: {
        value: 2e3
      },
      fogColor: {
        value: new ie(16777215)
      }
    },
    lights: {
      ambientLightColor: {
        value: []
      },
      lightProbe: {
        value: []
      },
      directionalLights: {
        value: [],
        properties: {
          direction: {},
          color: {}
        }
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      directionalShadowMap: {
        value: []
      },
      directionalShadowMatrix: {
        value: []
      },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {}
        }
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      spotLightMap: {
        value: []
      },
      spotShadowMap: {
        value: []
      },
      spotLightMatrix: {
        value: []
      },
      pointLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          decay: {},
          distance: {}
        }
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {}
        }
      },
      pointShadowMap: {
        value: []
      },
      pointShadowMatrix: {
        value: []
      },
      hemisphereLights: {
        value: [],
        properties: {
          direction: {},
          skyColor: {},
          groundColor: {}
        }
      },
      rectAreaLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          width: {},
          height: {}
        }
      },
      ltc_1: {
        value: null
      },
      ltc_2: {
        value: null
      }
    },
    points: {
      diffuse: {
        value: new ie(16777215)
      },
      opacity: {
        value: 1
      },
      size: {
        value: 1
      },
      scale: {
        value: 1
      },
      map: {
        value: null
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new yt()
      },
      alphaTest: {
        value: 0
      },
      uvTransform: {
        value: new yt()
      }
    },
    sprite: {
      diffuse: {
        value: new ie(16777215)
      },
      opacity: {
        value: 1
      },
      center: {
        value: new ae(0.5, 0.5)
      },
      rotation: {
        value: 0
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new yt()
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new yt()
      },
      alphaTest: {
        value: 0
      }
    }
  },
  ra = {
    basic: {
      uniforms: cr([Ce.common, Ce.specularmap, Ce.envmap, Ce.aomap, Ce.lightmap, Ce.fog]),
      vertexShader: gt.meshbasic_vert,
      fragmentShader: gt.meshbasic_frag
    },
    lambert: {
      uniforms: cr([Ce.common, Ce.specularmap, Ce.envmap, Ce.aomap, Ce.lightmap, Ce.emissivemap, Ce.bumpmap, Ce.normalmap, Ce.displacementmap, Ce.fog, Ce.lights, {
        emissive: {
          value: new ie(0)
        }
      }]),
      vertexShader: gt.meshlambert_vert,
      fragmentShader: gt.meshlambert_frag
    },
    phong: {
      uniforms: cr([Ce.common, Ce.specularmap, Ce.envmap, Ce.aomap, Ce.lightmap, Ce.emissivemap, Ce.bumpmap, Ce.normalmap, Ce.displacementmap, Ce.fog, Ce.lights, {
        emissive: {
          value: new ie(0)
        },
        specular: {
          value: new ie(1118481)
        },
        shininess: {
          value: 30
        }
      }]),
      vertexShader: gt.meshphong_vert,
      fragmentShader: gt.meshphong_frag
    },
    standard: {
      uniforms: cr([Ce.common, Ce.envmap, Ce.aomap, Ce.lightmap, Ce.emissivemap, Ce.bumpmap, Ce.normalmap, Ce.displacementmap, Ce.roughnessmap, Ce.metalnessmap, Ce.fog, Ce.lights, {
        emissive: {
          value: new ie(0)
        },
        roughness: {
          value: 1
        },
        metalness: {
          value: 0
        },
        envMapIntensity: {
          value: 1
        }
      }]),
      vertexShader: gt.meshphysical_vert,
      fragmentShader: gt.meshphysical_frag
    },
    toon: {
      uniforms: cr([Ce.common, Ce.aomap, Ce.lightmap, Ce.emissivemap, Ce.bumpmap, Ce.normalmap, Ce.displacementmap, Ce.gradientmap, Ce.fog, Ce.lights, {
        emissive: {
          value: new ie(0)
        }
      }]),
      vertexShader: gt.meshtoon_vert,
      fragmentShader: gt.meshtoon_frag
    },
    matcap: {
      uniforms: cr([Ce.common, Ce.bumpmap, Ce.normalmap, Ce.displacementmap, Ce.fog, {
        matcap: {
          value: null
        }
      }]),
      vertexShader: gt.meshmatcap_vert,
      fragmentShader: gt.meshmatcap_frag
    },
    points: {
      uniforms: cr([Ce.points, Ce.fog]),
      vertexShader: gt.points_vert,
      fragmentShader: gt.points_frag
    },
    dashed: {
      uniforms: cr([Ce.common, Ce.fog, {
        scale: {
          value: 1
        },
        dashSize: {
          value: 1
        },
        totalSize: {
          value: 2
        }
      }]),
      vertexShader: gt.linedashed_vert,
      fragmentShader: gt.linedashed_frag
    },
    depth: {
      uniforms: cr([Ce.common, Ce.displacementmap]),
      vertexShader: gt.depth_vert,
      fragmentShader: gt.depth_frag
    },
    normal: {
      uniforms: cr([Ce.common, Ce.bumpmap, Ce.normalmap, Ce.displacementmap, {
        opacity: {
          value: 1
        }
      }]),
      vertexShader: gt.meshnormal_vert,
      fragmentShader: gt.meshnormal_frag
    },
    sprite: {
      uniforms: cr([Ce.sprite, Ce.fog]),
      vertexShader: gt.sprite_vert,
      fragmentShader: gt.sprite_frag
    },
    background: {
      uniforms: {
        uvTransform: {
          value: new yt()
        },
        t2D: {
          value: null
        },
        backgroundIntensity: {
          value: 1
        }
      },
      vertexShader: gt.background_vert,
      fragmentShader: gt.background_frag
    },
    backgroundCube: {
      uniforms: {
        envMap: {
          value: null
        },
        flipEnvMap: {
          value: -1
        },
        backgroundBlurriness: {
          value: 0
        },
        backgroundIntensity: {
          value: 1
        },
        backgroundRotation: {
          value: new yt()
        }
      },
      vertexShader: gt.backgroundCube_vert,
      fragmentShader: gt.backgroundCube_frag
    },
    cube: {
      uniforms: {
        tCube: {
          value: null
        },
        tFlip: {
          value: -1
        },
        opacity: {
          value: 1
        }
      },
      vertexShader: gt.cube_vert,
      fragmentShader: gt.cube_frag
    },
    equirect: {
      uniforms: {
        tEquirect: {
          value: null
        }
      },
      vertexShader: gt.equirect_vert,
      fragmentShader: gt.equirect_frag
    },
    distanceRGBA: {
      uniforms: cr([Ce.common, Ce.displacementmap, {
        referencePosition: {
          value: new L()
        },
        nearDistance: {
          value: 1
        },
        farDistance: {
          value: 1e3
        }
      }]),
      vertexShader: gt.distanceRGBA_vert,
      fragmentShader: gt.distanceRGBA_frag
    },
    shadow: {
      uniforms: cr([Ce.lights, Ce.fog, {
        color: {
          value: new ie(0)
        },
        opacity: {
          value: 1
        }
      }]),
      vertexShader: gt.shadow_vert,
      fragmentShader: gt.shadow_frag
    }
  };
ra.physical = {
  uniforms: cr([ra.standard.uniforms, {
    clearcoat: {
      value: 0
    },
    clearcoatMap: {
      value: null
    },
    clearcoatMapTransform: {
      value: new yt()
    },
    clearcoatNormalMap: {
      value: null
    },
    clearcoatNormalMapTransform: {
      value: new yt()
    },
    clearcoatNormalScale: {
      value: new ae(1, 1)
    },
    clearcoatRoughness: {
      value: 0
    },
    clearcoatRoughnessMap: {
      value: null
    },
    clearcoatRoughnessMapTransform: {
      value: new yt()
    },
    dispersion: {
      value: 0
    },
    iridescence: {
      value: 0
    },
    iridescenceMap: {
      value: null
    },
    iridescenceMapTransform: {
      value: new yt()
    },
    iridescenceIOR: {
      value: 1.3
    },
    iridescenceThicknessMinimum: {
      value: 100
    },
    iridescenceThicknessMaximum: {
      value: 400
    },
    iridescenceThicknessMap: {
      value: null
    },
    iridescenceThicknessMapTransform: {
      value: new yt()
    },
    sheen: {
      value: 0
    },
    sheenColor: {
      value: new ie(0)
    },
    sheenColorMap: {
      value: null
    },
    sheenColorMapTransform: {
      value: new yt()
    },
    sheenRoughness: {
      value: 1
    },
    sheenRoughnessMap: {
      value: null
    },
    sheenRoughnessMapTransform: {
      value: new yt()
    },
    transmission: {
      value: 0
    },
    transmissionMap: {
      value: null
    },
    transmissionMapTransform: {
      value: new yt()
    },
    transmissionSamplerSize: {
      value: new ae()
    },
    transmissionSamplerMap: {
      value: null
    },
    thickness: {
      value: 0
    },
    thicknessMap: {
      value: null
    },
    thicknessMapTransform: {
      value: new yt()
    },
    attenuationDistance: {
      value: 0
    },
    attenuationColor: {
      value: new ie(0)
    },
    specularColor: {
      value: new ie(1, 1, 1)
    },
    specularColorMap: {
      value: null
    },
    specularColorMapTransform: {
      value: new yt()
    },
    specularIntensity: {
      value: 1
    },
    specularIntensityMap: {
      value: null
    },
    specularIntensityMapTransform: {
      value: new yt()
    },
    anisotropyVector: {
      value: new ae()
    },
    anisotropyMap: {
      value: null
    },
    anisotropyMapTransform: {
      value: new yt()
    }
  }]),
  vertexShader: gt.meshphysical_vert,
  fragmentShader: gt.meshphysical_frag
};
var z0 = {
    r: 0,
    b: 0,
    g: 0
  },
  jn = new Ba(),
  MM = new Qt();
function bM(t, e, i, r, a, n, s) {
  let o = new ie(0),
    l = n === !0 ? 0 : 1,
    h,
    c,
    u = null,
    f = 0,
    d = null;
  function _(x) {
    let y = x.isScene === !0 ? x.background : null;
    return y && y.isTexture && (y = (x.backgroundBlurriness > 0 ? i : e).get(y)), y;
  }
  function p(x) {
    let y = !1,
      M = _(x);
    M === null ? m(o, l) : M && M.isColor && (m(M, 1), y = !0);
    let b = t.xr.getEnvironmentBlendMode();
    b === "additive" ? r.buffers.color.setClear(0, 0, 0, 1, s) : b === "alpha-blend" && r.buffers.color.setClear(0, 0, 0, 0, s), (t.autoClear || y) && (r.buffers.depth.setTest(!0), r.buffers.depth.setMask(!0), r.buffers.color.setMask(!0), t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil));
  }
  function v(x, y) {
    let M = _(y);
    M && (M.isCubeTexture || M.mapping === Kl) ? (c === void 0 && (c = new It(new Pi(1, 1, 1), new ya({
      name: "BackgroundCubeMaterial",
      uniforms: Fs(ra.backgroundCube.uniforms),
      vertexShader: ra.backgroundCube.vertexShader,
      fragmentShader: ra.backgroundCube.fragmentShader,
      side: hr,
      depthTest: !1,
      depthWrite: !1,
      fog: !1,
      allowOverride: !1
    })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function (b, S, T) {
      this.matrixWorld.copyPosition(T.matrixWorld);
    }, Object.defineProperty(c.material, "envMap", {
      get: function () {
        return this.uniforms.envMap.value;
      }
    }), a.update(c)), jn.copy(y.backgroundRotation), jn.x *= -1, jn.y *= -1, jn.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (jn.y *= -1, jn.z *= -1), c.material.uniforms.envMap.value = M, c.material.uniforms.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, c.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(MM.makeRotationFromEuler(jn)), c.material.toneMapped = zt.getTransfer(M.colorSpace) !== Ht, (u !== M || f !== M.version || d !== t.toneMapping) && (c.material.needsUpdate = !0, u = M, f = M.version, d = t.toneMapping), c.layers.enableAll(), x.unshift(c, c.geometry, c.material, 0, 0, null)) : M && M.isTexture && (h === void 0 && (h = new It(new ia(2, 2), new ya({
      name: "BackgroundMaterial",
      uniforms: Fs(ra.background.uniforms),
      vertexShader: ra.background.vertexShader,
      fragmentShader: ra.background.fragmentShader,
      side: un,
      depthTest: !1,
      depthWrite: !1,
      fog: !1,
      allowOverride: !1
    })), h.geometry.deleteAttribute("normal"), Object.defineProperty(h.material, "map", {
      get: function () {
        return this.uniforms.t2D.value;
      }
    }), a.update(h)), h.material.uniforms.t2D.value = M, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.toneMapped = zt.getTransfer(M.colorSpace) !== Ht, M.matrixAutoUpdate === !0 && M.updateMatrix(), h.material.uniforms.uvTransform.value.copy(M.matrix), (u !== M || f !== M.version || d !== t.toneMapping) && (h.material.needsUpdate = !0, u = M, f = M.version, d = t.toneMapping), h.layers.enableAll(), x.unshift(h, h.geometry, h.material, 0, 0, null));
  }
  function m(x, y) {
    x.getRGB(z0, yp(t)), r.buffers.color.setClear(z0.r, z0.g, z0.b, y, s);
  }
  function g() {
    c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0);
  }
  return {
    getClearColor: function () {
      return o;
    },
    setClearColor: function (x, y = 1) {
      o.set(x), l = y, m(o, l);
    },
    getClearAlpha: function () {
      return l;
    },
    setClearAlpha: function (x) {
      l = x, m(o, l);
    },
    render: p,
    addToRenderList: v,
    dispose: g
  };
}
function wM(t, e) {
  let i = t.getParameter(t.MAX_VERTEX_ATTRIBS),
    r = {},
    a = f(null),
    n = a,
    s = !1;
  function o(E, A, D, N, z) {
    let G = !1,
      V = u(N, D, A);
    n !== V && (n = V, h(n.object)), G = d(E, N, D, z), G && _(E, N, D, z), z !== null && e.update(z, t.ELEMENT_ARRAY_BUFFER), (G || s) && (s = !1, y(E, A, D, N), z !== null && t.bindBuffer(t.ELEMENT_ARRAY_BUFFER, e.get(z).buffer));
  }
  function l() {
    return t.createVertexArray();
  }
  function h(E) {
    return t.bindVertexArray(E);
  }
  function c(E) {
    return t.deleteVertexArray(E);
  }
  function u(E, A, D) {
    let N = D.wireframe === !0,
      z = r[E.id];
    z === void 0 && (z = {}, r[E.id] = z);
    let G = z[A.id];
    G === void 0 && (G = {}, z[A.id] = G);
    let V = G[N];
    return V === void 0 && (V = f(l()), G[N] = V), V;
  }
  function f(E) {
    let A = [],
      D = [],
      N = [];
    for (let z = 0; z < i; z++) A[z] = 0, D[z] = 0, N[z] = 0;
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: A,
      enabledAttributes: D,
      attributeDivisors: N,
      object: E,
      attributes: {},
      index: null
    };
  }
  function d(E, A, D, N) {
    let z = n.attributes,
      G = A.attributes,
      V = 0,
      k = D.getAttributes();
    for (let H in k) if (k[H].location >= 0) {
      let $ = z[H],
        K = G[H];
      if (K === void 0 && (H === "instanceMatrix" && E.instanceMatrix && (K = E.instanceMatrix), H === "instanceColor" && E.instanceColor && (K = E.instanceColor)), $ === void 0 || $.attribute !== K || K && $.data !== K.data) return !0;
      V++;
    }
    return n.attributesNum !== V || n.index !== N;
  }
  function _(E, A, D, N) {
    let z = {},
      G = A.attributes,
      V = 0,
      k = D.getAttributes();
    for (let H in k) if (k[H].location >= 0) {
      let $ = G[H];
      $ === void 0 && (H === "instanceMatrix" && E.instanceMatrix && ($ = E.instanceMatrix), H === "instanceColor" && E.instanceColor && ($ = E.instanceColor));
      let K = {};
      K.attribute = $, $ && $.data && (K.data = $.data), z[H] = K, V++;
    }
    n.attributes = z, n.attributesNum = V, n.index = N;
  }
  function p() {
    let E = n.newAttributes;
    for (let A = 0, D = E.length; A < D; A++) E[A] = 0;
  }
  function v(E) {
    m(E, 0);
  }
  function m(E, A) {
    let D = n.newAttributes,
      N = n.enabledAttributes,
      z = n.attributeDivisors;
    D[E] = 1, N[E] === 0 && (t.enableVertexAttribArray(E), N[E] = 1), z[E] !== A && (t.vertexAttribDivisor(E, A), z[E] = A);
  }
  function g() {
    let E = n.newAttributes,
      A = n.enabledAttributes;
    for (let D = 0, N = A.length; D < N; D++) A[D] !== E[D] && (t.disableVertexAttribArray(D), A[D] = 0);
  }
  function x(E, A, D, N, z, G, V) {
    V === !0 ? t.vertexAttribIPointer(E, A, D, z, G) : t.vertexAttribPointer(E, A, D, N, z, G);
  }
  function y(E, A, D, N) {
    p();
    let z = N.attributes,
      G = D.getAttributes(),
      V = A.defaultAttributeValues;
    for (let k in G) {
      let H = G[k];
      if (H.location >= 0) {
        let $ = z[k];
        if ($ === void 0 && (k === "instanceMatrix" && E.instanceMatrix && ($ = E.instanceMatrix), k === "instanceColor" && E.instanceColor && ($ = E.instanceColor)), $ !== void 0) {
          let K = $.normalized,
            Te = $.itemSize,
            ze = e.get($);
          if (ze === void 0) continue;
          let Ie = ze.buffer,
            Oe = ze.type,
            Z = ze.bytesPerElement,
            fe = Oe === t.INT || Oe === t.UNSIGNED_INT || $.gpuType === pc;
          if ($.isInterleavedBufferAttribute) {
            let ue = $.data,
              Ee = ue.stride,
              Le = $.offset;
            if (ue.isInstancedInterleavedBuffer) {
              for (let Me = 0; Me < H.locationSize; Me++) m(H.location + Me, ue.meshPerAttribute);
              E.isInstancedMesh !== !0 && N._maxInstanceCount === void 0 && (N._maxInstanceCount = ue.meshPerAttribute * ue.count);
            } else for (let Me = 0; Me < H.locationSize; Me++) v(H.location + Me);
            t.bindBuffer(t.ARRAY_BUFFER, Ie);
            for (let Me = 0; Me < H.locationSize; Me++) x(H.location + Me, Te / H.locationSize, Oe, K, Ee * Z, (Le + Te / H.locationSize * Me) * Z, fe);
          } else {
            if ($.isInstancedBufferAttribute) {
              for (let ue = 0; ue < H.locationSize; ue++) m(H.location + ue, $.meshPerAttribute);
              E.isInstancedMesh !== !0 && N._maxInstanceCount === void 0 && (N._maxInstanceCount = $.meshPerAttribute * $.count);
            } else for (let ue = 0; ue < H.locationSize; ue++) v(H.location + ue);
            t.bindBuffer(t.ARRAY_BUFFER, Ie);
            for (let ue = 0; ue < H.locationSize; ue++) x(H.location + ue, Te / H.locationSize, Oe, K, Te * Z, Te / H.locationSize * ue * Z, fe);
          }
        } else if (V !== void 0) {
          let K = V[k];
          if (K !== void 0) switch (K.length) {
            case 2:
              t.vertexAttrib2fv(H.location, K);
              break;
            case 3:
              t.vertexAttrib3fv(H.location, K);
              break;
            case 4:
              t.vertexAttrib4fv(H.location, K);
              break;
            default:
              t.vertexAttrib1fv(H.location, K);
          }
        }
      }
    }
    g();
  }
  function M() {
    T();
    for (let E in r) {
      let A = r[E];
      for (let D in A) {
        let N = A[D];
        for (let z in N) c(N[z].object), delete N[z];
        delete A[D];
      }
      delete r[E];
    }
  }
  function b(E) {
    if (r[E.id] === void 0) return;
    let A = r[E.id];
    for (let D in A) {
      let N = A[D];
      for (let z in N) c(N[z].object), delete N[z];
      delete A[D];
    }
    delete r[E.id];
  }
  function S(E) {
    for (let A in r) {
      let D = r[A];
      if (D[E.id] === void 0) continue;
      let N = D[E.id];
      for (let z in N) c(N[z].object), delete N[z];
      delete D[E.id];
    }
  }
  function T() {
    w(), s = !0, n !== a && (n = a, h(n.object));
  }
  function w() {
    a.geometry = null, a.program = null, a.wireframe = !1;
  }
  return {
    setup: o,
    reset: T,
    resetDefaultState: w,
    dispose: M,
    releaseStatesOfGeometry: b,
    releaseStatesOfProgram: S,
    initAttributes: p,
    enableAttribute: v,
    disableUnusedAttributes: g
  };
}
function SM(t, e, i) {
  let r;
  function a(h) {
    r = h;
  }
  function n(h, c) {
    t.drawArrays(r, h, c), i.update(c, r, 1);
  }
  function s(h, c, u) {
    u !== 0 && (t.drawArraysInstanced(r, h, c, u), i.update(c, r, u));
  }
  function o(h, c, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, h, 0, c, 0, u);
    let f = 0;
    for (let d = 0; d < u; d++) f += c[d];
    i.update(f, r, 1);
  }
  function l(h, c, u, f) {
    if (u === 0) return;
    let d = e.get("WEBGL_multi_draw");
    if (d === null) for (let _ = 0; _ < h.length; _++) s(h[_], c[_], f[_]);else {
      d.multiDrawArraysInstancedWEBGL(r, h, 0, c, 0, f, 0, u);
      let _ = 0;
      for (let p = 0; p < u; p++) _ += c[p] * f[p];
      i.update(_, r, 1);
    }
  }
  this.setMode = a, this.render = n, this.renderInstances = s, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function EM(t, e, i, r) {
  let a;
  function n() {
    if (a !== void 0) return a;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      let S = e.get("EXT_texture_filter_anisotropic");
      a = t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else a = 0;
    return a;
  }
  function s(S) {
    return !(S !== Kr && r.convert(S) !== t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(S) {
    let T = S === Lo && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(S !== ga && r.convert(S) !== t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE) && S !== va && !T);
  }
  function l(S) {
    if (S === "highp") {
      if (t.getShaderPrecisionFormat(t.VERTEX_SHADER, t.HIGH_FLOAT).precision > 0 && t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT).precision > 0) return "highp";
      S = "mediump";
    }
    return S === "mediump" && t.getShaderPrecisionFormat(t.VERTEX_SHADER, t.MEDIUM_FLOAT).precision > 0 && t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let h = i.precision !== void 0 ? i.precision : "highp",
    c = l(h);
  c !== h && (console.warn("THREE.WebGLRenderer:", h, "not supported, using", c, "instead."), h = c);
  let u = i.logarithmicDepthBuffer === !0,
    f = i.reversedDepthBuffer === !0 && e.has("EXT_clip_control"),
    d = t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),
    _ = t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    p = t.getParameter(t.MAX_TEXTURE_SIZE),
    v = t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),
    m = t.getParameter(t.MAX_VERTEX_ATTRIBS),
    g = t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),
    x = t.getParameter(t.MAX_VARYING_VECTORS),
    y = t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),
    M = _ > 0,
    b = t.getParameter(t.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: n,
    getMaxPrecision: l,
    textureFormatReadable: s,
    textureTypeReadable: o,
    precision: h,
    logarithmicDepthBuffer: u,
    reversedDepthBuffer: f,
    maxTextures: d,
    maxVertexTextures: _,
    maxTextureSize: p,
    maxCubemapSize: v,
    maxAttributes: m,
    maxVertexUniforms: g,
    maxVaryings: x,
    maxFragmentUniforms: y,
    vertexTextures: M,
    maxSamples: b
  };
}
function TM(t) {
  let e = this,
    i = null,
    r = 0,
    a = !1,
    n = !1,
    s = new bn(),
    o = new yt(),
    l = {
      value: null,
      needsUpdate: !1
    };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function (u, f) {
    let d = u.length !== 0 || f || r !== 0 || a;
    return a = f, r = u.length, d;
  }, this.beginShadows = function () {
    n = !0, c(null);
  }, this.endShadows = function () {
    n = !1;
  }, this.setGlobalState = function (u, f) {
    i = c(u, f, 0);
  }, this.setState = function (u, f, d) {
    let _ = u.clippingPlanes,
      p = u.clipIntersection,
      v = u.clipShadows,
      m = t.get(u);
    if (!a || _ === null || _.length === 0 || n && !v) n ? c(null) : h();else {
      let g = n ? 0 : r,
        x = g * 4,
        y = m.clippingState || null;
      l.value = y, y = c(_, f, x, d);
      for (let M = 0; M !== x; ++M) y[M] = i[M];
      m.clippingState = y, this.numIntersection = p ? this.numPlanes : 0, this.numPlanes += g;
    }
  };
  function h() {
    l.value !== i && (l.value = i, l.needsUpdate = r > 0), e.numPlanes = r, e.numIntersection = 0;
  }
  function c(u, f, d, _) {
    let p = u !== null ? u.length : 0,
      v = null;
    if (p !== 0) {
      if (v = l.value, _ !== !0 || v === null) {
        let m = d + p * 4,
          g = f.matrixWorldInverse;
        o.getNormalMatrix(g), (v === null || v.length < m) && (v = new Float32Array(m));
        for (let x = 0, y = d; x !== p; ++x, y += 4) s.copy(u[x]).applyMatrix4(g, o), s.normal.toArray(v, y), v[y + 3] = s.constant;
      }
      l.value = v, l.needsUpdate = !0;
    }
    return e.numPlanes = p, e.numIntersection = 0, v;
  }
}
function AM(t) {
  let e = new WeakMap();
  function i(s, o) {
    return o === Jl ? s.mapping = Ms : o === uc && (s.mapping = bs), s;
  }
  function r(s) {
    if (s && s.isTexture) {
      let o = s.mapping;
      if (o === Jl || o === uc) if (e.has(s)) {
        let l = e.get(s).texture;
        return i(l, s.mapping);
      } else {
        let l = s.image;
        if (l && l.height > 0) {
          let h = new w_(l.height);
          return h.fromEquirectangularTexture(t, s), e.set(s, h), s.addEventListener("dispose", a), i(h.texture, s.mapping);
        } else return null;
      }
    }
    return s;
  }
  function a(s) {
    let o = s.target;
    o.removeEventListener("dispose", a);
    let l = e.get(o);
    l !== void 0 && (e.delete(o), l.dispose());
  }
  function n() {
    e = new WeakMap();
  }
  return {
    get: r,
    dispose: n
  };
}
var $s = 4,
  cm = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  Zn = 20,
  Gu = new nm(),
  um = new ie(),
  Wu = null,
  Xu = 0,
  qu = 0,
  Yu = !1,
  Jn = (1 + Math.sqrt(5)) / 2,
  Qs = 1 / Jn,
  dm = [new L(-Jn, Qs, 0), new L(Jn, Qs, 0), new L(-Qs, 0, Jn), new L(Qs, 0, Jn), new L(0, Jn, -Qs), new L(0, Jn, Qs), new L(-1, 1, -1), new L(1, 1, -1), new L(-1, 1, 1), new L(1, 1, 1)],
  RM = new L(),
  ju = class {
    constructor(t) {
      this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(t, e = 0, i = 0.1, r = 100, a = {}) {
      let {
        size: n = 256,
        position: s = RM
      } = a;
      Wu = this._renderer.getRenderTarget(), Xu = this._renderer.getActiveCubeFace(), qu = this._renderer.getActiveMipmapLevel(), Yu = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(n);
      let o = this._allocateTargets();
      return o.depthBuffer = !0, this._sceneToCubeUV(t, i, r, o, s), e > 0 && this._blur(o, 0, 0, e), this._applyPMREM(o), this._cleanup(o), o;
    }
    fromEquirectangular(t, e = null) {
      return this._fromTexture(t, e);
    }
    fromCubemap(t, e = null) {
      return this._fromTexture(t, e);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && (this._cubemapMaterial = mm(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && (this._equirectMaterial = pm(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
    }
    _setSize(t) {
      this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
      this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
      for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
    }
    _cleanup(t) {
      this._renderer.setRenderTarget(Wu, Xu, qu), this._renderer.xr.enabled = Yu, t.scissorTest = !1, k0(t, 0, 0, t.width, t.height);
    }
    _fromTexture(t, e) {
      t.mapping === Ms || t.mapping === bs ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Wu = this._renderer.getRenderTarget(), Xu = this._renderer.getActiveCubeFace(), qu = this._renderer.getActiveMipmapLevel(), Yu = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
      let i = e || this._allocateTargets();
      return this._textureToCubeUV(t, i), this._applyPMREM(i), this._cleanup(i), i;
    }
    _allocateTargets() {
      let t = 3 * Math.max(this._cubeSize, 112),
        e = 4 * this._cubeSize,
        i = {
          magFilter: zr,
          minFilter: zr,
          generateMipmaps: !1,
          type: Lo,
          format: Kr,
          colorSpace: ws,
          depthBuffer: !1
        },
        r = fm(t, e, i);
      if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
        this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = fm(t, e, i);
        let {
          _lodMax: a
        } = this;
        ({
          sizeLods: this._sizeLods,
          lodPlanes: this._lodPlanes,
          sigmas: this._sigmas
        } = CM(a)), this._blurMaterial = IM(a, t, e);
      }
      return r;
    }
    _compileMaterial(t) {
      let e = new It(this._lodPlanes[0], t);
      this._renderer.compile(e, Gu);
    }
    _sceneToCubeUV(t, e, i, r, a) {
      let n = new Rr(90, 1, e, i),
        s = [1, -1, 1, 1, 1, 1],
        o = [1, 1, 1, -1, -1, -1],
        l = this._renderer,
        h = l.autoClear,
        c = l.toneMapping;
      l.getClearColor(um), l.toneMapping = za, l.autoClear = !1, l.state.buffers.depth.getReversed() && (l.setRenderTarget(r), l.clearDepth(), l.setRenderTarget(null));
      let u = new ai({
          name: "PMREM.Background",
          side: hr,
          depthWrite: !1,
          depthTest: !1
        }),
        f = new It(new Pi(), u),
        d = !1,
        _ = t.background;
      _ ? _.isColor && (u.color.copy(_), t.background = null, d = !0) : (u.color.copy(um), d = !0);
      for (let p = 0; p < 6; p++) {
        let v = p % 3;
        v === 0 ? (n.up.set(0, s[p], 0), n.position.set(a.x, a.y, a.z), n.lookAt(a.x + o[p], a.y, a.z)) : v === 1 ? (n.up.set(0, 0, s[p]), n.position.set(a.x, a.y, a.z), n.lookAt(a.x, a.y + o[p], a.z)) : (n.up.set(0, s[p], 0), n.position.set(a.x, a.y, a.z), n.lookAt(a.x, a.y, a.z + o[p]));
        let m = this._cubeSize;
        k0(r, v * m, p > 2 ? m : 0, m, m), l.setRenderTarget(r), d && l.render(f, n), l.render(t, n);
      }
      f.geometry.dispose(), f.material.dispose(), l.toneMapping = c, l.autoClear = h, t.background = _;
    }
    _textureToCubeUV(t, e) {
      let i = this._renderer,
        r = t.mapping === Ms || t.mapping === bs;
      r ? (this._cubemapMaterial === null && (this._cubemapMaterial = mm()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = pm());
      let a = r ? this._cubemapMaterial : this._equirectMaterial,
        n = new It(this._lodPlanes[0], a),
        s = a.uniforms;
      s.envMap.value = t;
      let o = this._cubeSize;
      k0(e, 0, 0, 3 * o, 2 * o), i.setRenderTarget(e), i.render(n, Gu);
    }
    _applyPMREM(t) {
      let e = this._renderer,
        i = e.autoClear;
      e.autoClear = !1;
      let r = this._lodPlanes.length;
      for (let a = 1; a < r; a++) {
        let n = Math.sqrt(this._sigmas[a] * this._sigmas[a] - this._sigmas[a - 1] * this._sigmas[a - 1]),
          s = dm[(r - a - 1) % dm.length];
        this._blur(t, a - 1, a, n, s);
      }
      e.autoClear = i;
    }
    _blur(t, e, i, r, a) {
      let n = this._pingPongRenderTarget;
      this._halfBlur(t, n, e, i, r, "latitudinal", a), this._halfBlur(n, t, i, i, r, "longitudinal", a);
    }
    _halfBlur(t, e, i, r, a, n, s) {
      let o = this._renderer,
        l = this._blurMaterial;
      n !== "latitudinal" && n !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
      let h = 3,
        c = new It(this._lodPlanes[r], l),
        u = l.uniforms,
        f = this._sizeLods[i] - 1,
        d = isFinite(a) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Zn - 1),
        _ = a / d,
        p = isFinite(a) ? 1 + Math.floor(h * _) : Zn;
      p > Zn && console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zn}`);
      let v = [],
        m = 0;
      for (let b = 0; b < Zn; ++b) {
        let S = b / _,
          T = Math.exp(-S * S / 2);
        v.push(T), b === 0 ? m += T : b < p && (m += 2 * T);
      }
      for (let b = 0; b < v.length; b++) v[b] = v[b] / m;
      u.envMap.value = t.texture, u.samples.value = p, u.weights.value = v, u.latitudinal.value = n === "latitudinal", s && (u.poleAxis.value = s);
      let {
        _lodMax: g
      } = this;
      u.dTheta.value = d, u.mipInt.value = g - i;
      let x = this._sizeLods[r],
        y = 3 * x * (r > g - $s ? r - g + $s : 0),
        M = 4 * (this._cubeSize - x);
      k0(e, y, M, 3 * x, 2 * x), o.setRenderTarget(e), o.render(c, Gu);
    }
  };
function CM(t) {
  let e = [],
    i = [],
    r = [],
    a = t,
    n = t - $s + 1 + cm.length;
  for (let s = 0; s < n; s++) {
    let o = Math.pow(2, a);
    i.push(o);
    let l = 1 / o;
    s > t - $s ? l = cm[s - t + $s - 1] : s === 0 && (l = 0), r.push(l);
    let h = 1 / (o - 2),
      c = -h,
      u = 1 + h,
      f = [c, c, u, c, u, u, c, c, u, u, c, u],
      d = 6,
      _ = 6,
      p = 3,
      v = 2,
      m = 1,
      g = new Float32Array(p * _ * d),
      x = new Float32Array(v * _ * d),
      y = new Float32Array(m * _ * d);
    for (let b = 0; b < d; b++) {
      let S = b % 3 * 2 / 3 - 1,
        T = b > 2 ? 0 : -1,
        w = [S, T, 0, S + 2 / 3, T, 0, S + 2 / 3, T + 1, 0, S, T, 0, S + 2 / 3, T + 1, 0, S, T + 1, 0];
      g.set(w, p * _ * b), x.set(f, v * _ * b);
      let E = [b, b, b, b, b, b];
      y.set(E, m * _ * b);
    }
    let M = new ci();
    M.setAttribute("position", new ei(g, p)), M.setAttribute("uv", new ei(x, v)), M.setAttribute("faceIndex", new ei(y, m)), e.push(M), a > $s && a--;
  }
  return {
    lodPlanes: e,
    sizeLods: i,
    sigmas: r
  };
}
function fm(t, e, i) {
  let r = new On(t, e, i);
  return r.texture.mapping = Kl, r.texture.name = "PMREM.cubeUv", r.scissorTest = !0, r;
}
function k0(t, e, i, r, a) {
  t.viewport.set(e, i, r, a), t.scissor.set(e, i, r, a);
}
function IM(t, e, i) {
  let r = new Float32Array(Zn),
    a = new L(0, 1, 0);
  return new ya({
    name: "SphericalGaussianBlur",
    defines: {
      n: Zn,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / i,
      CUBEUV_MAX_MIP: `${t}.0`
    },
    uniforms: {
      envMap: {
        value: null
      },
      samples: {
        value: 1
      },
      weights: {
        value: r
      },
      latitudinal: {
        value: !1
      },
      dTheta: {
        value: 0
      },
      mipInt: {
        value: 0
      },
      poleAxis: {
        value: a
      }
    },
    vertexShader: Zu(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: dn,
    depthTest: !1,
    depthWrite: !1
  });
}
function pm() {
  return new ya({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: {
        value: null
      }
    },
    vertexShader: Zu(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: dn,
    depthTest: !1,
    depthWrite: !1
  });
}
function mm() {
  return new ya({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: {
        value: null
      },
      flipEnvMap: {
        value: -1
      }
    },
    vertexShader: Zu(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: dn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Zu() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function LM(t) {
  let e = new WeakMap(),
    i = null;
  function r(o) {
    if (o && o.isTexture) {
      let l = o.mapping,
        h = l === Jl || l === uc,
        c = l === Ms || l === bs;
      if (h || c) {
        let u = e.get(o),
          f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== f) return i === null && (i = new ju(t)), u = h ? i.fromEquirectangular(o, u) : i.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), u.texture;
        if (u !== void 0) return u.texture;
        {
          let d = o.image;
          return h && d && d.height > 0 || c && d && a(d) ? (i === null && (i = new ju(t)), u = h ? i.fromEquirectangular(o) : i.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, e.set(o, u), o.addEventListener("dispose", n), u.texture) : null;
        }
      }
    }
    return o;
  }
  function a(o) {
    let l = 0,
      h = 6;
    for (let c = 0; c < h; c++) o[c] !== void 0 && l++;
    return l === h;
  }
  function n(o) {
    let l = o.target;
    l.removeEventListener("dispose", n);
    let h = e.get(l);
    h !== void 0 && (e.delete(l), h.dispose());
  }
  function s() {
    e = new WeakMap(), i !== null && (i.dispose(), i = null);
  }
  return {
    get: r,
    dispose: s
  };
}
function PM(t) {
  let e = {};
  function i(r) {
    if (e[r] !== void 0) return e[r];
    let a;
    switch (r) {
      case "WEBGL_depth_texture":
        a = t.getExtension("WEBGL_depth_texture") || t.getExtension("MOZ_WEBGL_depth_texture") || t.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        a = t.getExtension("EXT_texture_filter_anisotropic") || t.getExtension("MOZ_EXT_texture_filter_anisotropic") || t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        a = t.getExtension("WEBGL_compressed_texture_s3tc") || t.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        a = t.getExtension("WEBGL_compressed_texture_pvrtc") || t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        a = t.getExtension(r);
    }
    return e[r] = a, a;
  }
  return {
    has: function (r) {
      return i(r) !== null;
    },
    init: function () {
      i("EXT_color_buffer_float"), i("WEBGL_clip_cull_distance"), i("OES_texture_float_linear"), i("EXT_color_buffer_half_float"), i("WEBGL_multisampled_render_to_texture"), i("WEBGL_render_shared_exponent");
    },
    get: function (r) {
      let a = i(r);
      return a === null && Oo("THREE.WebGLRenderer: " + r + " extension not supported."), a;
    }
  };
}
function DM(t, e, i, r) {
  let a = {},
    n = new WeakMap();
  function s(u) {
    let f = u.target;
    f.index !== null && e.remove(f.index);
    for (let _ in f.attributes) e.remove(f.attributes[_]);
    f.removeEventListener("dispose", s), delete a[f.id];
    let d = n.get(f);
    d && (e.remove(d), n.delete(f)), r.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, i.memory.geometries--;
  }
  function o(u, f) {
    return a[f.id] === !0 || (f.addEventListener("dispose", s), a[f.id] = !0, i.memory.geometries++), f;
  }
  function l(u) {
    let f = u.attributes;
    for (let d in f) e.update(f[d], t.ARRAY_BUFFER);
  }
  function h(u) {
    let f = [],
      d = u.index,
      _ = u.attributes.position,
      p = 0;
    if (d !== null) {
      let g = d.array;
      p = d.version;
      for (let x = 0, y = g.length; x < y; x += 3) {
        let M = g[x + 0],
          b = g[x + 1],
          S = g[x + 2];
        f.push(M, b, b, S, S, M);
      }
    } else if (_ !== void 0) {
      let g = _.array;
      p = _.version;
      for (let x = 0, y = g.length / 3 - 1; x < y; x += 3) {
        let M = x + 0,
          b = x + 1,
          S = x + 2;
        f.push(M, b, b, S, S, M);
      }
    } else return;
    let v = new (tp(f) ? gp : mp)(f, 1);
    v.version = p;
    let m = n.get(u);
    m && e.remove(m), n.set(u, v);
  }
  function c(u) {
    let f = n.get(u);
    if (f) {
      let d = u.index;
      d !== null && f.version < d.version && h(u);
    } else h(u);
    return n.get(u);
  }
  return {
    get: o,
    update: l,
    getWireframeAttribute: c
  };
}
function NM(t, e, i) {
  let r;
  function a(f) {
    r = f;
  }
  let n, s;
  function o(f) {
    n = f.type, s = f.bytesPerElement;
  }
  function l(f, d) {
    t.drawElements(r, d, n, f * s), i.update(d, r, 1);
  }
  function h(f, d, _) {
    _ !== 0 && (t.drawElementsInstanced(r, d, n, f * s, _), i.update(d, r, _));
  }
  function c(f, d, _) {
    if (_ === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, d, 0, n, f, 0, _);
    let p = 0;
    for (let v = 0; v < _; v++) p += d[v];
    i.update(p, r, 1);
  }
  function u(f, d, _, p) {
    if (_ === 0) return;
    let v = e.get("WEBGL_multi_draw");
    if (v === null) for (let m = 0; m < f.length; m++) h(f[m] / s, d[m], p[m]);else {
      v.multiDrawElementsInstancedWEBGL(r, d, 0, n, f, 0, p, 0, _);
      let m = 0;
      for (let g = 0; g < _; g++) m += d[g] * p[g];
      i.update(m, r, 1);
    }
  }
  this.setMode = a, this.setIndex = o, this.render = l, this.renderInstances = h, this.renderMultiDraw = c, this.renderMultiDrawInstances = u;
}
function UM(t) {
  let e = {
      geometries: 0,
      textures: 0
    },
    i = {
      frame: 0,
      calls: 0,
      triangles: 0,
      points: 0,
      lines: 0
    };
  function r(n, s, o) {
    switch (i.calls++, s) {
      case t.TRIANGLES:
        i.triangles += o * (n / 3);
        break;
      case t.LINES:
        i.lines += o * (n / 2);
        break;
      case t.LINE_STRIP:
        i.lines += o * (n - 1);
        break;
      case t.LINE_LOOP:
        i.lines += o * n;
        break;
      case t.POINTS:
        i.points += o * n;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", s);
        break;
    }
  }
  function a() {
    i.calls = 0, i.triangles = 0, i.points = 0, i.lines = 0;
  }
  return {
    memory: e,
    render: i,
    programs: null,
    autoReset: !0,
    reset: a,
    update: r
  };
}
function zM(t, e, i) {
  let r = new WeakMap(),
    a = new wi();
  function n(s, o, l) {
    let h = s.morphTargetInfluences,
      c = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
      u = c !== void 0 ? c.length : 0,
      f = r.get(o);
    if (f === void 0 || f.count !== u) {
      let d = function () {
        T.dispose(), r.delete(o), o.removeEventListener("dispose", d);
      };
      f !== void 0 && f.texture.dispose();
      let _ = o.morphAttributes.position !== void 0,
        p = o.morphAttributes.normal !== void 0,
        v = o.morphAttributes.color !== void 0,
        m = o.morphAttributes.position || [],
        g = o.morphAttributes.normal || [],
        x = o.morphAttributes.color || [],
        y = 0;
      _ === !0 && (y = 1), p === !0 && (y = 2), v === !0 && (y = 3);
      let M = o.attributes.position.count * y,
        b = 1;
      M > e.maxTextureSize && (b = Math.ceil(M / e.maxTextureSize), M = e.maxTextureSize);
      let S = new Float32Array(M * b * 4 * u),
        T = new np(S, M, b, u);
      T.type = va, T.needsUpdate = !0;
      let w = y * 4;
      for (let E = 0; E < u; E++) {
        let A = m[E],
          D = g[E],
          N = x[E],
          z = M * b * 4 * E;
        for (let G = 0; G < A.count; G++) {
          let V = G * w;
          _ === !0 && (a.fromBufferAttribute(A, G), S[z + V + 0] = a.x, S[z + V + 1] = a.y, S[z + V + 2] = a.z, S[z + V + 3] = 0), p === !0 && (a.fromBufferAttribute(D, G), S[z + V + 4] = a.x, S[z + V + 5] = a.y, S[z + V + 6] = a.z, S[z + V + 7] = 0), v === !0 && (a.fromBufferAttribute(N, G), S[z + V + 8] = a.x, S[z + V + 9] = a.y, S[z + V + 10] = a.z, S[z + V + 11] = N.itemSize === 4 ? a.w : 1);
        }
      }
      f = {
        count: u,
        texture: T,
        size: new ae(M, b)
      }, r.set(o, f), o.addEventListener("dispose", d);
    }
    if (s.isInstancedMesh === !0 && s.morphTexture !== null) l.getUniforms().setValue(t, "morphTexture", s.morphTexture, i);else {
      let d = 0;
      for (let p = 0; p < h.length; p++) d += h[p];
      let _ = o.morphTargetsRelative ? 1 : 1 - d;
      l.getUniforms().setValue(t, "morphTargetBaseInfluence", _), l.getUniforms().setValue(t, "morphTargetInfluences", h);
    }
    l.getUniforms().setValue(t, "morphTargetsTexture", f.texture, i), l.getUniforms().setValue(t, "morphTargetsTextureSize", f.size);
  }
  return {
    update: n
  };
}
function kM(t, e, i, r) {
  let a = new WeakMap();
  function n(l) {
    let h = r.render.frame,
      c = l.geometry,
      u = e.get(l, c);
    if (a.get(u) !== h && (e.update(u), a.set(u, h)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), a.get(l) !== h && (i.update(l.instanceMatrix, t.ARRAY_BUFFER), l.instanceColor !== null && i.update(l.instanceColor, t.ARRAY_BUFFER), a.set(l, h))), l.isSkinnedMesh) {
      let f = l.skeleton;
      a.get(f) !== h && (f.update(), a.set(f, h));
    }
    return u;
  }
  function s() {
    a = new WeakMap();
  }
  function o(l) {
    let h = l.target;
    h.removeEventListener("dispose", o), i.remove(h.instanceMatrix), h.instanceColor !== null && i.remove(h.instanceColor);
  }
  return {
    update: n,
    dispose: s
  };
}
var gm = new vr(),
  vm = new kp(1, 1),
  _m = new np(),
  xm = new s_(),
  ym = new Sp(),
  Mm = [],
  bm = [],
  wm = new Float32Array(16),
  Sm = new Float32Array(9),
  Em = new Float32Array(4);
function eo(t, e, i) {
  let r = t[0];
  if (r <= 0 || r > 0) return t;
  let a = e * i,
    n = Mm[a];
  if (n === void 0 && (n = new Float32Array(a), Mm[a] = n), e !== 0) {
    r.toArray(n, 0);
    for (let s = 1, o = 0; s !== e; ++s) o += i, t[s].toArray(n, o);
  }
  return n;
}
function ki(t, e) {
  if (t.length !== e.length) return !1;
  for (let i = 0, r = t.length; i < r; i++) if (t[i] !== e[i]) return !1;
  return !0;
}
function Oi(t, e) {
  for (let i = 0, r = e.length; i < r; i++) t[i] = e[i];
}
function O0(t, e) {
  let i = bm[e];
  i === void 0 && (i = new Int32Array(e), bm[e] = i);
  for (let r = 0; r !== e; ++r) i[r] = t.allocateTextureUnit();
  return i;
}
function OM(t, e) {
  let i = this.cache;
  i[0] !== e && (t.uniform1f(this.addr, e), i[0] = e);
}
function FM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y) && (t.uniform2f(this.addr, e.x, e.y), i[0] = e.x, i[1] = e.y);else {
    if (ki(i, e)) return;
    t.uniform2fv(this.addr, e), Oi(i, e);
  }
}
function BM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z) && (t.uniform3f(this.addr, e.x, e.y, e.z), i[0] = e.x, i[1] = e.y, i[2] = e.z);else if (e.r !== void 0) (i[0] !== e.r || i[1] !== e.g || i[2] !== e.b) && (t.uniform3f(this.addr, e.r, e.g, e.b), i[0] = e.r, i[1] = e.g, i[2] = e.b);else {
    if (ki(i, e)) return;
    t.uniform3fv(this.addr, e), Oi(i, e);
  }
}
function VM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z || i[3] !== e.w) && (t.uniform4f(this.addr, e.x, e.y, e.z, e.w), i[0] = e.x, i[1] = e.y, i[2] = e.z, i[3] = e.w);else {
    if (ki(i, e)) return;
    t.uniform4fv(this.addr, e), Oi(i, e);
  }
}
function HM(t, e) {
  let i = this.cache,
    r = e.elements;
  if (r === void 0) {
    if (ki(i, e)) return;
    t.uniformMatrix2fv(this.addr, !1, e), Oi(i, e);
  } else {
    if (ki(i, r)) return;
    Em.set(r), t.uniformMatrix2fv(this.addr, !1, Em), Oi(i, r);
  }
}
function GM(t, e) {
  let i = this.cache,
    r = e.elements;
  if (r === void 0) {
    if (ki(i, e)) return;
    t.uniformMatrix3fv(this.addr, !1, e), Oi(i, e);
  } else {
    if (ki(i, r)) return;
    Sm.set(r), t.uniformMatrix3fv(this.addr, !1, Sm), Oi(i, r);
  }
}
function WM(t, e) {
  let i = this.cache,
    r = e.elements;
  if (r === void 0) {
    if (ki(i, e)) return;
    t.uniformMatrix4fv(this.addr, !1, e), Oi(i, e);
  } else {
    if (ki(i, r)) return;
    wm.set(r), t.uniformMatrix4fv(this.addr, !1, wm), Oi(i, r);
  }
}
function XM(t, e) {
  let i = this.cache;
  i[0] !== e && (t.uniform1i(this.addr, e), i[0] = e);
}
function qM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y) && (t.uniform2i(this.addr, e.x, e.y), i[0] = e.x, i[1] = e.y);else {
    if (ki(i, e)) return;
    t.uniform2iv(this.addr, e), Oi(i, e);
  }
}
function YM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z) && (t.uniform3i(this.addr, e.x, e.y, e.z), i[0] = e.x, i[1] = e.y, i[2] = e.z);else {
    if (ki(i, e)) return;
    t.uniform3iv(this.addr, e), Oi(i, e);
  }
}
function jM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z || i[3] !== e.w) && (t.uniform4i(this.addr, e.x, e.y, e.z, e.w), i[0] = e.x, i[1] = e.y, i[2] = e.z, i[3] = e.w);else {
    if (ki(i, e)) return;
    t.uniform4iv(this.addr, e), Oi(i, e);
  }
}
function ZM(t, e) {
  let i = this.cache;
  i[0] !== e && (t.uniform1ui(this.addr, e), i[0] = e);
}
function JM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y) && (t.uniform2ui(this.addr, e.x, e.y), i[0] = e.x, i[1] = e.y);else {
    if (ki(i, e)) return;
    t.uniform2uiv(this.addr, e), Oi(i, e);
  }
}
function KM(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z) && (t.uniform3ui(this.addr, e.x, e.y, e.z), i[0] = e.x, i[1] = e.y, i[2] = e.z);else {
    if (ki(i, e)) return;
    t.uniform3uiv(this.addr, e), Oi(i, e);
  }
}
function $M(t, e) {
  let i = this.cache;
  if (e.x !== void 0) (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z || i[3] !== e.w) && (t.uniform4ui(this.addr, e.x, e.y, e.z, e.w), i[0] = e.x, i[1] = e.y, i[2] = e.z, i[3] = e.w);else {
    if (ki(i, e)) return;
    t.uniform4uiv(this.addr, e), Oi(i, e);
  }
}
function QM(t, e, i) {
  let r = this.cache,
    a = i.allocateTextureUnit();
  r[0] !== a && (t.uniform1i(this.addr, a), r[0] = a);
  let n;
  this.type === t.SAMPLER_2D_SHADOW ? (vm.compareFunction = Kf, n = vm) : n = gm, i.setTexture2D(e || n, a);
}
function e3(t, e, i) {
  let r = this.cache,
    a = i.allocateTextureUnit();
  r[0] !== a && (t.uniform1i(this.addr, a), r[0] = a), i.setTexture3D(e || xm, a);
}
function t3(t, e, i) {
  let r = this.cache,
    a = i.allocateTextureUnit();
  r[0] !== a && (t.uniform1i(this.addr, a), r[0] = a), i.setTextureCube(e || ym, a);
}
function i3(t, e, i) {
  let r = this.cache,
    a = i.allocateTextureUnit();
  r[0] !== a && (t.uniform1i(this.addr, a), r[0] = a), i.setTexture2DArray(e || _m, a);
}
function r3(t) {
  switch (t) {
    case 5126:
      return OM;
    case 35664:
      return FM;
    case 35665:
      return BM;
    case 35666:
      return VM;
    case 35674:
      return HM;
    case 35675:
      return GM;
    case 35676:
      return WM;
    case 5124:
    case 35670:
      return XM;
    case 35667:
    case 35671:
      return qM;
    case 35668:
    case 35672:
      return YM;
    case 35669:
    case 35673:
      return jM;
    case 5125:
      return ZM;
    case 36294:
      return JM;
    case 36295:
      return KM;
    case 36296:
      return $M;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return QM;
    case 35679:
    case 36299:
    case 36307:
      return e3;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return t3;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return i3;
  }
}
function a3(t, e) {
  t.uniform1fv(this.addr, e);
}
function n3(t, e) {
  let i = eo(e, this.size, 2);
  t.uniform2fv(this.addr, i);
}
function s3(t, e) {
  let i = eo(e, this.size, 3);
  t.uniform3fv(this.addr, i);
}
function o3(t, e) {
  let i = eo(e, this.size, 4);
  t.uniform4fv(this.addr, i);
}
function l3(t, e) {
  let i = eo(e, this.size, 4);
  t.uniformMatrix2fv(this.addr, !1, i);
}
function h3(t, e) {
  let i = eo(e, this.size, 9);
  t.uniformMatrix3fv(this.addr, !1, i);
}
function c3(t, e) {
  let i = eo(e, this.size, 16);
  t.uniformMatrix4fv(this.addr, !1, i);
}
function u3(t, e) {
  t.uniform1iv(this.addr, e);
}
function d3(t, e) {
  t.uniform2iv(this.addr, e);
}
function f3(t, e) {
  t.uniform3iv(this.addr, e);
}
function p3(t, e) {
  t.uniform4iv(this.addr, e);
}
function m3(t, e) {
  t.uniform1uiv(this.addr, e);
}
function g3(t, e) {
  t.uniform2uiv(this.addr, e);
}
function v3(t, e) {
  t.uniform3uiv(this.addr, e);
}
function _3(t, e) {
  t.uniform4uiv(this.addr, e);
}
function x3(t, e, i) {
  let r = this.cache,
    a = e.length,
    n = O0(i, a);
  ki(r, n) || (t.uniform1iv(this.addr, n), Oi(r, n));
  for (let s = 0; s !== a; ++s) i.setTexture2D(e[s] || gm, n[s]);
}
function y3(t, e, i) {
  let r = this.cache,
    a = e.length,
    n = O0(i, a);
  ki(r, n) || (t.uniform1iv(this.addr, n), Oi(r, n));
  for (let s = 0; s !== a; ++s) i.setTexture3D(e[s] || xm, n[s]);
}
function M3(t, e, i) {
  let r = this.cache,
    a = e.length,
    n = O0(i, a);
  ki(r, n) || (t.uniform1iv(this.addr, n), Oi(r, n));
  for (let s = 0; s !== a; ++s) i.setTextureCube(e[s] || ym, n[s]);
}
function b3(t, e, i) {
  let r = this.cache,
    a = e.length,
    n = O0(i, a);
  ki(r, n) || (t.uniform1iv(this.addr, n), Oi(r, n));
  for (let s = 0; s !== a; ++s) i.setTexture2DArray(e[s] || _m, n[s]);
}
function w3(t) {
  switch (t) {
    case 5126:
      return a3;
    case 35664:
      return n3;
    case 35665:
      return s3;
    case 35666:
      return o3;
    case 35674:
      return l3;
    case 35675:
      return h3;
    case 35676:
      return c3;
    case 5124:
    case 35670:
      return u3;
    case 35667:
    case 35671:
      return d3;
    case 35668:
    case 35672:
      return f3;
    case 35669:
    case 35673:
      return p3;
    case 5125:
      return m3;
    case 36294:
      return g3;
    case 36295:
      return v3;
    case 36296:
      return _3;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return x3;
    case 35679:
    case 36299:
    case 36307:
      return y3;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return M3;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return b3;
  }
}
var S3 = class {
    constructor(t, e, i) {
      this.id = t, this.addr = i, this.cache = [], this.type = e.type, this.setValue = r3(e.type);
    }
  },
  E3 = class {
    constructor(t, e, i) {
      this.id = t, this.addr = i, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = w3(e.type);
    }
  },
  T3 = class {
    constructor(t) {
      this.id = t, this.seq = [], this.map = {};
    }
    setValue(t, e, i) {
      let r = this.seq;
      for (let a = 0, n = r.length; a !== n; ++a) {
        let s = r[a];
        s.setValue(t, e[s.id], i);
      }
    }
  },
  Ju = /(\w+)(\])?(\[|\.)?/g;
function Tm(t, e) {
  t.seq.push(e), t.map[e.id] = e;
}
function A3(t, e, i) {
  let r = t.name,
    a = r.length;
  for (Ju.lastIndex = 0;;) {
    let n = Ju.exec(r),
      s = Ju.lastIndex,
      o = n[1],
      l = n[2] === "]",
      h = n[3];
    if (l && (o = o | 0), h === void 0 || h === "[" && s + 2 === a) {
      Tm(i, h === void 0 ? new S3(o, t, e) : new E3(o, t, e));
      break;
    } else {
      let c = i.map[o];
      c === void 0 && (c = new T3(o), Tm(i, c)), i = c;
    }
  }
}
var F0 = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let i = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let r = 0; r < i; ++r) {
      let a = t.getActiveUniform(e, r),
        n = t.getUniformLocation(e, a.name);
      A3(a, n, this);
    }
  }
  setValue(t, e, i, r) {
    let a = this.map[e];
    a !== void 0 && a.setValue(t, i, r);
  }
  setOptional(t, e, i) {
    let r = e[i];
    r !== void 0 && this.setValue(t, i, r);
  }
  static upload(t, e, i, r) {
    for (let a = 0, n = e.length; a !== n; ++a) {
      let s = e[a],
        o = i[s.id];
      o.needsUpdate !== !1 && s.setValue(t, o.value, r);
    }
  }
  static seqWithValue(t, e) {
    let i = [];
    for (let r = 0, a = t.length; r !== a; ++r) {
      let n = t[r];
      n.id in e && i.push(n);
    }
    return i;
  }
};
function Am(t, e, i) {
  let r = t.createShader(e);
  return t.shaderSource(r, i), t.compileShader(r), r;
}
var R3 = 37297,
  C3 = 0;
function I3(t, e) {
  let i = t.split(`
`),
    r = [],
    a = Math.max(e - 6, 0),
    n = Math.min(e + 6, i.length);
  for (let s = a; s < n; s++) {
    let o = s + 1;
    r.push(`${o === e ? ">" : " "} ${o}: ${i[s]}`);
  }
  return r.join(`
`);
}
var Rm = new yt();
function L3(t) {
  zt._getMatrix(Rm, zt.workingColorSpace, t);
  let e = `mat3( ${Rm.elements.map(i => i.toFixed(4))} )`;
  switch (zt.getTransfer(t)) {
    case a0:
      return [e, "LinearTransferOETF"];
    case Ht:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", t), [e, "LinearTransferOETF"];
  }
}
function Cm(t, e, i) {
  let r = t.getShaderParameter(e, t.COMPILE_STATUS),
    a = (t.getShaderInfoLog(e) || "").trim();
  if (r && a === "") return "";
  let n = /ERROR: 0:(\d+)/.exec(a);
  if (n) {
    let s = parseInt(n[1]);
    return i.toUpperCase() + `

` + a + `

` + I3(t.getShaderSource(e), s);
  } else return a;
}
function P3(t, e) {
  let i = L3(e);
  return [`vec4 ${t}( vec4 value ) {`, `	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`, "}"].join(`
`);
}
function D3(t, e) {
  let i;
  switch (e) {
    case xv:
      i = "Linear";
      break;
    case yv:
      i = "Reinhard";
      break;
    case Mv:
      i = "Cineon";
      break;
    case kf:
      i = "ACESFilmic";
      break;
    case wv:
      i = "AgX";
      break;
    case Sv:
      i = "Neutral";
      break;
    case bv:
      i = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), i = "Linear";
  }
  return "vec3 " + t + "( vec3 color ) { return " + i + "ToneMapping( color ); }";
}
var B0 = new L();
function N3() {
  zt.getLuminanceCoefficients(B0);
  let t = B0.x.toFixed(4),
    e = B0.y.toFixed(4),
    i = B0.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${t}, ${e}, ${i} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function U3(t) {
  return [t.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", t.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(il).join(`
`);
}
function z3(t) {
  let e = [];
  for (let i in t) {
    let r = t[i];
    r !== !1 && e.push("#define " + i + " " + r);
  }
  return e.join(`
`);
}
function k3(t, e) {
  let i = {},
    r = t.getProgramParameter(e, t.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < r; a++) {
    let n = t.getActiveAttrib(e, a),
      s = n.name,
      o = 1;
    n.type === t.FLOAT_MAT2 && (o = 2), n.type === t.FLOAT_MAT3 && (o = 3), n.type === t.FLOAT_MAT4 && (o = 4), i[s] = {
      type: n.type,
      location: t.getAttribLocation(e, s),
      locationSize: o
    };
  }
  return i;
}
function il(t) {
  return t !== "";
}
function Im(t, e) {
  let i = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return t.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, i).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function Lm(t, e) {
  return t.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var O3 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ku(t) {
  return t.replace(O3, B3);
}
var F3 = new Map();
function B3(t, e) {
  let i = gt[e];
  if (i === void 0) {
    let r = F3.get(e);
    if (r !== void 0) i = gt[r], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, r);else throw new Error("Can not resolve #include <" + e + ">");
  }
  return Ku(i);
}
var V3 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Pm(t) {
  return t.replace(V3, H3);
}
function H3(t, e, i, r) {
  let a = "";
  for (let n = parseInt(e); n < parseInt(i); n++) a += r.replace(/\[\s*i\s*\]/g, "[ " + n + " ]").replace(/UNROLLED_LOOP_INDEX/g, n);
  return a;
}
function Dm(t) {
  let e = `precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;
  return t.precision === "highp" ? e += `
#define HIGH_PRECISION` : t.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : t.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function G3(t) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return t.shadowMapType === ec ? e = "SHADOWMAP_TYPE_PCF" : t.shadowMapType === $2 ? e = "SHADOWMAP_TYPE_PCF_SOFT" : t.shadowMapType === Ua && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function W3(t) {
  let e = "ENVMAP_TYPE_CUBE";
  if (t.envMap) switch (t.envMapMode) {
    case Ms:
    case bs:
      e = "ENVMAP_TYPE_CUBE";
      break;
    case Kl:
      e = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return e;
}
function X3(t) {
  let e = "ENVMAP_MODE_REFLECTION";
  return t.envMap && t.envMapMode === bs && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function q3(t) {
  let e = "ENVMAP_BLENDING_NONE";
  if (t.envMap) switch (t.combine) {
    case zf:
      e = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case vv:
      e = "ENVMAP_BLENDING_MIX";
      break;
    case _v:
      e = "ENVMAP_BLENDING_ADD";
      break;
  }
  return e;
}
function Y3(t) {
  let e = t.envMapCubeUVHeight;
  if (e === null) return null;
  let i = Math.log2(e) - 2,
    r = 1 / e;
  return {
    texelWidth: 1 / (3 * Math.max(Math.pow(2, i), 112)),
    texelHeight: r,
    maxMip: i
  };
}
function j3(t, e, i, r) {
  let a = t.getContext(),
    n = i.defines,
    s = i.vertexShader,
    o = i.fragmentShader,
    l = G3(i),
    h = W3(i),
    c = X3(i),
    u = q3(i),
    f = Y3(i),
    d = U3(i),
    _ = z3(n),
    p = a.createProgram(),
    v,
    m,
    g = i.glslVersion ? "#version " + i.glslVersion + `
` : "";
  i.isRawShaderMaterial ? (v = ["#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, _].filter(il).join(`
`), v.length > 0 && (v += `
`), m = ["#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, _].filter(il).join(`
`), m.length > 0 && (m += `
`)) : (v = [Dm(i), "#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, _, i.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", i.batching ? "#define USE_BATCHING" : "", i.batchingColor ? "#define USE_BATCHING_COLOR" : "", i.instancing ? "#define USE_INSTANCING" : "", i.instancingColor ? "#define USE_INSTANCING_COLOR" : "", i.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", i.useFog && i.fog ? "#define USE_FOG" : "", i.useFog && i.fogExp2 ? "#define FOG_EXP2" : "", i.map ? "#define USE_MAP" : "", i.envMap ? "#define USE_ENVMAP" : "", i.envMap ? "#define " + c : "", i.lightMap ? "#define USE_LIGHTMAP" : "", i.aoMap ? "#define USE_AOMAP" : "", i.bumpMap ? "#define USE_BUMPMAP" : "", i.normalMap ? "#define USE_NORMALMAP" : "", i.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", i.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", i.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", i.emissiveMap ? "#define USE_EMISSIVEMAP" : "", i.anisotropy ? "#define USE_ANISOTROPY" : "", i.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", i.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", i.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", i.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", i.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", i.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", i.specularMap ? "#define USE_SPECULARMAP" : "", i.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", i.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", i.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", i.metalnessMap ? "#define USE_METALNESSMAP" : "", i.alphaMap ? "#define USE_ALPHAMAP" : "", i.alphaHash ? "#define USE_ALPHAHASH" : "", i.transmission ? "#define USE_TRANSMISSION" : "", i.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", i.thicknessMap ? "#define USE_THICKNESSMAP" : "", i.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", i.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", i.mapUv ? "#define MAP_UV " + i.mapUv : "", i.alphaMapUv ? "#define ALPHAMAP_UV " + i.alphaMapUv : "", i.lightMapUv ? "#define LIGHTMAP_UV " + i.lightMapUv : "", i.aoMapUv ? "#define AOMAP_UV " + i.aoMapUv : "", i.emissiveMapUv ? "#define EMISSIVEMAP_UV " + i.emissiveMapUv : "", i.bumpMapUv ? "#define BUMPMAP_UV " + i.bumpMapUv : "", i.normalMapUv ? "#define NORMALMAP_UV " + i.normalMapUv : "", i.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + i.displacementMapUv : "", i.metalnessMapUv ? "#define METALNESSMAP_UV " + i.metalnessMapUv : "", i.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + i.roughnessMapUv : "", i.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + i.anisotropyMapUv : "", i.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + i.clearcoatMapUv : "", i.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + i.clearcoatNormalMapUv : "", i.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + i.clearcoatRoughnessMapUv : "", i.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + i.iridescenceMapUv : "", i.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + i.iridescenceThicknessMapUv : "", i.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + i.sheenColorMapUv : "", i.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + i.sheenRoughnessMapUv : "", i.specularMapUv ? "#define SPECULARMAP_UV " + i.specularMapUv : "", i.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + i.specularColorMapUv : "", i.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + i.specularIntensityMapUv : "", i.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + i.transmissionMapUv : "", i.thicknessMapUv ? "#define THICKNESSMAP_UV " + i.thicknessMapUv : "", i.vertexTangents && i.flatShading === !1 ? "#define USE_TANGENT" : "", i.vertexColors ? "#define USE_COLOR" : "", i.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", i.vertexUv1s ? "#define USE_UV1" : "", i.vertexUv2s ? "#define USE_UV2" : "", i.vertexUv3s ? "#define USE_UV3" : "", i.pointsUvs ? "#define USE_POINTS_UV" : "", i.flatShading ? "#define FLAT_SHADED" : "", i.skinning ? "#define USE_SKINNING" : "", i.morphTargets ? "#define USE_MORPHTARGETS" : "", i.morphNormals && i.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", i.morphColors ? "#define USE_MORPHCOLORS" : "", i.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + i.morphTextureStride : "", i.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + i.morphTargetsCount : "", i.doubleSided ? "#define DOUBLE_SIDED" : "", i.flipSided ? "#define FLIP_SIDED" : "", i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", i.shadowMapEnabled ? "#define " + l : "", i.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", i.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", i.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", i.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(il).join(`
`), m = [Dm(i), "#define SHADER_TYPE " + i.shaderType, "#define SHADER_NAME " + i.shaderName, _, i.useFog && i.fog ? "#define USE_FOG" : "", i.useFog && i.fogExp2 ? "#define FOG_EXP2" : "", i.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", i.map ? "#define USE_MAP" : "", i.matcap ? "#define USE_MATCAP" : "", i.envMap ? "#define USE_ENVMAP" : "", i.envMap ? "#define " + h : "", i.envMap ? "#define " + c : "", i.envMap ? "#define " + u : "", f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "", f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "", f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "", i.lightMap ? "#define USE_LIGHTMAP" : "", i.aoMap ? "#define USE_AOMAP" : "", i.bumpMap ? "#define USE_BUMPMAP" : "", i.normalMap ? "#define USE_NORMALMAP" : "", i.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", i.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", i.emissiveMap ? "#define USE_EMISSIVEMAP" : "", i.anisotropy ? "#define USE_ANISOTROPY" : "", i.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", i.clearcoat ? "#define USE_CLEARCOAT" : "", i.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", i.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", i.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", i.dispersion ? "#define USE_DISPERSION" : "", i.iridescence ? "#define USE_IRIDESCENCE" : "", i.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", i.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", i.specularMap ? "#define USE_SPECULARMAP" : "", i.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", i.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", i.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", i.metalnessMap ? "#define USE_METALNESSMAP" : "", i.alphaMap ? "#define USE_ALPHAMAP" : "", i.alphaTest ? "#define USE_ALPHATEST" : "", i.alphaHash ? "#define USE_ALPHAHASH" : "", i.sheen ? "#define USE_SHEEN" : "", i.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", i.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", i.transmission ? "#define USE_TRANSMISSION" : "", i.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", i.thicknessMap ? "#define USE_THICKNESSMAP" : "", i.vertexTangents && i.flatShading === !1 ? "#define USE_TANGENT" : "", i.vertexColors || i.instancingColor || i.batchingColor ? "#define USE_COLOR" : "", i.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", i.vertexUv1s ? "#define USE_UV1" : "", i.vertexUv2s ? "#define USE_UV2" : "", i.vertexUv3s ? "#define USE_UV3" : "", i.pointsUvs ? "#define USE_POINTS_UV" : "", i.gradientMap ? "#define USE_GRADIENTMAP" : "", i.flatShading ? "#define FLAT_SHADED" : "", i.doubleSided ? "#define DOUBLE_SIDED" : "", i.flipSided ? "#define FLIP_SIDED" : "", i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", i.shadowMapEnabled ? "#define " + l : "", i.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", i.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", i.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", i.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", i.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", i.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", i.toneMapping !== za ? "#define TONE_MAPPING" : "", i.toneMapping !== za ? gt.tonemapping_pars_fragment : "", i.toneMapping !== za ? D3("toneMapping", i.toneMapping) : "", i.dithering ? "#define DITHERING" : "", i.opaque ? "#define OPAQUE" : "", gt.colorspace_pars_fragment, P3("linearToOutputTexel", i.outputColorSpace), N3(), i.useDepthPacking ? "#define DEPTH_PACKING " + i.depthPacking : "", `
`].filter(il).join(`
`)), s = Ku(s), s = Im(s, i), s = Lm(s, i), o = Ku(o), o = Im(o, i), o = Lm(o, i), s = Pm(s), o = Pm(o), i.isRawShaderMaterial !== !0 && (g = `#version 300 es
`, v = [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + v, m = ["#define varying in", i.glslVersion === $f ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", i.glslVersion === $f ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
  let x = g + v + s,
    y = g + m + o,
    M = Am(a, a.VERTEX_SHADER, x),
    b = Am(a, a.FRAGMENT_SHADER, y);
  a.attachShader(p, M), a.attachShader(p, b), i.index0AttributeName !== void 0 ? a.bindAttribLocation(p, 0, i.index0AttributeName) : i.morphTargets === !0 && a.bindAttribLocation(p, 0, "position"), a.linkProgram(p);
  function S(A) {
    if (t.debug.checkShaderErrors) {
      let D = a.getProgramInfoLog(p) || "",
        N = a.getShaderInfoLog(M) || "",
        z = a.getShaderInfoLog(b) || "",
        G = D.trim(),
        V = N.trim(),
        k = z.trim(),
        H = !0,
        $ = !0;
      if (a.getProgramParameter(p, a.LINK_STATUS) === !1) {
        if (H = !1, typeof t.debug.onShaderError == "function") t.debug.onShaderError(a, p, M, b);else {
          let K = Cm(a, M, "vertex"),
            Te = Cm(a, b, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + a.getError() + " - VALIDATE_STATUS " + a.getProgramParameter(p, a.VALIDATE_STATUS) + `

Material Name: ` + A.name + `
Material Type: ` + A.type + `

Program Info Log: ` + G + `
` + K + `
` + Te);
        }
      } else G !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", G) : (V === "" || k === "") && ($ = !1);
      $ && (A.diagnostics = {
        runnable: H,
        programLog: G,
        vertexShader: {
          log: V,
          prefix: v
        },
        fragmentShader: {
          log: k,
          prefix: m
        }
      });
    }
    a.deleteShader(M), a.deleteShader(b), T = new F0(a, p), w = k3(a, p);
  }
  let T;
  this.getUniforms = function () {
    return T === void 0 && S(this), T;
  };
  let w;
  this.getAttributes = function () {
    return w === void 0 && S(this), w;
  };
  let E = i.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function () {
    return E === !1 && (E = a.getProgramParameter(p, R3)), E;
  }, this.destroy = function () {
    r.releaseStatesOfProgram(this), a.deleteProgram(p), this.program = void 0;
  }, this.type = i.shaderType, this.name = i.shaderName, this.id = C3++, this.cacheKey = e, this.usedTimes = 1, this.program = p, this.vertexShader = M, this.fragmentShader = b, this;
}
var Z3 = 0,
  J3 = class {
    constructor() {
      this.shaderCache = new Map(), this.materialCache = new Map();
    }
    update(t) {
      let e = t.vertexShader,
        i = t.fragmentShader,
        r = this._getShaderStage(e),
        a = this._getShaderStage(i),
        n = this._getShaderCacheForMaterial(t);
      return n.has(r) === !1 && (n.add(r), r.usedTimes++), n.has(a) === !1 && (n.add(a), a.usedTimes++), this;
    }
    remove(t) {
      let e = this.materialCache.get(t);
      for (let i of e) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
      return this.materialCache.delete(t), this;
    }
    getVertexShaderID(t) {
      return this._getShaderStage(t.vertexShader).id;
    }
    getFragmentShaderID(t) {
      return this._getShaderStage(t.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(t) {
      let e = this.materialCache,
        i = e.get(t);
      return i === void 0 && (i = new Set(), e.set(t, i)), i;
    }
    _getShaderStage(t) {
      let e = this.shaderCache,
        i = e.get(t);
      return i === void 0 && (i = new K3(t), e.set(t, i)), i;
    }
  },
  K3 = class {
    constructor(t) {
      this.id = Z3++, this.code = t, this.usedTimes = 0;
    }
  };
function $3(t, e, i, r, a, n, s) {
  let o = new uu(),
    l = new J3(),
    h = new Set(),
    c = [],
    u = a.logarithmicDepthBuffer,
    f = a.vertexTextures,
    d = a.precision,
    _ = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distanceRGBA",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite"
    };
  function p(w) {
    return h.add(w), w === 0 ? "uv" : `uv${w}`;
  }
  function v(w, E, A, D, N) {
    let z = D.fog,
      G = N.geometry,
      V = w.isMeshStandardMaterial ? D.environment : null,
      k = (w.isMeshStandardMaterial ? i : e).get(w.envMap || V),
      H = k && k.mapping === Kl ? k.image.height : null,
      $ = _[w.type];
    w.precision !== null && (d = a.getMaxPrecision(w.precision), d !== w.precision && console.warn("THREE.WebGLProgram.getParameters:", w.precision, "not supported, using", d, "instead."));
    let K = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color,
      Te = K !== void 0 ? K.length : 0,
      ze = 0;
    G.morphAttributes.position !== void 0 && (ze = 1), G.morphAttributes.normal !== void 0 && (ze = 2), G.morphAttributes.color !== void 0 && (ze = 3);
    let Ie, Oe, Z, fe;
    if ($) {
      let Vt = ra[$];
      Ie = Vt.vertexShader, Oe = Vt.fragmentShader;
    } else Ie = w.vertexShader, Oe = w.fragmentShader, l.update(w), Z = l.getVertexShaderID(w), fe = l.getFragmentShaderID(w);
    let ue = t.getRenderTarget(),
      Ee = t.state.buffers.depth.getReversed(),
      Le = N.isInstancedMesh === !0,
      Me = N.isBatchedMesh === !0,
      it = !!w.map,
      P = !!w.matcap,
      te = !!k,
      oe = !!w.aoMap,
      he = !!w.lightMap,
      j = !!w.bumpMap,
      ce = !!w.normalMap,
      le = !!w.displacementMap,
      _e = !!w.emissiveMap,
      ft = !!w.metalnessMap,
      mt = !!w.roughnessMap,
      pt = w.anisotropy > 0,
      I = w.clearcoat > 0,
      R = w.dispersion > 0,
      F = w.iridescence > 0,
      ee = w.sheen > 0,
      ne = w.transmission > 0,
      Q = pt && !!w.anisotropyMap,
      Fe = I && !!w.clearcoatMap,
      be = I && !!w.clearcoatNormalMap,
      He = I && !!w.clearcoatRoughnessMap,
      Ye = F && !!w.iridescenceMap,
      ve = F && !!w.iridescenceThicknessMap,
      Pe = ee && !!w.sheenColorMap,
      rt = ee && !!w.sheenRoughnessMap,
      Je = !!w.specularMap,
      De = !!w.specularColorMap,
      Et = !!w.specularIntensityMap,
      U = ne && !!w.transmissionMap,
      Ne = ne && !!w.thicknessMap,
      Se = !!w.gradientMap,
      qe = !!w.alphaMap,
      me = w.alphaTest > 0,
      se = !!w.alphaHash,
      Ge = !!w.extensions,
      et = za;
    w.toneMapped && (ue === null || ue.isXRRenderTarget === !0) && (et = t.toneMapping);
    let Ii = {
      shaderID: $,
      shaderType: w.type,
      shaderName: w.name,
      vertexShader: Ie,
      fragmentShader: Oe,
      defines: w.defines,
      customVertexShaderID: Z,
      customFragmentShaderID: fe,
      isRawShaderMaterial: w.isRawShaderMaterial === !0,
      glslVersion: w.glslVersion,
      precision: d,
      batching: Me,
      batchingColor: Me && N._colorsTexture !== null,
      instancing: Le,
      instancingColor: Le && N.instanceColor !== null,
      instancingMorph: Le && N.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace: ue === null ? t.outputColorSpace : ue.isXRRenderTarget === !0 ? ue.texture.colorSpace : ws,
      alphaToCoverage: !!w.alphaToCoverage,
      map: it,
      matcap: P,
      envMap: te,
      envMapMode: te && k.mapping,
      envMapCubeUVHeight: H,
      aoMap: oe,
      lightMap: he,
      bumpMap: j,
      normalMap: ce,
      displacementMap: f && le,
      emissiveMap: _e,
      normalMapObjectSpace: ce && w.normalMapType === Rv,
      normalMapTangentSpace: ce && w.normalMapType === Zf,
      metalnessMap: ft,
      roughnessMap: mt,
      anisotropy: pt,
      anisotropyMap: Q,
      clearcoat: I,
      clearcoatMap: Fe,
      clearcoatNormalMap: be,
      clearcoatRoughnessMap: He,
      dispersion: R,
      iridescence: F,
      iridescenceMap: Ye,
      iridescenceThicknessMap: ve,
      sheen: ee,
      sheenColorMap: Pe,
      sheenRoughnessMap: rt,
      specularMap: Je,
      specularColorMap: De,
      specularIntensityMap: Et,
      transmission: ne,
      transmissionMap: U,
      thicknessMap: Ne,
      gradientMap: Se,
      opaque: w.transparent === !1 && w.blending === xs && w.alphaToCoverage === !1,
      alphaMap: qe,
      alphaTest: me,
      alphaHash: se,
      combine: w.combine,
      mapUv: it && p(w.map.channel),
      aoMapUv: oe && p(w.aoMap.channel),
      lightMapUv: he && p(w.lightMap.channel),
      bumpMapUv: j && p(w.bumpMap.channel),
      normalMapUv: ce && p(w.normalMap.channel),
      displacementMapUv: le && p(w.displacementMap.channel),
      emissiveMapUv: _e && p(w.emissiveMap.channel),
      metalnessMapUv: ft && p(w.metalnessMap.channel),
      roughnessMapUv: mt && p(w.roughnessMap.channel),
      anisotropyMapUv: Q && p(w.anisotropyMap.channel),
      clearcoatMapUv: Fe && p(w.clearcoatMap.channel),
      clearcoatNormalMapUv: be && p(w.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: He && p(w.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Ye && p(w.iridescenceMap.channel),
      iridescenceThicknessMapUv: ve && p(w.iridescenceThicknessMap.channel),
      sheenColorMapUv: Pe && p(w.sheenColorMap.channel),
      sheenRoughnessMapUv: rt && p(w.sheenRoughnessMap.channel),
      specularMapUv: Je && p(w.specularMap.channel),
      specularColorMapUv: De && p(w.specularColorMap.channel),
      specularIntensityMapUv: Et && p(w.specularIntensityMap.channel),
      transmissionMapUv: U && p(w.transmissionMap.channel),
      thicknessMapUv: Ne && p(w.thicknessMap.channel),
      alphaMapUv: qe && p(w.alphaMap.channel),
      vertexTangents: !!G.attributes.tangent && (ce || pt),
      vertexColors: w.vertexColors,
      vertexAlphas: w.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4,
      pointsUvs: N.isPoints === !0 && !!G.attributes.uv && (it || qe),
      fog: !!z,
      useFog: w.fog === !0,
      fogExp2: !!z && z.isFogExp2,
      flatShading: w.flatShading === !0 && w.wireframe === !1,
      sizeAttenuation: w.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reversedDepthBuffer: Ee,
      skinning: N.isSkinnedMesh === !0,
      morphTargets: G.morphAttributes.position !== void 0,
      morphNormals: G.morphAttributes.normal !== void 0,
      morphColors: G.morphAttributes.color !== void 0,
      morphTargetsCount: Te,
      morphTextureStride: ze,
      numDirLights: E.directional.length,
      numPointLights: E.point.length,
      numSpotLights: E.spot.length,
      numSpotLightMaps: E.spotLightMap.length,
      numRectAreaLights: E.rectArea.length,
      numHemiLights: E.hemi.length,
      numDirLightShadows: E.directionalShadowMap.length,
      numPointLightShadows: E.pointShadowMap.length,
      numSpotLightShadows: E.spotShadowMap.length,
      numSpotLightShadowsWithMaps: E.numSpotLightShadowsWithMaps,
      numLightProbes: E.numLightProbes,
      numClippingPlanes: s.numPlanes,
      numClipIntersection: s.numIntersection,
      dithering: w.dithering,
      shadowMapEnabled: t.shadowMap.enabled && A.length > 0,
      shadowMapType: t.shadowMap.type,
      toneMapping: et,
      decodeVideoTexture: it && w.map.isVideoTexture === !0 && zt.getTransfer(w.map.colorSpace) === Ht,
      decodeVideoTextureEmissive: _e && w.emissiveMap.isVideoTexture === !0 && zt.getTransfer(w.emissiveMap.colorSpace) === Ht,
      premultipliedAlpha: w.premultipliedAlpha,
      doubleSided: w.side === Hi,
      flipSided: w.side === hr,
      useDepthPacking: w.depthPacking >= 0,
      depthPacking: w.depthPacking || 0,
      index0AttributeName: w.index0AttributeName,
      extensionClipCullDistance: Ge && w.extensions.clipCullDistance === !0 && r.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Ge && w.extensions.multiDraw === !0 || Me) && r.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: r.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: w.customProgramCacheKey()
    };
    return Ii.vertexUv1s = h.has(1), Ii.vertexUv2s = h.has(2), Ii.vertexUv3s = h.has(3), h.clear(), Ii;
  }
  function m(w) {
    let E = [];
    if (w.shaderID ? E.push(w.shaderID) : (E.push(w.customVertexShaderID), E.push(w.customFragmentShaderID)), w.defines !== void 0) for (let A in w.defines) E.push(A), E.push(w.defines[A]);
    return w.isRawShaderMaterial === !1 && (g(E, w), x(E, w), E.push(t.outputColorSpace)), E.push(w.customProgramCacheKey), E.join();
  }
  function g(w, E) {
    w.push(E.precision), w.push(E.outputColorSpace), w.push(E.envMapMode), w.push(E.envMapCubeUVHeight), w.push(E.mapUv), w.push(E.alphaMapUv), w.push(E.lightMapUv), w.push(E.aoMapUv), w.push(E.bumpMapUv), w.push(E.normalMapUv), w.push(E.displacementMapUv), w.push(E.emissiveMapUv), w.push(E.metalnessMapUv), w.push(E.roughnessMapUv), w.push(E.anisotropyMapUv), w.push(E.clearcoatMapUv), w.push(E.clearcoatNormalMapUv), w.push(E.clearcoatRoughnessMapUv), w.push(E.iridescenceMapUv), w.push(E.iridescenceThicknessMapUv), w.push(E.sheenColorMapUv), w.push(E.sheenRoughnessMapUv), w.push(E.specularMapUv), w.push(E.specularColorMapUv), w.push(E.specularIntensityMapUv), w.push(E.transmissionMapUv), w.push(E.thicknessMapUv), w.push(E.combine), w.push(E.fogExp2), w.push(E.sizeAttenuation), w.push(E.morphTargetsCount), w.push(E.morphAttributeCount), w.push(E.numDirLights), w.push(E.numPointLights), w.push(E.numSpotLights), w.push(E.numSpotLightMaps), w.push(E.numHemiLights), w.push(E.numRectAreaLights), w.push(E.numDirLightShadows), w.push(E.numPointLightShadows), w.push(E.numSpotLightShadows), w.push(E.numSpotLightShadowsWithMaps), w.push(E.numLightProbes), w.push(E.shadowMapType), w.push(E.toneMapping), w.push(E.numClippingPlanes), w.push(E.numClipIntersection), w.push(E.depthPacking);
  }
  function x(w, E) {
    o.disableAll(), E.supportsVertexTextures && o.enable(0), E.instancing && o.enable(1), E.instancingColor && o.enable(2), E.instancingMorph && o.enable(3), E.matcap && o.enable(4), E.envMap && o.enable(5), E.normalMapObjectSpace && o.enable(6), E.normalMapTangentSpace && o.enable(7), E.clearcoat && o.enable(8), E.iridescence && o.enable(9), E.alphaTest && o.enable(10), E.vertexColors && o.enable(11), E.vertexAlphas && o.enable(12), E.vertexUv1s && o.enable(13), E.vertexUv2s && o.enable(14), E.vertexUv3s && o.enable(15), E.vertexTangents && o.enable(16), E.anisotropy && o.enable(17), E.alphaHash && o.enable(18), E.batching && o.enable(19), E.dispersion && o.enable(20), E.batchingColor && o.enable(21), E.gradientMap && o.enable(22), w.push(o.mask), o.disableAll(), E.fog && o.enable(0), E.useFog && o.enable(1), E.flatShading && o.enable(2), E.logarithmicDepthBuffer && o.enable(3), E.reversedDepthBuffer && o.enable(4), E.skinning && o.enable(5), E.morphTargets && o.enable(6), E.morphNormals && o.enable(7), E.morphColors && o.enable(8), E.premultipliedAlpha && o.enable(9), E.shadowMapEnabled && o.enable(10), E.doubleSided && o.enable(11), E.flipSided && o.enable(12), E.useDepthPacking && o.enable(13), E.dithering && o.enable(14), E.transmission && o.enable(15), E.sheen && o.enable(16), E.opaque && o.enable(17), E.pointsUvs && o.enable(18), E.decodeVideoTexture && o.enable(19), E.decodeVideoTextureEmissive && o.enable(20), E.alphaToCoverage && o.enable(21), w.push(o.mask);
  }
  function y(w) {
    let E = _[w.type],
      A;
    if (E) {
      let D = ra[E];
      A = x_.clone(D.uniforms);
    } else A = w.uniforms;
    return A;
  }
  function M(w, E) {
    let A;
    for (let D = 0, N = c.length; D < N; D++) {
      let z = c[D];
      if (z.cacheKey === E) {
        A = z, ++A.usedTimes;
        break;
      }
    }
    return A === void 0 && (A = new j3(t, E, w, n), c.push(A)), A;
  }
  function b(w) {
    if (--w.usedTimes === 0) {
      let E = c.indexOf(w);
      c[E] = c[c.length - 1], c.pop(), w.destroy();
    }
  }
  function S(w) {
    l.remove(w);
  }
  function T() {
    l.dispose();
  }
  return {
    getParameters: v,
    getProgramCacheKey: m,
    getUniforms: y,
    acquireProgram: M,
    releaseProgram: b,
    releaseShaderCache: S,
    programs: c,
    dispose: T
  };
}
function Q3() {
  let t = new WeakMap();
  function e(s) {
    return t.has(s);
  }
  function i(s) {
    let o = t.get(s);
    return o === void 0 && (o = {}, t.set(s, o)), o;
  }
  function r(s) {
    t.delete(s);
  }
  function a(s, o, l) {
    t.get(s)[o] = l;
  }
  function n() {
    t = new WeakMap();
  }
  return {
    has: e,
    get: i,
    remove: r,
    update: a,
    dispose: n
  };
}
function eb(t, e) {
  return t.groupOrder !== e.groupOrder ? t.groupOrder - e.groupOrder : t.renderOrder !== e.renderOrder ? t.renderOrder - e.renderOrder : t.material.id !== e.material.id ? t.material.id - e.material.id : t.z !== e.z ? t.z - e.z : t.id - e.id;
}
function Nm(t, e) {
  return t.groupOrder !== e.groupOrder ? t.groupOrder - e.groupOrder : t.renderOrder !== e.renderOrder ? t.renderOrder - e.renderOrder : t.z !== e.z ? e.z - t.z : t.id - e.id;
}
function Um() {
  let t = [],
    e = 0,
    i = [],
    r = [],
    a = [];
  function n() {
    e = 0, i.length = 0, r.length = 0, a.length = 0;
  }
  function s(u, f, d, _, p, v) {
    let m = t[e];
    return m === void 0 ? (m = {
      id: u.id,
      object: u,
      geometry: f,
      material: d,
      groupOrder: _,
      renderOrder: u.renderOrder,
      z: p,
      group: v
    }, t[e] = m) : (m.id = u.id, m.object = u, m.geometry = f, m.material = d, m.groupOrder = _, m.renderOrder = u.renderOrder, m.z = p, m.group = v), e++, m;
  }
  function o(u, f, d, _, p, v) {
    let m = s(u, f, d, _, p, v);
    d.transmission > 0 ? r.push(m) : d.transparent === !0 ? a.push(m) : i.push(m);
  }
  function l(u, f, d, _, p, v) {
    let m = s(u, f, d, _, p, v);
    d.transmission > 0 ? r.unshift(m) : d.transparent === !0 ? a.unshift(m) : i.unshift(m);
  }
  function h(u, f) {
    i.length > 1 && i.sort(u || eb), r.length > 1 && r.sort(f || Nm), a.length > 1 && a.sort(f || Nm);
  }
  function c() {
    for (let u = e, f = t.length; u < f; u++) {
      let d = t[u];
      if (d.id === null) break;
      d.id = null, d.object = null, d.geometry = null, d.material = null, d.group = null;
    }
  }
  return {
    opaque: i,
    transmissive: r,
    transparent: a,
    init: n,
    push: o,
    unshift: l,
    finish: c,
    sort: h
  };
}
function tb() {
  let t = new WeakMap();
  function e(r, a) {
    let n = t.get(r),
      s;
    return n === void 0 ? (s = new Um(), t.set(r, [s])) : a >= n.length ? (s = new Um(), n.push(s)) : s = n[a], s;
  }
  function i() {
    t = new WeakMap();
  }
  return {
    get: e,
    dispose: i
  };
}
function ib() {
  let t = {};
  return {
    get: function (e) {
      if (t[e.id] !== void 0) return t[e.id];
      let i;
      switch (e.type) {
        case "DirectionalLight":
          i = {
            direction: new L(),
            color: new ie()
          };
          break;
        case "SpotLight":
          i = {
            position: new L(),
            direction: new L(),
            color: new ie(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          i = {
            position: new L(),
            color: new ie(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          i = {
            direction: new L(),
            skyColor: new ie(),
            groundColor: new ie()
          };
          break;
        case "RectAreaLight":
          i = {
            color: new ie(),
            position: new L(),
            halfWidth: new L(),
            halfHeight: new L()
          };
          break;
      }
      return t[e.id] = i, i;
    }
  };
}
function rb() {
  let t = {};
  return {
    get: function (e) {
      if (t[e.id] !== void 0) return t[e.id];
      let i;
      switch (e.type) {
        case "DirectionalLight":
          i = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ae()
          };
          break;
        case "SpotLight":
          i = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ae()
          };
          break;
        case "PointLight":
          i = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new ae(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return t[e.id] = i, i;
    }
  };
}
var ab = 0;
function nb(t, e) {
  return (e.castShadow ? 2 : 0) - (t.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (t.map ? 1 : 0);
}
function sb(t) {
  let e = new ib(),
    i = rb(),
    r = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0
    };
  for (let h = 0; h < 9; h++) r.probe.push(new L());
  let a = new L(),
    n = new Qt(),
    s = new Qt();
  function o(h) {
    let c = 0,
      u = 0,
      f = 0;
    for (let w = 0; w < 9; w++) r.probe[w].set(0, 0, 0);
    let d = 0,
      _ = 0,
      p = 0,
      v = 0,
      m = 0,
      g = 0,
      x = 0,
      y = 0,
      M = 0,
      b = 0,
      S = 0;
    h.sort(nb);
    for (let w = 0, E = h.length; w < E; w++) {
      let A = h[w],
        D = A.color,
        N = A.intensity,
        z = A.distance,
        G = A.shadow && A.shadow.map ? A.shadow.map.texture : null;
      if (A.isAmbientLight) c += D.r * N, u += D.g * N, f += D.b * N;else if (A.isLightProbe) {
        for (let V = 0; V < 9; V++) r.probe[V].addScaledVector(A.sh.coefficients[V], N);
        S++;
      } else if (A.isDirectionalLight) {
        let V = e.get(A);
        if (V.color.copy(A.color).multiplyScalar(A.intensity), A.castShadow) {
          let k = A.shadow,
            H = i.get(A);
          H.shadowIntensity = k.intensity, H.shadowBias = k.bias, H.shadowNormalBias = k.normalBias, H.shadowRadius = k.radius, H.shadowMapSize = k.mapSize, r.directionalShadow[d] = H, r.directionalShadowMap[d] = G, r.directionalShadowMatrix[d] = A.shadow.matrix, g++;
        }
        r.directional[d] = V, d++;
      } else if (A.isSpotLight) {
        let V = e.get(A);
        V.position.setFromMatrixPosition(A.matrixWorld), V.color.copy(D).multiplyScalar(N), V.distance = z, V.coneCos = Math.cos(A.angle), V.penumbraCos = Math.cos(A.angle * (1 - A.penumbra)), V.decay = A.decay, r.spot[p] = V;
        let k = A.shadow;
        if (A.map && (r.spotLightMap[M] = A.map, M++, k.updateMatrices(A), A.castShadow && b++), r.spotLightMatrix[p] = k.matrix, A.castShadow) {
          let H = i.get(A);
          H.shadowIntensity = k.intensity, H.shadowBias = k.bias, H.shadowNormalBias = k.normalBias, H.shadowRadius = k.radius, H.shadowMapSize = k.mapSize, r.spotShadow[p] = H, r.spotShadowMap[p] = G, y++;
        }
        p++;
      } else if (A.isRectAreaLight) {
        let V = e.get(A);
        V.color.copy(D).multiplyScalar(N), V.halfWidth.set(A.width * 0.5, 0, 0), V.halfHeight.set(0, A.height * 0.5, 0), r.rectArea[v] = V, v++;
      } else if (A.isPointLight) {
        let V = e.get(A);
        if (V.color.copy(A.color).multiplyScalar(A.intensity), V.distance = A.distance, V.decay = A.decay, A.castShadow) {
          let k = A.shadow,
            H = i.get(A);
          H.shadowIntensity = k.intensity, H.shadowBias = k.bias, H.shadowNormalBias = k.normalBias, H.shadowRadius = k.radius, H.shadowMapSize = k.mapSize, H.shadowCameraNear = k.camera.near, H.shadowCameraFar = k.camera.far, r.pointShadow[_] = H, r.pointShadowMap[_] = G, r.pointShadowMatrix[_] = A.shadow.matrix, x++;
        }
        r.point[_] = V, _++;
      } else if (A.isHemisphereLight) {
        let V = e.get(A);
        V.skyColor.copy(A.color).multiplyScalar(N), V.groundColor.copy(A.groundColor).multiplyScalar(N), r.hemi[m] = V, m++;
      }
    }
    v > 0 && (t.has("OES_texture_float_linear") === !0 ? (r.rectAreaLTC1 = Ce.LTC_FLOAT_1, r.rectAreaLTC2 = Ce.LTC_FLOAT_2) : (r.rectAreaLTC1 = Ce.LTC_HALF_1, r.rectAreaLTC2 = Ce.LTC_HALF_2)), r.ambient[0] = c, r.ambient[1] = u, r.ambient[2] = f;
    let T = r.hash;
    (T.directionalLength !== d || T.pointLength !== _ || T.spotLength !== p || T.rectAreaLength !== v || T.hemiLength !== m || T.numDirectionalShadows !== g || T.numPointShadows !== x || T.numSpotShadows !== y || T.numSpotMaps !== M || T.numLightProbes !== S) && (r.directional.length = d, r.spot.length = p, r.rectArea.length = v, r.point.length = _, r.hemi.length = m, r.directionalShadow.length = g, r.directionalShadowMap.length = g, r.pointShadow.length = x, r.pointShadowMap.length = x, r.spotShadow.length = y, r.spotShadowMap.length = y, r.directionalShadowMatrix.length = g, r.pointShadowMatrix.length = x, r.spotLightMatrix.length = y + M - b, r.spotLightMap.length = M, r.numSpotLightShadowsWithMaps = b, r.numLightProbes = S, T.directionalLength = d, T.pointLength = _, T.spotLength = p, T.rectAreaLength = v, T.hemiLength = m, T.numDirectionalShadows = g, T.numPointShadows = x, T.numSpotShadows = y, T.numSpotMaps = M, T.numLightProbes = S, r.version = ab++);
  }
  function l(h, c) {
    let u = 0,
      f = 0,
      d = 0,
      _ = 0,
      p = 0,
      v = c.matrixWorldInverse;
    for (let m = 0, g = h.length; m < g; m++) {
      let x = h[m];
      if (x.isDirectionalLight) {
        let y = r.directional[u];
        y.direction.setFromMatrixPosition(x.matrixWorld), a.setFromMatrixPosition(x.target.matrixWorld), y.direction.sub(a), y.direction.transformDirection(v), u++;
      } else if (x.isSpotLight) {
        let y = r.spot[d];
        y.position.setFromMatrixPosition(x.matrixWorld), y.position.applyMatrix4(v), y.direction.setFromMatrixPosition(x.matrixWorld), a.setFromMatrixPosition(x.target.matrixWorld), y.direction.sub(a), y.direction.transformDirection(v), d++;
      } else if (x.isRectAreaLight) {
        let y = r.rectArea[_];
        y.position.setFromMatrixPosition(x.matrixWorld), y.position.applyMatrix4(v), s.identity(), n.copy(x.matrixWorld), n.premultiply(v), s.extractRotation(n), y.halfWidth.set(x.width * 0.5, 0, 0), y.halfHeight.set(0, x.height * 0.5, 0), y.halfWidth.applyMatrix4(s), y.halfHeight.applyMatrix4(s), _++;
      } else if (x.isPointLight) {
        let y = r.point[f];
        y.position.setFromMatrixPosition(x.matrixWorld), y.position.applyMatrix4(v), f++;
      } else if (x.isHemisphereLight) {
        let y = r.hemi[p];
        y.direction.setFromMatrixPosition(x.matrixWorld), y.direction.transformDirection(v), p++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: r
  };
}
function zm(t) {
  let e = new sb(t),
    i = [],
    r = [];
  function a(c) {
    h.camera = c, i.length = 0, r.length = 0;
  }
  function n(c) {
    i.push(c);
  }
  function s(c) {
    r.push(c);
  }
  function o() {
    e.setup(i);
  }
  function l(c) {
    e.setupView(i, c);
  }
  let h = {
    lightsArray: i,
    shadowsArray: r,
    camera: null,
    lights: e,
    transmissionRenderTarget: {}
  };
  return {
    init: a,
    state: h,
    setupLights: o,
    setupLightsView: l,
    pushLight: n,
    pushShadow: s
  };
}
function ob(t) {
  let e = new WeakMap();
  function i(a, n = 0) {
    let s = e.get(a),
      o;
    return s === void 0 ? (o = new zm(t), e.set(a, [o])) : n >= s.length ? (o = new zm(t), s.push(o)) : o = s[n], o;
  }
  function r() {
    e = new WeakMap();
  }
  return {
    get: i,
    dispose: r
  };
}
var lb = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  hb = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function cb(t, e, i) {
  let r = new Au(),
    a = new ae(),
    n = new ae(),
    s = new wi(),
    o = new dx({
      depthPacking: Av
    }),
    l = new fx(),
    h = {},
    c = i.maxTextureSize,
    u = {
      [un]: hr,
      [hr]: un,
      [Hi]: Hi
    },
    f = new ya({
      defines: {
        VSM_SAMPLES: 8
      },
      uniforms: {
        shadow_pass: {
          value: null
        },
        resolution: {
          value: new ae()
        },
        radius: {
          value: 4
        }
      },
      vertexShader: lb,
      fragmentShader: hb
    }),
    d = f.clone();
  d.defines.HORIZONTAL_PASS = 1;
  let _ = new ci();
  _.setAttribute("position", new ei(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let p = new It(_, f),
    v = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = ec;
  let m = this.type;
  this.render = function (b, S, T) {
    if (v.enabled === !1 || v.autoUpdate === !1 && v.needsUpdate === !1 || b.length === 0) return;
    let w = t.getRenderTarget(),
      E = t.getActiveCubeFace(),
      A = t.getActiveMipmapLevel(),
      D = t.state;
    D.setBlending(dn), D.buffers.depth.getReversed() === !0 ? D.buffers.color.setClear(0, 0, 0, 0) : D.buffers.color.setClear(1, 1, 1, 1), D.buffers.depth.setTest(!0), D.setScissorTest(!1);
    let N = m !== Ua && this.type === Ua,
      z = m === Ua && this.type !== Ua;
    for (let G = 0, V = b.length; G < V; G++) {
      let k = b[G],
        H = k.shadow;
      if (H === void 0) {
        console.warn("THREE.WebGLShadowMap:", k, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      a.copy(H.mapSize);
      let $ = H.getFrameExtents();
      if (a.multiply($), n.copy(H.mapSize), (a.x > c || a.y > c) && (a.x > c && (n.x = Math.floor(c / $.x), a.x = n.x * $.x, H.mapSize.x = n.x), a.y > c && (n.y = Math.floor(c / $.y), a.y = n.y * $.y, H.mapSize.y = n.y)), H.map === null || N === !0 || z === !0) {
        let Te = this.type !== Ua ? {
          minFilter: Er,
          magFilter: Er
        } : {};
        H.map !== null && H.map.dispose(), H.map = new On(a.x, a.y, Te), H.map.texture.name = k.name + ".shadowMap", H.camera.updateProjectionMatrix();
      }
      t.setRenderTarget(H.map), t.clear();
      let K = H.getViewportCount();
      for (let Te = 0; Te < K; Te++) {
        let ze = H.getViewport(Te);
        s.set(n.x * ze.x, n.y * ze.y, n.x * ze.z, n.y * ze.w), D.viewport(s), H.updateMatrices(k, Te), r = H.getFrustum(), y(S, T, H.camera, k, this.type);
      }
      H.isPointLightShadow !== !0 && this.type === Ua && g(H, T), H.needsUpdate = !1;
    }
    m = this.type, v.needsUpdate = !1, t.setRenderTarget(w, E, A);
  };
  function g(b, S) {
    let T = e.update(p);
    f.defines.VSM_SAMPLES !== b.blurSamples && (f.defines.VSM_SAMPLES = b.blurSamples, d.defines.VSM_SAMPLES = b.blurSamples, f.needsUpdate = !0, d.needsUpdate = !0), b.mapPass === null && (b.mapPass = new On(a.x, a.y)), f.uniforms.shadow_pass.value = b.map.texture, f.uniforms.resolution.value = b.mapSize, f.uniforms.radius.value = b.radius, t.setRenderTarget(b.mapPass), t.clear(), t.renderBufferDirect(S, null, T, f, p, null), d.uniforms.shadow_pass.value = b.mapPass.texture, d.uniforms.resolution.value = b.mapSize, d.uniforms.radius.value = b.radius, t.setRenderTarget(b.map), t.clear(), t.renderBufferDirect(S, null, T, d, p, null);
  }
  function x(b, S, T, w) {
    let E = null,
      A = T.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (A !== void 0) E = A;else if (E = T.isPointLight === !0 ? l : o, t.localClippingEnabled && S.clipShadows === !0 && Array.isArray(S.clippingPlanes) && S.clippingPlanes.length !== 0 || S.displacementMap && S.displacementScale !== 0 || S.alphaMap && S.alphaTest > 0 || S.map && S.alphaTest > 0 || S.alphaToCoverage === !0) {
      let D = E.uuid,
        N = S.uuid,
        z = h[D];
      z === void 0 && (z = {}, h[D] = z);
      let G = z[N];
      G === void 0 && (G = E.clone(), z[N] = G, S.addEventListener("dispose", M)), E = G;
    }
    if (E.visible = S.visible, E.wireframe = S.wireframe, w === Ua ? E.side = S.shadowSide !== null ? S.shadowSide : S.side : E.side = S.shadowSide !== null ? S.shadowSide : u[S.side], E.alphaMap = S.alphaMap, E.alphaTest = S.alphaToCoverage === !0 ? 0.5 : S.alphaTest, E.map = S.map, E.clipShadows = S.clipShadows, E.clippingPlanes = S.clippingPlanes, E.clipIntersection = S.clipIntersection, E.displacementMap = S.displacementMap, E.displacementScale = S.displacementScale, E.displacementBias = S.displacementBias, E.wireframeLinewidth = S.wireframeLinewidth, E.linewidth = S.linewidth, T.isPointLight === !0 && E.isMeshDistanceMaterial === !0) {
      let D = t.properties.get(E);
      D.light = T;
    }
    return E;
  }
  function y(b, S, T, w, E) {
    if (b.visible === !1) return;
    if (b.layers.test(S.layers) && (b.isMesh || b.isLine || b.isPoints) && (b.castShadow || b.receiveShadow && E === Ua) && (!b.frustumCulled || r.intersectsObject(b))) {
      b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse, b.matrixWorld);
      let D = e.update(b),
        N = b.material;
      if (Array.isArray(N)) {
        let z = D.groups;
        for (let G = 0, V = z.length; G < V; G++) {
          let k = z[G],
            H = N[k.materialIndex];
          if (H && H.visible) {
            let $ = x(b, H, w, E);
            b.onBeforeShadow(t, b, S, T, D, $, k), t.renderBufferDirect(T, null, D, $, b, k), b.onAfterShadow(t, b, S, T, D, $, k);
          }
        }
      } else if (N.visible) {
        let z = x(b, N, w, E);
        b.onBeforeShadow(t, b, S, T, D, z, null), t.renderBufferDirect(T, null, D, z, b, null), b.onAfterShadow(t, b, S, T, D, z, null);
      }
    }
    let A = b.children;
    for (let D = 0, N = A.length; D < N; D++) y(A[D], S, T, w, E);
  }
  function M(b) {
    b.target.removeEventListener("dispose", M);
    for (let S in h) {
      let T = h[S],
        w = b.target.uuid;
      w in T && (T[w].dispose(), delete T[w]);
    }
  }
}
var ub = {
  [ac]: nc,
  [sc]: hc,
  [oc]: cc,
  [ys]: lc,
  [nc]: ac,
  [hc]: sc,
  [cc]: oc,
  [lc]: ys
};
function db(t, e) {
  function i() {
    let U = !1,
      Ne = new wi(),
      Se = null,
      qe = new wi(0, 0, 0, 0);
    return {
      setMask: function (me) {
        Se !== me && !U && (t.colorMask(me, me, me, me), Se = me);
      },
      setLocked: function (me) {
        U = me;
      },
      setClear: function (me, se, Ge, et, Ii) {
        Ii === !0 && (me *= et, se *= et, Ge *= et), Ne.set(me, se, Ge, et), qe.equals(Ne) === !1 && (t.clearColor(me, se, Ge, et), qe.copy(Ne));
      },
      reset: function () {
        U = !1, Se = null, qe.set(-1, 0, 0, 0);
      }
    };
  }
  function r() {
    let U = !1,
      Ne = !1,
      Se = null,
      qe = null,
      me = null;
    return {
      setReversed: function (se) {
        if (Ne !== se) {
          let Ge = e.get("EXT_clip_control");
          se ? Ge.clipControlEXT(Ge.LOWER_LEFT_EXT, Ge.ZERO_TO_ONE_EXT) : Ge.clipControlEXT(Ge.LOWER_LEFT_EXT, Ge.NEGATIVE_ONE_TO_ONE_EXT), Ne = se;
          let et = me;
          me = null, this.setClear(et);
        }
      },
      getReversed: function () {
        return Ne;
      },
      setTest: function (se) {
        se ? ue(t.DEPTH_TEST) : Ee(t.DEPTH_TEST);
      },
      setMask: function (se) {
        Se !== se && !U && (t.depthMask(se), Se = se);
      },
      setFunc: function (se) {
        if (Ne && (se = ub[se]), qe !== se) {
          switch (se) {
            case ac:
              t.depthFunc(t.NEVER);
              break;
            case nc:
              t.depthFunc(t.ALWAYS);
              break;
            case sc:
              t.depthFunc(t.LESS);
              break;
            case ys:
              t.depthFunc(t.LEQUAL);
              break;
            case oc:
              t.depthFunc(t.EQUAL);
              break;
            case lc:
              t.depthFunc(t.GEQUAL);
              break;
            case hc:
              t.depthFunc(t.GREATER);
              break;
            case cc:
              t.depthFunc(t.NOTEQUAL);
              break;
            default:
              t.depthFunc(t.LEQUAL);
          }
          qe = se;
        }
      },
      setLocked: function (se) {
        U = se;
      },
      setClear: function (se) {
        me !== se && (Ne && (se = 1 - se), t.clearDepth(se), me = se);
      },
      reset: function () {
        U = !1, Se = null, qe = null, me = null, Ne = !1;
      }
    };
  }
  function a() {
    let U = !1,
      Ne = null,
      Se = null,
      qe = null,
      me = null,
      se = null,
      Ge = null,
      et = null,
      Ii = null;
    return {
      setTest: function (Vt) {
        U || (Vt ? ue(t.STENCIL_TEST) : Ee(t.STENCIL_TEST));
      },
      setMask: function (Vt) {
        Ne !== Vt && !U && (t.stencilMask(Vt), Ne = Vt);
      },
      setFunc: function (Vt, pa, ma) {
        (Se !== Vt || qe !== pa || me !== ma) && (t.stencilFunc(Vt, pa, ma), Se = Vt, qe = pa, me = ma);
      },
      setOp: function (Vt, pa, ma) {
        (se !== Vt || Ge !== pa || et !== ma) && (t.stencilOp(Vt, pa, ma), se = Vt, Ge = pa, et = ma);
      },
      setLocked: function (Vt) {
        U = Vt;
      },
      setClear: function (Vt) {
        Ii !== Vt && (t.clearStencil(Vt), Ii = Vt);
      },
      reset: function () {
        U = !1, Ne = null, Se = null, qe = null, me = null, se = null, Ge = null, et = null, Ii = null;
      }
    };
  }
  let n = new i(),
    s = new r(),
    o = new a(),
    l = new WeakMap(),
    h = new WeakMap(),
    c = {},
    u = {},
    f = new WeakMap(),
    d = [],
    _ = null,
    p = !1,
    v = null,
    m = null,
    g = null,
    x = null,
    y = null,
    M = null,
    b = null,
    S = new ie(0, 0, 0),
    T = 0,
    w = !1,
    E = null,
    A = null,
    D = null,
    N = null,
    z = null,
    G = t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    V = !1,
    k = 0,
    H = t.getParameter(t.VERSION);
  H.indexOf("WebGL") !== -1 ? (k = parseFloat(/^WebGL (\d)/.exec(H)[1]), V = k >= 1) : H.indexOf("OpenGL ES") !== -1 && (k = parseFloat(/^OpenGL ES (\d)/.exec(H)[1]), V = k >= 2);
  let $ = null,
    K = {},
    Te = t.getParameter(t.SCISSOR_BOX),
    ze = t.getParameter(t.VIEWPORT),
    Ie = new wi().fromArray(Te),
    Oe = new wi().fromArray(ze);
  function Z(U, Ne, Se, qe) {
    let me = new Uint8Array(4),
      se = t.createTexture();
    t.bindTexture(U, se), t.texParameteri(U, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(U, t.TEXTURE_MAG_FILTER, t.NEAREST);
    for (let Ge = 0; Ge < Se; Ge++) U === t.TEXTURE_3D || U === t.TEXTURE_2D_ARRAY ? t.texImage3D(Ne, 0, t.RGBA, 1, 1, qe, 0, t.RGBA, t.UNSIGNED_BYTE, me) : t.texImage2D(Ne + Ge, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, me);
    return se;
  }
  let fe = {};
  fe[t.TEXTURE_2D] = Z(t.TEXTURE_2D, t.TEXTURE_2D, 1), fe[t.TEXTURE_CUBE_MAP] = Z(t.TEXTURE_CUBE_MAP, t.TEXTURE_CUBE_MAP_POSITIVE_X, 6), fe[t.TEXTURE_2D_ARRAY] = Z(t.TEXTURE_2D_ARRAY, t.TEXTURE_2D_ARRAY, 1, 1), fe[t.TEXTURE_3D] = Z(t.TEXTURE_3D, t.TEXTURE_3D, 1, 1), n.setClear(0, 0, 0, 1), s.setClear(1), o.setClear(0), ue(t.DEPTH_TEST), s.setFunc(ys), j(!1), ce(Df), ue(t.CULL_FACE), oe(dn);
  function ue(U) {
    c[U] !== !0 && (t.enable(U), c[U] = !0);
  }
  function Ee(U) {
    c[U] !== !1 && (t.disable(U), c[U] = !1);
  }
  function Le(U, Ne) {
    return u[U] !== Ne ? (t.bindFramebuffer(U, Ne), u[U] = Ne, U === t.DRAW_FRAMEBUFFER && (u[t.FRAMEBUFFER] = Ne), U === t.FRAMEBUFFER && (u[t.DRAW_FRAMEBUFFER] = Ne), !0) : !1;
  }
  function Me(U, Ne) {
    let Se = d,
      qe = !1;
    if (U) {
      Se = f.get(Ne), Se === void 0 && (Se = [], f.set(Ne, Se));
      let me = U.textures;
      if (Se.length !== me.length || Se[0] !== t.COLOR_ATTACHMENT0) {
        for (let se = 0, Ge = me.length; se < Ge; se++) Se[se] = t.COLOR_ATTACHMENT0 + se;
        Se.length = me.length, qe = !0;
      }
    } else Se[0] !== t.BACK && (Se[0] = t.BACK, qe = !0);
    qe && t.drawBuffers(Se);
  }
  function it(U) {
    return _ !== U ? (t.useProgram(U), _ = U, !0) : !1;
  }
  let P = {
    [Un]: t.FUNC_ADD,
    [ev]: t.FUNC_SUBTRACT,
    [tv]: t.FUNC_REVERSE_SUBTRACT
  };
  P[iv] = t.MIN, P[rv] = t.MAX;
  let te = {
    [av]: t.ZERO,
    [nv]: t.ONE,
    [sv]: t.SRC_COLOR,
    [ic]: t.SRC_ALPHA,
    [dv]: t.SRC_ALPHA_SATURATE,
    [cv]: t.DST_COLOR,
    [lv]: t.DST_ALPHA,
    [ov]: t.ONE_MINUS_SRC_COLOR,
    [rc]: t.ONE_MINUS_SRC_ALPHA,
    [uv]: t.ONE_MINUS_DST_COLOR,
    [hv]: t.ONE_MINUS_DST_ALPHA,
    [fv]: t.CONSTANT_COLOR,
    [pv]: t.ONE_MINUS_CONSTANT_COLOR,
    [mv]: t.CONSTANT_ALPHA,
    [gv]: t.ONE_MINUS_CONSTANT_ALPHA
  };
  function oe(U, Ne, Se, qe, me, se, Ge, et, Ii, Vt) {
    if (U === dn) {
      p === !0 && (Ee(t.BLEND), p = !1);
      return;
    }
    if (p === !1 && (ue(t.BLEND), p = !0), U !== Q2) {
      if (U !== v || Vt !== w) {
        if ((m !== Un || y !== Un) && (t.blendEquation(t.FUNC_ADD), m = Un, y = Un), Vt) switch (U) {
          case xs:
            t.blendFuncSeparate(t.ONE, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA);
            break;
          case tc:
            t.blendFunc(t.ONE, t.ONE);
            break;
          case Nf:
            t.blendFuncSeparate(t.ZERO, t.ONE_MINUS_SRC_COLOR, t.ZERO, t.ONE);
            break;
          case Uf:
            t.blendFuncSeparate(t.DST_COLOR, t.ONE_MINUS_SRC_ALPHA, t.ZERO, t.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", U);
            break;
        } else switch (U) {
          case xs:
            t.blendFuncSeparate(t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA);
            break;
          case tc:
            t.blendFuncSeparate(t.SRC_ALPHA, t.ONE, t.ONE, t.ONE);
            break;
          case Nf:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Uf:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", U);
            break;
        }
        g = null, x = null, M = null, b = null, S.set(0, 0, 0), T = 0, v = U, w = Vt;
      }
      return;
    }
    me = me || Ne, se = se || Se, Ge = Ge || qe, (Ne !== m || me !== y) && (t.blendEquationSeparate(P[Ne], P[me]), m = Ne, y = me), (Se !== g || qe !== x || se !== M || Ge !== b) && (t.blendFuncSeparate(te[Se], te[qe], te[se], te[Ge]), g = Se, x = qe, M = se, b = Ge), (et.equals(S) === !1 || Ii !== T) && (t.blendColor(et.r, et.g, et.b, Ii), S.copy(et), T = Ii), v = U, w = !1;
  }
  function he(U, Ne) {
    U.side === Hi ? Ee(t.CULL_FACE) : ue(t.CULL_FACE);
    let Se = U.side === hr;
    Ne && (Se = !Se), j(Se), U.blending === xs && U.transparent === !1 ? oe(dn) : oe(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), s.setFunc(U.depthFunc), s.setTest(U.depthTest), s.setMask(U.depthWrite), n.setMask(U.colorWrite);
    let qe = U.stencilWrite;
    o.setTest(qe), qe && (o.setMask(U.stencilWriteMask), o.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), o.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), _e(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), U.alphaToCoverage === !0 ? ue(t.SAMPLE_ALPHA_TO_COVERAGE) : Ee(t.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function j(U) {
    E !== U && (U ? t.frontFace(t.CW) : t.frontFace(t.CCW), E = U);
  }
  function ce(U) {
    U !== J2 ? (ue(t.CULL_FACE), U !== A && (U === Df ? t.cullFace(t.BACK) : U === K2 ? t.cullFace(t.FRONT) : t.cullFace(t.FRONT_AND_BACK))) : Ee(t.CULL_FACE), A = U;
  }
  function le(U) {
    U !== D && (V && t.lineWidth(U), D = U);
  }
  function _e(U, Ne, Se) {
    U ? (ue(t.POLYGON_OFFSET_FILL), (N !== Ne || z !== Se) && (t.polygonOffset(Ne, Se), N = Ne, z = Se)) : Ee(t.POLYGON_OFFSET_FILL);
  }
  function ft(U) {
    U ? ue(t.SCISSOR_TEST) : Ee(t.SCISSOR_TEST);
  }
  function mt(U) {
    U === void 0 && (U = t.TEXTURE0 + G - 1), $ !== U && (t.activeTexture(U), $ = U);
  }
  function pt(U, Ne, Se) {
    Se === void 0 && ($ === null ? Se = t.TEXTURE0 + G - 1 : Se = $);
    let qe = K[Se];
    qe === void 0 && (qe = {
      type: void 0,
      texture: void 0
    }, K[Se] = qe), (qe.type !== U || qe.texture !== Ne) && ($ !== Se && (t.activeTexture(Se), $ = Se), t.bindTexture(U, Ne || fe[U]), qe.type = U, qe.texture = Ne);
  }
  function I() {
    let U = K[$];
    U !== void 0 && U.type !== void 0 && (t.bindTexture(U.type, null), U.type = void 0, U.texture = void 0);
  }
  function R() {
    try {
      t.compressedTexImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function F() {
    try {
      t.compressedTexImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ee() {
    try {
      t.texSubImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ne() {
    try {
      t.texSubImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Q() {
    try {
      t.compressedTexSubImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Fe() {
    try {
      t.compressedTexSubImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function be() {
    try {
      t.texStorage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function He() {
    try {
      t.texStorage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Ye() {
    try {
      t.texImage2D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function ve() {
    try {
      t.texImage3D(...arguments);
    } catch (U) {
      console.error("THREE.WebGLState:", U);
    }
  }
  function Pe(U) {
    Ie.equals(U) === !1 && (t.scissor(U.x, U.y, U.z, U.w), Ie.copy(U));
  }
  function rt(U) {
    Oe.equals(U) === !1 && (t.viewport(U.x, U.y, U.z, U.w), Oe.copy(U));
  }
  function Je(U, Ne) {
    let Se = h.get(Ne);
    Se === void 0 && (Se = new WeakMap(), h.set(Ne, Se));
    let qe = Se.get(U);
    qe === void 0 && (qe = t.getUniformBlockIndex(Ne, U.name), Se.set(U, qe));
  }
  function De(U, Ne) {
    let Se = h.get(Ne).get(U);
    l.get(Ne) !== Se && (t.uniformBlockBinding(Ne, Se, U.__bindingPointIndex), l.set(Ne, Se));
  }
  function Et() {
    t.disable(t.BLEND), t.disable(t.CULL_FACE), t.disable(t.DEPTH_TEST), t.disable(t.POLYGON_OFFSET_FILL), t.disable(t.SCISSOR_TEST), t.disable(t.STENCIL_TEST), t.disable(t.SAMPLE_ALPHA_TO_COVERAGE), t.blendEquation(t.FUNC_ADD), t.blendFunc(t.ONE, t.ZERO), t.blendFuncSeparate(t.ONE, t.ZERO, t.ONE, t.ZERO), t.blendColor(0, 0, 0, 0), t.colorMask(!0, !0, !0, !0), t.clearColor(0, 0, 0, 0), t.depthMask(!0), t.depthFunc(t.LESS), s.setReversed(!1), t.clearDepth(1), t.stencilMask(4294967295), t.stencilFunc(t.ALWAYS, 0, 4294967295), t.stencilOp(t.KEEP, t.KEEP, t.KEEP), t.clearStencil(0), t.cullFace(t.BACK), t.frontFace(t.CCW), t.polygonOffset(0, 0), t.activeTexture(t.TEXTURE0), t.bindFramebuffer(t.FRAMEBUFFER, null), t.bindFramebuffer(t.DRAW_FRAMEBUFFER, null), t.bindFramebuffer(t.READ_FRAMEBUFFER, null), t.useProgram(null), t.lineWidth(1), t.scissor(0, 0, t.canvas.width, t.canvas.height), t.viewport(0, 0, t.canvas.width, t.canvas.height), c = {}, $ = null, K = {}, u = {}, f = new WeakMap(), d = [], _ = null, p = !1, v = null, m = null, g = null, x = null, y = null, M = null, b = null, S = new ie(0, 0, 0), T = 0, w = !1, E = null, A = null, D = null, N = null, z = null, Ie.set(0, 0, t.canvas.width, t.canvas.height), Oe.set(0, 0, t.canvas.width, t.canvas.height), n.reset(), s.reset(), o.reset();
  }
  return {
    buffers: {
      color: n,
      depth: s,
      stencil: o
    },
    enable: ue,
    disable: Ee,
    bindFramebuffer: Le,
    drawBuffers: Me,
    useProgram: it,
    setBlending: oe,
    setMaterial: he,
    setFlipSided: j,
    setCullFace: ce,
    setLineWidth: le,
    setPolygonOffset: _e,
    setScissorTest: ft,
    activeTexture: mt,
    bindTexture: pt,
    unbindTexture: I,
    compressedTexImage2D: R,
    compressedTexImage3D: F,
    texImage2D: Ye,
    texImage3D: ve,
    updateUBOMapping: Je,
    uniformBlockBinding: De,
    texStorage2D: be,
    texStorage3D: He,
    texSubImage2D: ee,
    texSubImage3D: ne,
    compressedTexSubImage2D: Q,
    compressedTexSubImage3D: Fe,
    scissor: Pe,
    viewport: rt,
    reset: Et
  };
}
function fb(t, e, i, r, a, n, s) {
  let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null,
    l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    h = new ae(),
    c = new WeakMap(),
    u,
    f = new WeakMap(),
    d = !1;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function _(I, R) {
    return d ? new OffscreenCanvas(I, R) : s0("canvas");
  }
  function p(I, R, F) {
    let ee = 1,
      ne = pt(I);
    if ((ne.width > F || ne.height > F) && (ee = F / Math.max(ne.width, ne.height)), ee < 1) if (typeof HTMLImageElement < "u" && I instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && I instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && I instanceof ImageBitmap || typeof VideoFrame < "u" && I instanceof VideoFrame) {
      let Q = Math.floor(ee * ne.width),
        Fe = Math.floor(ee * ne.height);
      u === void 0 && (u = _(Q, Fe));
      let be = R ? _(Q, Fe) : u;
      return be.width = Q, be.height = Fe, be.getContext("2d").drawImage(I, 0, 0, Q, Fe), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + ne.width + "x" + ne.height + ") to (" + Q + "x" + Fe + ")."), be;
    } else return "data" in I && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + ne.width + "x" + ne.height + ")."), I;
    return I;
  }
  function v(I) {
    return I.generateMipmaps;
  }
  function m(I) {
    t.generateMipmap(I);
  }
  function g(I) {
    return I.isWebGLCubeRenderTarget ? t.TEXTURE_CUBE_MAP : I.isWebGL3DRenderTarget ? t.TEXTURE_3D : I.isWebGLArrayRenderTarget || I.isCompressedArrayTexture ? t.TEXTURE_2D_ARRAY : t.TEXTURE_2D;
  }
  function x(I, R, F, ee, ne = !1) {
    if (I !== null) {
      if (t[I] !== void 0) return t[I];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + I + "'");
    }
    let Q = R;
    if (R === t.RED && (F === t.FLOAT && (Q = t.R32F), F === t.HALF_FLOAT && (Q = t.R16F), F === t.UNSIGNED_BYTE && (Q = t.R8)), R === t.RED_INTEGER && (F === t.UNSIGNED_BYTE && (Q = t.R8UI), F === t.UNSIGNED_SHORT && (Q = t.R16UI), F === t.UNSIGNED_INT && (Q = t.R32UI), F === t.BYTE && (Q = t.R8I), F === t.SHORT && (Q = t.R16I), F === t.INT && (Q = t.R32I)), R === t.RG && (F === t.FLOAT && (Q = t.RG32F), F === t.HALF_FLOAT && (Q = t.RG16F), F === t.UNSIGNED_BYTE && (Q = t.RG8)), R === t.RG_INTEGER && (F === t.UNSIGNED_BYTE && (Q = t.RG8UI), F === t.UNSIGNED_SHORT && (Q = t.RG16UI), F === t.UNSIGNED_INT && (Q = t.RG32UI), F === t.BYTE && (Q = t.RG8I), F === t.SHORT && (Q = t.RG16I), F === t.INT && (Q = t.RG32I)), R === t.RGB_INTEGER && (F === t.UNSIGNED_BYTE && (Q = t.RGB8UI), F === t.UNSIGNED_SHORT && (Q = t.RGB16UI), F === t.UNSIGNED_INT && (Q = t.RGB32UI), F === t.BYTE && (Q = t.RGB8I), F === t.SHORT && (Q = t.RGB16I), F === t.INT && (Q = t.RGB32I)), R === t.RGBA_INTEGER && (F === t.UNSIGNED_BYTE && (Q = t.RGBA8UI), F === t.UNSIGNED_SHORT && (Q = t.RGBA16UI), F === t.UNSIGNED_INT && (Q = t.RGBA32UI), F === t.BYTE && (Q = t.RGBA8I), F === t.SHORT && (Q = t.RGBA16I), F === t.INT && (Q = t.RGBA32I)), R === t.RGB && (F === t.UNSIGNED_INT_5_9_9_9_REV && (Q = t.RGB9_E5), F === t.UNSIGNED_INT_10F_11F_11F_REV && (Q = t.R11F_G11F_B10F)), R === t.RGBA) {
      let Fe = ne ? a0 : zt.getTransfer(ee);
      F === t.FLOAT && (Q = t.RGBA32F), F === t.HALF_FLOAT && (Q = t.RGBA16F), F === t.UNSIGNED_BYTE && (Q = Fe === Ht ? t.SRGB8_ALPHA8 : t.RGBA8), F === t.UNSIGNED_SHORT_4_4_4_4 && (Q = t.RGBA4), F === t.UNSIGNED_SHORT_5_5_5_1 && (Q = t.RGB5_A1);
    }
    return (Q === t.R16F || Q === t.R32F || Q === t.RG16F || Q === t.RG32F || Q === t.RGBA16F || Q === t.RGBA32F) && e.get("EXT_color_buffer_float"), Q;
  }
  function y(I, R) {
    let F;
    return I ? R === null || R === kn || R === Po ? F = t.DEPTH24_STENCIL8 : R === va ? F = t.DEPTH32F_STENCIL8 : R === Io && (F = t.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : R === null || R === kn || R === Po ? F = t.DEPTH_COMPONENT24 : R === va ? F = t.DEPTH_COMPONENT32F : R === Io && (F = t.DEPTH_COMPONENT16), F;
  }
  function M(I, R) {
    return v(I) === !0 || I.isFramebufferTexture && I.minFilter !== Er && I.minFilter !== zr ? Math.log2(Math.max(R.width, R.height)) + 1 : I.mipmaps !== void 0 && I.mipmaps.length > 0 ? I.mipmaps.length : I.isCompressedTexture && Array.isArray(I.image) ? R.mipmaps.length : 1;
  }
  function b(I) {
    let R = I.target;
    R.removeEventListener("dispose", b), T(R), R.isVideoTexture && c.delete(R);
  }
  function S(I) {
    let R = I.target;
    R.removeEventListener("dispose", S), E(R);
  }
  function T(I) {
    let R = r.get(I);
    if (R.__webglInit === void 0) return;
    let F = I.source,
      ee = f.get(F);
    if (ee) {
      let ne = ee[R.__cacheKey];
      ne.usedTimes--, ne.usedTimes === 0 && w(I), Object.keys(ee).length === 0 && f.delete(F);
    }
    r.remove(I);
  }
  function w(I) {
    let R = r.get(I);
    t.deleteTexture(R.__webglTexture);
    let F = I.source,
      ee = f.get(F);
    delete ee[R.__cacheKey], s.memory.textures--;
  }
  function E(I) {
    let R = r.get(I);
    if (I.depthTexture && (I.depthTexture.dispose(), r.remove(I.depthTexture)), I.isWebGLCubeRenderTarget) for (let ee = 0; ee < 6; ee++) {
      if (Array.isArray(R.__webglFramebuffer[ee])) for (let ne = 0; ne < R.__webglFramebuffer[ee].length; ne++) t.deleteFramebuffer(R.__webglFramebuffer[ee][ne]);else t.deleteFramebuffer(R.__webglFramebuffer[ee]);
      R.__webglDepthbuffer && t.deleteRenderbuffer(R.__webglDepthbuffer[ee]);
    } else {
      if (Array.isArray(R.__webglFramebuffer)) for (let ee = 0; ee < R.__webglFramebuffer.length; ee++) t.deleteFramebuffer(R.__webglFramebuffer[ee]);else t.deleteFramebuffer(R.__webglFramebuffer);
      if (R.__webglDepthbuffer && t.deleteRenderbuffer(R.__webglDepthbuffer), R.__webglMultisampledFramebuffer && t.deleteFramebuffer(R.__webglMultisampledFramebuffer), R.__webglColorRenderbuffer) for (let ee = 0; ee < R.__webglColorRenderbuffer.length; ee++) R.__webglColorRenderbuffer[ee] && t.deleteRenderbuffer(R.__webglColorRenderbuffer[ee]);
      R.__webglDepthRenderbuffer && t.deleteRenderbuffer(R.__webglDepthRenderbuffer);
    }
    let F = I.textures;
    for (let ee = 0, ne = F.length; ee < ne; ee++) {
      let Q = r.get(F[ee]);
      Q.__webglTexture && (t.deleteTexture(Q.__webglTexture), s.memory.textures--), r.remove(F[ee]);
    }
    r.remove(I);
  }
  let A = 0;
  function D() {
    A = 0;
  }
  function N() {
    let I = A;
    return I >= a.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + I + " texture units while this GPU supports only " + a.maxTextures), A += 1, I;
  }
  function z(I) {
    let R = [];
    return R.push(I.wrapS), R.push(I.wrapT), R.push(I.wrapR || 0), R.push(I.magFilter), R.push(I.minFilter), R.push(I.anisotropy), R.push(I.internalFormat), R.push(I.format), R.push(I.type), R.push(I.generateMipmaps), R.push(I.premultiplyAlpha), R.push(I.flipY), R.push(I.unpackAlignment), R.push(I.colorSpace), R.join();
  }
  function G(I, R) {
    let F = r.get(I);
    if (I.isVideoTexture && ft(I), I.isRenderTargetTexture === !1 && I.isExternalTexture !== !0 && I.version > 0 && F.__version !== I.version) {
      let ee = I.image;
      if (ee === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if (ee.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else {
        fe(F, I, R);
        return;
      }
    } else I.isExternalTexture && (F.__webglTexture = I.sourceTexture ? I.sourceTexture : null);
    i.bindTexture(t.TEXTURE_2D, F.__webglTexture, t.TEXTURE0 + R);
  }
  function V(I, R) {
    let F = r.get(I);
    if (I.isRenderTargetTexture === !1 && I.version > 0 && F.__version !== I.version) {
      fe(F, I, R);
      return;
    }
    i.bindTexture(t.TEXTURE_2D_ARRAY, F.__webglTexture, t.TEXTURE0 + R);
  }
  function k(I, R) {
    let F = r.get(I);
    if (I.isRenderTargetTexture === !1 && I.version > 0 && F.__version !== I.version) {
      fe(F, I, R);
      return;
    }
    i.bindTexture(t.TEXTURE_3D, F.__webglTexture, t.TEXTURE0 + R);
  }
  function H(I, R) {
    let F = r.get(I);
    if (I.version > 0 && F.__version !== I.version) {
      ue(F, I, R);
      return;
    }
    i.bindTexture(t.TEXTURE_CUBE_MAP, F.__webglTexture, t.TEXTURE0 + R);
  }
  let $ = {
      [Co]: t.REPEAT,
      [zn]: t.CLAMP_TO_EDGE,
      [dc]: t.MIRRORED_REPEAT
    },
    K = {
      [Er]: t.NEAREST,
      [Ev]: t.NEAREST_MIPMAP_NEAREST,
      [$l]: t.NEAREST_MIPMAP_LINEAR,
      [zr]: t.LINEAR,
      [fc]: t.LINEAR_MIPMAP_NEAREST,
      [fn]: t.LINEAR_MIPMAP_LINEAR
    },
    Te = {
      [Cv]: t.NEVER,
      [Uv]: t.ALWAYS,
      [Iv]: t.LESS,
      [Kf]: t.LEQUAL,
      [Lv]: t.EQUAL,
      [Nv]: t.GEQUAL,
      [Pv]: t.GREATER,
      [Dv]: t.NOTEQUAL
    };
  function ze(I, R) {
    if (R.type === va && e.has("OES_texture_float_linear") === !1 && (R.magFilter === zr || R.magFilter === fc || R.magFilter === $l || R.magFilter === fn || R.minFilter === zr || R.minFilter === fc || R.minFilter === $l || R.minFilter === fn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), t.texParameteri(I, t.TEXTURE_WRAP_S, $[R.wrapS]), t.texParameteri(I, t.TEXTURE_WRAP_T, $[R.wrapT]), (I === t.TEXTURE_3D || I === t.TEXTURE_2D_ARRAY) && t.texParameteri(I, t.TEXTURE_WRAP_R, $[R.wrapR]), t.texParameteri(I, t.TEXTURE_MAG_FILTER, K[R.magFilter]), t.texParameteri(I, t.TEXTURE_MIN_FILTER, K[R.minFilter]), R.compareFunction && (t.texParameteri(I, t.TEXTURE_COMPARE_MODE, t.COMPARE_REF_TO_TEXTURE), t.texParameteri(I, t.TEXTURE_COMPARE_FUNC, Te[R.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (R.magFilter === Er || R.minFilter !== $l && R.minFilter !== fn || R.type === va && e.has("OES_texture_float_linear") === !1) return;
      if (R.anisotropy > 1 || r.get(R).__currentAnisotropy) {
        let F = e.get("EXT_texture_filter_anisotropic");
        t.texParameterf(I, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(R.anisotropy, a.getMaxAnisotropy())), r.get(R).__currentAnisotropy = R.anisotropy;
      }
    }
  }
  function Ie(I, R) {
    let F = !1;
    I.__webglInit === void 0 && (I.__webglInit = !0, R.addEventListener("dispose", b));
    let ee = R.source,
      ne = f.get(ee);
    ne === void 0 && (ne = {}, f.set(ee, ne));
    let Q = z(R);
    if (Q !== I.__cacheKey) {
      ne[Q] === void 0 && (ne[Q] = {
        texture: t.createTexture(),
        usedTimes: 0
      }, s.memory.textures++, F = !0), ne[Q].usedTimes++;
      let Fe = ne[I.__cacheKey];
      Fe !== void 0 && (ne[I.__cacheKey].usedTimes--, Fe.usedTimes === 0 && w(R)), I.__cacheKey = Q, I.__webglTexture = ne[Q].texture;
    }
    return F;
  }
  function Oe(I, R, F) {
    return Math.floor(Math.floor(I / F) / R);
  }
  function Z(I, R, F, ee) {
    let ne = I.updateRanges;
    if (ne.length === 0) i.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, R.width, R.height, F, ee, R.data);else {
      ne.sort((Ye, ve) => Ye.start - ve.start);
      let Q = 0;
      for (let Ye = 1; Ye < ne.length; Ye++) {
        let ve = ne[Q],
          Pe = ne[Ye],
          rt = ve.start + ve.count,
          Je = Oe(Pe.start, R.width, 4),
          De = Oe(ve.start, R.width, 4);
        Pe.start <= rt + 1 && Je === De && Oe(Pe.start + Pe.count - 1, R.width, 4) === Je ? ve.count = Math.max(ve.count, Pe.start + Pe.count - ve.start) : (++Q, ne[Q] = Pe);
      }
      ne.length = Q + 1;
      let Fe = t.getParameter(t.UNPACK_ROW_LENGTH),
        be = t.getParameter(t.UNPACK_SKIP_PIXELS),
        He = t.getParameter(t.UNPACK_SKIP_ROWS);
      t.pixelStorei(t.UNPACK_ROW_LENGTH, R.width);
      for (let Ye = 0, ve = ne.length; Ye < ve; Ye++) {
        let Pe = ne[Ye],
          rt = Math.floor(Pe.start / 4),
          Je = Math.ceil(Pe.count / 4),
          De = rt % R.width,
          Et = Math.floor(rt / R.width),
          U = Je;
        t.pixelStorei(t.UNPACK_SKIP_PIXELS, De), t.pixelStorei(t.UNPACK_SKIP_ROWS, Et), i.texSubImage2D(t.TEXTURE_2D, 0, De, Et, U, 1, F, ee, R.data);
      }
      I.clearUpdateRanges(), t.pixelStorei(t.UNPACK_ROW_LENGTH, Fe), t.pixelStorei(t.UNPACK_SKIP_PIXELS, be), t.pixelStorei(t.UNPACK_SKIP_ROWS, He);
    }
  }
  function fe(I, R, F) {
    let ee = t.TEXTURE_2D;
    (R.isDataArrayTexture || R.isCompressedArrayTexture) && (ee = t.TEXTURE_2D_ARRAY), R.isData3DTexture && (ee = t.TEXTURE_3D);
    let ne = Ie(I, R),
      Q = R.source;
    i.bindTexture(ee, I.__webglTexture, t.TEXTURE0 + F);
    let Fe = r.get(Q);
    if (Q.version !== Fe.__version || ne === !0) {
      i.activeTexture(t.TEXTURE0 + F);
      let be = zt.getPrimaries(zt.workingColorSpace),
        He = R.colorSpace === pn ? null : zt.getPrimaries(R.colorSpace),
        Ye = R.colorSpace === pn || be === He ? t.NONE : t.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, R.flipY), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, R.premultiplyAlpha), t.pixelStorei(t.UNPACK_ALIGNMENT, R.unpackAlignment), t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ye);
      let ve = p(R.image, !1, a.maxTextureSize);
      ve = mt(R, ve);
      let Pe = n.convert(R.format, R.colorSpace),
        rt = n.convert(R.type),
        Je = x(R.internalFormat, Pe, rt, R.colorSpace, R.isVideoTexture);
      ze(ee, R);
      let De,
        Et = R.mipmaps,
        U = R.isVideoTexture !== !0,
        Ne = Fe.__version === void 0 || ne === !0,
        Se = Q.dataReady,
        qe = M(R, ve);
      if (R.isDepthTexture) Je = y(R.format === No, R.type), Ne && (U ? i.texStorage2D(t.TEXTURE_2D, 1, Je, ve.width, ve.height) : i.texImage2D(t.TEXTURE_2D, 0, Je, ve.width, ve.height, 0, Pe, rt, null));else if (R.isDataTexture) {
        if (Et.length > 0) {
          U && Ne && i.texStorage2D(t.TEXTURE_2D, qe, Je, Et[0].width, Et[0].height);
          for (let me = 0, se = Et.length; me < se; me++) De = Et[me], U ? Se && i.texSubImage2D(t.TEXTURE_2D, me, 0, 0, De.width, De.height, Pe, rt, De.data) : i.texImage2D(t.TEXTURE_2D, me, Je, De.width, De.height, 0, Pe, rt, De.data);
          R.generateMipmaps = !1;
        } else U ? (Ne && i.texStorage2D(t.TEXTURE_2D, qe, Je, ve.width, ve.height), Se && Z(R, ve, Pe, rt)) : i.texImage2D(t.TEXTURE_2D, 0, Je, ve.width, ve.height, 0, Pe, rt, ve.data);
      } else if (R.isCompressedTexture) {
        if (R.isCompressedArrayTexture) {
          U && Ne && i.texStorage3D(t.TEXTURE_2D_ARRAY, qe, Je, Et[0].width, Et[0].height, ve.depth);
          for (let me = 0, se = Et.length; me < se; me++) if (De = Et[me], R.format !== Kr) {
            if (Pe !== null) {
              if (U) {
                if (Se) if (R.layerUpdates.size > 0) {
                  let Ge = lm(De.width, De.height, R.format, R.type);
                  for (let et of R.layerUpdates) {
                    let Ii = De.data.subarray(et * Ge / De.data.BYTES_PER_ELEMENT, (et + 1) * Ge / De.data.BYTES_PER_ELEMENT);
                    i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY, me, 0, 0, et, De.width, De.height, 1, Pe, Ii);
                  }
                  R.clearLayerUpdates();
                } else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY, me, 0, 0, 0, De.width, De.height, ve.depth, Pe, De.data);
              } else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY, me, Je, De.width, De.height, ve.depth, 0, De.data, 0, 0);
            } else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          } else U ? Se && i.texSubImage3D(t.TEXTURE_2D_ARRAY, me, 0, 0, 0, De.width, De.height, ve.depth, Pe, rt, De.data) : i.texImage3D(t.TEXTURE_2D_ARRAY, me, Je, De.width, De.height, ve.depth, 0, Pe, rt, De.data);
        } else {
          U && Ne && i.texStorage2D(t.TEXTURE_2D, qe, Je, Et[0].width, Et[0].height);
          for (let me = 0, se = Et.length; me < se; me++) De = Et[me], R.format !== Kr ? Pe !== null ? U ? Se && i.compressedTexSubImage2D(t.TEXTURE_2D, me, 0, 0, De.width, De.height, Pe, De.data) : i.compressedTexImage2D(t.TEXTURE_2D, me, Je, De.width, De.height, 0, De.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : U ? Se && i.texSubImage2D(t.TEXTURE_2D, me, 0, 0, De.width, De.height, Pe, rt, De.data) : i.texImage2D(t.TEXTURE_2D, me, Je, De.width, De.height, 0, Pe, rt, De.data);
        }
      } else if (R.isDataArrayTexture) {
        if (U) {
          if (Ne && i.texStorage3D(t.TEXTURE_2D_ARRAY, qe, Je, ve.width, ve.height, ve.depth), Se) if (R.layerUpdates.size > 0) {
            let me = lm(ve.width, ve.height, R.format, R.type);
            for (let se of R.layerUpdates) {
              let Ge = ve.data.subarray(se * me / ve.data.BYTES_PER_ELEMENT, (se + 1) * me / ve.data.BYTES_PER_ELEMENT);
              i.texSubImage3D(t.TEXTURE_2D_ARRAY, 0, 0, 0, se, ve.width, ve.height, 1, Pe, rt, Ge);
            }
            R.clearLayerUpdates();
          } else i.texSubImage3D(t.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ve.width, ve.height, ve.depth, Pe, rt, ve.data);
        } else i.texImage3D(t.TEXTURE_2D_ARRAY, 0, Je, ve.width, ve.height, ve.depth, 0, Pe, rt, ve.data);
      } else if (R.isData3DTexture) U ? (Ne && i.texStorage3D(t.TEXTURE_3D, qe, Je, ve.width, ve.height, ve.depth), Se && i.texSubImage3D(t.TEXTURE_3D, 0, 0, 0, 0, ve.width, ve.height, ve.depth, Pe, rt, ve.data)) : i.texImage3D(t.TEXTURE_3D, 0, Je, ve.width, ve.height, ve.depth, 0, Pe, rt, ve.data);else if (R.isFramebufferTexture) {
        if (Ne) if (U) i.texStorage2D(t.TEXTURE_2D, qe, Je, ve.width, ve.height);else {
          let me = ve.width,
            se = ve.height;
          for (let Ge = 0; Ge < qe; Ge++) i.texImage2D(t.TEXTURE_2D, Ge, Je, me, se, 0, Pe, rt, null), me >>= 1, se >>= 1;
        }
      } else if (Et.length > 0) {
        if (U && Ne) {
          let me = pt(Et[0]);
          i.texStorage2D(t.TEXTURE_2D, qe, Je, me.width, me.height);
        }
        for (let me = 0, se = Et.length; me < se; me++) De = Et[me], U ? Se && i.texSubImage2D(t.TEXTURE_2D, me, 0, 0, Pe, rt, De) : i.texImage2D(t.TEXTURE_2D, me, Je, Pe, rt, De);
        R.generateMipmaps = !1;
      } else if (U) {
        if (Ne) {
          let me = pt(ve);
          i.texStorage2D(t.TEXTURE_2D, qe, Je, me.width, me.height);
        }
        Se && i.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, Pe, rt, ve);
      } else i.texImage2D(t.TEXTURE_2D, 0, Je, Pe, rt, ve);
      v(R) && m(ee), Fe.__version = Q.version, R.onUpdate && R.onUpdate(R);
    }
    I.__version = R.version;
  }
  function ue(I, R, F) {
    if (R.image.length !== 6) return;
    let ee = Ie(I, R),
      ne = R.source;
    i.bindTexture(t.TEXTURE_CUBE_MAP, I.__webglTexture, t.TEXTURE0 + F);
    let Q = r.get(ne);
    if (ne.version !== Q.__version || ee === !0) {
      i.activeTexture(t.TEXTURE0 + F);
      let Fe = zt.getPrimaries(zt.workingColorSpace),
        be = R.colorSpace === pn ? null : zt.getPrimaries(R.colorSpace),
        He = R.colorSpace === pn || Fe === be ? t.NONE : t.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, R.flipY), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, R.premultiplyAlpha), t.pixelStorei(t.UNPACK_ALIGNMENT, R.unpackAlignment), t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, He);
      let Ye = R.isCompressedTexture || R.image[0].isCompressedTexture,
        ve = R.image[0] && R.image[0].isDataTexture,
        Pe = [];
      for (let se = 0; se < 6; se++) !Ye && !ve ? Pe[se] = p(R.image[se], !0, a.maxCubemapSize) : Pe[se] = ve ? R.image[se].image : R.image[se], Pe[se] = mt(R, Pe[se]);
      let rt = Pe[0],
        Je = n.convert(R.format, R.colorSpace),
        De = n.convert(R.type),
        Et = x(R.internalFormat, Je, De, R.colorSpace),
        U = R.isVideoTexture !== !0,
        Ne = Q.__version === void 0 || ee === !0,
        Se = ne.dataReady,
        qe = M(R, rt);
      ze(t.TEXTURE_CUBE_MAP, R);
      let me;
      if (Ye) {
        U && Ne && i.texStorage2D(t.TEXTURE_CUBE_MAP, qe, Et, rt.width, rt.height);
        for (let se = 0; se < 6; se++) {
          me = Pe[se].mipmaps;
          for (let Ge = 0; Ge < me.length; Ge++) {
            let et = me[Ge];
            R.format !== Kr ? Je !== null ? U ? Se && i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge, 0, 0, et.width, et.height, Je, et.data) : i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge, Et, et.width, et.height, 0, et.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : U ? Se && i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge, 0, 0, et.width, et.height, Je, De, et.data) : i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge, Et, et.width, et.height, 0, Je, De, et.data);
          }
        }
      } else {
        if (me = R.mipmaps, U && Ne) {
          me.length > 0 && qe++;
          let se = pt(Pe[0]);
          i.texStorage2D(t.TEXTURE_CUBE_MAP, qe, Et, se.width, se.height);
        }
        for (let se = 0; se < 6; se++) if (ve) {
          U ? Se && i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, 0, 0, Pe[se].width, Pe[se].height, Je, De, Pe[se].data) : i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, Et, Pe[se].width, Pe[se].height, 0, Je, De, Pe[se].data);
          for (let Ge = 0; Ge < me.length; Ge++) {
            let et = me[Ge].image[se].image;
            U ? Se && i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge + 1, 0, 0, et.width, et.height, Je, De, et.data) : i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge + 1, Et, et.width, et.height, 0, Je, De, et.data);
          }
        } else {
          U ? Se && i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, 0, 0, Je, De, Pe[se]) : i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, 0, Et, Je, De, Pe[se]);
          for (let Ge = 0; Ge < me.length; Ge++) {
            let et = me[Ge];
            U ? Se && i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge + 1, 0, 0, Je, De, et.image[se]) : i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + se, Ge + 1, Et, Je, De, et.image[se]);
          }
        }
      }
      v(R) && m(t.TEXTURE_CUBE_MAP), Q.__version = ne.version, R.onUpdate && R.onUpdate(R);
    }
    I.__version = R.version;
  }
  function Ee(I, R, F, ee, ne, Q) {
    let Fe = n.convert(F.format, F.colorSpace),
      be = n.convert(F.type),
      He = x(F.internalFormat, Fe, be, F.colorSpace),
      Ye = r.get(R),
      ve = r.get(F);
    if (ve.__renderTarget = R, !Ye.__hasExternalTextures) {
      let Pe = Math.max(1, R.width >> Q),
        rt = Math.max(1, R.height >> Q);
      ne === t.TEXTURE_3D || ne === t.TEXTURE_2D_ARRAY ? i.texImage3D(ne, Q, He, Pe, rt, R.depth, 0, Fe, be, null) : i.texImage2D(ne, Q, He, Pe, rt, 0, Fe, be, null);
    }
    i.bindFramebuffer(t.FRAMEBUFFER, I), _e(R) ? o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, ee, ne, ve.__webglTexture, 0, le(R)) : (ne === t.TEXTURE_2D || ne >= t.TEXTURE_CUBE_MAP_POSITIVE_X && ne <= t.TEXTURE_CUBE_MAP_NEGATIVE_Z) && t.framebufferTexture2D(t.FRAMEBUFFER, ee, ne, ve.__webglTexture, Q), i.bindFramebuffer(t.FRAMEBUFFER, null);
  }
  function Le(I, R, F) {
    if (t.bindRenderbuffer(t.RENDERBUFFER, I), R.depthBuffer) {
      let ee = R.depthTexture,
        ne = ee && ee.isDepthTexture ? ee.type : null,
        Q = y(R.stencilBuffer, ne),
        Fe = R.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
        be = le(R);
      _e(R) ? o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER, be, Q, R.width, R.height) : F ? t.renderbufferStorageMultisample(t.RENDERBUFFER, be, Q, R.width, R.height) : t.renderbufferStorage(t.RENDERBUFFER, Q, R.width, R.height), t.framebufferRenderbuffer(t.FRAMEBUFFER, Fe, t.RENDERBUFFER, I);
    } else {
      let ee = R.textures;
      for (let ne = 0; ne < ee.length; ne++) {
        let Q = ee[ne],
          Fe = n.convert(Q.format, Q.colorSpace),
          be = n.convert(Q.type),
          He = x(Q.internalFormat, Fe, be, Q.colorSpace),
          Ye = le(R);
        F && _e(R) === !1 ? t.renderbufferStorageMultisample(t.RENDERBUFFER, Ye, He, R.width, R.height) : _e(R) ? o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER, Ye, He, R.width, R.height) : t.renderbufferStorage(t.RENDERBUFFER, He, R.width, R.height);
      }
    }
    t.bindRenderbuffer(t.RENDERBUFFER, null);
  }
  function Me(I, R) {
    if (R && R.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (i.bindFramebuffer(t.FRAMEBUFFER, I), !(R.depthTexture && R.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let F = r.get(R.depthTexture);
    F.__renderTarget = R, (!F.__webglTexture || R.depthTexture.image.width !== R.width || R.depthTexture.image.height !== R.height) && (R.depthTexture.image.width = R.width, R.depthTexture.image.height = R.height, R.depthTexture.needsUpdate = !0), G(R.depthTexture, 0);
    let ee = F.__webglTexture,
      ne = le(R);
    if (R.depthTexture.format === Do) _e(R) ? o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.TEXTURE_2D, ee, 0, ne) : t.framebufferTexture2D(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.TEXTURE_2D, ee, 0);else if (R.depthTexture.format === No) _e(R) ? o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, t.DEPTH_STENCIL_ATTACHMENT, t.TEXTURE_2D, ee, 0, ne) : t.framebufferTexture2D(t.FRAMEBUFFER, t.DEPTH_STENCIL_ATTACHMENT, t.TEXTURE_2D, ee, 0);else throw new Error("Unknown depthTexture format");
  }
  function it(I) {
    let R = r.get(I),
      F = I.isWebGLCubeRenderTarget === !0;
    if (R.__boundDepthTexture !== I.depthTexture) {
      let ee = I.depthTexture;
      if (R.__depthDisposeCallback && R.__depthDisposeCallback(), ee) {
        let ne = () => {
          delete R.__boundDepthTexture, delete R.__depthDisposeCallback, ee.removeEventListener("dispose", ne);
        };
        ee.addEventListener("dispose", ne), R.__depthDisposeCallback = ne;
      }
      R.__boundDepthTexture = ee;
    }
    if (I.depthTexture && !R.__autoAllocateDepthBuffer) {
      if (F) throw new Error("target.depthTexture not supported in Cube render targets");
      let ee = I.texture.mipmaps;
      ee && ee.length > 0 ? Me(R.__webglFramebuffer[0], I) : Me(R.__webglFramebuffer, I);
    } else if (F) {
      R.__webglDepthbuffer = [];
      for (let ee = 0; ee < 6; ee++) if (i.bindFramebuffer(t.FRAMEBUFFER, R.__webglFramebuffer[ee]), R.__webglDepthbuffer[ee] === void 0) R.__webglDepthbuffer[ee] = t.createRenderbuffer(), Le(R.__webglDepthbuffer[ee], I, !1);else {
        let ne = I.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
          Q = R.__webglDepthbuffer[ee];
        t.bindRenderbuffer(t.RENDERBUFFER, Q), t.framebufferRenderbuffer(t.FRAMEBUFFER, ne, t.RENDERBUFFER, Q);
      }
    } else {
      let ee = I.texture.mipmaps;
      if (ee && ee.length > 0 ? i.bindFramebuffer(t.FRAMEBUFFER, R.__webglFramebuffer[0]) : i.bindFramebuffer(t.FRAMEBUFFER, R.__webglFramebuffer), R.__webglDepthbuffer === void 0) R.__webglDepthbuffer = t.createRenderbuffer(), Le(R.__webglDepthbuffer, I, !1);else {
        let ne = I.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
          Q = R.__webglDepthbuffer;
        t.bindRenderbuffer(t.RENDERBUFFER, Q), t.framebufferRenderbuffer(t.FRAMEBUFFER, ne, t.RENDERBUFFER, Q);
      }
    }
    i.bindFramebuffer(t.FRAMEBUFFER, null);
  }
  function P(I, R, F) {
    let ee = r.get(I);
    R !== void 0 && Ee(ee.__webglFramebuffer, I, I.texture, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, 0), F !== void 0 && it(I);
  }
  function te(I) {
    let R = I.texture,
      F = r.get(I),
      ee = r.get(R);
    I.addEventListener("dispose", S);
    let ne = I.textures,
      Q = I.isWebGLCubeRenderTarget === !0,
      Fe = ne.length > 1;
    if (Fe || (ee.__webglTexture === void 0 && (ee.__webglTexture = t.createTexture()), ee.__version = R.version, s.memory.textures++), Q) {
      F.__webglFramebuffer = [];
      for (let be = 0; be < 6; be++) if (R.mipmaps && R.mipmaps.length > 0) {
        F.__webglFramebuffer[be] = [];
        for (let He = 0; He < R.mipmaps.length; He++) F.__webglFramebuffer[be][He] = t.createFramebuffer();
      } else F.__webglFramebuffer[be] = t.createFramebuffer();
    } else {
      if (R.mipmaps && R.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let be = 0; be < R.mipmaps.length; be++) F.__webglFramebuffer[be] = t.createFramebuffer();
      } else F.__webglFramebuffer = t.createFramebuffer();
      if (Fe) for (let be = 0, He = ne.length; be < He; be++) {
        let Ye = r.get(ne[be]);
        Ye.__webglTexture === void 0 && (Ye.__webglTexture = t.createTexture(), s.memory.textures++);
      }
      if (I.samples > 0 && _e(I) === !1) {
        F.__webglMultisampledFramebuffer = t.createFramebuffer(), F.__webglColorRenderbuffer = [], i.bindFramebuffer(t.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let be = 0; be < ne.length; be++) {
          let He = ne[be];
          F.__webglColorRenderbuffer[be] = t.createRenderbuffer(), t.bindRenderbuffer(t.RENDERBUFFER, F.__webglColorRenderbuffer[be]);
          let Ye = n.convert(He.format, He.colorSpace),
            ve = n.convert(He.type),
            Pe = x(He.internalFormat, Ye, ve, He.colorSpace, I.isXRRenderTarget === !0),
            rt = le(I);
          t.renderbufferStorageMultisample(t.RENDERBUFFER, rt, Pe, I.width, I.height), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + be, t.RENDERBUFFER, F.__webglColorRenderbuffer[be]);
        }
        t.bindRenderbuffer(t.RENDERBUFFER, null), I.depthBuffer && (F.__webglDepthRenderbuffer = t.createRenderbuffer(), Le(F.__webglDepthRenderbuffer, I, !0)), i.bindFramebuffer(t.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      i.bindTexture(t.TEXTURE_CUBE_MAP, ee.__webglTexture), ze(t.TEXTURE_CUBE_MAP, R);
      for (let be = 0; be < 6; be++) if (R.mipmaps && R.mipmaps.length > 0) for (let He = 0; He < R.mipmaps.length; He++) Ee(F.__webglFramebuffer[be][He], I, R, t.COLOR_ATTACHMENT0, t.TEXTURE_CUBE_MAP_POSITIVE_X + be, He);else Ee(F.__webglFramebuffer[be], I, R, t.COLOR_ATTACHMENT0, t.TEXTURE_CUBE_MAP_POSITIVE_X + be, 0);
      v(R) && m(t.TEXTURE_CUBE_MAP), i.unbindTexture();
    } else if (Fe) {
      for (let be = 0, He = ne.length; be < He; be++) {
        let Ye = ne[be],
          ve = r.get(Ye),
          Pe = t.TEXTURE_2D;
        (I.isWebGL3DRenderTarget || I.isWebGLArrayRenderTarget) && (Pe = I.isWebGL3DRenderTarget ? t.TEXTURE_3D : t.TEXTURE_2D_ARRAY), i.bindTexture(Pe, ve.__webglTexture), ze(Pe, Ye), Ee(F.__webglFramebuffer, I, Ye, t.COLOR_ATTACHMENT0 + be, Pe, 0), v(Ye) && m(Pe);
      }
      i.unbindTexture();
    } else {
      let be = t.TEXTURE_2D;
      if ((I.isWebGL3DRenderTarget || I.isWebGLArrayRenderTarget) && (be = I.isWebGL3DRenderTarget ? t.TEXTURE_3D : t.TEXTURE_2D_ARRAY), i.bindTexture(be, ee.__webglTexture), ze(be, R), R.mipmaps && R.mipmaps.length > 0) for (let He = 0; He < R.mipmaps.length; He++) Ee(F.__webglFramebuffer[He], I, R, t.COLOR_ATTACHMENT0, be, He);else Ee(F.__webglFramebuffer, I, R, t.COLOR_ATTACHMENT0, be, 0);
      v(R) && m(be), i.unbindTexture();
    }
    I.depthBuffer && it(I);
  }
  function oe(I) {
    let R = I.textures;
    for (let F = 0, ee = R.length; F < ee; F++) {
      let ne = R[F];
      if (v(ne)) {
        let Q = g(I),
          Fe = r.get(ne).__webglTexture;
        i.bindTexture(Q, Fe), m(Q), i.unbindTexture();
      }
    }
  }
  let he = [],
    j = [];
  function ce(I) {
    if (I.samples > 0) {
      if (_e(I) === !1) {
        let R = I.textures,
          F = I.width,
          ee = I.height,
          ne = t.COLOR_BUFFER_BIT,
          Q = I.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
          Fe = r.get(I),
          be = R.length > 1;
        if (be) for (let Ye = 0; Ye < R.length; Ye++) i.bindFramebuffer(t.FRAMEBUFFER, Fe.__webglMultisampledFramebuffer), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + Ye, t.RENDERBUFFER, null), i.bindFramebuffer(t.FRAMEBUFFER, Fe.__webglFramebuffer), t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + Ye, t.TEXTURE_2D, null, 0);
        i.bindFramebuffer(t.READ_FRAMEBUFFER, Fe.__webglMultisampledFramebuffer);
        let He = I.texture.mipmaps;
        He && He.length > 0 ? i.bindFramebuffer(t.DRAW_FRAMEBUFFER, Fe.__webglFramebuffer[0]) : i.bindFramebuffer(t.DRAW_FRAMEBUFFER, Fe.__webglFramebuffer);
        for (let Ye = 0; Ye < R.length; Ye++) {
          if (I.resolveDepthBuffer && (I.depthBuffer && (ne |= t.DEPTH_BUFFER_BIT), I.stencilBuffer && I.resolveStencilBuffer && (ne |= t.STENCIL_BUFFER_BIT)), be) {
            t.framebufferRenderbuffer(t.READ_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.RENDERBUFFER, Fe.__webglColorRenderbuffer[Ye]);
            let ve = r.get(R[Ye]).__webglTexture;
            t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, ve, 0);
          }
          t.blitFramebuffer(0, 0, F, ee, 0, 0, F, ee, ne, t.NEAREST), l === !0 && (he.length = 0, j.length = 0, he.push(t.COLOR_ATTACHMENT0 + Ye), I.depthBuffer && I.resolveDepthBuffer === !1 && (he.push(Q), j.push(Q), t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER, j)), t.invalidateFramebuffer(t.READ_FRAMEBUFFER, he));
        }
        if (i.bindFramebuffer(t.READ_FRAMEBUFFER, null), i.bindFramebuffer(t.DRAW_FRAMEBUFFER, null), be) for (let Ye = 0; Ye < R.length; Ye++) {
          i.bindFramebuffer(t.FRAMEBUFFER, Fe.__webglMultisampledFramebuffer), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + Ye, t.RENDERBUFFER, Fe.__webglColorRenderbuffer[Ye]);
          let ve = r.get(R[Ye]).__webglTexture;
          i.bindFramebuffer(t.FRAMEBUFFER, Fe.__webglFramebuffer), t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + Ye, t.TEXTURE_2D, ve, 0);
        }
        i.bindFramebuffer(t.DRAW_FRAMEBUFFER, Fe.__webglMultisampledFramebuffer);
      } else if (I.depthBuffer && I.resolveDepthBuffer === !1 && l) {
        let R = I.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
        t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER, [R]);
      }
    }
  }
  function le(I) {
    return Math.min(a.maxSamples, I.samples);
  }
  function _e(I) {
    let R = r.get(I);
    return I.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && R.__useRenderToTexture !== !1;
  }
  function ft(I) {
    let R = s.render.frame;
    c.get(I) !== R && (c.set(I, R), I.update());
  }
  function mt(I, R) {
    let F = I.colorSpace,
      ee = I.format,
      ne = I.type;
    return I.isCompressedTexture === !0 || I.isVideoTexture === !0 || F !== ws && F !== pn && (zt.getTransfer(F) === Ht ? (ee !== Kr || ne !== ga) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", F)), R;
  }
  function pt(I) {
    return typeof HTMLImageElement < "u" && I instanceof HTMLImageElement ? (h.width = I.naturalWidth || I.width, h.height = I.naturalHeight || I.height) : typeof VideoFrame < "u" && I instanceof VideoFrame ? (h.width = I.displayWidth, h.height = I.displayHeight) : (h.width = I.width, h.height = I.height), h;
  }
  this.allocateTextureUnit = N, this.resetTextureUnits = D, this.setTexture2D = G, this.setTexture2DArray = V, this.setTexture3D = k, this.setTextureCube = H, this.rebindTextures = P, this.setupRenderTarget = te, this.updateRenderTargetMipmap = oe, this.updateMultisampleRenderTarget = ce, this.setupDepthRenderbuffer = it, this.setupFrameBufferTexture = Ee, this.useMultisampledRTT = _e;
}
function pb(t, e) {
  function i(r, a = pn) {
    let n,
      s = zt.getTransfer(a);
    if (r === ga) return t.UNSIGNED_BYTE;
    if (r === mc) return t.UNSIGNED_SHORT_4_4_4_4;
    if (r === gc) return t.UNSIGNED_SHORT_5_5_5_1;
    if (r === Vf) return t.UNSIGNED_INT_5_9_9_9_REV;
    if (r === Hf) return t.UNSIGNED_INT_10F_11F_11F_REV;
    if (r === Ff) return t.BYTE;
    if (r === Bf) return t.SHORT;
    if (r === Io) return t.UNSIGNED_SHORT;
    if (r === pc) return t.INT;
    if (r === kn) return t.UNSIGNED_INT;
    if (r === va) return t.FLOAT;
    if (r === Lo) return t.HALF_FLOAT;
    if (r === Gf) return t.ALPHA;
    if (r === Wf) return t.RGB;
    if (r === Kr) return t.RGBA;
    if (r === Do) return t.DEPTH_COMPONENT;
    if (r === No) return t.DEPTH_STENCIL;
    if (r === vc) return t.RED;
    if (r === _c) return t.RED_INTEGER;
    if (r === Xf) return t.RG;
    if (r === xc) return t.RG_INTEGER;
    if (r === yc) return t.RGBA_INTEGER;
    if (r === Ql || r === e0 || r === t0 || r === i0) if (s === Ht) {
      if (n = e.get("WEBGL_compressed_texture_s3tc_srgb"), n !== null) {
        if (r === Ql) return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (r === e0) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (r === t0) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (r === i0) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else return null;
    } else if (n = e.get("WEBGL_compressed_texture_s3tc"), n !== null) {
      if (r === Ql) return n.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (r === e0) return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (r === t0) return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (r === i0) return n.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (r === Mc || r === bc || r === wc || r === Sc) if (n = e.get("WEBGL_compressed_texture_pvrtc"), n !== null) {
      if (r === Mc) return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (r === bc) return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (r === wc) return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (r === Sc) return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (r === Ec || r === Tc || r === Ac) if (n = e.get("WEBGL_compressed_texture_etc"), n !== null) {
      if (r === Ec || r === Tc) return s === Ht ? n.COMPRESSED_SRGB8_ETC2 : n.COMPRESSED_RGB8_ETC2;
      if (r === Ac) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : n.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (r === Rc || r === Cc || r === Ic || r === Lc || r === Pc || r === Dc || r === Nc || r === Uc || r === zc || r === kc || r === Oc || r === Fc || r === Bc || r === Vc) if (n = e.get("WEBGL_compressed_texture_astc"), n !== null) {
      if (r === Rc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : n.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (r === Cc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : n.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (r === Ic) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : n.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (r === Lc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : n.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (r === Pc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : n.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (r === Dc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : n.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (r === Nc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : n.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (r === Uc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : n.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (r === zc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : n.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (r === kc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : n.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (r === Oc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : n.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (r === Fc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : n.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (r === Bc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : n.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (r === Vc) return s === Ht ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : n.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (r === Hc || r === Gc || r === Wc) if (n = e.get("EXT_texture_compression_bptc"), n !== null) {
      if (r === Hc) return s === Ht ? n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : n.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (r === Gc) return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (r === Wc) return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (r === Xc || r === qc || r === Yc || r === jc) if (n = e.get("EXT_texture_compression_rgtc"), n !== null) {
      if (r === Xc) return n.COMPRESSED_RED_RGTC1_EXT;
      if (r === qc) return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (r === Yc) return n.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (r === jc) return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return r === Po ? t.UNSIGNED_INT_24_8 : t[r] !== void 0 ? t[r] : null;
  }
  return {
    convert: i
  };
}
var mb = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  gb = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
  vb = class {
    constructor() {
      this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(t, e) {
      if (this.texture === null) {
        let i = new Op(t.texture);
        (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = i;
      }
    }
    getMesh(t) {
      if (this.texture !== null && this.mesh === null) {
        let e = t.cameras[0].viewport,
          i = new ya({
            vertexShader: mb,
            fragmentShader: gb,
            uniforms: {
              depthColor: {
                value: this.texture
              },
              depthWidth: {
                value: e.z
              },
              depthHeight: {
                value: e.w
              }
            }
          });
        this.mesh = new It(new ia(20, 20), i);
      }
      return this.mesh;
    }
    reset() {
      this.texture = null, this.mesh = null;
    }
    getDepthTexture() {
      return this.texture;
    }
  },
  _b = class extends Es {
    constructor(t, e) {
      super();
      let i = this,
        r = null,
        a = 1,
        n = null,
        s = "local-floor",
        o = 1,
        l = null,
        h = null,
        c = null,
        u = null,
        f = null,
        d = null,
        _ = typeof XRWebGLBinding < "u",
        p = new vb(),
        v = {},
        m = e.getContextAttributes(),
        g = null,
        x = null,
        y = [],
        M = [],
        b = new ae(),
        S = null,
        T = new Rr();
      T.viewport = new wi();
      let w = new Rr();
      w.viewport = new wi();
      let E = [T, w],
        A = new Cx(),
        D = null,
        N = null;
      this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function (Z) {
        let fe = y[Z];
        return fe === void 0 && (fe = new wu(), y[Z] = fe), fe.getTargetRaySpace();
      }, this.getControllerGrip = function (Z) {
        let fe = y[Z];
        return fe === void 0 && (fe = new wu(), y[Z] = fe), fe.getGripSpace();
      }, this.getHand = function (Z) {
        let fe = y[Z];
        return fe === void 0 && (fe = new wu(), y[Z] = fe), fe.getHandSpace();
      };
      function z(Z) {
        let fe = M.indexOf(Z.inputSource);
        if (fe === -1) return;
        let ue = y[fe];
        ue !== void 0 && (ue.update(Z.inputSource, Z.frame, l || n), ue.dispatchEvent({
          type: Z.type,
          data: Z.inputSource
        }));
      }
      function G() {
        r.removeEventListener("select", z), r.removeEventListener("selectstart", z), r.removeEventListener("selectend", z), r.removeEventListener("squeeze", z), r.removeEventListener("squeezestart", z), r.removeEventListener("squeezeend", z), r.removeEventListener("end", G), r.removeEventListener("inputsourceschange", V);
        for (let Z = 0; Z < y.length; Z++) {
          let fe = M[Z];
          fe !== null && (M[Z] = null, y[Z].disconnect(fe));
        }
        D = null, N = null, p.reset();
        for (let Z in v) delete v[Z];
        t.setRenderTarget(g), f = null, u = null, c = null, r = null, x = null, Oe.stop(), i.isPresenting = !1, t.setPixelRatio(S), t.setSize(b.width, b.height, !1), i.dispatchEvent({
          type: "sessionend"
        });
      }
      this.setFramebufferScaleFactor = function (Z) {
        a = Z, i.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function (Z) {
        s = Z, i.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function () {
        return l || n;
      }, this.setReferenceSpace = function (Z) {
        l = Z;
      }, this.getBaseLayer = function () {
        return u !== null ? u : f;
      }, this.getBinding = function () {
        return c === null && _ && (c = new XRWebGLBinding(r, e)), c;
      }, this.getFrame = function () {
        return d;
      }, this.getSession = function () {
        return r;
      }, this.setSession = async function (Z) {
        if (r = Z, r !== null) {
          if (g = t.getRenderTarget(), r.addEventListener("select", z), r.addEventListener("selectstart", z), r.addEventListener("selectend", z), r.addEventListener("squeeze", z), r.addEventListener("squeezestart", z), r.addEventListener("squeezeend", z), r.addEventListener("end", G), r.addEventListener("inputsourceschange", V), m.xrCompatible !== !0 && (await e.makeXRCompatible()), S = t.getPixelRatio(), t.getSize(b), _ && "createProjectionLayer" in XRWebGLBinding.prototype) {
            let fe = null,
              ue = null,
              Ee = null;
            m.depth && (Ee = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, fe = m.stencil ? No : Do, ue = m.stencil ? Po : kn);
            let Le = {
              colorFormat: e.RGBA8,
              depthFormat: Ee,
              scaleFactor: a
            };
            c = this.getBinding(), u = c.createProjectionLayer(Le), r.updateRenderState({
              layers: [u]
            }), t.setPixelRatio(1), t.setSize(u.textureWidth, u.textureHeight, !1), x = new On(u.textureWidth, u.textureHeight, {
              format: Kr,
              type: ga,
              depthTexture: new kp(u.textureWidth, u.textureHeight, ue, void 0, void 0, void 0, void 0, void 0, void 0, fe),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: u.ignoreDepthValues === !1,
              resolveStencilBuffer: u.ignoreDepthValues === !1
            });
          } else {
            let fe = {
              antialias: m.antialias,
              alpha: !0,
              depth: m.depth,
              stencil: m.stencil,
              framebufferScaleFactor: a
            };
            f = new XRWebGLLayer(r, e, fe), r.updateRenderState({
              baseLayer: f
            }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), x = new On(f.framebufferWidth, f.framebufferHeight, {
              format: Kr,
              type: ga,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil,
              resolveDepthBuffer: f.ignoreDepthValues === !1,
              resolveStencilBuffer: f.ignoreDepthValues === !1
            });
          }
          x.isXRRenderTarget = !0, this.setFoveation(o), l = null, n = await r.requestReferenceSpace(s), Oe.setContext(r), Oe.start(), i.isPresenting = !0, i.dispatchEvent({
            type: "sessionstart"
          });
        }
      }, this.getEnvironmentBlendMode = function () {
        if (r !== null) return r.environmentBlendMode;
      }, this.getDepthTexture = function () {
        return p.getDepthTexture();
      };
      function V(Z) {
        for (let fe = 0; fe < Z.removed.length; fe++) {
          let ue = Z.removed[fe],
            Ee = M.indexOf(ue);
          Ee >= 0 && (M[Ee] = null, y[Ee].disconnect(ue));
        }
        for (let fe = 0; fe < Z.added.length; fe++) {
          let ue = Z.added[fe],
            Ee = M.indexOf(ue);
          if (Ee === -1) {
            for (let Me = 0; Me < y.length; Me++) if (Me >= M.length) {
              M.push(ue), Ee = Me;
              break;
            } else if (M[Me] === null) {
              M[Me] = ue, Ee = Me;
              break;
            }
            if (Ee === -1) break;
          }
          let Le = y[Ee];
          Le && Le.connect(ue);
        }
      }
      let k = new L(),
        H = new L();
      function $(Z, fe, ue) {
        k.setFromMatrixPosition(fe.matrixWorld), H.setFromMatrixPosition(ue.matrixWorld);
        let Ee = k.distanceTo(H),
          Le = fe.projectionMatrix.elements,
          Me = ue.projectionMatrix.elements,
          it = Le[14] / (Le[10] - 1),
          P = Le[14] / (Le[10] + 1),
          te = (Le[9] + 1) / Le[5],
          oe = (Le[9] - 1) / Le[5],
          he = (Le[8] - 1) / Le[0],
          j = (Me[8] + 1) / Me[0],
          ce = it * he,
          le = it * j,
          _e = Ee / (-he + j),
          ft = _e * -he;
        if (fe.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(ft), Z.translateZ(_e), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), Le[10] === -1) Z.projectionMatrix.copy(fe.projectionMatrix), Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else {
          let mt = it + _e,
            pt = P + _e,
            I = ce - ft,
            R = le + (Ee - ft),
            F = te * P / pt * mt,
            ee = oe * P / pt * mt;
          Z.projectionMatrix.makePerspective(I, R, F, ee, mt, pt), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
        }
      }
      function K(Z, fe) {
        fe === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(fe.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
      }
      this.updateCamera = function (Z) {
        if (r === null) return;
        let fe = Z.near,
          ue = Z.far;
        p.texture !== null && (p.depthNear > 0 && (fe = p.depthNear), p.depthFar > 0 && (ue = p.depthFar)), A.near = w.near = T.near = fe, A.far = w.far = T.far = ue, (D !== A.near || N !== A.far) && (r.updateRenderState({
          depthNear: A.near,
          depthFar: A.far
        }), D = A.near, N = A.far), A.layers.mask = Z.layers.mask | 6, T.layers.mask = A.layers.mask & 3, w.layers.mask = A.layers.mask & 5;
        let Ee = Z.parent,
          Le = A.cameras;
        K(A, Ee);
        for (let Me = 0; Me < Le.length; Me++) K(Le[Me], Ee);
        Le.length === 2 ? $(A, T, w) : A.projectionMatrix.copy(T.projectionMatrix), Te(Z, A, Ee);
      };
      function Te(Z, fe, ue) {
        ue === null ? Z.matrix.copy(fe.matrixWorld) : (Z.matrix.copy(ue.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(fe.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(fe.projectionMatrix), Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = zo * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
      }
      this.getCamera = function () {
        return A;
      }, this.getFoveation = function () {
        if (!(u === null && f === null)) return o;
      }, this.setFoveation = function (Z) {
        o = Z, u !== null && (u.fixedFoveation = Z), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = Z);
      }, this.hasDepthSensing = function () {
        return p.texture !== null;
      }, this.getDepthSensingMesh = function () {
        return p.getMesh(A);
      }, this.getCameraTexture = function (Z) {
        return v[Z];
      };
      let ze = null;
      function Ie(Z, fe) {
        if (h = fe.getViewerPose(l || n), d = fe, h !== null) {
          let ue = h.views;
          f !== null && (t.setRenderTargetFramebuffer(x, f.framebuffer), t.setRenderTarget(x));
          let Ee = !1;
          ue.length !== A.cameras.length && (A.cameras.length = 0, Ee = !0);
          for (let Me = 0; Me < ue.length; Me++) {
            let it = ue[Me],
              P = null;
            if (f !== null) P = f.getViewport(it);else {
              let oe = c.getViewSubImage(u, it);
              P = oe.viewport, Me === 0 && (t.setRenderTargetTextures(x, oe.colorTexture, oe.depthStencilTexture), t.setRenderTarget(x));
            }
            let te = E[Me];
            te === void 0 && (te = new Rr(), te.layers.enable(Me), te.viewport = new wi(), E[Me] = te), te.matrix.fromArray(it.transform.matrix), te.matrix.decompose(te.position, te.quaternion, te.scale), te.projectionMatrix.fromArray(it.projectionMatrix), te.projectionMatrixInverse.copy(te.projectionMatrix).invert(), te.viewport.set(P.x, P.y, P.width, P.height), Me === 0 && (A.matrix.copy(te.matrix), A.matrix.decompose(A.position, A.quaternion, A.scale)), Ee === !0 && A.cameras.push(te);
          }
          let Le = r.enabledFeatures;
          if (Le && Le.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && _) {
            c = i.getBinding();
            let Me = c.getDepthInformation(ue[0]);
            Me && Me.isValid && Me.texture && p.init(Me, r.renderState);
          }
          if (Le && Le.includes("camera-access") && _) {
            t.state.unbindTexture(), c = i.getBinding();
            for (let Me = 0; Me < ue.length; Me++) {
              let it = ue[Me].camera;
              if (it) {
                let P = v[it];
                P || (P = new Op(), v[it] = P);
                let te = c.getCameraImage(it);
                P.sourceTexture = te;
              }
            }
          }
        }
        for (let ue = 0; ue < y.length; ue++) {
          let Ee = M[ue],
            Le = y[ue];
          Ee !== null && Le !== void 0 && Le.update(Ee, fe, l || n);
        }
        ze && ze(Z, fe), fe.detectedPlanes && i.dispatchEvent({
          type: "planesdetected",
          data: fe
        }), d = null;
      }
      let Oe = new hm();
      Oe.setAnimationLoop(Ie), this.setAnimationLoop = function (Z) {
        ze = Z;
      }, this.dispose = function () {};
    }
  },
  Kn = new Ba(),
  xb = new Qt();
function yb(t, e) {
  function i(v, m) {
    v.matrixAutoUpdate === !0 && v.updateMatrix(), m.value.copy(v.matrix);
  }
  function r(v, m) {
    m.color.getRGB(v.fogColor.value, yp(t)), m.isFog ? (v.fogNear.value = m.near, v.fogFar.value = m.far) : m.isFogExp2 && (v.fogDensity.value = m.density);
  }
  function a(v, m, g, x, y) {
    m.isMeshBasicMaterial || m.isMeshLambertMaterial ? n(v, m) : m.isMeshToonMaterial ? (n(v, m), u(v, m)) : m.isMeshPhongMaterial ? (n(v, m), c(v, m)) : m.isMeshStandardMaterial ? (n(v, m), f(v, m), m.isMeshPhysicalMaterial && d(v, m, y)) : m.isMeshMatcapMaterial ? (n(v, m), _(v, m)) : m.isMeshDepthMaterial ? n(v, m) : m.isMeshDistanceMaterial ? (n(v, m), p(v, m)) : m.isMeshNormalMaterial ? n(v, m) : m.isLineBasicMaterial ? (s(v, m), m.isLineDashedMaterial && o(v, m)) : m.isPointsMaterial ? l(v, m, g, x) : m.isSpriteMaterial ? h(v, m) : m.isShadowMaterial ? (v.color.value.copy(m.color), v.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = !1);
  }
  function n(v, m) {
    v.opacity.value = m.opacity, m.color && v.diffuse.value.copy(m.color), m.emissive && v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (v.map.value = m.map, i(m.map, v.mapTransform)), m.alphaMap && (v.alphaMap.value = m.alphaMap, i(m.alphaMap, v.alphaMapTransform)), m.bumpMap && (v.bumpMap.value = m.bumpMap, i(m.bumpMap, v.bumpMapTransform), v.bumpScale.value = m.bumpScale, m.side === hr && (v.bumpScale.value *= -1)), m.normalMap && (v.normalMap.value = m.normalMap, i(m.normalMap, v.normalMapTransform), v.normalScale.value.copy(m.normalScale), m.side === hr && v.normalScale.value.negate()), m.displacementMap && (v.displacementMap.value = m.displacementMap, i(m.displacementMap, v.displacementMapTransform), v.displacementScale.value = m.displacementScale, v.displacementBias.value = m.displacementBias), m.emissiveMap && (v.emissiveMap.value = m.emissiveMap, i(m.emissiveMap, v.emissiveMapTransform)), m.specularMap && (v.specularMap.value = m.specularMap, i(m.specularMap, v.specularMapTransform)), m.alphaTest > 0 && (v.alphaTest.value = m.alphaTest);
    let g = e.get(m),
      x = g.envMap,
      y = g.envMapRotation;
    x && (v.envMap.value = x, Kn.copy(y), Kn.x *= -1, Kn.y *= -1, Kn.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === !1 && (Kn.y *= -1, Kn.z *= -1), v.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(Kn)), v.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, v.reflectivity.value = m.reflectivity, v.ior.value = m.ior, v.refractionRatio.value = m.refractionRatio), m.lightMap && (v.lightMap.value = m.lightMap, v.lightMapIntensity.value = m.lightMapIntensity, i(m.lightMap, v.lightMapTransform)), m.aoMap && (v.aoMap.value = m.aoMap, v.aoMapIntensity.value = m.aoMapIntensity, i(m.aoMap, v.aoMapTransform));
  }
  function s(v, m) {
    v.diffuse.value.copy(m.color), v.opacity.value = m.opacity, m.map && (v.map.value = m.map, i(m.map, v.mapTransform));
  }
  function o(v, m) {
    v.dashSize.value = m.dashSize, v.totalSize.value = m.dashSize + m.gapSize, v.scale.value = m.scale;
  }
  function l(v, m, g, x) {
    v.diffuse.value.copy(m.color), v.opacity.value = m.opacity, v.size.value = m.size * g, v.scale.value = x * 0.5, m.map && (v.map.value = m.map, i(m.map, v.uvTransform)), m.alphaMap && (v.alphaMap.value = m.alphaMap, i(m.alphaMap, v.alphaMapTransform)), m.alphaTest > 0 && (v.alphaTest.value = m.alphaTest);
  }
  function h(v, m) {
    v.diffuse.value.copy(m.color), v.opacity.value = m.opacity, v.rotation.value = m.rotation, m.map && (v.map.value = m.map, i(m.map, v.mapTransform)), m.alphaMap && (v.alphaMap.value = m.alphaMap, i(m.alphaMap, v.alphaMapTransform)), m.alphaTest > 0 && (v.alphaTest.value = m.alphaTest);
  }
  function c(v, m) {
    v.specular.value.copy(m.specular), v.shininess.value = Math.max(m.shininess, 1e-4);
  }
  function u(v, m) {
    m.gradientMap && (v.gradientMap.value = m.gradientMap);
  }
  function f(v, m) {
    v.metalness.value = m.metalness, m.metalnessMap && (v.metalnessMap.value = m.metalnessMap, i(m.metalnessMap, v.metalnessMapTransform)), v.roughness.value = m.roughness, m.roughnessMap && (v.roughnessMap.value = m.roughnessMap, i(m.roughnessMap, v.roughnessMapTransform)), m.envMap && (v.envMapIntensity.value = m.envMapIntensity);
  }
  function d(v, m, g) {
    v.ior.value = m.ior, m.sheen > 0 && (v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), v.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (v.sheenColorMap.value = m.sheenColorMap, i(m.sheenColorMap, v.sheenColorMapTransform)), m.sheenRoughnessMap && (v.sheenRoughnessMap.value = m.sheenRoughnessMap, i(m.sheenRoughnessMap, v.sheenRoughnessMapTransform))), m.clearcoat > 0 && (v.clearcoat.value = m.clearcoat, v.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (v.clearcoatMap.value = m.clearcoatMap, i(m.clearcoatMap, v.clearcoatMapTransform)), m.clearcoatRoughnessMap && (v.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, i(m.clearcoatRoughnessMap, v.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (v.clearcoatNormalMap.value = m.clearcoatNormalMap, i(m.clearcoatNormalMap, v.clearcoatNormalMapTransform), v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === hr && v.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (v.dispersion.value = m.dispersion), m.iridescence > 0 && (v.iridescence.value = m.iridescence, v.iridescenceIOR.value = m.iridescenceIOR, v.iridescenceThicknessMinimum.value = m.iridescenceThicknessRange[0], v.iridescenceThicknessMaximum.value = m.iridescenceThicknessRange[1], m.iridescenceMap && (v.iridescenceMap.value = m.iridescenceMap, i(m.iridescenceMap, v.iridescenceMapTransform)), m.iridescenceThicknessMap && (v.iridescenceThicknessMap.value = m.iridescenceThicknessMap, i(m.iridescenceThicknessMap, v.iridescenceThicknessMapTransform))), m.transmission > 0 && (v.transmission.value = m.transmission, v.transmissionSamplerMap.value = g.texture, v.transmissionSamplerSize.value.set(g.width, g.height), m.transmissionMap && (v.transmissionMap.value = m.transmissionMap, i(m.transmissionMap, v.transmissionMapTransform)), v.thickness.value = m.thickness, m.thicknessMap && (v.thicknessMap.value = m.thicknessMap, i(m.thicknessMap, v.thicknessMapTransform)), v.attenuationDistance.value = m.attenuationDistance, v.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (v.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (v.anisotropyMap.value = m.anisotropyMap, i(m.anisotropyMap, v.anisotropyMapTransform))), v.specularIntensity.value = m.specularIntensity, v.specularColor.value.copy(m.specularColor), m.specularColorMap && (v.specularColorMap.value = m.specularColorMap, i(m.specularColorMap, v.specularColorMapTransform)), m.specularIntensityMap && (v.specularIntensityMap.value = m.specularIntensityMap, i(m.specularIntensityMap, v.specularIntensityMapTransform));
  }
  function _(v, m) {
    m.matcap && (v.matcap.value = m.matcap);
  }
  function p(v, m) {
    let g = e.get(m).light;
    v.referencePosition.value.setFromMatrixPosition(g.matrixWorld), v.nearDistance.value = g.shadow.camera.near, v.farDistance.value = g.shadow.camera.far;
  }
  return {
    refreshFogUniforms: r,
    refreshMaterialUniforms: a
  };
}
function Mb(t, e, i, r) {
  let a = {},
    n = {},
    s = [],
    o = t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(g, x) {
    let y = x.program;
    r.uniformBlockBinding(g, y);
  }
  function h(g, x) {
    let y = a[g.id];
    y === void 0 && (_(g), y = c(g), a[g.id] = y, g.addEventListener("dispose", v));
    let M = x.program;
    r.updateUBOMapping(g, M);
    let b = e.render.frame;
    n[g.id] !== b && (f(g), n[g.id] = b);
  }
  function c(g) {
    let x = u();
    g.__bindingPointIndex = x;
    let y = t.createBuffer(),
      M = g.__size,
      b = g.usage;
    return t.bindBuffer(t.UNIFORM_BUFFER, y), t.bufferData(t.UNIFORM_BUFFER, M, b), t.bindBuffer(t.UNIFORM_BUFFER, null), t.bindBufferBase(t.UNIFORM_BUFFER, x, y), y;
  }
  function u() {
    for (let g = 0; g < o; g++) if (s.indexOf(g) === -1) return s.push(g), g;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(g) {
    let x = a[g.id],
      y = g.uniforms,
      M = g.__cache;
    t.bindBuffer(t.UNIFORM_BUFFER, x);
    for (let b = 0, S = y.length; b < S; b++) {
      let T = Array.isArray(y[b]) ? y[b] : [y[b]];
      for (let w = 0, E = T.length; w < E; w++) {
        let A = T[w];
        if (d(A, b, w, M) === !0) {
          let D = A.__offset,
            N = Array.isArray(A.value) ? A.value : [A.value],
            z = 0;
          for (let G = 0; G < N.length; G++) {
            let V = N[G],
              k = p(V);
            typeof V == "number" || typeof V == "boolean" ? (A.__data[0] = V, t.bufferSubData(t.UNIFORM_BUFFER, D + z, A.__data)) : V.isMatrix3 ? (A.__data[0] = V.elements[0], A.__data[1] = V.elements[1], A.__data[2] = V.elements[2], A.__data[3] = 0, A.__data[4] = V.elements[3], A.__data[5] = V.elements[4], A.__data[6] = V.elements[5], A.__data[7] = 0, A.__data[8] = V.elements[6], A.__data[9] = V.elements[7], A.__data[10] = V.elements[8], A.__data[11] = 0) : (V.toArray(A.__data, z), z += k.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          t.bufferSubData(t.UNIFORM_BUFFER, D, A.__data);
        }
      }
    }
    t.bindBuffer(t.UNIFORM_BUFFER, null);
  }
  function d(g, x, y, M) {
    let b = g.value,
      S = x + "_" + y;
    if (M[S] === void 0) return typeof b == "number" || typeof b == "boolean" ? M[S] = b : M[S] = b.clone(), !0;
    {
      let T = M[S];
      if (typeof b == "number" || typeof b == "boolean") {
        if (T !== b) return M[S] = b, !0;
      } else if (T.equals(b) === !1) return T.copy(b), !0;
    }
    return !1;
  }
  function _(g) {
    let x = g.uniforms,
      y = 0,
      M = 16;
    for (let S = 0, T = x.length; S < T; S++) {
      let w = Array.isArray(x[S]) ? x[S] : [x[S]];
      for (let E = 0, A = w.length; E < A; E++) {
        let D = w[E],
          N = Array.isArray(D.value) ? D.value : [D.value];
        for (let z = 0, G = N.length; z < G; z++) {
          let V = N[z],
            k = p(V),
            H = y % M,
            $ = H % k.boundary,
            K = H + $;
          y += $, K !== 0 && M - K < k.storage && (y += M - K), D.__data = new Float32Array(k.storage / Float32Array.BYTES_PER_ELEMENT), D.__offset = y, y += k.storage;
        }
      }
    }
    let b = y % M;
    return b > 0 && (y += M - b), g.__size = y, g.__cache = {}, this;
  }
  function p(g) {
    let x = {
      boundary: 0,
      storage: 0
    };
    return typeof g == "number" || typeof g == "boolean" ? (x.boundary = 4, x.storage = 4) : g.isVector2 ? (x.boundary = 8, x.storage = 8) : g.isVector3 || g.isColor ? (x.boundary = 16, x.storage = 12) : g.isVector4 ? (x.boundary = 16, x.storage = 16) : g.isMatrix3 ? (x.boundary = 48, x.storage = 48) : g.isMatrix4 ? (x.boundary = 64, x.storage = 64) : g.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", g), x;
  }
  function v(g) {
    let x = g.target;
    x.removeEventListener("dispose", v);
    let y = s.indexOf(x.__bindingPointIndex);
    s.splice(y, 1), t.deleteBuffer(a[x.id]), delete a[x.id], delete n[x.id];
  }
  function m() {
    for (let g in a) t.deleteBuffer(a[g]);
    s = [], a = {}, n = {};
  }
  return {
    bind: l,
    update: h,
    dispose: m
  };
}
var bb = class {
    constructor(t = {}) {
      let {
        canvas: e = Qv(),
        context: i = null,
        depth: r = !0,
        stencil: a = !1,
        alpha: n = !1,
        antialias: s = !1,
        premultipliedAlpha: o = !0,
        preserveDrawingBuffer: l = !1,
        powerPreference: h = "default",
        failIfMajorPerformanceCaveat: c = !1,
        reversedDepthBuffer: u = !1
      } = t;
      this.isWebGLRenderer = !0;
      let f;
      if (i !== null) {
        if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        f = i.getContextAttributes().alpha;
      } else f = n;
      let d = new Uint32Array(4),
        _ = new Int32Array(4),
        p = null,
        v = null,
        m = [],
        g = [];
      this.domElement = e, this.debug = {
        checkShaderErrors: !0,
        onShaderError: null
      }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = za, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
      let x = this,
        y = !1;
      this._outputColorSpace = $i;
      let M = 0,
        b = 0,
        S = null,
        T = -1,
        w = null,
        E = new wi(),
        A = new wi(),
        D = null,
        N = new ie(0),
        z = 0,
        G = e.width,
        V = e.height,
        k = 1,
        H = null,
        $ = null,
        K = new wi(0, 0, G, V),
        Te = new wi(0, 0, G, V),
        ze = !1,
        Ie = new Au(),
        Oe = !1,
        Z = !1,
        fe = new Qt(),
        ue = new L(),
        Ee = new wi(),
        Le = {
          background: null,
          fog: null,
          environment: null,
          overrideMaterial: null,
          isScene: !0
        },
        Me = !1;
      function it() {
        return S === null ? k : 1;
      }
      let P = i;
      function te(C, B) {
        return e.getContext(C, B);
      }
      try {
        let C = {
          alpha: !0,
          depth: r,
          stencil: a,
          antialias: s,
          premultipliedAlpha: o,
          preserveDrawingBuffer: l,
          powerPreference: h,
          failIfMajorPerformanceCaveat: c
        };
        if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r180"), e.addEventListener("webglcontextlost", Ne, !1), e.addEventListener("webglcontextrestored", Se, !1), e.addEventListener("webglcontextcreationerror", qe, !1), P === null) {
          let B = "webgl2";
          if (P = te(B, C), P === null) throw te(B) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
        }
      } catch (C) {
        throw console.error("THREE.WebGLRenderer: " + C.message), C;
      }
      let oe, he, j, ce, le, _e, ft, mt, pt, I, R, F, ee, ne, Q, Fe, be, He, Ye, ve, Pe, rt, Je, De;
      function Et() {
        oe = new PM(P), oe.init(), rt = new pb(P, oe), he = new EM(P, oe, t, rt), j = new db(P, oe), he.reversedDepthBuffer && u && j.buffers.depth.setReversed(!0), ce = new UM(P), le = new Q3(), _e = new fb(P, oe, j, le, he, rt, ce), ft = new AM(x), mt = new LM(x), pt = new Vx(P), Je = new wM(P, pt), I = new DM(P, pt, ce, Je), R = new kM(P, I, pt, ce), Ye = new zM(P, he, _e), Fe = new TM(le), F = new $3(x, ft, mt, oe, he, Je, Fe), ee = new yb(x, le), ne = new tb(), Q = new ob(oe), He = new bM(x, ft, mt, j, R, f, o), be = new cb(x, R, he), De = new Mb(P, ce, he, j), ve = new SM(P, oe, ce), Pe = new NM(P, oe, ce), ce.programs = F.programs, x.capabilities = he, x.extensions = oe, x.properties = le, x.renderLists = ne, x.shadowMap = be, x.state = j, x.info = ce;
      }
      Et();
      let U = new _b(x, P);
      this.xr = U, this.getContext = function () {
        return P;
      }, this.getContextAttributes = function () {
        return P.getContextAttributes();
      }, this.forceContextLoss = function () {
        let C = oe.get("WEBGL_lose_context");
        C && C.loseContext();
      }, this.forceContextRestore = function () {
        let C = oe.get("WEBGL_lose_context");
        C && C.restoreContext();
      }, this.getPixelRatio = function () {
        return k;
      }, this.setPixelRatio = function (C) {
        C !== void 0 && (k = C, this.setSize(G, V, !1));
      }, this.getSize = function (C) {
        return C.set(G, V);
      }, this.setSize = function (C, B, X = !0) {
        if (U.isPresenting) {
          console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        G = C, V = B, e.width = Math.floor(C * k), e.height = Math.floor(B * k), X === !0 && (e.style.width = C + "px", e.style.height = B + "px"), this.setViewport(0, 0, C, B);
      }, this.getDrawingBufferSize = function (C) {
        return C.set(G * k, V * k).floor();
      }, this.setDrawingBufferSize = function (C, B, X) {
        G = C, V = B, k = X, e.width = Math.floor(C * X), e.height = Math.floor(B * X), this.setViewport(0, 0, C, B);
      }, this.getCurrentViewport = function (C) {
        return C.copy(E);
      }, this.getViewport = function (C) {
        return C.copy(K);
      }, this.setViewport = function (C, B, X, Y) {
        C.isVector4 ? K.set(C.x, C.y, C.z, C.w) : K.set(C, B, X, Y), j.viewport(E.copy(K).multiplyScalar(k).round());
      }, this.getScissor = function (C) {
        return C.copy(Te);
      }, this.setScissor = function (C, B, X, Y) {
        C.isVector4 ? Te.set(C.x, C.y, C.z, C.w) : Te.set(C, B, X, Y), j.scissor(A.copy(Te).multiplyScalar(k).round());
      }, this.getScissorTest = function () {
        return ze;
      }, this.setScissorTest = function (C) {
        j.setScissorTest(ze = C);
      }, this.setOpaqueSort = function (C) {
        H = C;
      }, this.setTransparentSort = function (C) {
        $ = C;
      }, this.getClearColor = function (C) {
        return C.copy(He.getClearColor());
      }, this.setClearColor = function () {
        He.setClearColor(...arguments);
      }, this.getClearAlpha = function () {
        return He.getClearAlpha();
      }, this.setClearAlpha = function () {
        He.setClearAlpha(...arguments);
      }, this.clear = function (C = !0, B = !0, X = !0) {
        let Y = 0;
        if (C) {
          let O = !1;
          if (S !== null) {
            let de = S.texture.format;
            O = de === yc || de === xc || de === _c;
          }
          if (O) {
            let de = S.texture.type,
              ke = de === ga || de === kn || de === Io || de === Po || de === mc || de === gc,
              Be = He.getClearColor(),
              Ve = He.getClearAlpha(),
              ot = Be.r,
              ut = Be.g,
              lt = Be.b;
            ke ? (d[0] = ot, d[1] = ut, d[2] = lt, d[3] = Ve, P.clearBufferuiv(P.COLOR, 0, d)) : (_[0] = ot, _[1] = ut, _[2] = lt, _[3] = Ve, P.clearBufferiv(P.COLOR, 0, _));
          } else Y |= P.COLOR_BUFFER_BIT;
        }
        B && (Y |= P.DEPTH_BUFFER_BIT), X && (Y |= P.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), P.clear(Y);
      }, this.clearColor = function () {
        this.clear(!0, !1, !1);
      }, this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }, this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }, this.dispose = function () {
        e.removeEventListener("webglcontextlost", Ne, !1), e.removeEventListener("webglcontextrestored", Se, !1), e.removeEventListener("webglcontextcreationerror", qe, !1), He.dispose(), ne.dispose(), Q.dispose(), le.dispose(), ft.dispose(), mt.dispose(), R.dispose(), Je.dispose(), De.dispose(), F.dispose(), U.dispose(), U.removeEventListener("sessionstart", pa), U.removeEventListener("sessionend", ma), Dn.stop();
      };
      function Ne(C) {
        C.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), y = !0;
      }
      function Se() {
        console.log("THREE.WebGLRenderer: Context Restored."), y = !1;
        let C = ce.autoReset,
          B = be.enabled,
          X = be.autoUpdate,
          Y = be.needsUpdate,
          O = be.type;
        Et(), ce.autoReset = C, be.enabled = B, be.autoUpdate = X, be.needsUpdate = Y, be.type = O;
      }
      function qe(C) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", C.statusMessage);
      }
      function me(C) {
        let B = C.target;
        B.removeEventListener("dispose", me), se(B);
      }
      function se(C) {
        Ge(C), le.remove(C);
      }
      function Ge(C) {
        let B = le.get(C).programs;
        B !== void 0 && (B.forEach(function (X) {
          F.releaseProgram(X);
        }), C.isShaderMaterial && F.releaseShaderCache(C));
      }
      this.renderBufferDirect = function (C, B, X, Y, O, de) {
        B === null && (B = Le);
        let ke = O.isMesh && O.matrixWorld.determinant() < 0,
          Be = G2(C, B, X, Y, O);
        j.setMaterial(Y, ke);
        let Ve = X.index,
          ot = 1;
        if (Y.wireframe === !0) {
          if (Ve = I.getWireframeAttribute(X), Ve === void 0) return;
          ot = 2;
        }
        let ut = X.drawRange,
          lt = X.attributes.position,
          Dt = ut.start * ot,
          Kt = (ut.start + ut.count) * ot;
        de !== null && (Dt = Math.max(Dt, de.start * ot), Kt = Math.min(Kt, (de.start + de.count) * ot)), Ve !== null ? (Dt = Math.max(Dt, 0), Kt = Math.min(Kt, Ve.count)) : lt != null && (Dt = Math.max(Dt, 0), Kt = Math.min(Kt, lt.count));
        let ri = Kt - Dt;
        if (ri < 0 || ri === 1 / 0) return;
        Je.setup(O, Y, Be, X, Ve);
        let fi,
          $t = ve;
        if (Ve !== null && (fi = pt.get(Ve), $t = Pe, $t.setIndex(fi)), O.isMesh) Y.wireframe === !0 ? (j.setLineWidth(Y.wireframeLinewidth * it()), $t.setMode(P.LINES)) : $t.setMode(P.TRIANGLES);else if (O.isLine) {
          let Ze = Y.linewidth;
          Ze === void 0 && (Ze = 1), j.setLineWidth(Ze * it()), O.isLineSegments ? $t.setMode(P.LINES) : O.isLineLoop ? $t.setMode(P.LINE_LOOP) : $t.setMode(P.LINE_STRIP);
        } else O.isPoints ? $t.setMode(P.POINTS) : O.isSprite && $t.setMode(P.TRIANGLES);
        if (O.isBatchedMesh) {
          if (O._multiDrawInstances !== null) Oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), $t.renderMultiDrawInstances(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount, O._multiDrawInstances);else if (oe.get("WEBGL_multi_draw")) $t.renderMultiDraw(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount);else {
            let Ze = O._multiDrawStarts,
              Ji = O._multiDrawCounts,
              Na = O._multiDrawCount,
              Zr = Ve ? pt.get(Ve).bytesPerElement : 1,
              _s = le.get(Y).currentProgram.getUniforms();
            for (let Sr = 0; Sr < Na; Sr++) _s.setValue(P, "_gl_DrawID", Sr), $t.render(Ze[Sr] / Zr, Ji[Sr]);
          }
        } else if (O.isInstancedMesh) $t.renderInstances(Dt, ri, O.count);else if (X.isInstancedBufferGeometry) {
          let Ze = X._maxInstanceCount !== void 0 ? X._maxInstanceCount : 1 / 0,
            Ji = Math.min(X.instanceCount, Ze);
          $t.renderInstances(Dt, ri, Ji);
        } else $t.render(Dt, ri);
      };
      function et(C, B, X) {
        C.transparent === !0 && C.side === Hi && C.forceSinglePass === !1 ? (C.side = hr, C.needsUpdate = !0, Zl(C, B, X), C.side = un, C.needsUpdate = !0, Zl(C, B, X), C.side = Hi) : Zl(C, B, X);
      }
      this.compile = function (C, B, X = null) {
        X === null && (X = C), v = Q.get(X), v.init(B), g.push(v), X.traverseVisible(function (O) {
          O.isLight && O.layers.test(B.layers) && (v.pushLight(O), O.castShadow && v.pushShadow(O));
        }), C !== X && C.traverseVisible(function (O) {
          O.isLight && O.layers.test(B.layers) && (v.pushLight(O), O.castShadow && v.pushShadow(O));
        }), v.setupLights();
        let Y = new Set();
        return C.traverse(function (O) {
          if (!(O.isMesh || O.isPoints || O.isLine || O.isSprite)) return;
          let de = O.material;
          if (de) if (Array.isArray(de)) for (let ke = 0; ke < de.length; ke++) {
            let Be = de[ke];
            et(Be, X, O), Y.add(Be);
          } else et(de, X, O), Y.add(de);
        }), v = g.pop(), Y;
      }, this.compileAsync = function (C, B, X = null) {
        let Y = this.compile(C, B, X);
        return new Promise(O => {
          function de() {
            if (Y.forEach(function (ke) {
              le.get(ke).currentProgram.isReady() && Y.delete(ke);
            }), Y.size === 0) {
              O(C);
              return;
            }
            setTimeout(de, 10);
          }
          oe.get("KHR_parallel_shader_compile") !== null ? de() : setTimeout(de, 10);
        });
      };
      let Ii = null;
      function Vt(C) {
        Ii && Ii(C);
      }
      function pa() {
        Dn.stop();
      }
      function ma() {
        Dn.start();
      }
      let Dn = new hm();
      Dn.setAnimationLoop(Vt), typeof self < "u" && Dn.setContext(self), this.setAnimationLoop = function (C) {
        Ii = C, U.setAnimationLoop(C), C === null ? Dn.stop() : Dn.start();
      }, U.addEventListener("sessionstart", pa), U.addEventListener("sessionend", ma), this.render = function (C, B) {
        if (B !== void 0 && B.isCamera !== !0) {
          console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (y === !0) return;
        if (C.matrixWorldAutoUpdate === !0 && C.updateMatrixWorld(), B.parent === null && B.matrixWorldAutoUpdate === !0 && B.updateMatrixWorld(), U.enabled === !0 && U.isPresenting === !0 && (U.cameraAutoUpdate === !0 && U.updateCamera(B), B = U.getCamera()), C.isScene === !0 && C.onBeforeRender(x, C, B, S), v = Q.get(C, g.length), v.init(B), g.push(v), fe.multiplyMatrices(B.projectionMatrix, B.matrixWorldInverse), Ie.setFromProjectionMatrix(fe, _a, B.reversedDepth), Z = this.localClippingEnabled, Oe = Fe.init(this.clippingPlanes, Z), p = ne.get(C, m.length), p.init(), m.push(p), U.enabled === !0 && U.isPresenting === !0) {
          let de = x.xr.getDepthSensingMesh();
          de !== null && Kh(de, B, -1 / 0, x.sortObjects);
        }
        Kh(C, B, 0, x.sortObjects), p.finish(), x.sortObjects === !0 && p.sort(H, $), Me = U.enabled === !1 || U.isPresenting === !1 || U.hasDepthSensing() === !1, Me && He.addToRenderList(p, C), this.info.render.frame++, Oe === !0 && Fe.beginShadows();
        let X = v.state.shadowsArray;
        be.render(X, C, B), Oe === !0 && Fe.endShadows(), this.info.autoReset === !0 && this.info.reset();
        let Y = p.opaque,
          O = p.transmissive;
        if (v.setupLights(), B.isArrayCamera) {
          let de = B.cameras;
          if (O.length > 0) for (let ke = 0, Be = de.length; ke < Be; ke++) {
            let Ve = de[ke];
            Cf(Y, O, C, Ve);
          }
          Me && He.render(C);
          for (let ke = 0, Be = de.length; ke < Be; ke++) {
            let Ve = de[ke];
            Rf(p, C, Ve, Ve.viewport);
          }
        } else O.length > 0 && Cf(Y, O, C, B), Me && He.render(C), Rf(p, C, B);
        S !== null && b === 0 && (_e.updateMultisampleRenderTarget(S), _e.updateRenderTargetMipmap(S)), C.isScene === !0 && C.onAfterRender(x, C, B), Je.resetDefaultState(), T = -1, w = null, g.pop(), g.length > 0 ? (v = g[g.length - 1], Oe === !0 && Fe.setGlobalState(x.clippingPlanes, v.state.camera)) : v = null, m.pop(), m.length > 0 ? p = m[m.length - 1] : p = null;
      };
      function Kh(C, B, X, Y) {
        if (C.visible === !1) return;
        if (C.layers.test(B.layers)) {
          if (C.isGroup) X = C.renderOrder;else if (C.isLOD) C.autoUpdate === !0 && C.update(B);else if (C.isLight) v.pushLight(C), C.castShadow && v.pushShadow(C);else if (C.isSprite) {
            if (!C.frustumCulled || Ie.intersectsSprite(C)) {
              Y && Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);
              let de = R.update(C),
                ke = C.material;
              ke.visible && p.push(C, de, ke, X, Ee.z, null);
            }
          } else if ((C.isMesh || C.isLine || C.isPoints) && (!C.frustumCulled || Ie.intersectsObject(C))) {
            let de = R.update(C),
              ke = C.material;
            if (Y && (C.boundingSphere !== void 0 ? (C.boundingSphere === null && C.computeBoundingSphere(), Ee.copy(C.boundingSphere.center)) : (de.boundingSphere === null && de.computeBoundingSphere(), Ee.copy(de.boundingSphere.center)), Ee.applyMatrix4(C.matrixWorld).applyMatrix4(fe)), Array.isArray(ke)) {
              let Be = de.groups;
              for (let Ve = 0, ot = Be.length; Ve < ot; Ve++) {
                let ut = Be[Ve],
                  lt = ke[ut.materialIndex];
                lt && lt.visible && p.push(C, de, lt, X, Ee.z, ut);
              }
            } else ke.visible && p.push(C, de, ke, X, Ee.z, null);
          }
        }
        let O = C.children;
        for (let de = 0, ke = O.length; de < ke; de++) Kh(O[de], B, X, Y);
      }
      function Rf(C, B, X, Y) {
        let O = C.opaque,
          de = C.transmissive,
          ke = C.transparent;
        v.setupLightsView(X), Oe === !0 && Fe.setGlobalState(x.clippingPlanes, X), Y && j.viewport(E.copy(Y)), O.length > 0 && jl(O, B, X), de.length > 0 && jl(de, B, X), ke.length > 0 && jl(ke, B, X), j.buffers.depth.setTest(!0), j.buffers.depth.setMask(!0), j.buffers.color.setMask(!0), j.setPolygonOffset(!1);
      }
      function Cf(C, B, X, Y) {
        if ((X.isScene === !0 ? X.overrideMaterial : null) !== null) return;
        v.state.transmissionRenderTarget[Y.id] === void 0 && (v.state.transmissionRenderTarget[Y.id] = new On(1, 1, {
          generateMipmaps: !0,
          type: oe.has("EXT_color_buffer_half_float") || oe.has("EXT_color_buffer_float") ? Lo : ga,
          minFilter: fn,
          samples: 4,
          stencilBuffer: a,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: zt.workingColorSpace
        }));
        let O = v.state.transmissionRenderTarget[Y.id],
          de = Y.viewport || E;
        O.setSize(de.z * x.transmissionResolutionScale, de.w * x.transmissionResolutionScale);
        let ke = x.getRenderTarget(),
          Be = x.getActiveCubeFace(),
          Ve = x.getActiveMipmapLevel();
        x.setRenderTarget(O), x.getClearColor(N), z = x.getClearAlpha(), z < 1 && x.setClearColor(16777215, 0.5), x.clear(), Me && He.render(X);
        let ot = x.toneMapping;
        x.toneMapping = za;
        let ut = Y.viewport;
        if (Y.viewport !== void 0 && (Y.viewport = void 0), v.setupLightsView(Y), Oe === !0 && Fe.setGlobalState(x.clippingPlanes, Y), jl(C, X, Y), _e.updateMultisampleRenderTarget(O), _e.updateRenderTargetMipmap(O), oe.has("WEBGL_multisampled_render_to_texture") === !1) {
          let lt = !1;
          for (let Dt = 0, Kt = B.length; Dt < Kt; Dt++) {
            let ri = B[Dt],
              fi = ri.object,
              $t = ri.geometry,
              Ze = ri.material,
              Ji = ri.group;
            if (Ze.side === Hi && fi.layers.test(Y.layers)) {
              let Na = Ze.side;
              Ze.side = hr, Ze.needsUpdate = !0, If(fi, X, Y, $t, Ze, Ji), Ze.side = Na, Ze.needsUpdate = !0, lt = !0;
            }
          }
          lt === !0 && (_e.updateMultisampleRenderTarget(O), _e.updateRenderTargetMipmap(O));
        }
        x.setRenderTarget(ke, Be, Ve), x.setClearColor(N, z), ut !== void 0 && (Y.viewport = ut), x.toneMapping = ot;
      }
      function jl(C, B, X) {
        let Y = B.isScene === !0 ? B.overrideMaterial : null;
        for (let O = 0, de = C.length; O < de; O++) {
          let ke = C[O],
            Be = ke.object,
            Ve = ke.geometry,
            ot = ke.group,
            ut = ke.material;
          ut.allowOverride === !0 && Y !== null && (ut = Y), Be.layers.test(X.layers) && If(Be, B, X, Ve, ut, ot);
        }
      }
      function If(C, B, X, Y, O, de) {
        C.onBeforeRender(x, B, X, Y, O, de), C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse, C.matrixWorld), C.normalMatrix.getNormalMatrix(C.modelViewMatrix), O.onBeforeRender(x, B, X, Y, C, de), O.transparent === !0 && O.side === Hi && O.forceSinglePass === !1 ? (O.side = hr, O.needsUpdate = !0, x.renderBufferDirect(X, B, Y, O, C, de), O.side = un, O.needsUpdate = !0, x.renderBufferDirect(X, B, Y, O, C, de), O.side = Hi) : x.renderBufferDirect(X, B, Y, O, C, de), C.onAfterRender(x, B, X, Y, O, de);
      }
      function Zl(C, B, X) {
        B.isScene !== !0 && (B = Le);
        let Y = le.get(C),
          O = v.state.lights,
          de = v.state.shadowsArray,
          ke = O.state.version,
          Be = F.getParameters(C, O.state, de, B, X),
          Ve = F.getProgramCacheKey(Be),
          ot = Y.programs;
        Y.environment = C.isMeshStandardMaterial ? B.environment : null, Y.fog = B.fog, Y.envMap = (C.isMeshStandardMaterial ? mt : ft).get(C.envMap || Y.environment), Y.envMapRotation = Y.environment !== null && C.envMap === null ? B.environmentRotation : C.envMapRotation, ot === void 0 && (C.addEventListener("dispose", me), ot = new Map(), Y.programs = ot);
        let ut = ot.get(Ve);
        if (ut !== void 0) {
          if (Y.currentProgram === ut && Y.lightsStateVersion === ke) return Pf(C, Be), ut;
        } else Be.uniforms = F.getUniforms(C), C.onBeforeCompile(Be, x), ut = F.acquireProgram(Be, Ve), ot.set(Ve, ut), Y.uniforms = Be.uniforms;
        let lt = Y.uniforms;
        return (!C.isShaderMaterial && !C.isRawShaderMaterial || C.clipping === !0) && (lt.clippingPlanes = Fe.uniform), Pf(C, Be), Y.needsLights = X2(C), Y.lightsStateVersion = ke, Y.needsLights && (lt.ambientLightColor.value = O.state.ambient, lt.lightProbe.value = O.state.probe, lt.directionalLights.value = O.state.directional, lt.directionalLightShadows.value = O.state.directionalShadow, lt.spotLights.value = O.state.spot, lt.spotLightShadows.value = O.state.spotShadow, lt.rectAreaLights.value = O.state.rectArea, lt.ltc_1.value = O.state.rectAreaLTC1, lt.ltc_2.value = O.state.rectAreaLTC2, lt.pointLights.value = O.state.point, lt.pointLightShadows.value = O.state.pointShadow, lt.hemisphereLights.value = O.state.hemi, lt.directionalShadowMap.value = O.state.directionalShadowMap, lt.directionalShadowMatrix.value = O.state.directionalShadowMatrix, lt.spotShadowMap.value = O.state.spotShadowMap, lt.spotLightMatrix.value = O.state.spotLightMatrix, lt.spotLightMap.value = O.state.spotLightMap, lt.pointShadowMap.value = O.state.pointShadowMap, lt.pointShadowMatrix.value = O.state.pointShadowMatrix), Y.currentProgram = ut, Y.uniformsList = null, ut;
      }
      function Lf(C) {
        if (C.uniformsList === null) {
          let B = C.currentProgram.getUniforms();
          C.uniformsList = F0.seqWithValue(B.seq, C.uniforms);
        }
        return C.uniformsList;
      }
      function Pf(C, B) {
        let X = le.get(C);
        X.outputColorSpace = B.outputColorSpace, X.batching = B.batching, X.batchingColor = B.batchingColor, X.instancing = B.instancing, X.instancingColor = B.instancingColor, X.instancingMorph = B.instancingMorph, X.skinning = B.skinning, X.morphTargets = B.morphTargets, X.morphNormals = B.morphNormals, X.morphColors = B.morphColors, X.morphTargetsCount = B.morphTargetsCount, X.numClippingPlanes = B.numClippingPlanes, X.numIntersection = B.numClipIntersection, X.vertexAlphas = B.vertexAlphas, X.vertexTangents = B.vertexTangents, X.toneMapping = B.toneMapping;
      }
      function G2(C, B, X, Y, O) {
        B.isScene !== !0 && (B = Le), _e.resetTextureUnits();
        let de = B.fog,
          ke = Y.isMeshStandardMaterial ? B.environment : null,
          Be = S === null ? x.outputColorSpace : S.isXRRenderTarget === !0 ? S.texture.colorSpace : ws,
          Ve = (Y.isMeshStandardMaterial ? mt : ft).get(Y.envMap || ke),
          ot = Y.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4,
          ut = !!X.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0),
          lt = !!X.morphAttributes.position,
          Dt = !!X.morphAttributes.normal,
          Kt = !!X.morphAttributes.color,
          ri = za;
        Y.toneMapped && (S === null || S.isXRRenderTarget === !0) && (ri = x.toneMapping);
        let fi = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color,
          $t = fi !== void 0 ? fi.length : 0,
          Ze = le.get(Y),
          Ji = v.state.lights;
        if (Oe === !0 && (Z === !0 || C !== w)) {
          let Ki = C === w && Y.id === T;
          Fe.setState(Y, C, Ki);
        }
        let Na = !1;
        Y.version === Ze.__version ? (Ze.needsLights && Ze.lightsStateVersion !== Ji.state.version || Ze.outputColorSpace !== Be || O.isBatchedMesh && Ze.batching === !1 || !O.isBatchedMesh && Ze.batching === !0 || O.isBatchedMesh && Ze.batchingColor === !0 && O.colorTexture === null || O.isBatchedMesh && Ze.batchingColor === !1 && O.colorTexture !== null || O.isInstancedMesh && Ze.instancing === !1 || !O.isInstancedMesh && Ze.instancing === !0 || O.isSkinnedMesh && Ze.skinning === !1 || !O.isSkinnedMesh && Ze.skinning === !0 || O.isInstancedMesh && Ze.instancingColor === !0 && O.instanceColor === null || O.isInstancedMesh && Ze.instancingColor === !1 && O.instanceColor !== null || O.isInstancedMesh && Ze.instancingMorph === !0 && O.morphTexture === null || O.isInstancedMesh && Ze.instancingMorph === !1 && O.morphTexture !== null || Ze.envMap !== Ve || Y.fog === !0 && Ze.fog !== de || Ze.numClippingPlanes !== void 0 && (Ze.numClippingPlanes !== Fe.numPlanes || Ze.numIntersection !== Fe.numIntersection) || Ze.vertexAlphas !== ot || Ze.vertexTangents !== ut || Ze.morphTargets !== lt || Ze.morphNormals !== Dt || Ze.morphColors !== Kt || Ze.toneMapping !== ri || Ze.morphTargetsCount !== $t) && (Na = !0) : (Na = !0, Ze.__version = Y.version);
        let Zr = Ze.currentProgram;
        Na === !0 && (Zr = Zl(Y, B, O));
        let _s = !1,
          Sr = !1,
          Ro = !1,
          pi = Zr.getUniforms(),
          Nr = Ze.uniforms;
        if (j.useProgram(Zr.program) && (_s = !0, Sr = !0, Ro = !0), Y.id !== T && (T = Y.id, Sr = !0), _s || w !== C) {
          j.buffers.depth.getReversed() && C.reversedDepth !== !0 && (C._reversedDepth = !0, C.updateProjectionMatrix()), pi.setValue(P, "projectionMatrix", C.projectionMatrix), pi.setValue(P, "viewMatrix", C.matrixWorldInverse);
          let Ki = pi.map.cameraPosition;
          Ki !== void 0 && Ki.setValue(P, ue.setFromMatrixPosition(C.matrixWorld)), he.logarithmicDepthBuffer && pi.setValue(P, "logDepthBufFC", 2 / (Math.log(C.far + 1) / Math.LN2)), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && pi.setValue(P, "isOrthographic", C.isOrthographicCamera === !0), w !== C && (w = C, Sr = !0, Ro = !0);
        }
        if (O.isSkinnedMesh) {
          pi.setOptional(P, O, "bindMatrix"), pi.setOptional(P, O, "bindMatrixInverse");
          let Ki = O.skeleton;
          Ki && (Ki.boneTexture === null && Ki.computeBoneTexture(), pi.setValue(P, "boneTexture", Ki.boneTexture, _e));
        }
        O.isBatchedMesh && (pi.setOptional(P, O, "batchingTexture"), pi.setValue(P, "batchingTexture", O._matricesTexture, _e), pi.setOptional(P, O, "batchingIdTexture"), pi.setValue(P, "batchingIdTexture", O._indirectTexture, _e), pi.setOptional(P, O, "batchingColorTexture"), O._colorsTexture !== null && pi.setValue(P, "batchingColorTexture", O._colorsTexture, _e));
        let Ur = X.morphAttributes;
        if ((Ur.position !== void 0 || Ur.normal !== void 0 || Ur.color !== void 0) && Ye.update(O, X, Zr), (Sr || Ze.receiveShadow !== O.receiveShadow) && (Ze.receiveShadow = O.receiveShadow, pi.setValue(P, "receiveShadow", O.receiveShadow)), Y.isMeshGouraudMaterial && Y.envMap !== null && (Nr.envMap.value = Ve, Nr.flipEnvMap.value = Ve.isCubeTexture && Ve.isRenderTargetTexture === !1 ? -1 : 1), Y.isMeshStandardMaterial && Y.envMap === null && B.environment !== null && (Nr.envMapIntensity.value = B.environmentIntensity), Sr && (pi.setValue(P, "toneMappingExposure", x.toneMappingExposure), Ze.needsLights && W2(Nr, Ro), de && Y.fog === !0 && ee.refreshFogUniforms(Nr, de), ee.refreshMaterialUniforms(Nr, Y, k, V, v.state.transmissionRenderTarget[C.id]), F0.upload(P, Lf(Ze), Nr, _e)), Y.isShaderMaterial && Y.uniformsNeedUpdate === !0 && (F0.upload(P, Lf(Ze), Nr, _e), Y.uniformsNeedUpdate = !1), Y.isSpriteMaterial && pi.setValue(P, "center", O.center), pi.setValue(P, "modelViewMatrix", O.modelViewMatrix), pi.setValue(P, "normalMatrix", O.normalMatrix), pi.setValue(P, "modelMatrix", O.matrixWorld), Y.isShaderMaterial || Y.isRawShaderMaterial) {
          let Ki = Y.uniformsGroups;
          for (let Jr = 0, $h = Ki.length; Jr < $h; Jr++) {
            let Nn = Ki[Jr];
            De.update(Nn, Zr), De.bind(Nn, Zr);
          }
        }
        return Zr;
      }
      function W2(C, B) {
        C.ambientLightColor.needsUpdate = B, C.lightProbe.needsUpdate = B, C.directionalLights.needsUpdate = B, C.directionalLightShadows.needsUpdate = B, C.pointLights.needsUpdate = B, C.pointLightShadows.needsUpdate = B, C.spotLights.needsUpdate = B, C.spotLightShadows.needsUpdate = B, C.rectAreaLights.needsUpdate = B, C.hemisphereLights.needsUpdate = B;
      }
      function X2(C) {
        return C.isMeshLambertMaterial || C.isMeshToonMaterial || C.isMeshPhongMaterial || C.isMeshStandardMaterial || C.isShadowMaterial || C.isShaderMaterial && C.lights === !0;
      }
      this.getActiveCubeFace = function () {
        return M;
      }, this.getActiveMipmapLevel = function () {
        return b;
      }, this.getRenderTarget = function () {
        return S;
      }, this.setRenderTargetTextures = function (C, B, X) {
        let Y = le.get(C);
        Y.__autoAllocateDepthBuffer = C.resolveDepthBuffer === !1, Y.__autoAllocateDepthBuffer === !1 && (Y.__useRenderToTexture = !1), le.get(C.texture).__webglTexture = B, le.get(C.depthTexture).__webglTexture = Y.__autoAllocateDepthBuffer ? void 0 : X, Y.__hasExternalTextures = !0;
      }, this.setRenderTargetFramebuffer = function (C, B) {
        let X = le.get(C);
        X.__webglFramebuffer = B, X.__useDefaultFramebuffer = B === void 0;
      };
      let q2 = P.createFramebuffer();
      this.setRenderTarget = function (C, B = 0, X = 0) {
        S = C, M = B, b = X;
        let Y = !0,
          O = null,
          de = !1,
          ke = !1;
        if (C) {
          let Be = le.get(C);
          if (Be.__useDefaultFramebuffer !== void 0) j.bindFramebuffer(P.FRAMEBUFFER, null), Y = !1;else if (Be.__webglFramebuffer === void 0) _e.setupRenderTarget(C);else if (Be.__hasExternalTextures) _e.rebindTextures(C, le.get(C.texture).__webglTexture, le.get(C.depthTexture).__webglTexture);else if (C.depthBuffer) {
            let ut = C.depthTexture;
            if (Be.__boundDepthTexture !== ut) {
              if (ut !== null && le.has(ut) && (C.width !== ut.image.width || C.height !== ut.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              _e.setupDepthRenderbuffer(C);
            }
          }
          let Ve = C.texture;
          (Ve.isData3DTexture || Ve.isDataArrayTexture || Ve.isCompressedArrayTexture) && (ke = !0);
          let ot = le.get(C).__webglFramebuffer;
          C.isWebGLCubeRenderTarget ? (Array.isArray(ot[B]) ? O = ot[B][X] : O = ot[B], de = !0) : C.samples > 0 && _e.useMultisampledRTT(C) === !1 ? O = le.get(C).__webglMultisampledFramebuffer : Array.isArray(ot) ? O = ot[X] : O = ot, E.copy(C.viewport), A.copy(C.scissor), D = C.scissorTest;
        } else E.copy(K).multiplyScalar(k).floor(), A.copy(Te).multiplyScalar(k).floor(), D = ze;
        if (X !== 0 && (O = q2), j.bindFramebuffer(P.FRAMEBUFFER, O) && Y && j.drawBuffers(C, O), j.viewport(E), j.scissor(A), j.setScissorTest(D), de) {
          let Be = le.get(C.texture);
          P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_CUBE_MAP_POSITIVE_X + B, Be.__webglTexture, X);
        } else if (ke) {
          let Be = B;
          for (let Ve = 0; Ve < C.textures.length; Ve++) {
            let ot = le.get(C.textures[Ve]);
            P.framebufferTextureLayer(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0 + Ve, ot.__webglTexture, X, Be);
          }
        } else if (C !== null && X !== 0) {
          let Be = le.get(C.texture);
          P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Be.__webglTexture, X);
        }
        T = -1;
      }, this.readRenderTargetPixels = function (C, B, X, Y, O, de, ke, Be = 0) {
        if (!(C && C.isWebGLRenderTarget)) {
          console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let Ve = le.get(C).__webglFramebuffer;
        if (C.isWebGLCubeRenderTarget && ke !== void 0 && (Ve = Ve[ke]), Ve) {
          j.bindFramebuffer(P.FRAMEBUFFER, Ve);
          try {
            let ot = C.textures[Be],
              ut = ot.format,
              lt = ot.type;
            if (!he.textureFormatReadable(ut)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
              return;
            }
            if (!he.textureTypeReadable(lt)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
              return;
            }
            B >= 0 && B <= C.width - Y && X >= 0 && X <= C.height - O && (C.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + Be), P.readPixels(B, X, Y, O, rt.convert(ut), rt.convert(lt), de));
          } finally {
            let ot = S !== null ? le.get(S).__webglFramebuffer : null;
            j.bindFramebuffer(P.FRAMEBUFFER, ot);
          }
        }
      }, this.readRenderTargetPixelsAsync = async function (C, B, X, Y, O, de, ke, Be = 0) {
        if (!(C && C.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let Ve = le.get(C).__webglFramebuffer;
        if (C.isWebGLCubeRenderTarget && ke !== void 0 && (Ve = Ve[ke]), Ve) if (B >= 0 && B <= C.width - Y && X >= 0 && X <= C.height - O) {
          j.bindFramebuffer(P.FRAMEBUFFER, Ve);
          let ot = C.textures[Be],
            ut = ot.format,
            lt = ot.type;
          if (!he.textureFormatReadable(ut)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!he.textureTypeReadable(lt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          let Dt = P.createBuffer();
          P.bindBuffer(P.PIXEL_PACK_BUFFER, Dt), P.bufferData(P.PIXEL_PACK_BUFFER, de.byteLength, P.STREAM_READ), C.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + Be), P.readPixels(B, X, Y, O, rt.convert(ut), rt.convert(lt), 0);
          let Kt = S !== null ? le.get(S).__webglFramebuffer : null;
          j.bindFramebuffer(P.FRAMEBUFFER, Kt);
          let ri = P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return P.flush(), await e_(P, ri, 4), P.bindBuffer(P.PIXEL_PACK_BUFFER, Dt), P.getBufferSubData(P.PIXEL_PACK_BUFFER, 0, de), P.deleteBuffer(Dt), P.deleteSync(ri), de;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }, this.copyFramebufferToTexture = function (C, B = null, X = 0) {
        let Y = Math.pow(2, -X),
          O = Math.floor(C.image.width * Y),
          de = Math.floor(C.image.height * Y),
          ke = B !== null ? B.x : 0,
          Be = B !== null ? B.y : 0;
        _e.setTexture2D(C, 0), P.copyTexSubImage2D(P.TEXTURE_2D, X, 0, 0, ke, Be, O, de), j.unbindTexture();
      };
      let Y2 = P.createFramebuffer(),
        j2 = P.createFramebuffer();
      this.copyTextureToTexture = function (C, B, X = null, Y = null, O = 0, de = null) {
        de === null && (O !== 0 ? (Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), de = O, O = 0) : de = 0);
        let ke,
          Be,
          Ve,
          ot,
          ut,
          lt,
          Dt,
          Kt,
          ri,
          fi = C.isCompressedTexture ? C.mipmaps[de] : C.image;
        if (X !== null) ke = X.max.x - X.min.x, Be = X.max.y - X.min.y, Ve = X.isBox3 ? X.max.z - X.min.z : 1, ot = X.min.x, ut = X.min.y, lt = X.isBox3 ? X.min.z : 0;else {
          let Ur = Math.pow(2, -O);
          ke = Math.floor(fi.width * Ur), Be = Math.floor(fi.height * Ur), C.isDataArrayTexture ? Ve = fi.depth : C.isData3DTexture ? Ve = Math.floor(fi.depth * Ur) : Ve = 1, ot = 0, ut = 0, lt = 0;
        }
        Y !== null ? (Dt = Y.x, Kt = Y.y, ri = Y.z) : (Dt = 0, Kt = 0, ri = 0);
        let $t = rt.convert(B.format),
          Ze = rt.convert(B.type),
          Ji;
        B.isData3DTexture ? (_e.setTexture3D(B, 0), Ji = P.TEXTURE_3D) : B.isDataArrayTexture || B.isCompressedArrayTexture ? (_e.setTexture2DArray(B, 0), Ji = P.TEXTURE_2D_ARRAY) : (_e.setTexture2D(B, 0), Ji = P.TEXTURE_2D), P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, B.flipY), P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL, B.premultiplyAlpha), P.pixelStorei(P.UNPACK_ALIGNMENT, B.unpackAlignment);
        let Na = P.getParameter(P.UNPACK_ROW_LENGTH),
          Zr = P.getParameter(P.UNPACK_IMAGE_HEIGHT),
          _s = P.getParameter(P.UNPACK_SKIP_PIXELS),
          Sr = P.getParameter(P.UNPACK_SKIP_ROWS),
          Ro = P.getParameter(P.UNPACK_SKIP_IMAGES);
        P.pixelStorei(P.UNPACK_ROW_LENGTH, fi.width), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, fi.height), P.pixelStorei(P.UNPACK_SKIP_PIXELS, ot), P.pixelStorei(P.UNPACK_SKIP_ROWS, ut), P.pixelStorei(P.UNPACK_SKIP_IMAGES, lt);
        let pi = C.isDataArrayTexture || C.isData3DTexture,
          Nr = B.isDataArrayTexture || B.isData3DTexture;
        if (C.isDepthTexture) {
          let Ur = le.get(C),
            Ki = le.get(B),
            Jr = le.get(Ur.__renderTarget),
            $h = le.get(Ki.__renderTarget);
          j.bindFramebuffer(P.READ_FRAMEBUFFER, Jr.__webglFramebuffer), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, $h.__webglFramebuffer);
          for (let Nn = 0; Nn < Ve; Nn++) pi && (P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, le.get(C).__webglTexture, O, lt + Nn), P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, le.get(B).__webglTexture, de, ri + Nn)), P.blitFramebuffer(ot, ut, ke, Be, Dt, Kt, ke, Be, P.DEPTH_BUFFER_BIT, P.NEAREST);
          j.bindFramebuffer(P.READ_FRAMEBUFFER, null), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
        } else if (O !== 0 || C.isRenderTargetTexture || le.has(C)) {
          let Ur = le.get(C),
            Ki = le.get(B);
          j.bindFramebuffer(P.READ_FRAMEBUFFER, Y2), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, j2);
          for (let Jr = 0; Jr < Ve; Jr++) pi ? P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Ur.__webglTexture, O, lt + Jr) : P.framebufferTexture2D(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Ur.__webglTexture, O), Nr ? P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Ki.__webglTexture, de, ri + Jr) : P.framebufferTexture2D(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Ki.__webglTexture, de), O !== 0 ? P.blitFramebuffer(ot, ut, ke, Be, Dt, Kt, ke, Be, P.COLOR_BUFFER_BIT, P.NEAREST) : Nr ? P.copyTexSubImage3D(Ji, de, Dt, Kt, ri + Jr, ot, ut, ke, Be) : P.copyTexSubImage2D(Ji, de, Dt, Kt, ot, ut, ke, Be);
          j.bindFramebuffer(P.READ_FRAMEBUFFER, null), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
        } else Nr ? C.isDataTexture || C.isData3DTexture ? P.texSubImage3D(Ji, de, Dt, Kt, ri, ke, Be, Ve, $t, Ze, fi.data) : B.isCompressedArrayTexture ? P.compressedTexSubImage3D(Ji, de, Dt, Kt, ri, ke, Be, Ve, $t, fi.data) : P.texSubImage3D(Ji, de, Dt, Kt, ri, ke, Be, Ve, $t, Ze, fi) : C.isDataTexture ? P.texSubImage2D(P.TEXTURE_2D, de, Dt, Kt, ke, Be, $t, Ze, fi.data) : C.isCompressedTexture ? P.compressedTexSubImage2D(P.TEXTURE_2D, de, Dt, Kt, fi.width, fi.height, $t, fi.data) : P.texSubImage2D(P.TEXTURE_2D, de, Dt, Kt, ke, Be, $t, Ze, fi);
        P.pixelStorei(P.UNPACK_ROW_LENGTH, Na), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, Zr), P.pixelStorei(P.UNPACK_SKIP_PIXELS, _s), P.pixelStorei(P.UNPACK_SKIP_ROWS, Sr), P.pixelStorei(P.UNPACK_SKIP_IMAGES, Ro), de === 0 && B.generateMipmaps && P.generateMipmap(Ji), j.unbindTexture();
      }, this.initRenderTarget = function (C) {
        le.get(C).__webglFramebuffer === void 0 && _e.setupRenderTarget(C);
      }, this.initTexture = function (C) {
        C.isCubeTexture ? _e.setTextureCube(C, 0) : C.isData3DTexture ? _e.setTexture3D(C, 0) : C.isDataArrayTexture || C.isCompressedArrayTexture ? _e.setTexture2DArray(C, 0) : _e.setTexture2D(C, 0), j.unbindTexture();
      }, this.resetState = function () {
        M = 0, b = 0, S = null, j.reset(), Je.reset();
      }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }));
    }
    get coordinateSystem() {
      return _a;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t) {
      this._outputColorSpace = t;
      let e = this.getContext();
      e.drawingBufferColorSpace = zt._getDrawingBufferColorSpace(t), e.unpackColorSpace = zt._getUnpackColorSpace();
    }
  },
  Xa = (() => {
    try {
      return localStorage.getItem("lf-look") !== "classic";
    } catch {
      return !0;
    }
  })(),
  $u = (t, e, i) => ({
    x: t,
    y: e,
    z: i
  }),
  V0 = {
    value: $u(0.2, 0.2, 0.2)
  },
  km = {
    value: $u(0.16, 0.31, 0.62)
  },
  Om = {
    value: $u(0.24, 0.29, 0.36)
  },
  Fm = {
    day: {
      i: 3.6,
      s: [0.16, 0.31, 0.62],
      l: [0.24, 0.29, 0.36]
    },
    dusk: {
      i: 3.8,
      s: [0.29, 0.25, 0.52],
      l: [0.27, 0.26, 0.3]
    },
    night: {
      i: 1.5,
      s: [0.12, 0.2, 0.41],
      l: [0.22, 0.27, 0.37]
    }
  };
function wb(t, e, i) {
  let r = Fm[t] || Fm.day,
    a = 0.205 * Math.min(2.2, (Math.max(0.2, e) / 3.6) ** -0.4),
    n = Math.max(0.2, i) ** 0.8;
  V0.value.x = V0.value.y = V0.value.z = a, ["x", "y", "z"].forEach((s, o) => {
    km.value[s] = r.s[o] * n, Om.value[s] = r.l[o] * n;
  });
}
if (Xa) {
  let t = gt;
  for (let e of ["physical", "standard"]) Object.assign(ra[e].uniforms, {
    uLkK: V0,
    uLkS: km,
    uLkL: Om
  });
  t.lights_pars_begin = `uniform vec3 uLkK, uLkS, uLkL;
` + t.lights_pars_begin, t.normal_fragment_maps = t.normal_fragment_maps.replace("mapN.xy *= normalScale;", "mapN.xy *= normalScale * .14;"), t.map_fragment = t.map_fragment.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );", `#ifdef LKSOFT
	vec4 sampledDiffuseColor = texture2D( map, vMapUv, 3.5 );
#else
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#endif`), t.emissivemap_fragment += `
 totalEmissiveRadiance *= 1.35;`, t.lights_fragment_end += `
#if defined(STANDARD) && NUM_DIR_LIGHTS > 0
{
  vec3 kC = directionalLights[0].color, kD = diffuseColor.rgb;
  float kL = dot(kC, vec3(.3333)) + 1e-4, kA = dot(kD, vec3(.3333)) + 1e-3;
  float kQ = clamp(dot(reflectedLight.directDiffuse, vec3(.3333)) / kA * 3.14159 / kL, 0., 1.4);
  float kP = dot(reflectedLight.directSpecular, vec3(.3333)) / kL;
  float kR = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 3.);
  float kB = .45 * smoothstep(.08, .13, kQ) + .55 * smoothstep(.31, .38, kQ);
  kD = max(vec3(0.), mix(vec3(dot(kD, vec3(.3, .55, .15))), kD, 1.3));
  reflectedLight.directDiffuse = kD * kC * uLkK * kB;
  reflectedLight.indirectDiffuse = kD * mix(uLkS, uLkL, kB);
#ifdef LKSOFT
  reflectedLight.indirectDiffuse += uLkS * kR * .3 * (1. - kB);
#endif
  reflectedLight.directSpecular = kC * .045 * smoothstep(.10, .13, kP);
  reflectedLight.indirectSpecular *= .15 + .55 * metalnessFactor;
}
#endif`;
}
var Bm = t => (Xa && (t.defines = {
    ...t.defines,
    LKSOFT: ""
  }), t),
  Vm = {
    value: new ae(400, 800)
  },
  rl = new ai({
    color: "#0d2c49",
    side: hr
  });
rl.toneMapped = !1, rl.onBeforeCompile = t => {
  t.uniforms.uPx = Vm, t.vertexShader = t.vertexShader.replace("#include <common>", `#include <common>
attribute vec3 ink; uniform vec2 uPx;`).replace("#include <project_vertex>", `#include <project_vertex>
      vec3 iN = ink;
      #ifdef USE_INSTANCING
      iN = mat3(instanceMatrix) * iN;
      #endif
      vec2 iD = (projectionMatrix * vec4(normalMatrix * iN, 0.)).xy; float iL = length(iD);
      if (iL > 1e-6) gl_Position.xy += iD / iL * 2. / uPx * clamp(20. / gl_Position.w, .55, 1.7) * gl_Position.w;`);
};
function Hm(t) {
  if (t.attributes.ink) return !0;
  let e = t.attributes.position,
    i = t.attributes.normal;
  if (!e || !i || e.count > 24e3) return !1;
  let r = new Map(),
    a = new Array(e.count);
  for (let s = 0; s < e.count; s++) {
    let o = Math.round(e.getX(s) * 500) + "," + Math.round(e.getY(s) * 500) + "," + Math.round(e.getZ(s) * 500),
      l = r.get(o);
    l || r.set(o, l = [0, 0, 0]), l[0] += i.getX(s), l[1] += i.getY(s), l[2] += i.getZ(s), a[s] = l;
  }
  let n = new Float32Array(e.count * 3);
  for (let s = 0; s < e.count; s++) {
    let [o, l, h] = a[s],
      c = Math.hypot(o, l, h);
    c > 0.01 ? n.set([o / c, l / c, h / c], s * 3) : n.set([i.getX(s), i.getY(s), i.getZ(s)], s * 3);
  }
  return t.setAttribute("ink", new ei(n, 3)), !0;
}
var Gm = [],
  Wm = !0;
function Sb(t) {
  if (!Xa || !Hm(t.geometry)) return t;
  let e;
  return t.isInstancedMesh ? (e = new Ys(t.geometry, rl, 1), e.instanceMatrix = t.instanceMatrix, Object.defineProperty(e, "count", {
    get: () => t.count,
    set() {}
  })) : e = new It(t.geometry, rl), e.frustumCulled = t.frustumCulled, e.boundingSphere = t.boundingSphere, e.raycast = () => {}, e.visible = Wm, e.isInk = !0, Gm.push(e), t.add(e), t;
}
function Eb(t) {
  Wm = t;
  for (let e of Gm) e.visible = t;
}
var H0 = [],
  Qu = [],
  ed = {},
  Tb = 41,
  Ab = ["day", "dusk", "night", "ice_c", "p_beach", "p_harbour", "p_peaks", "p_storm"],
  Rb = t => Xa && Ab.includes(t) ? t + "2" : t,
  Cb = ["ice_n", "ice_c", "ice_d", "skin_n"],
  Ib = typeof matchMedia == "function" && matchMedia("(pointer:coarse)").matches,
  Xm = t => "tex/" + Rb(t) + (Ib && Cb.includes(t) ? "_s" : "") + ".webp?v=" + Tb;
function qm(t) {
  let e = new Image(),
    i = 0;
  return e.decoding = "async", new Promise((r, a) => {
    e.onload = () => e.decode().then(() => r(e), () => r(e)), e.onerror = () => i++ < 3 ? setTimeout(() => {
      e.src = Xm(t) + "&r=" + i;
    }, 500 * i) : a(Error("picture " + t)), e.src = Xm(t);
  });
}
function $n(t, e) {
  if (ed[t]) return ed[t];
  let i = ed[t] = new vr();
  return i.wrapS = i.wrapT = Co, i.anisotropy = 8, e && (i.colorSpace = $i), Qu.push(i), H0.push(qm(t).then(r => {
    i.image = r, i.needsUpdate = !0;
  })), i;
}
function Si(t, e = !1) {
  let i = t[0].index !== null,
    r = new Set(Object.keys(t[0].attributes)),
    a = new Set(Object.keys(t[0].morphAttributes)),
    n = {},
    s = {},
    o = t[0].morphTargetsRelative,
    l = new ci(),
    h = 0;
  for (let c = 0; c < t.length; ++c) {
    let u = t[c],
      f = 0;
    if (i !== (u.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (let d in u.attributes) {
      if (!r.has(d)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + '. All geometries must have compatible attributes; make sure "' + d + '" attribute exists among all geometries, or in none of them.'), null;
      n[d] === void 0 && (n[d] = []), n[d].push(u.attributes[d]), f++;
    }
    if (f !== r.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". Make sure all geometries have the same number of attributes."), null;
    if (o !== u.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (let d in u.morphAttributes) {
      if (!a.has(d)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ".  .morphAttributes must be consistent throughout all geometries."), null;
      s[d] === void 0 && (s[d] = []), s[d].push(u.morphAttributes[d]);
    }
    if (e) {
      let d;
      if (i) d = u.index.count;else if (u.attributes.position !== void 0) d = u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(h, d, c), h += d;
    }
  }
  if (i) {
    let c = 0,
      u = [];
    for (let f = 0; f < t.length; ++f) {
      let d = t[f].index;
      for (let _ = 0; _ < d.count; ++_) u.push(d.getX(_) + c);
      c += t[f].attributes.position.count;
    }
    l.setIndex(u);
  }
  for (let c in n) {
    let u = Ym(n[c]);
    if (!u) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + c + " attribute."), null;
    l.setAttribute(c, u);
  }
  for (let c in s) {
    let u = s[c][0].length;
    if (u === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[c] = [];
    for (let f = 0; f < u; ++f) {
      let d = [];
      for (let p = 0; p < s[c].length; ++p) d.push(s[c][p][f]);
      let _ = Ym(d);
      if (!_) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + c + " morphAttribute."), null;
      l.morphAttributes[c].push(_);
    }
  }
  return l;
}
function Ym(t) {
  let e,
    i,
    r,
    a = -1,
    n = 0;
  for (let h = 0; h < t.length; ++h) {
    let c = t[h];
    if (e === void 0 && (e = c.array.constructor), e !== c.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (i === void 0 && (i = c.itemSize), i !== c.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (r === void 0 && (r = c.normalized), r !== c.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (a === -1 && (a = c.gpuType), a !== c.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    n += c.count * i;
  }
  let s = new e(n),
    o = new ei(s, i, r),
    l = 0;
  for (let h = 0; h < t.length; ++h) {
    let c = t[h];
    if (c.isInterleavedBufferAttribute) {
      let u = l / i;
      for (let f = 0, d = c.count; f < d; f++) for (let _ = 0; _ < i; _++) {
        let p = c.getComponent(f, _);
        o.setComponent(f + u, _, p);
      }
    } else s.set(c.array, l);
    l += c.count * i;
  }
  return a !== void 0 && (o.gpuType = a), o;
}
function Lb(t, e = 1e-4) {
  e = Math.max(e, Number.EPSILON);
  let i = {},
    r = t.getIndex(),
    a = t.getAttribute("position"),
    n = r ? r.count : a.count,
    s = 0,
    o = Object.keys(t.attributes),
    l = {},
    h = {},
    c = [],
    u = ["getX", "getY", "getZ", "getW"],
    f = ["setX", "setY", "setZ", "setW"];
  for (let g = 0, x = o.length; g < x; g++) {
    let y = o[g],
      M = t.attributes[y];
    l[y] = new M.constructor(new M.array.constructor(M.count * M.itemSize), M.itemSize, M.normalized);
    let b = t.morphAttributes[y];
    b && (h[y] || (h[y] = []), b.forEach((S, T) => {
      let w = new S.array.constructor(S.count * S.itemSize);
      h[y][T] = new S.constructor(w, S.itemSize, S.normalized);
    }));
  }
  let d = e * 0.5,
    _ = Math.log10(1 / e),
    p = Math.pow(10, _),
    v = d * p;
  for (let g = 0; g < n; g++) {
    let x = r ? r.getX(g) : g,
      y = "";
    for (let M = 0, b = o.length; M < b; M++) {
      let S = o[M],
        T = t.getAttribute(S),
        w = T.itemSize;
      for (let E = 0; E < w; E++) y += `${~~(T[u[E]](x) * p + v)},`;
    }
    if (y in i) c.push(i[y]);else {
      for (let M = 0, b = o.length; M < b; M++) {
        let S = o[M],
          T = t.getAttribute(S),
          w = t.morphAttributes[S],
          E = T.itemSize,
          A = l[S],
          D = h[S];
        for (let N = 0; N < E; N++) {
          let z = u[N],
            G = f[N];
          if (A[G](s, T[z](x)), w) for (let V = 0, k = w.length; V < k; V++) D[V][G](s, w[V][z](x));
        }
      }
      i[y] = s, c.push(s), s++;
    }
  }
  let m = t.clone();
  for (let g in t.attributes) {
    let x = l[g];
    if (m.setAttribute(g, new x.constructor(x.array.slice(0, s * x.itemSize), x.itemSize, x.normalized)), g in h) for (let y = 0; y < h[g].length; y++) {
      let M = h[g][y];
      m.morphAttributes[g][y] = new M.constructor(M.array.slice(0, s * M.itemSize), M.itemSize, M.normalized);
    }
  }
  return m.setIndex(c), m;
}
var al = new L();
function Or(t, e, i, r, a, n) {
  let s = 2 * Math.PI * a / 4,
    o = Math.max(n - 2 * a, 0),
    l = Math.PI / 4;
  al.copy(e), al[r] = 0, al.normalize();
  let h = 0.5 * s / (s + o),
    c = 1 - al.angleTo(t) / l;
  return Math.sign(al[i]) === 1 ? c * h : o / (s + o) + h + h * (1 - c);
}
var Ei = class H2 extends Pi {
    constructor(e = 1, i = 1, r = 1, a = 2, n = 0.1) {
      let s = a * 2 + 1;
      if (n = Math.min(e / 2, i / 2, r / 2, n), super(1, 1, 1, s, s, s), this.type = "RoundedBoxGeometry", this.parameters = {
        width: e,
        height: i,
        depth: r,
        segments: a,
        radius: n
      }, s === 1) return;
      let o = this.toNonIndexed();
      this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
      let l = new L(),
        h = new L(),
        c = new L(e, i, r).divideScalar(2).subScalar(n),
        u = this.attributes.position.array,
        f = this.attributes.normal.array,
        d = this.attributes.uv.array,
        _ = u.length / 6,
        p = new L(),
        v = 0.5 / s;
      for (let m = 0, g = 0; m < u.length; m += 3, g += 2) switch (l.fromArray(u, m), h.copy(l), h.x -= Math.sign(h.x) * v, h.y -= Math.sign(h.y) * v, h.z -= Math.sign(h.z) * v, h.normalize(), u[m + 0] = c.x * Math.sign(l.x) + h.x * n, u[m + 1] = c.y * Math.sign(l.y) + h.y * n, u[m + 2] = c.z * Math.sign(l.z) + h.z * n, f[m + 0] = h.x, f[m + 1] = h.y, f[m + 2] = h.z, Math.floor(m / _)) {
        case 0:
          p.set(1, 0, 0), d[g + 0] = Or(p, h, "z", "y", n, r), d[g + 1] = 1 - Or(p, h, "y", "z", n, i);
          break;
        case 1:
          p.set(-1, 0, 0), d[g + 0] = 1 - Or(p, h, "z", "y", n, r), d[g + 1] = 1 - Or(p, h, "y", "z", n, i);
          break;
        case 2:
          p.set(0, 1, 0), d[g + 0] = 1 - Or(p, h, "x", "z", n, e), d[g + 1] = Or(p, h, "z", "x", n, r);
          break;
        case 3:
          p.set(0, -1, 0), d[g + 0] = 1 - Or(p, h, "x", "z", n, e), d[g + 1] = 1 - Or(p, h, "z", "x", n, r);
          break;
        case 4:
          p.set(0, 0, 1), d[g + 0] = 1 - Or(p, h, "x", "y", n, e), d[g + 1] = 1 - Or(p, h, "y", "x", n, i);
          break;
        case 5:
          p.set(0, 0, -1), d[g + 0] = Or(p, h, "x", "y", n, e), d[g + 1] = 1 - Or(p, h, "y", "x", n, i);
          break;
      }
    }
    static fromJSON(e) {
      return new H2(e.width, e.height, e.depth, e.segments, e.radius);
    }
  },
  aa = ["#e8413c", "#2f7df0", "#f2b61f", "#1fb574", "#b25be8", "#f27a2c", "#ff78bd", "#2fcfe6", "#92dc34", "#f3f6f8", "#2c323c", "#8a5a34", "#2f3fa8", "#8f1f3e", "#0c8a84", "#ff9384", "#b7a6ff", "#cbb189"],
  G0 = [{
    id: "glass",
    name: "Glass Bay",
    blurb: "Open ice, nowhere to hide",
    shape: "circle",
    hole: 0,
    rocks: [],
    sky: "day"
  }, {
    id: "boulder",
    name: "Boulder Shelf",
    blurb: "Square floe, rocks to bank off",
    shape: "square",
    hole: 0,
    rocks: [[0, 0, 0.75], [0.36, 0.36, 0.5], [-0.36, 0.36, 0.5], [0.36, -0.36, 0.5], [-0.36, -0.36, 0.5]],
    sky: "dusk"
  }, {
    id: "drain",
    name: "The Drain",
    blurb: "Open water in the middle",
    shape: "circle",
    hole: 1.7,
    rocks: [],
    sky: "night"
  }, {
    id: "clover",
    name: "Clover",
    blurb: "Three lobes, tight necks",
    shape: "trefoil",
    hole: 0,
    rocks: [[0, 0, 0.6]],
    sky: "day"
  }],
  JE = {
    map: [0, G0.length - 1],
    maps: [0, (1 << G0.length) - 1],
    size: [80, 130],
    slip: [0, 100],
    bnc: [0, 100],
    melt: [0, 25],
    time: [5, 40],
    win: [1, 7],
    bots: [0, 5],
    turns: [0, 1],
    pow: [0, 1],
    give: [0, 1],
    wx: [0, 3],
    seal: [0, 1],
    team: [0, 1],
    gore: [0, 3],
    spy: [0, 2],
    mtn: [0, 4],
    cup: [1, 8],
    len: [0, 2],
    minis: [1, 1048575],
    pn: [3, 12],
    bd: [0, 1],
    bt: [0, 2],
    prac: [0, 2],
    game: [0, 4],
    free: [0, 1],
    chat: [0, 2],
    swear: [0, 1],
    pick: [0, 2],
    go: [0, 2],
    rot: [0, 1],
    lvl: [0, 2],
    bm: [0, 4],
    bhp: [0, 1],
    cam: [0, 3],
    bpr: [0, 1],
    bmap: [0, 3]
  },
  jm = {
    maxPlayers: 6,
    penguins: {
      1: 3,
      2: 4,
      3: 3,
      4: 2,
      5: 2,
      6: 2
    },
    radius: {
      1: 6.6,
      2: 6.6,
      3: 6.9,
      4: 7.1,
      5: 7.6,
      6: 8
    },
    minRadius: 2.6,
    launch: 10,
    penguinR: 0.52,
    penguinM: 1,
    ballR: 0.36,
    ballM: 0.5,
    speedBoost: 1.5,
    stoneM: 14,
    stoneSpeed: 0.75,
    bumperR: 0.5,
    bumperLasts: 3,
    itemR: 0.5,
    maxItems: 4,
    giantR: 0.92,
    giantM: 3.4,
    blastR: 2.7,
    blastKick: 7.5,
    wind: 1.9,
    sealR: 1.9,
    sealKick: 7
  },
  KE = 1 / 120;
function Zm(t, e, i) {
  if (t === "square") {
    let r = Math.max(Math.abs(e), Math.abs(i));
    return Math.min(0.88 / r, 1.12);
  }
  if (t === "waist") return 1 + 0.2 * (i * i - e * e);
  if (t === "rink") {
    let r = e * e / 0.64,
      a = i * i / 1.44;
    return 1 / Math.sqrt(Math.sqrt(r * r + a * a));
  }
  if (t === "claw") {
    let r = i * i - e * e,
      a = 2 * e * i;
    return 1.02 + 0.06 * (r * r - a * a) + 0.16 * r * a + 0.05 * r;
  }
  return t === "trefoil" ? 0.98 + 0.13 * (4 * i * i * i - 3 * i) : 1;
}
function Pb(t, e, i, r) {
  let a = Math.sqrt(i * i + r * r);
  return a < 1e-6 ? !t.hole : a < e * Zm(t.shape, i / a, r / a) && a > t.hole;
}
var Db = (t, e, i) => t.rocks.map(([r, a, n]) => ({
    x: r * e,
    z: a * e,
    r: n
  })).filter(r => Pb(t, i, r.x * 1.04, r.z * 1.04) || r.x === 0 && r.z === 0),
  qa = {
    near: !0,
    mirror: !0,
    ink: !0
  },
  td = new Set(),
  W0 = new Map(),
  id = null,
  Nb = t => {
    id = t;
  };
function Qn(t, e, i = {}) {
  let r = new Qi();
  return r.geo = t, r.mat = e, r.o = i, r;
}
var Ub = t => (td.add(t), t),
  zb = t => td.delete(t),
  rd = new Map(),
  Jm = 0.76;
function kb(t) {
  Jm = t;
  for (let e of rd.values()) e.color.copy(e.src.color).multiplyScalar(t);
}
function Ob(t) {
  let e = rd.get(t);
  return e || (e = new ai({
    map: t.map,
    vertexColors: t.vertexColors,
    side: t.side,
    transparent: t.transparent,
    opacity: t.opacity
  }), e.src = t, e.color.copy(t.color).multiplyScalar(Jm), rd.set(t, e)), e;
}
function Km(t, e, i, r) {
  let a = t.id + "." + e.id + (r ? "m" : ""),
    n = W0.get(a);
  return n || (n = new Ys(t, r ? Ob(e) : e, 64), n.count = 0, n.frustumCulled = !1, n.instanceMatrix.setUsage(zv), n.castShadow = !r && !!i.cast, n.take = !r && !!i.receive, n.renderOrder = i.order || 0, r && (n.scale.y = -1), id.add(n), Xa && !r && i.cast && !e.transparent && i.ink !== !1 && Hm(t) && (n.ink = new Ys(t, rl, 1), n.ink.instanceMatrix = n.instanceMatrix, n.ink.count = 0, n.ink.frustumCulled = !1, n.ink.renderOrder = n.renderOrder, id.add(n.ink)), W0.set(a, n), n);
}
function $m(t, e) {
  if (t.visible) {
    if (t.geo) {
      let i = t.geo.hi ? qa.near ? t.geo.hi : t.geo.lo : t.geo,
        r = Km(i, t.mat, t.o, !1);
      if (r.count < 64 && r.setMatrixAt(r.count++, t.matrixWorld), e && t.o.mirror) {
        let a = Km(i, t.mat, t.o, !0);
        a.count < 64 && a.setMatrixAt(a.count++, t.matrixWorld);
      }
    }
    for (let i of t.children) $m(i, e);
  }
}
function Qm() {
  for (let t of W0.values()) t.count = 0;
  for (let t of td) t.visible && (t.updateMatrixWorld(!0), $m(t, qa.mirror && t.mirror !== !1 && !t.off && t.position.y > -0.05));
  for (let t of W0.values()) t.visible = t.count > 0, t.receiveShadow = t.take && qa.near, t.count && (t.instanceMatrix.needsUpdate = !0), t.ink && (t.ink.count = t.count, t.ink.visible = t.visible && qa.ink);
}
var ad = {
    day: {
      sun: [0.55, 0.52, 0.45],
      c: "#fff1dc",
      i: 3.6,
      env: 1,
      lit: 0.95,
      amb: "#dce8ea",
      water: "#06303f",
      shelf: "#2fb3bd"
    },
    dusk: {
      sun: [0.8, 0.3, -0.35],
      c: "#ffb27a",
      i: 3.8,
      env: 1,
      lit: 0.64,
      amb: "#ddd9e4",
      water: "#0b2434",
      shelf: "#3a9fb0"
    },
    night: {
      sun: [-0.4, 0.75, 0.6],
      c: "#a9c8ff",
      i: 1.5,
      env: 1.5,
      lit: 0.34,
      amb: "#93c0f4",
      water: "#0b3348",
      shelf: "#27b3a8"
    }
  },
  Fb = {
    day: 1,
    dusk: 1,
    night: 1.5
  };
Xa && Object.assign(ad, {
  day: {
    sun: [-0.5, 0.62, 0.5],
    c: "#fff3dc",
    i: 3.7,
    env: 1,
    lit: 0.95,
    amb: "#e6f4ff",
    water: "#0a5b8f",
    shelf: "#38d0e6"
  },
  dusk: {
    sun: [-0.85, 0.46, 0.38],
    c: "#ffd49c",
    i: 4.6,
    env: 1,
    lit: 0.8,
    amb: "#ffd0ae",
    water: "#41539a",
    shelf: "#7ab4cc"
  },
  night: {
    sun: [-0.4, 0.75, 0.6],
    c: "#a9c8ff",
    i: 1.5,
    env: 1.5,
    lit: 0.4,
    amb: "#8fbcf5",
    water: "#0a3558",
    shelf: "#2cc0b8"
  }
});
var e1 = 20,
  t1 = document.getElementById("view"),
  es = matchMedia("(pointer:coarse)").matches,
  nd = new bb({
    canvas: t1,
    antialias: !0,
    powerPreference: "high-performance"
  }),
  Mi = nd;
Mi.toneMapping = Xa ? za : kf, Mi.toneMappingExposure = 0.95, Mi.shadowMap.enabled = !0, Mi.shadowMap.type = ec, Mi.shadowMap.autoUpdate = !1;
var world = new T_(),
  scene = new Mt();
world.add(scene), Nb(scene);
var camera = new Rr(50, 1, 0.3, 900);
world.fog = new E_("#dfeaf1", 1e5, 2e5);
var Di = new Rx();
Di.castShadow = !0, Di.shadow.mapSize.set(es ? 1024 : 2048, es ? 1024 : 2048), Di.shadow.bias = -4e-4, Di.shadow.normalBias = 0.03, Di.shadow.radius = 3, Object.assign(Di.shadow.camera, {
  left: -11,
  right: 11,
  top: 11,
  bottom: -11,
  near: 5,
  far: 70
}), world.add(Di, Di.target);
function Bb(t) {
  let e = Di.shadow.camera;
  e.left = e.bottom = -t, e.right = e.top = t, e.updateProjectionMatrix();
}
var sd = $n("ice_c", 1),
  i1 = $n("ice_d"),
  ts = $n("ice_n"),
  Vb = $n("water_n"),
  $E = [sd, i1].forEach(t => t.wrapS = t.wrapT = 1002),
  r1 = new at({
    map: sd,
    roughnessMap: i1,
    normalMap: ts,
    normalScale: new ae(0.7, 0.7),
    roughness: 1,
    transparent: !0
  }),
  X0 = document.createElement("canvas");
X0.width = X0.height = 512;
var nl = X0.getContext("2d");
nl.fillStyle = "#000", nl.fillRect(0, 0, 512, 512), nl.lineCap = "round";
var q0 = new js(X0);
q0.generateMipmaps = !1, q0.minFilter = zr;
var Hb = 0,
  od = !1;
function Gb() {
  nl.fillStyle = "#000", nl.fillRect(0, 0, 512, 512), od = !0;
}
r1.onBeforeCompile = t => {
  t.uniforms.uTrk = {
    value: q0
  }, t.uniforms.uAmb = Wi.amb, t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
uniform sampler2D uTrk; uniform vec3 uAmb;`).replace("#include <map_fragment>", `#include <map_fragment>
      float sn = texture2D(roughnessMap, vRoughnessMapUv).b, scuff = texture2D(uTrk, vMapUv).r; vec4 fine = texture2D(map, vMapUv * 7.3);
      diffuseColor.rgb *= .86 + .32 * fine.g; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .83, .89), scuff * .8);
      diffuseColor.a = mix(.72, 1., max(sn, scuff));`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .62, scuff);`).replace("#include <lights_physical_fragment>", `vec3 vw = normalize(vViewPosition); float nv = clamp(dot(normal, vw), 0., 1.), lit = 1.;
      #ifdef USE_SHADOWMAP
      { DirectionalLightShadow q = directionalLightShadows[0]; vec4 c = vDirectionalShadowCoord[0]; c.xyz /= c.w; c.z += q.shadowBias; if (c.x > 0. && c.x < 1. && c.y > 0. && c.y < 1. && c.z < 1.) { vec2 o = q.shadowRadius / q.shadowMapSize * .55; lit = (texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(-.94, -.35), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(.35, -.94), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(.94, .35), c.z) + texture2DCompare(directionalShadowMap[0], c.xy + o * vec2(-.35, .94), c.z) + texture2DCompare(directionalShadowMap[0], c.xy, c.z)) * .2; } }
      #endif
      #if NUM_DIR_LIGHTS > 0
      vec3 ld = directionalLights[0].direction, hv = normalize(ld + vw); float nl = max(dot(normal, ld), 0.) * lit, nh = max(dot(normal, hv), 0.), ro = clamp(roughnessFactor, .06, 1.), a2 = ro * ro * ro * ro, dn = nh * nh * (a2 - 1.) + 1.;
      vec4 rr = ro * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a4 = min(rr.x * rr.x, exp2(-9.28 * nv)) * rr.x + rr.y, fr = .04 * (-1.04 * a4 + rr.z) + 1.04 * a4 + rr.w;
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb * mix(.6, 1., lit); reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.directSpecular = directionalLights[0].color * nl * min(.04 * a2 / (3.1416 * dn * dn) * .25 / max(mix(ro, 1., nv) * .5, .05), 4.);
      #ifdef ENVMAP_TYPE_CUBE_UV
      reflectedLight.indirectSpecular = textureCubeUV(envMap, inverseTransformDirection(normalize(mix(reflect(-vw, normal), normal, ro * ro)), viewMatrix), ro).rgb * envMapIntensity * fr;
      #endif
      #endif`).replace("#include <lights_fragment_begin>", "").replace("#include <lights_fragment_maps>", "").replace("#include <lights_fragment_end>", "").replace("#include <opaque_fragment>", `vec2 cell = floor(vMapUv * 2300.); float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); vec3 vd = normalize(vViewPosition);
      float glint = step(.988, fract(hh * 17. + dot(vd, vec3(5., 9., 3.)))) * smoothstep(.25, .9, sn) * smoothstep(30., 9., vViewPosition.z); outgoingLight += vec3(1.1, 1.15, 1.2) * glint;
      #include <opaque_fragment>`);
};
var a1 = new ai({
    map: sd
  }),
  Wb = new ie("#4c8ea0"),
  Xb = new at({
    vertexColors: !0,
    normalMap: ts,
    normalScale: new ae(1.6, 1.6),
    roughness: 0.32,
    emissive: "#0a4a5c",
    emissiveIntensity: 0.5,
    side: Hi
  }),
  sl = new at({
    color: "#a9dbe8",
    normalMap: ts,
    normalScale: new ae(1.4, 1.4),
    roughness: 0.16,
    emissive: "#0d5468",
    emissiveIntensity: 0.35,
    flatShading: !1
  }),
  Wi = {
    amb: {
      value: new ie()
    },
    t: {
      value: 0
    },
    shelf: {
      value: new ie()
    },
    R: {
      value: 7
    },
    hole: {
      value: 0
    },
    sq: {
      value: 0
    },
    on: {
      value: 0
    },
    rip: {
      value: Array.from({
        length: 4
      }, () => new wi(0, 0, -99, 0))
    }
  },
  ld = new at({
    roughness: 0.07,
    metalness: 0,
    normalMap: Vb,
    transparent: !0,
    normalScale: new ae(0.55, 0.55)
  });
ld.onBeforeCompile = t => {
  t.fragmentShader = t.fragmentShader.replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`), Object.assign(t.uniforms, {
    uT: Wi.t,
    uShelf: Wi.shelf,
    uR: Wi.R,
    uHole: Wi.hole,
    uSq: Wi.sq,
    uRip: Wi.rip,
    uRipOn: Wi.on,
    uAmb: Wi.amb
  }), t.vertexShader = t.vertexShader.replace("#include <common>", `#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>", `#include <begin_vertex>
 vW = position.xz;`), t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 vW; uniform float uT,uR,uHole,uSq; uniform vec3 uShelf; uniform vec4 uRip[4]; uniform float uRipOn; uniform vec3 uAmb;`).replace("#include <map_fragment>", `float r = length(vW); vec2 d = vW / max(r, .001);
      float e = uSq > 4.5 ? 1.02 + .06 * ((d.y*d.y-d.x*d.x)*(d.y*d.y-d.x*d.x) - 4.*d.x*d.x*d.y*d.y) + .32 * (d.y*d.y-d.x*d.x)*d.x*d.y + .05 * (d.y*d.y-d.x*d.x) : uSq > 3.5 ? 1. / sqrt(sqrt(d.x*d.x*d.x*d.x / .4096 + d.y*d.y*d.y*d.y / 2.0736)) : uSq > 2.5 ? 1. + .2 * (d.y*d.y-d.x*d.x) : uSq > 1.5 ? .98 + .13 * (4.*d.y*d.y*d.y - 3.*d.y) : uSq > .5 ? min(.88 / max(abs(d.x), abs(d.y)), 1.12) : 1.;
      float q = max(r - uR * e, uHole > .01 ? uHole - r : -1.); if (q < -.22) discard;
      diffuseColor.rgb = mix(diffuseColor.rgb, uShelf, exp(-max(q, 0.) * 2.3) * .46 + exp(-max(q, 0.) * .5) * .05);
      vec2 fo = texture2D(normalMap, vW * .55 + uT * vec2(.02, -.014)).xy + texture2D(normalMap, vW * 1.3 - uT * vec2(.03, .02)).xy; float lap = .5 + .5 * sin(uT * .9 + d.x * 3. + d.y * 5.);
      float foam = smoothstep(.34 + .16 * lap, .0, q) * smoothstep(.93, 1.12, fo.x) * .8 + smoothstep(.05, .0, abs(q - .03)) * .35; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .94, .96), clamp(foam, 0., 1.));
      diffuseColor.a = 1. - smoothstep(34., 120., r);`).replace("#include <normal_fragment_maps>", `vec2 a1 = texture2D(normalMap, vW * .085 + uT * vec2(.012, .017)).xy + texture2D(normalMap, vW * .19 - uT * vec2(.021, .009)).xy + texture2D(normalMap, vW * .021 + uT * vec2(-.004, .006)).xy - 1.5;
      float far = 1. / (1. + r * .045); vec2 wv = a1 * .5 * far; float sw = sin(vW.x * .35 + uT * .7) * .02 + sin(vW.y * .27 - uT * .55 + vW.x * .1) * .02; wv += sw * far;
      if (uRipOn > .5) for (int i = 0; i < 4; i++) { float w = uT - uRip[i].z; if (w < 4.) { vec2 rd = vW - uRip[i].xy; float rl = length(rd), rk = rl - w * 1.9; wv += rd / max(rl, .01) * cos(rk * 8.) * exp(-rk * rk * 2.2 - w * 1.1) * .55; } }
      vec3 wn = normalize(vec3(wv.x, 1., wv.y)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`).replace("#include <lights_physical_fragment>", `vec3 vd = normalize(vViewPosition), ld = directionalLights[0].direction, hv = normalize(ld + vd); float nv = clamp(dot(normal, vd), 0., 1.), nl = max(dot(normal, ld), 0.), nh = max(dot(normal, hv), 0.);
      vec3 sky = vec3(.5);
      #ifdef ENVMAP_TYPE_CUBE_UV
      sky = textureCubeUV(envMap, inverseTransformDirection(reflect(-vd, normal), viewMatrix), roughnessFactor).rgb * envMapIntensity;
      #endif
      float fr = .04 + .9 * pow(1. - nv, 5.), a2 = max(pow(roughnessFactor, 4.), 1e-5), dn = nh * nh * (a2 - 1.) + 1.;
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>", "").replace("#include <lights_fragment_maps>", "").replace("#include <lights_fragment_end>", "");
};
var Y0 = new It(new Ou(0, 200, 96, 24).rotateX(-Math.PI / 2), ld);
Y0.position.y = -0.42, Y0.receiveShadow = !1, Y0.renderOrder = -1, world.add(Y0);
var qb = t => {
    let e = Math.sin(t * 78.233) * 43758.5453;
    return e - Math.floor(e);
  },
  Yb = t => 0.012 * Math.sin(t * 9 + 1) + 0.01 * Math.sin(t * 23 + 4) + 0.007 * Math.sin(t * 51);
function n1(t, e, i, r, a, n, s) {
  let o = Math.max(3, Math.ceil((a - r) * 30)),
    l = Math.max(1, Math.ceil((i - e) / 0.6)),
    h = [],
    c = [],
    u = [],
    f = (T, w, E) => (T === n ? T : T * Zm(t, Math.cos(w), Math.sin(w))) * (1 + (E ? Yb(w) : 0));
  for (let T = 0; T <= l; T++) for (let w = 0; w <= o; w++) {
    let E = r + (a - r) * w / o,
      A = f(e + (i - e) * T / l, E, T === l || T === 0 && e > 0),
      D = Math.cos(E) * A,
      N = Math.sin(E) * A;
    if (h.push(D, T === l || T === 0 && e > 0 ? -0.03 : 0, N), c.push(D / e1 + 0.5, -N / e1 + 0.5), T < l && w < o) {
      let z = T * (o + 1) + w,
        G = z + o + 1;
      u.push(z, z + 1, G, G, z + 1, G + 1);
    }
  }
  let d = new ci();
  d.setAttribute("position", new ht(h, 3)), d.setAttribute("uv", new ht(c, 2)), d.setIndex(u), d.computeVertexNormals();
  let _ = [],
    p = [],
    v = [],
    m = [],
    g = T => {
      let w = [0, -0.09, -0.3, -0.55, -1.1],
        E = _.length / 3,
        A = T.length;
      w.forEach((D, N) => T.forEach(([z, G, V, k, H], $) => {
        let K = N ? (qb($ * 7.3 + N * 3.1 + H) - 0.45) * 0.13 + (N > 2 ? 0.22 * (N - 2) : 0) : 0;
        _.push(z + V * K, D - 0.03, G + k * K), p.push($ * 0.05, D * 0.4);
        let Te = [0.95, 0.72, 0.42, 0.3, 0.2][N];
        if (v.push(Te * 0.62, Te * 0.93, Te), N && $ < A - 1) {
          let ze = E + (N - 1) * A + $,
            Ie = ze + A;
          m.push(ze, ze + 1, Ie, Ie, ze + 1, Ie + 1);
        }
      }));
    },
    x = (T, w) => Array.from({
      length: o * 2 + 1
    }, (E, A) => {
      let D = r + (a - r) * A / o / 2,
        N = f(T, D, !0);
      return [Math.cos(D) * N, Math.sin(D) * N, w * Math.cos(D), w * Math.sin(D), A === o * 2 && s ? -A * 7.3 : 0];
    });
  if (g(x(i, 1)), e > 0 && g(x(e, -1)), !s) for (let T of [r, a]) g(Array.from({
    length: 6
  }, (w, E) => {
    let A = f(e + (i - e) * E / 5, T, E === 0 || E === 5);
    return [Math.cos(T) * A, Math.sin(T) * A, 0, 0, 0];
  }));
  let y = new ci();
  y.setAttribute("position", new ht(_, 3)), y.setAttribute("uv", new ht(p, 2)), y.setAttribute("color", new ht(v, 3)), y.setIndex(m), y.computeVertexNormals();
  let M = new Mt(),
    b = new It(d, r1),
    S = new It(y, Xb);
  if (b.receiveShadow = !0, M.add(b, S), s) {
    let T = new It(d, a1);
    T.position.y = -2.2, T.scale.set(1, 1, 1), M.add(T);
  }
  return M;
}
var s1 = t => {
    t.parent?.remove(t), t.traverse(e => e.geometry?.dispose());
  },
  j0,
  hd = [],
  jb,
  Cr = G0[0],
  ol = 7,
  cd = [],
  wn;
function Zb(t) {
  let e = new Ks(1, 5),
    i = e.attributes.position,
    r = new L();
  for (let n = 0; n < i.count; n++) {
    r.fromBufferAttribute(i, n);
    let s = Math.sin(r.x * 4 + t.x * 5) * Math.sin(r.y * 5 + 1) * Math.sin(r.z * 4 + t.z * 3),
      o = Math.round((r.x * 0.7 + r.y + r.z * 0.5) * 3) / 3,
      l = 1 + s * 0.16 + (o - (r.x * 0.7 + r.y + r.z * 0.5)) * 0.22;
    i.setXYZ(n, r.x * l * t.r, Math.max(-0.1, r.y * l * t.r * 1.25 + 0.1), r.z * l * t.r);
  }
  e.computeVertexNormals();
  let a = new It(e, sl);
  return a.position.set(t.x, 0, t.z), a.castShadow = a.receiveShadow = !0, a;
}
function Jb(t, e, i, r) {
  let a = ol,
    n = Cr;
  if (Cr = G0[t], ol = i, j0 && s1(j0), j0 = n1(Cr.shape, Cr.hole, i, 0, Math.PI * 2, Cr.hole, !0), scene.add(j0), r || Gb(), hd.forEach(s => {
    scene.remove(s), s.geometry.dispose();
  }), hd = Db(Cr, e, i).map(Zb), hd.forEach(s => scene.add(s)), r && n === Cr && a > i + 0.01) {
    let s = Math.random(),
      o = s + Math.PI * 2;
    for (; s < o - 0.05;) {
      let l = Math.min(o, s + 0.32 + Math.random() * 0.4);
      o - l < 0.2 && (l = o);
      let h = n1(Cr.shape, i, a, s, l, Cr.hole, !1),
        c = (s + l) / 2;
      world.add(h), cd.push({
        g: h,
        t: -Math.random() * 0.25,
        dx: Math.cos(c),
        dz: Math.sin(c),
        s: 0.5 + Math.random() * 0.7,
        rx: Math.random() - 0.5,
        rz: Math.random() - 0.5,
        px: Math.cos(c) * i,
        pz: Math.sin(c) * i
      }), s = l;
    }
  }
  Wi.R.value = i, Wi.hole.value = Cr.hole, Wi.sq.value = {
    circle: 0,
    square: 1,
    trefoil: 2,
    waist: 3,
    rink: 4,
    claw: 5
  }[Cr.shape], dl || l1(Cr.sky);
}
var o1 = new ai({
    color: "#ff5a36",
    transparent: !0,
    opacity: 0.75,
    depthWrite: !1,
    toneMapped: !1
  }),
  Kb = new ju(Mi),
  ll = {},
  ud = "day",
  dd = Promise.resolve();
function l1(t) {
  if (t === wn) return;
  wn = ud = t;
  let e = ad[t];
  Di.color.set(e.c), Di.intensity = e.i, Di.position.set(...e.sun).normalize().multiplyScalar(36), ld.color.set(e.water), Wi.shelf.value.set(e.shelf), Wi.amb.value.set(e.amb).multiplyScalar(e.lit), a1.color.copy(Wb).multiplyScalar(e.lit), kb(e.lit * 0.8), world.environmentIntensity = e.env;
  let i = r => {
    wn === t && (K0 || (world.background = camCtl.bg || r.t), world.environment = r.e);
  };
  return ll[t] ? i(ll[t]) : (world.background || (world.background = new ie("#8fb4d0")), dd = qm(t).then(r => {
    let a = new vr(r);
    a.needsUpdate = !0, a.mapping = Jl, a.colorSpace = $i, ll[t] = {
      t: a,
      e: Kb.fromEquirectangular(a).texture
    }, i(ll[t]);
  }));
}
var na = (() => {
  let t = 7;
  return () => (t = t * 16807 % 2147483647) / 2147483647;
})();
{
  let t = new Ks(1, 1),
    e = t.attributes.position;
  for (let s = 0; s < e.count; s++) {
    let o = e.getX(s),
      l = e.getY(s),
      h = e.getZ(s),
      c = 1 + 0.22 * Math.sin(o * 5 + 1) * Math.sin(h * 4) + 0.12 * Math.sin(l * 9 + o * 6);
    e.setXYZ(s, o * c, Math.min(l * 0.5, 0.34) * c, h * c);
  }
  t.computeVertexNormals();
  let i = new at({
    color: "#dff0f6",
    normalMap: ts,
    normalScale: new ae(1.2, 1.2),
    roughness: 0.4,
    emissive: "#1b6a7c",
    emissiveIntensity: 0.22
  });
  i.onBeforeCompile = s => {
    s.uniforms.uT = Wi.t, s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
uniform float uT;`).replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`);
  };
  let r = es ? 80 : 130,
    a = new Ys(t, i, r),
    n = new Qi();
  for (let s = 0; s < r; s++) {
    let o = na() * 6.283,
      l = 13.5 + Math.pow(na(), 1.5) * 50,
      h = 0.12 + Math.pow(na(), 3) * 1.1;
    n.position.set(Math.cos(o) * l, -0.44, Math.sin(o) * l), n.scale.set(h, h * (0.6 + na() * 0.6), h * (0.6 + na() * 0.7)), n.rotation.y = na() * 6, n.updateMatrix(), a.setMatrixAt(s, n.matrix);
  }
  a.frustumCulled = !1, world.add(a);
}
{
  let t = new at({
      vertexColors: !0,
      normalMap: ts,
      normalScale: new ae(1.5, 1.5),
      roughness: 0.5
    }),
    e = new ie("#1f8ea0"),
    i = new ie("#9fd3e6"),
    r = new ie("#f3f8fb"),
    a = new ie();
  for (let n = 0; n < 6; n++) {
    let s = new Ks(1, es ? 13 : 20);
    s.deleteAttribute("uv"), s.deleteAttribute("normal"), s = Lb(s, 1e-4);
    let o = s.attributes.position,
      l = [],
      h = n * 3.7,
      c = new L(),
      u = new ei(new Float32Array(o.count * 2), 2);
    s.setAttribute("uv", u);
    for (let v = 0; v < o.count; v++) {
      c.fromBufferAttribute(o, v);
      let m = 0,
        g = 1,
        x = 1.7;
      for (let T = 0; T < 5; T++) m += g * (1 - Math.abs(Math.sin(c.x * x + h + T) * Math.cos(c.z * x * 1.1 + h * 2 - T) + 0.5 * Math.sin(c.y * x * 1.4 + T + h))), g *= 0.5, x *= 2.03;
      let y = 0.62 + 0.34 * m,
        M = 0.75 + 0.75 * Math.max(0, Math.sin(c.x * 1.9 + h) * 0.6 + 0.5),
        b = c.y > 0 ? c.y * y * M : c.y * 0.03;
      o.setXYZ(v, c.x * y, b, c.z * y);
      let S = Math.round(b * 9 + Math.sin(c.x * 3) * 0.7) % 2 ? 0.06 : 0;
      a.copy(e).lerp(i, Qc.smoothstep(b, -0.02, 0.05)).lerp(r, Qc.smoothstep(b, 0.05, 0.3) - S), l.push(a.r, a.g, a.b), u.setXY(v, c.x * y * 1.2 + c.z, b * 1.2);
    }
    s.setAttribute("color", new ht(l, 3)), s.computeVertexNormals();
    let f = n / 6 * 6.283 + na() * 0.7,
      d = 62 + na() * 55,
      _ = 5 + na() * 7,
      p = new It(s, t);
    p.position.set(Math.cos(f) * d, -0.7, Math.sin(f) * d), p.scale.set(_, _ * (0.7 + na() * 0.5), _), p.rotation.y = na() * 6, world.add(p);
  }
}
var $b = (() => {
    let t = document.createElement("canvas");
    t.width = t.height = 64;
    let e = t.getContext("2d"),
      i = e.createRadialGradient(32, 32, 2, 32, 32, 31);
    return i.addColorStop(0, "rgba(2,16,26,.75)"), i.addColorStop(0.45, "rgba(2,16,26,.36)"), i.addColorStop(1, "rgba(2,16,26,0)"), e.fillStyle = i, e.fillRect(0, 0, 64, 64), new js(t);
  })(),
  Qb = new ai({
    map: $b,
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1
  }),
  QE = new ia(1.25, 1.25).rotateX(-Math.PI / 2),
  ew = [],
  tw = [],
  Fi = null,
  is = 0,
  h1 = (() => {
    let t = document.createElement("canvas");
    t.width = t.height = 128;
    let e = t.getContext("2d");
    e.font = "900 104px Archivo, Arial Black, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = 16, e.lineJoin = "round", e.strokeStyle = "rgba(20,40,90,.85)", e.strokeText("?", 64, 70), e.fillStyle = "#fff", e.fillText("?", 64, 70);
    let i = new js(t);
    return i.colorSpace = $i, i;
  })(),
  Z0 = document.createElement("canvas");
Z0.width = Z0.height = 256;
var J0 = new js(Z0);
J0.colorSpace = $i, J0.anisotropy = 4;
function c1() {
  let t = Z0.getContext("2d"),
    e = 5,
    i = () => (e = e * 16807 % 2147483647) / 2147483647;
  for (let a = 0; a < 4; a++) {
    t.fillStyle = ["#b98a58", "#c4976a", "#ae7f50", "#bd9060"][a], t.fillRect(0, a * 64, 256, 64);
    for (let n = 0; n < 26; n++) {
      t.strokeStyle = `rgba(70,42,20,${0.06 + i() * 0.16})`, t.lineWidth = 0.8 + i() * 1.6;
      let s = a * 64 + i() * 64;
      t.beginPath(), t.moveTo(0, s), t.bezierCurveTo(80, s + i() * 8 - 4, 170, s + i() * 8 - 4, 256, s), t.stroke();
    }
    t.fillStyle = "rgba(40,22,10,.6)", t.fillRect(0, a * 64 - 2, 256, 4);
  }
  let r = 34;
  t.fillStyle = "#d8321e", t.fillRect(0, 0, 256, r), t.fillRect(0, 256 - r, 256, r), t.fillRect(0, 0, r, 256), t.fillRect(256 - r, 0, r, 256), t.strokeStyle = "rgba(80,10,4,.55)", t.lineWidth = 3, t.strokeRect(r, r, 256 - 2 * r, 256 - 2 * r), t.strokeRect(1.5, 1.5, 253, 253);
  for (let a = 0; a < 70; a++) {
    t.fillStyle = `rgba(196,150,104,${0.25 + i() * 0.5})`;
    let n = i() * 4 | 0,
      s = i() * 256,
      o = i() * r,
      l = 2 + i() * 9;
    t.fillRect(n < 2 ? s : n === 2 ? o : 256 - o, n === 0 ? o : n === 1 ? 256 - o : s, n < 2 ? l : 1.6, n < 2 ? 1.6 : l);
  }
  for (let a of [17, 239]) for (let n of [17, 239]) t.fillStyle = "#5a1a10", t.beginPath(), t.arc(a, n, 6.5, 0, 7), t.fill(), t.fillStyle = "#d9d2c4", t.beginPath(), t.arc(a - 1, n - 1, 4.6, 0, 7), t.fill();
  t.font = "400 176px Bagel, Archivo, sans-serif", t.textAlign = "center", t.textBaseline = "alphabetic", t.lineJoin = "round", t.lineWidth = 22, t.strokeStyle = "#0b2b3c", t.strokeText("?", 128, 190), t.fillStyle = "#fffdf6", t.fillText("?", 128, 190), J0.needsUpdate = !0;
}
var iw = new Su({
  map: h1,
  transparent: !0,
  depthWrite: !1,
  toneMapped: !1
});
c1(), document.fonts?.load?.("400 176px Bagel", "?").then(c1, () => {});
var rw = new at({
    map: J0,
    roughness: 0.72
  }),
  u1 = new at({
    color: "#f4f9fc",
    roughness: 0.85,
    normalMap: ts,
    normalScale: new ae(0.5, 0.5)
  }),
  wa = (t, e, i, r, a, n, s) => {
    let o = new xe(t, 14, 10),
      l = o.attributes.position;
    for (let h = 0; h < l.count; h++) {
      let c = 1 + 0.1 * Math.sin(l.getX(h) / t * 5 + a * 9) * Math.sin(l.getZ(h) / t * 4 + s * 7);
      l.setXYZ(h, l.getX(h) * e * c, l.getY(h) * i * c, l.getZ(h) * r * c);
    }
    return o.computeVertexNormals(), o.translate(a, n, s), o;
  },
  eT = new Ei(0.78, 0.78, 0.78, 3, 0.045),
  Ya = 0.39,
  tT = Si([wa(0.12, 1.5, 0.24, 0.7, -0.27, Ya, -0.31), wa(0.1, 1.7, 0.2, 0.55, 0.02, Ya, -0.34), wa(0.13, 1.1, 0.3, 0.9, 0.3, Ya, -0.29), wa(0.09, 0.6, 0.26, 1.5, 0.345, Ya, -0.04), wa(0.08, 0.6, 0.22, 1.3, -0.35, Ya, -0.06), wa(0.075, 1.4, 0.24, 0.7, -0.26, Ya, 0.335), wa(0.055, 0.5, 1.5, 0.4, 0.385, Ya - 0.06, -0.2), wa(0.05, 0.5, 1.4, 0.4, -0.18, Ya - 0.05, -0.385), wa(0.045, 0.9, 1.5, 0.4, -0.29, Ya - 0.05, 0.385)]),
  iT = Si(Array.from({
    length: 11
  }, (t, e) => {
    let i = e / 11 * 6.283,
      r = 0.5 + 0.05 * Math.sin(e * 2.4);
    return wa(0.2 + 0.05 * Math.sin(e * 4.1), 1.15, 0.42, 1.15, Math.cos(i) * r, -0.02, Math.sin(i) * r);
  })),
  aw = ["#ff5fa2", "#ffb03a", "#fff06a", "#5fe08c", "#49c2ff", "#a98bff"].map(t => new ie(t)),
  d1 = [],
  nw = ["#d8321e", "#c4976a", "#f4f9fc", "#ffc51f", "#b98a58", "#f4f9fc"].map(t => new ie(t));
function f1(t, e, i, r, a, n = aw) {
  for (; r--;) puff(t, e, i, ao() * a * 1.6, 1.2 + Math.random() * a, ao() * a * 1.6, 0.13, 0.75, n[r % 6]);
}
var sw = (() => {
    let t = document.createElement("canvas");
    t.width = t.height = 256;
    let e = t.getContext("2d");
    e.translate(128, 128), e.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      e.rotate(2.0944);
      for (let r = 0; r < 40; r++) {
        let a = r / 40,
          n = a * 3.6,
          s = 18 + a * 98,
          o = (r + 1.2) / 40 * 3.6,
          l = 18 + (r + 1.2) / 40 * 98;
        e.strokeStyle = `rgba(255,255,255,${Math.sin(a * Math.PI) ** 0.7})`, e.lineWidth = 5 + 15 * Math.sin(a * Math.PI), e.beginPath(), e.moveTo(Math.cos(n) * s, Math.sin(n) * s), e.lineTo(Math.cos(o) * l, Math.sin(o) * l), e.stroke();
      }
    }
    return new js(t);
  })(),
  ow = new ai({
    map: sw,
    color: "#b78bff",
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1
  }),
  rT = new ia(2.7, 2.7).rotateX(-Math.PI / 2),
  p1 = [],
  aT = new Ou(0.8, 1, 72).rotateX(-Math.PI / 2),
  fd = [],
  m1 = (() => {
    let t = new ge(0.95, 0.74, 0.42, 11, 2),
      e = t.attributes.position;
    for (let i = 0; i < e.count; i++) {
      let r = e.getX(i),
        a = e.getZ(i),
        n = Math.atan2(a, r),
        s = 1 + 0.09 * Math.sin(n * 3 + 1) + 0.06 * Math.sin(n * 7);
      e.setX(i, r * s), e.setZ(i, a * s), e.getY(i) > 0.1 && e.setY(i, 0.21 + 0.02 * Math.sin(n * 4));
    }
    return t.computeVertexNormals(), t;
  })();
function lw() {
  let t = new Mt(),
    e = new It(m1, sl),
    i = new It(m1, u1);
  return i.scale.set(0.93, 0.3, 0.93), i.position.y = 0.16, e.castShadow = !0, i.receiveShadow = !0, t.add(e, i), world.add(t), t;
}
var g1 = t => world.remove(t),
  pd = {};
function md(t) {
  if (pd[t]) return pd[t];
  let e = 640,
    i = document.createElement("canvas");
  i.width = i.height = e;
  let r = i.getContext("2d"),
    a = d => {
      let _ = Math.sin(d * 127.1 + t * 311.7) * 43758.5453;
      return _ - Math.floor(_);
    },
    n = 23,
    s = e / 5.2;
  r.translate(e / 2, e / 2), r.lineJoin = "round";
  let o = Array.from({
      length: n
    }, (d, _) => [(_ + (a(_) - 0.5) * 0.62) / n * 6.2832, 1 + (_ % 2 ? 0.13 : -0.07) + (a(_ + 40) - 0.5) * 0.2]),
    l = (d, _ = 0) => {
      r.beginPath(), o.forEach(([p, v]) => r.lineTo(Math.cos(p) * v * d * s, Math.sin(p) * v * d * s + _)), r.closePath();
    },
    h = r.createRadialGradient(0, 0, s * 0.9, 0, 0, s * 2.4);
  h.addColorStop(0, "rgba(240,250,255,.85)"), h.addColorStop(0.35, "rgba(225,243,250,.32)"), h.addColorStop(1, "rgba(225,243,250,0)"), r.fillStyle = h, r.beginPath(), r.arc(0, 0, s * 2.45, 0, 7), r.fill();
  for (let d = 0; d < 17; d++) {
    let _ = (d + a(d + 9) * 0.8) / 17 * 6.2832,
      p = 1,
      v = 5 + a(d + 3) * 5,
      m = 1.45 + a(d + 70) * 1.05;
    r.strokeStyle = "rgba(248,253,255,.95)";
    let g = Math.cos(_) * s,
      x = Math.sin(_) * s;
    for (; p < m;) {
      let y = p + 0.16 + a(d * 9 + p * 31) * 0.16;
      _ += (a(d * 5 + p * 77) - 0.5) * 0.3;
      let M = Math.cos(_) * y * s,
        b = Math.sin(_) * y * s;
      if (r.lineWidth = Math.max(1, v * (1 - (p - 1) / (m - 0.95))), r.beginPath(), r.moveTo(g, x), r.lineTo(M, b), r.stroke(), a(d * 3 + p * 13) < 0.4) {
        let S = _ + (a(d + p * 9) - 0.5) * 2.2;
        r.lineWidth *= 0.55, r.beginPath(), r.moveTo(M, b), r.lineTo(M + Math.cos(S) * s * 0.22, b + Math.sin(S) * s * 0.22), r.stroke();
      }
      g = M, x = b, p = y;
    }
  }
  l(1.1), r.fillStyle = "#f5fbfe", r.fill(), l(1.02), r.fillStyle = "#cfeaf4", r.fill(), r.save(), l(0.98), r.clip();
  let c = r.createLinearGradient(0, -s * 1.15, 0, s * 0.1);
  c.addColorStop(0, "#b9ecf5"), c.addColorStop(0.45, "#4db9cd"), c.addColorStop(1, "#127a92"), r.fillStyle = c, r.fillRect(-e, -e, e * 2, e * 2), r.strokeStyle = "rgba(255,255,255,.35)", r.lineWidth = 3;
  for (let d = 0; d < 26; d++) {
    let _ = Math.PI + (d + a(d)) / 26 * Math.PI,
      p = s * 1.1;
    r.beginPath(), r.moveTo(Math.cos(_) * p, Math.sin(_) * p), r.lineTo(Math.cos(_) * p * 0.96, Math.sin(_) * p + s * 0.34), r.stroke();
  }
  l(0.95, s * 0.24);
  let u = r.createRadialGradient(0, s * 0.35, 0, 0, s * 0.24, s * 1.05);
  u.addColorStop(0, "#01161f"), u.addColorStop(0.7, "#042a38"), u.addColorStop(1, "#0b4a5c"), r.fillStyle = u, r.fill(), r.lineWidth = 7, r.strokeStyle = "rgba(214,243,250,.75)", r.stroke(), r.lineWidth = 2;
  for (let d = 0; d < 9; d++) r.strokeStyle = `rgba(150,215,230,${0.12 + 0.2 * a(d + 5)})`, r.beginPath(), r.ellipse((a(d) - 0.5) * s, s * (0.05 + a(d + 20) * 0.7), s * (0.1 + a(d + 2) * 0.22), s * 0.03, 0, 0, 7), r.stroke();
  r.restore();
  let f = new js(i);
  return f.colorSpace = $i, f.anisotropy = 8, pd[t] = new ai({
    map: f,
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -3
  });
}
var v1 = [0, 1, 2].map(t => {
  let e = new Wa(),
    i = 5;
  for (let r = 0; r < i; r++) {
    let a = r / i * 6.2832 + t,
      n = 0.5 * (0.7 + 0.5 * Math.abs(Math.sin(r * 3.7 + t * 2.1)));
    e[r ? "lineTo" : "moveTo"](Math.cos(a) * n, Math.sin(a) * n * 0.75);
  }
  return new Js(e, {
    depth: 0.15,
    bevelEnabled: !0,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 1
  }).rotateX(-Math.PI / 2);
});
function hw(t, e = 1, i = 13) {
  let r = new Mt(),
    a = new It(new ia(5.2 * t, 5.2 * t).rotateX(-Math.PI / 2), md(e));
  a.position.y = 0.014, a.renderOrder = 1, r.add(a), r.slabs = [], r.bits = [];
  for (let n = 0; n < i; n++) {
    let s = (n + Math.random() * 0.7) / i * 6.2832,
      o = 0.55 + Math.random() * 0.75,
      l = new It(v1[n % 3], sl);
    l.castShadow = !0, Object.assign(l, {
      a: s,
      big: o,
      r: t * (1.1 + Math.random() * 0.2),
      lean: 0.25 + Math.random() * 0.55,
      late: Math.random() * 0.12
    }), l.rotation.order = "YXZ", l.rotation.y = Math.PI / 2 - s, r.add(l), r.slabs.push(l);
  }
  for (let n = 0; n < 6; n++) {
    let s = new It(v1[n % 3], sl);
    Object.assign(s, {
      a: n * 1.9,
      r: t * (0.35 + Math.random() * 0.4),
      k: (0.3 + Math.random() * 0.35) * t
    }), s.scale.setScalar(s.k), r.add(s), r.bits.push(s);
  }
  return r.set = (n, s, o) => {
    r.visible = n > 0.01, a.rotation.y = Math.PI / 2 - camCtl.az, a.scale.setScalar(Math.max(0.01, n < 1 ? n * (1.4 - 0.4 * n) : 1)), r.slabs.forEach(l => {
      let h = Math.min(1, Math.max(0, (s - l.late) / 0.34)),
        c = Math.sin(h * Math.PI) * 0.7 * l.big,
        u = l.big * t * 0.74 * Math.min(1, h * 3) * n;
      l.visible = u > 0.02, l.scale.set(u, u, u), l.position.set(Math.cos(l.a) * l.r * (0.8 + 0.2 * h) * (0.5 + 0.5 * n), 0.02 + c, Math.sin(l.a) * l.r * (0.8 + 0.2 * h) * (0.5 + 0.5 * n)), l.rotation.x = -l.lean * (1 + (1 - h) * 2.4) * n;
    }), r.bits.forEach((l, h) => {
      let c = l.a + o * 0.12 * (h % 2 ? 1 : -1),
        u = Math.max(0.01, l.k * Math.min(1, Math.max(0, (s - 0.9) * 2)) * n);
      l.scale.setScalar(u), l.position.set(Math.cos(c) * l.r * n, -0.05 * t + 0.03 * Math.sin(o * 2.1 + h * 2), Math.sin(c) * l.r * n), l.rotation.set(0.12 * Math.sin(o * 1.7 + h), c * 2, 0.12 * Math.cos(o * 1.4 + h));
    });
  }, r.set(0, 0, 0), r;
}
function cw() {
  let t = new Mt(),
    e = new at({
      color: "#8d99a6",
      roughness: 0.35,
      normalMap: ts,
      normalScale: new ae(0.25, 0.25)
    }),
    i = new at({
      color: "#0b0a0c",
      roughness: 0.12
    }),
    r = new at({
      color: "#e9edf0",
      roughness: 0.5
    }),
    a = new ai({
      color: "#fff"
    }),
    n = (c, u, f, d, _, p = 1, v = 1, m = 1, g = o) => {
      let x = new It(c, u);
      return x.position.set(f, d, _), x.scale.set(p, v, m), x.castShadow = !0, g.add(x), x;
    },
    s = new xe(1, 28, 22),
    o = new Mt();
  n(s, e, 0, -0.35, 0, 0.55, 0.95, 0.52), n(s, e, 0, 0.62, 0.06, 0.43, 0.38, 0.42), n(s, r, -0.13, 0.52, 0.4, 0.17, 0.13, 0.14), n(s, r, 0.13, 0.52, 0.4, 0.17, 0.13, 0.14), n(s, i, 0, 0.62, 0.49, 0.075, 0.055, 0.05);
  for (let c of [-1, 1]) {
    n(s, i, c * 0.2, 0.72, 0.36, 0.085, 0.1, 0.06), n(s, a, c * 0.2 - 0.025, 0.76, 0.41, 0.026, 0.03, 0.02);
    for (let f = 0; f < 3; f++) {
      let d = n(new ge(0.006, 0.003, 0.34, 5), r, c * 0.32, 0.5 + f * 0.035, 0.43);
      d.rotation.z = Math.PI / 2 + c * (0.18 - f * 0.16);
    }
    let u = n(s, e, c * 0.55, 0.02, 0.12, 0.1, 0.3, 0.18);
    u.rotation.z = c * 0.9;
  }
  let l = hw(0.76, 2, 9),
    h = new It(new Ou(jm.sealR - 0.07, jm.sealR, 60).rotateX(-Math.PI / 2), new ai({
      color: "#ffd23f",
      transparent: !0,
      opacity: 0.8,
      depthWrite: !1,
      toneMapped: !1
    }));
  return h.position.y = 0.013, h.renderOrder = 2, t.add(o, l, h), t.body = o, t.hole = l, t.warn = h, t.visible = !1, scene.add(t), t;
}
var _1 = 0,
  x1 = {
    value: new L(0, 0, 0)
  },
  gd = new ie(),
  hl = 0,
  K0 = !1;
function weather(t, e) {
  _1 = t, x1.value.set(e ? e[0] * 3.2 : t === 2 ? 5 : 0, e ? e[1] * 3.2 : t === 2 ? 2 : 0, t === 2 ? 1 : e ? 0.35 : 0), Q0.geometry.setDrawRange(0, t === 2 ? yd : t === 1 ? 420 : 240);
}
var nT = [new zu([[0, 0.42], [0.2, 0.43], [0.34, 0.4], [0.43, 0.34], [0.47, 0.25], [0.46, 0.16], [0.5, 0.08], [0.5, 0]].reverse().map(([t, e]) => new ae(t, e)), 40), new Ke(0.445, 0.045, 10, 40).rotateX(Math.PI / 2).translate(0, 0.24, 0), new ge(0.17, 0.19, 0.05, 28).translate(0, 0.435, 0)],
  uw = [new at({
    color: "#d8203c",
    roughness: 0.42
  }), new at({
    color: "#f3f3ef",
    roughness: 0.5
  }), new at({
    color: "#f3f3ef",
    roughness: 0.5
  })];
function dw(t, e) {
  for (let i = fd.length; i--;) {
    let r = fd[i];
    r.t += e;
    let a = r.t / 0.5;
    if (a >= 1) {
      scene.remove(r), r.material.dispose(), fd.splice(i, 1);
      continue;
    }
    a <= 0 || (r.scale.setScalar(r.R * (1 - Math.pow(1 - a, 3))), r.material.opacity = 0.95 * (1 - a * a));
  }
  if (p1 = p1.filter(i => (i.t += e, i.t > i.life ? (scene.remove(i), !1) : (i.rotation.y += e * 9, i.scale.setScalar(Math.max(0.01, Math.min(1, i.t * 6) * Math.min(1, (i.life - i.t) * 5))), !0))), d1 = d1.filter(i => {
    i.t += e;
    let r = i.t / 0.5;
    if (r >= 1) return scene.remove(i), f1(i.position.x, 1.7, i.position.z, 34, 3.4, nw), !1;
    let a = r < 0.55 ? 1 + 0.5 * Math.sin(r / 0.55 * 1.571) : 1.5 * (1 - Math.pow((r - 0.55) / 0.45, 2));
    return i.scale.setScalar(Math.max(0.01, a)), i.box.position.y = (0.39 + 1.4 * Math.sin(Math.min(1, r * 1.3) * 1.571)) / Math.max(0.6, a), i.box.rotation.y += e * (10 + 26 * r), i.box.rotation.x += e * 7, !0;
  }), ew.forEach((i, r) => {
    let a = t - i.born;
    i.visible = a > 0;
    let n = Math.min(1, a / 0.42),
      s = 6 * (1 - n * n),
      o = Math.max(0, a - 0.42),
      l = (t * 0.55 + r * 0.37 + i.tilt) % 1,
      h = o > 1 && l < 0.16 ? Math.sin(l / 0.16 * Math.PI) : 0,
      c = o < 0.5 ? -0.24 * Math.exp(-o * 9) * Math.cos(o * 26) * (n < 1 ? 0 : 1) : l > 0.16 && l < 0.3 ? -0.07 * Math.sin((l - 0.16) / 0.14 * Math.PI) : 0;
    if (n === 1 && !i.hit) {
      i.hit = !0;
      for (let u = 0; u < 14; u++) {
        let f = Math.random() * 6.283;
        puff(i.position.x + Math.cos(f) * 0.45, 0.08, i.position.z + Math.sin(f) * 0.45, Math.cos(f) * 2.4, 0.8 + Math.random() * 1.4, Math.sin(f) * 2.4, 0.15, 0.5);
      }
    }
    i.box.position.y = 0.39 * (1 + c) + s + h * 0.17, i.box.scale.set(1 - c * 0.5, 1 + c, 1 - c * 0.5), i.box.rotation.set(0, Math.PI / 2 - camCtl.az + i.tilt + h * 0.12 * Math.sin(t * 40), h * 0.1 * Math.sin(t * 34)), i.base.scale.setScalar(n < 1 ? 0.01 : Math.min(1, 0.35 + o * 5));
  }), Fi?.visible && Fi.hole.set(is > 0 ? Math.min(1, is * 1.6) : Math.min(1, 0.2 + (Fi.t = (Fi.t || 0) + e) * 3), Fi.t || 1, t), Fi?.visible) {
    if (is > 0) {
      is -= e;
      let i = Math.min(1, (2.6 - is) * 5) * Math.min(1, Math.max(0, is) * 2.2);
      Fi.body.position.y = -1.5 + 1.75 * i, Fi.body.rotation.y = Math.sin(t * 5) * 0.5, is <= 0 && (Fi.visible = !1);
    } else Fi.body.position.y = Fi.soon ? -0.78 + 0.07 * Math.sin(t * 9) : -1.12 + 0.05 * Math.sin(t * 3), Fi.warn.material.opacity = Fi.soon ? 0.55 + 0.4 * Math.sin(t * 11) : 0.3;
    Fi.body.rotation.y ||= 0;
  }
  if (hl += ((_1 === 2 ? 1 : 0) - hl) * Math.min(1, e * 1.2), hl > 0.02) {
    let i = camera.position.length(),
      r = wn === "night";
    gd.set(Xa ? {
      day: "#cfeaf6",
      dusk: "#eccbb8",
      night: "#24486e"
    }[wn] || "#cfeaf6" : r ? "#31506b" : wn === "dusk" ? "#cdbcc8" : "#dfeaf1"), K0 = !0, world.fog.color.copy(gd), world.fog.near = i - ol * 0.15 + (1 - hl) * 60, world.fog.far = i + ol * 0.72 + (1 - hl) * 160, world.background = gd;
  } else K0 && (K0 = !1, world.fog.near = 1e5, world.fog.far = 2e5, world.background = ll[wn]?.t || world.background);
  tw.forEach(i => {
    i.pop = Math.max(0, i.pop - e * 2.2);
    let r = 1 + 0.28 * Math.sin(i.pop * 14) * i.pop;
    i.scale.set(r, 2 - r, r);
  });
}
var to = 1200,
  io = new Float32Array(to * 3).fill(-99),
  $0 = new Float32Array(to * 2),
  _d = [],
  y1 = 0;
for (let t = 0; t < to; t++) _d.push([0, 0, 0, 0, 1]);
var rs = new ci();
rs.setAttribute("position", new ei(io, 3)), rs.setAttribute("k", new ei($0, 2));
var M1 = new Float32Array(to * 3).fill(1);
rs.setAttribute("c", new ei(M1, 3));
var ro = {
    value: 600
  },
  xd = new Up(rs, new ya({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      s: ro
    },
    vertexShader: "attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",
    fragmentShader: "varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"
  }));
xd.frustumCulled = !1, xd.renderOrder = 5, world.add(xd);
var fw = new ie(0.93, 0.97, 1);
function puff(t, e, i, r, a, n, s, o, l = camCtl.dust || fw, h = 7) {
  let c = y1 = (y1 + 1) % to;
  io.set([t, e, i], c * 3), _d[c] = [r, a, n, o, o, h], l.toArray(M1, c * 3), $0[c * 2] = s, $0[c * 2 + 1] = 0.8;
}
var ao = () => Math.random() - 0.5,
  pw = -99,
  yd = 1100,
  b1 = new Float32Array(yd * 3);
for (let t = 0; t < yd; t++) b1.set([ao() * 34, Math.random() * 14, ao() * 34], t * 3);
var Md = new ci();
Md.setAttribute("position", new ei(b1, 3));
var Q0 = new Up(Md, new ya({
  transparent: !0,
  depthWrite: !1,
  uniforms: {
    t: Wi.t,
    s: ro,
    w: x1
  },
  vertexShader: "uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",
  fragmentShader: "varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"
}));
Q0.frustumCulled = !1, Md.setDrawRange(0, 240), Q0.renderOrder = 6, world.add(Q0);
var ja = {
    t: 0,
    b: 0,
    r: 0
  },
  w1 = new L(),
  S1 = new L(),
  camCtl = {
    track: null,
    intro: 1,
    dip: 0,
    dv: 0,
    mode: "home",
    az: Math.PI / 2,
    shake: 0,
    focus: null
  },
  Tt = {
    p: 0.16,
    d: 13,
    az: 1.2,
    fov: 50,
    ty: 1,
    tx: 0,
    tz: 0
  },
  Ir = 0,
  fr = 0,
  cl = 1,
  eh = {
    fps: 60,
    scale: 1
  },
  mw = devicePixelRatio || 1,
  bd = [{
    pr: 2,
    sh: 2048,
    mir: 1,
    ev: 1
  }, {
    pr: 1.75,
    sh: 1024,
    mir: 1,
    ev: 1
  }, {
    pr: 1.5,
    sh: 1024,
    mir: 1,
    ev: 1
  }, {
    pr: 1.25,
    sh: 1024,
    mir: 1,
    ev: 2
  }, {
    pr: 1,
    sh: 512,
    mir: 0,
    ev: 2
  }],
  ul = bd.length - 1,
  sa = 1,
  wd = "auto",
  as = 0.016,
  ns = 0,
  th = 0,
  ih = 0,
  E1 = 0,
  rh = !1,
  gw = 0;
function ah(t) {
  sa = Math.max(0, Math.min(ul, t));
  let e = bd[sa];
  cl = Math.min(mw, e.pr), qa.mirror = !!e.mir, Di.shadow.mapSize.x !== e.sh && (Di.shadow.mapSize.set(e.sh, e.sh), Di.shadow.map?.dispose(), Di.shadow.map = null), eh.level = sa, qa.ink = sa < 3, Eb(qa.ink);
}
function vw(t, e) {
  wd = t, rh = !1, E1 = ih = ns = 0, as = 0.016, th = 1, ah(t === "sharp" ? 0 : t === "smooth" ? ul - 1 : e !== void 0 ? Math.max(es ? 1 : 0, e - 1) : es ? 1 : 0);
}
async function _w() {
  if (wd !== "auto") return;
  let t = Mi.getContext(),
    e = new Uint8Array(4),
    i = () => {
      let r = performance.now();
      return render(r / 1e3, 0), t.readPixels(0, 0, 1, 1, t.RGBA, t.UNSIGNED_BYTE, e), performance.now() - r;
    };
  for (;;) {
    i();
    let r = [i(), i(), i(), i()].sort((n, s) => n - s),
      a = r[1];
    if (eh.ms = a, a < 10.5 || sa === ul) break;
    ah(a > 60 ? ul : sa + (a > 19 ? 2 : 1)), await new Promise(n => setTimeout(n, 8));
  }
  eh.onLevel?.(sa), as = 0.016, ns = 0, th = 0;
}
function xw(t) {
  if (!(wd !== "auto" || t > 0.24 || rh || !t) && (as += (t - as) * 0.08, !((th += t) < 0.8) && (ns = as > 0.0188 ? ns + t : Math.max(0, ns - t * 2), !(ns < 0.6)))) {
    if (ns = 0, th = -0.4, ih && as > ih * 0.93 && ++E1 > 1) {
      ah(es ? 1 : 0), rh = !0;
      return;
    }
    ih = as, sa < ul ? (ah(sa + 1), eh.onLevel?.(sa)) : rh = !0;
  }
}
function T1() {
  let t = innerWidth,
    e = innerHeight;
  t === Ir && e === fr && Mi.getPixelRatio() === cl || (Ir = t, fr = e, Mi.setPixelRatio(cl), Mi.setSize(t, e, !1), Vm.value.set(t, e), camera.aspect = t / e);
}
var no = new Rr(60, 1, 0.3, 260);
function yw(t) {
  let [e, i, r, a] = t.r,
    n = fr - i - a;
  no.position.set(...t.p), no.lookAt(...t.l), no.aspect = r / a, no.updateProjectionMatrix();
  let s = ro.value;
  ro.value = a * cl / (2 * Math.tan(no.fov * Math.PI / 360)), Mi.setScissorTest(!0), Mi.setScissor(e, n, r, a), Mi.setViewport(e, n, r, a), Mi.info.render.frame++, Mi.render(world, no), Mi.setScissorTest(!1), Mi.setViewport(0, 0, Ir, fr), ro.value = s;
}
function render(t, e) {
  T1(), Wi.t.value = t;
  let i = Ir / fr,
    r = camCtl.mode === "lobby",
    a = camCtl.mode === "home" || r,
    n = i > 1 && innerHeight < 560,
    s = a && !n ? Math.max(0, 780 - innerHeight) / 116 : 0,
    o = camCtl.mode === "replay" || camCtl.mode === "dress",
    l = camCtl.mode === "replay" ? {
      p: 0.34,
      fov: i < 1 ? 58 : 40
    } : camCtl.mode === "dress" ? {
      p: 0.16,
      fov: i < 1 ? 50 : 36
    } : camCtl.mode === "cards" ? {
      p: i < 1 ? 0.92 : 0.8,
      fov: i < 1 ? 46 : 38
    } : a ? {
      p: r ? 0.47 : 0.315,
      fov: i < 1 ? 56 : 42
    } : camCtl.mode === "aim" ? {
      p: 0.92,
      fov: i < 1 ? 50 : 38
    } : {
      p: i < 1 ? 0.5 : 0.42,
      fov: i < 1 ? 58 : 42
    };
  camCtl.intro = Math.min(1, camCtl.intro + e / 2);
  let h = 1 - Math.exp(-e * (camCtl.mode === "replay" ? 7 : 2.6 * Math.min(1, 0.3 + camCtl.intro * 1.6)));
  Tt.p += (l.p - Tt.p) * h, Tt.fov += (l.fov - Tt.fov) * h;
  for (let _ in ja) ja[_] += ((camCtl.pad ? camCtl.pad[_] : 0) - ja[_]) * Math.min(1, e * 5);
  let c = Math.tan(Tt.fov * Math.PI / 360),
    u = Math.max(ol, 4.2) * (Cr.shape === "square" ? 1.08 : 1.06) + 0.5,
    f = camCtl.mode === "cards" ? Math.max(4.05 / (c * i), 4.6 / c) * 1.02 : camCtl.mode === "replay" ? i < 1 ? 8.5 : 7 : camCtl.mode === "dress" ? 4.6 : a ? r ? Math.max(8.6 / (2 * c * i) + 1.5, i < 1 ? 12 : 14) : Math.max(7 / (2 * c * i), i < 1 ? 11 : 13.5) + Math.min(2, s) * 2 : Math.max(u * Ir / (Ir - ja.r) / (c * i), u * Math.sin(Tt.p) * (camCtl.pad ? 1.2 * fr / Math.max(120, fr - ja.t - ja.b) : 1.42) / c) + u * 0.1;
  Tt.d += (f - Tt.d) * h;
  let d = a ? Math.PI / 2 + Math.sin(t * 0.23) * (r ? 0.05 : 0.11) : camCtl.az;
  {
    let _ = ((d - Tt.az + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    Tt.az += _ * h;
  }
  Tt.ty += ((camCtl.mode === "dress" ? i < 1 ? 0.75 - (camCtl.dressUp || 0.5) * 2.35 : 0.6 : o ? 0.4 : a ? r ? i < 1 ? -1.15 - (camCtl.lift || 0) * 0.0062 - Math.max(0, 780 - innerHeight) * 0.0062 : -0.2 : (i < 1 ? -0.75 : 0) - Math.min(2, s) * 0.5 : 0) - Tt.ty) * h, Tt.tx += ((o && camCtl.focus ? camCtl.focus[0] : r && camCtl.follow ? camCtl.follow[0] : 0) - Tt.tx) * h, Tt.tz += ((o && camCtl.focus ? camCtl.focus[1] : r && camCtl.follow ? camCtl.follow[1] : 0) - Tt.tz) * h, camCtl.shake *= Math.exp(-e * 7), camCtl.punch = Math.max(0, (camCtl.punch || 0) * Math.exp(-e * 9) - e * 0.01), camera.fov = Tt.fov * (1 - camCtl.punch), camCtl.mode === "race" ? camera.view?.enabled && camera.clearViewOffset() : a && n ? camera.setViewOffset(Ir, fr, Ir * 0.2, 0, Ir, fr) : camCtl.mode === "cards" ? camera.setViewOffset(Ir, fr, 0, fr * (i < 1 ? 0.075 : 0.1), Ir, fr) : camCtl.pad ? camera.setViewOffset(Ir, fr, ja.r / 2, (ja.b - ja.t) / 2, Ir, fr) : camera.view?.enabled && camera.clearViewOffset(), camera.position.set(Tt.tx + Math.cos(Tt.az) * Math.cos(Tt.p) * Tt.d + ao() * camCtl.shake, Math.sin(Tt.p) * Tt.d + ao() * camCtl.shake, Tt.tz + Math.sin(Tt.az) * Math.cos(Tt.p) * Tt.d);
  {
    let _ = camCtl.track;
    _ ? (camera.position.lerp(w1.set(..._.p), _.w), S1.set(Tt.tx, Tt.ty, Tt.tz).lerp(w1.set(..._.l), _.w), camera.lookAt(S1), camera.fov = camCtl.mode === "race" ? camCtl.fovR || 60 : _.fov ? Tt.fov + (_.fov - Tt.fov) * _.w : Tt.fov + 9 * _.w, _.roll && camera.rotateZ(_.roll * _.w)) : camera.lookAt(Tt.tx, Tt.ty, Tt.tz);
  }
  if (camera.updateProjectionMatrix(), dl && (scene.position.set(0, camCtl.tilt?.[2] || 0, 0), scene.rotation.set(camCtl.tilt?.[0] || 0, 0, camCtl.tilt?.[1] || 0), camCtl.sunAt)) {
    let [_, p, v] = camCtl.sunAt;
    Di.target.position.set(_, p, v), Di.position.set(...ad[wn].sun).normalize().multiplyScalar(36).add(Di.target.position);
  }
  ro.value = fr * cl / (2 * (dl ? Math.tan(camera.fov * Math.PI / 360) : c));
  for (let _ = 0; _ < to; _++) {
    let p = _d[_];
    if (p[3] <= 0) continue;
    let v = e * (camCtl.slow ?? 1);
    p[3] -= v, p[1] -= (p[5] || 7) * v;
    let m = _ * 3;
    io[m] += p[0] * v, io[m + 1] += p[1] * v, io[m + 2] += p[2] * v, $0[_ * 2 + 1] = Math.max(0, p[3] / p[4]) * 0.85, p[3] <= 0 && (io[m + 1] = -99);
  }
  rs.attributes.position.needsUpdate = rs.attributes.k.needsUpdate = rs.attributes.c.needsUpdate = !0, cd = cd.filter(_ => {
    _.t += e;
    let p = Math.max(0, _.t);
    if (p > 3.4) return s1(_.g), !1;
    let v = p * _.s;
    return _.g.position.set(_.dx * v * 0.9, -0.02 * p - Math.max(0, p - 0.5) ** 2 * 0.22, _.dz * v * 0.9), _.g.rotation.set(_.rx * 0.12 * p, 0, _.rz * 0.12 * p), !0;
  });
  for (let _ = 0; _ < 2; _++) camCtl.dv += (-camCtl.dip * 70 - camCtl.dv * 7) * e / 2, camCtl.dip += camCtl.dv * e / 2;
  dl || (scene.position.y = Math.sin(t * 0.7) * 0.022 + Math.max(-0.16, camCtl.dip)), dl || scene.rotation.set(Math.sin(t * 0.53) * 0.0045, 0, Math.sin(t * 0.61 + 1) * 0.0045), od && ++Hb % 3 === 0 && (q0.needsUpdate = !0, od = !1), dw(t, e), jb && (o1.opacity = 0.42 + 0.16 * Math.sin(t * 3)), Wi.on.value = t - pw < 4 ? 1 : 0, qa.near = a || o, Qm(), Mi.shadowMap.needsUpdate = ++gw % bd[sa].ev === 0, Xa && wb(ud, Di.intensity, world.environmentIntensity / Fb[ud]), Mi.info.render.frame++, Mi.render(world, camera), camCtl.pip && yw(camCtl.pip), xw(e);
}
var sT = new Fx(),
  oT = new bn(new L(0, 1, 0), 0),
  lT = new L(),
  A1 = !1;
addEventListener("pagehide", () => {
  A1 = !0, nd.forceContextLoss();
}), t1.addEventListener("webglcontextlost", t => {
  t.preventDefault(), !A1 && setTimeout(() => location.reload(), 400);
});
var dl = null,
  hT = new ie();
async function Mw(t = [], e = () => {}) {
  let i = () => new Promise(o => setTimeout(o, 12));
  await dd;
  let r = 0;
  for (let o of Qu) Mi.initTexture(o), e(++r / Qu.length * 0.5), await i();
  let a = new Mt(),
    n = new Pi(0.01, 0.01, 0.01);
  a.position.y = -30;
  for (let o of [rw, u1, ow, new ai({
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1,
    side: Hi
  }), Qb, o1, sl, md(1), md(2), ...uw, ...t]) {
    let l = new It(n, o),
      h = new Ys(n, o, 1);
    l.castShadow = h.castShadow = !o.transparent, a.add(l, h);
  }
  a.add(new Cp(iw), new Cp(new Su({
    map: h1,
    transparent: !0,
    depthWrite: !1,
    depthTest: !1,
    toneMapped: !1,
    fog: !1
  })), new It(n, new ai({
    side: Hi,
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1
  })), new It(n, new ai({
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1
  }))), world.add(a), bw(), Fi.visible = !0;
  let s = camCtl.mode;
  T1();
  for (let o of ["aim", s]) camCtl.mode = o, qa.near = o !== "aim", Qm();
  e(0.55);
  try {
    await Promise.race([Mi.compileAsync(world, camera), new Promise(o => setTimeout(o, 5e3))]);
  } catch {}
  e(0.8), await i(), a.position.y = 0;
  for (let o of a.children) o.frustumCulled = !1;
  for (let o of ["aim", s]) camCtl.mode = o, render(performance.now() / 1e3, 0), e(o === "aim" ? 0.9 : 1), await i();
  world.remove(a), Fi.visible = !1, camCtl.mode = s, camCtl.shake = 0, await _w();
}
function bw() {
  Fi || (Fi = cw()), Fi.visible = !1;
}
var ww = t => {
    try {
      return localStorage.getItem(t);
    } catch {
      return null;
    }
  },
  Sw = {
    dirty: !1,
    clean: ww("lf-clean") === "1"
  },
  Sn = 13,
  Sd = 90,
  R1 = 6.8,
  Ew = 20,
  {
    sin: Ai,
    cos: sh,
    PI: ss,
    min: so,
    max: Ed,
    random: oa
  } = Math,
  Ri = (t, e, i) => {
    let r = so(1, Ed(0, (i - t) / (e - t)));
    return r * r * (3 - 2 * r);
  },
  oh = (t, e, i) => i > t && i < e ? Ai((i - t) / (e - t) * ss) : 0,
  Sa = () => oa() - 0.5,
  Za = (t, e) => {
    let i = t.attributes.position,
      r = new Float32Array(i.count * 3),
      a = new ie();
    for (let n = 0; n < i.count; n++) e(a, i.getX(n), i.getY(n), i.getZ(n)), a.toArray(r, n * 3);
    return t.setAttribute("color", new ei(r, 3)), t;
  },
  lh = t => Si(t.map(e => e.index ? e.toNonIndexed() : e)),
  _r = null;
function Tw(t) {
  let e = r => {
      let a = [];
      for (let n of [-1, 1]) for (let s of r(n)) s.rotateY(n * t), s.translate(n * Ai(t) * 0.181, 0, 0.03 + sh(t) * 0.181), a.push(s);
      return lh(a);
    },
    i = (r, a) => Za(new xe(r, 26, 20).scale(1, 1, 0.5), a);
  return {
    mat: new at({
      vertexColors: !0,
      roughness: 0.28
    }),
    dull: new at({
      vertexColors: !0,
      roughness: 0.75
    }),
    glow: new ai({
      color: "#7dffb0",
      toneMapped: !1
    }),
    ice: new at({
      color: "#bfeeff",
      roughness: 0.08,
      emissive: "#4fb8e8",
      emissiveIntensity: 0.25
    }),
    red: e(r => [i(0.059, (a, n, s) => {
      let o = Math.hypot(n, s + 0.015),
        l = Math.abs(Ai(Math.atan2(s, n) * 4.5 + r)) < 0.22 && o > 0.022;
      a.set(l ? "#c40d08" : "#ff9d92").lerp(new ie("#d8100a"), so(1, Ed(0, (Math.hypot(n, s) - 0.03) / 0.02))), o < 0.021 && a.set("#120a0a");
    }), Za(new xe(0.006, 8, 6).translate(-0.007, -0.009, 0.0292), a => a.set("#fff"))]),
    lid: e(r => [Za(new xe(0.064, 26, 14, 0, ss * 2, 0, ss * 0.47).scale(1, 1, 0.56).rotateX(0.16).rotateZ(r * -0.2).translate(0, 0.005, 0), a => a.set("#ffffff"))]),
    cross: e(r => [i(0.053, a => a.set("#f6fbff")), Za(new xe(0.0165, 14, 10).scale(1, 1, 0.5).translate(-r * 0.021, -0.006, 0.0225), a => a.set("#0c0a0c"))]),
    vape: lh([Za(new Ei(0.105, 0.19, 0.062, 3, 0.022), (r, a, n) => r.set("#ff4fa0").lerp(new ie("#32d6ff"), so(1, Ed(0, 0.5 + n * 5)))), Za(new dr(0.02, 0.055, 4, 12).rotateX(0.5).translate(0, 0.125, -0.022), r => r.set("#20242c"))]),
    led: new xe(0.017, 12, 10).translate(0, -0.045, 0.034),
    cup: lh([Za(new ge(0.17, 0.115, 0.36, 28), (r, a, n) => r.set(Math.abs((n + 0.18) % 0.12) < 0.05 ? "#ff5a4a" : "#fff8ee")), Za(new xe(0.158, 26, 14, 0, ss * 2, 0, ss / 2).scale(1, 0.75, 1).translate(0, 0.18, 0), (r, a, n, s) => r.set(Ai(a * 60) * Ai(s * 60) > 0.2 ? "#8ae6ff" : "#2fb5ff")), Za(new ge(0.017, 0.017, 0.42, 10).rotateX(-0.3).translate(0, 0.33, -0.02), r => r.set("#ffd83d"))]),
    icicles: lh([[-0.03, 0.09, 0.3], [0.025, 0.12, 0.33], [0, 0.075, 0.37]].map(([r, a, n]) => new Gt(0.0125, a, 8).rotateX(ss).translate(r, 0.105 - a / 2, n)))
  };
}
function Aw(t, e, i) {
  if (t === Sn) {
    let o = Ri(0.45, 0.95, i) * (1 - Ri(3.85, 4.3, i)),
      l = Ri(1, 2.3, i) * (1 - Ri(2.75, 3, i)),
      h = i > 2.75 && i < 3.75 ? Math.abs(Ai((i - 2.75) * 9.4)) * (1 - (i - 2.75) * 0.7) : 0,
      c = Ri(3.8, 4.5, i);
    e.hy = 1.05 * (oh(0.02, 0.3, i) - oh(0.28, 0.6, i)) + 0.62 * c * Ri(4.5, 5, i) * (1 - Ri(6.1, 6.5, i)), e.fr = 0.1 + (0.1 - 0.6) * o + 0.35 * h, e.swing = -2.05 * o, e.hx = -0.34 * l + 0.55 * h + 0.16 * c, e.sq = 0.17 * l - 0.2 * h, e.pitch = -0.13 * l + 0.34 * h - 0.1 * c, e.x = i > 2.25 && i < 2.8 ? 0.018 * Ai(i * 85) : 0.05 * c * Ai(i * 1.5), e.eye = i < 0.6 ? 1.15 : 1 + 0.45 * l, e.puff = l, e.roll = 0.13 * c * Ai((i - 3.8) * 1.7), e.hz = 0.2 * c * Ai((i - 3.8) * 1.7 + 0.8);
    let u = Ri(4.4, 4.95, i) * (1 - Ri(6.1, 6.5, i));
    return e.fl = 0.1 + 0.05 * u, e.swingL = -1.75 * u + 0.1 * u * Ai(i * 5), e;
  }
  let r = Ri(0, 0.45, i) * (1 - Ri(2.45, 2.75, i)),
    a = Ri(0.5, 2.1, i) * (1 - Ri(2.3, 2.5, i)),
    n = Ri(2.6, 2.75, i) * (1 - Ri(5.1, 5.4, i)),
    s = Ri(5.3, 5.6, i);
  return e.fl = e.fr = 0.1 - 0.35 * r - 0.55 * n + 1.3 * oh(5.35, 6.2, i), e.swing = e.swingL = -1.35 * r - 2.55 * n, e.hx = -0.1 * a + 0.3 * n, e.sq = 0.12 * a - 0.12 * n, e.puff = 0.7 * a, e.x = 0.045 * Ai(i * 62) * n, e.y = 0.13 * Math.abs(Ai(i * 13)) * n + 0.3 * oh(5.35, 5.75, i), e.yaw = 0.9 * Ai((i - 2.7) * 3.1) * n, e.roll = 0.15 * Ai(i * 8) * n, e.eye = 1 + 0.4 * Ri(2.3, 2.5, i), e.smile = s > 0.5 || a > 0.3 && i < 1.9, e;
}
var Rw = new ie("#e9e4f6"),
  Td = new ie("#f6f7fb"),
  Cw = new ie("#9fe8ff"),
  Ad = [];
for (let t = 0; t < 26; t++) {
  let e = t / 26 * ss * 2;
  Ad.push([sh(e) * 0.5 - 0.1, Ai(e) * 0.29]);
}
for (let t = 0; t < 6; t++) Ad.push([0.4 + t * 0.07, 0.07 + t * 0.045], [0.4 + t * 0.07, -0.07 - t * 0.045], [0.78, -0.27 + t * 0.105]);
function Iw(t, e, i, r, a, n) {
  let s = t.p;
  if (e < 0 && !(t.buzz > 0)) {
    if (s.hot) {
      for (let d in s.hot) s.hot[d].visible = !1;
      s.eye.visible ||= !s.ko.visible && !s.happy.visible;
    }
    s.spec && (s.slip = 0, s.spec.position.set(0, 0, 0), s.spec.rotation.x = 0), t.buzz = 0;
    return;
  }
  _r ||= Tw(r);
  let o = s.hot ||= (() => {
      let d = (_, p, v, m = 0) => {
        let g = Qn(_, p, {
          cast: !0
        });
        return g.position.y = m, g.visible = !1, v.add(g), g;
      };
      return {
        red: d(_r.red, _r.dull, s.head, a),
        lid: d(_r.lid, new at({
          color: n || "#3a3f47",
          roughness: 0.8
        }), s.head, a),
        cross: d(_r.cross, _r.mat, s.head, a),
        ice: d(_r.icicles, _r.ice, s.head),
        vape: d(_r.vape, _r.mat, s.tilt),
        led: d(_r.led, _r.glow, s.tilt),
        cup: d(_r.cup, _r.mat, s.tilt)
      };
    })(),
    l = e >= 0 ? t.mood === Sn : t.buzzK === Sn;
  e < 0 ? t.buzz -= i : e > (l ? 3.3 : 2.6) ? (t.buzz = Ew, t.buzzK = t.mood) : e < 0.3 && (t.buzz = 0);
  let h = t.buzz > 0,
    c = s.ko.visible,
    u = !l && e > 2.6 && e < 5.2;
  if (o.red.visible = o.lid.visible = h && l && !c, s.spec && (s.slip = (s.slip || 0) + ((o.red.visible ? 1 : 0) - (s.slip || 0)) * so(1, i * 5), s.spec.position.set(0, -0.085 * s.slip, 0.075 * s.slip), s.spec.rotation.x = 0.16 * s.slip), o.cross.visible = u && !c, o.ice.visible = h && !l, (o.red.visible || o.cross.visible) && (s.eye.visible = s.happy.visible = !1), o.red.visible && (o.red.scale.y = Ai(t.buzz * 0.9) > 0.93 ? 0.3 : 1), o.cross.visible && o.cross.scale.setScalar(1 + 0.03 * Ai(e * 40)), o.vape.visible = o.led.visible = o.cup.visible = !1, e < 0) return;
  let f = (d, _) => {
    let p = s.g.rotation.y;
    return [t.x + Ai(p) * _, t.y + d, t.z + sh(p) * _, Ai(p), sh(p)];
  };
  if (l) {
    let d = Ri(0.4, 0.95, e) * (1 - Ri(3.85, 4.3, e));
    if (d > 0.02 && (o.vape.visible = !0, o.vape.position.set(0.1 - 0.06 * d, 0.5 + 0.56 * d, 0.4 + 0.17 * d), o.vape.rotation.set(0.12 * d, 0, 0.5 * (1 - d)), o.vape.scale.setScalar(0.5 + 0.5 * so(1, d * 2)), o.led.visible = e > 1 && e < 2.4, o.led.position.copy(o.vape.position), o.led.scale.setScalar(1 + 0.35 * Ai(e * 24))), e > 2.78 && e < 3.7) {
      let [_, p, v, m, g] = f(1.18, 0.5);
      for (let x = oa() < i * 150 ? 3 : 1; x--;) {
        let y = 1.1 + oa() * 2.2;
        puff(_ + Sa() * 0.1, p, v + Sa() * 0.1, m * y + Sa() * 1.7, 0.3 + oa() * 0.9, g * y + Sa() * 1.7, 0.42 + oa() * 0.5, 1.7 + oa() * 1.1, oa() < 0.4 ? Rw : Td, -0.35);
      }
    }
    if (e > 3.72 && !t.fishy) {
      t.fishy = 1;
      let [_, p, v, m, g] = f(1.3, 0.62);
      for (let [x, y] of Ad) puff(_ + g * x * 0.3, p + y * 0.3, v - m * x * 0.3, m * 0.32 + g * x * 0.34, 0.24 + y * 0.34, g * 0.32 - m * x * 0.34, 0.15, 2.9, Td, 0);
    }
    if (e > 4 && oa() < i * 5) {
      let [_, p, v] = f(1.75, 0.1);
      puff(_, p, v, Sa() * 0.2, 0.35, Sa() * 0.2, 0.2, 1.5, Td, -0.1);
    }
    e < 1 && (t.fishy = 0);
  } else {
    let d = Ri(0, 0.45, e) * (1 - Ri(2.5, 2.8, e));
    if (d > 0.02 && (o.cup.visible = !0, o.cup.position.set(0, 0.42 + 0.33 * d, 0.5 + 0.05 * d), o.cup.scale.setScalar(so(1, d * 1.6))), u && oa() < i * 34) {
      let [_, p, v] = f(1.5, 0);
      puff(_ + Sa() * 0.5, p, v + Sa() * 0.5, Sa() * 1.6, 0.9 + oa(), Sa() * 1.6, 0.13 + oa() * 0.12, 0.8, Cw, 2);
    }
  }
}
var Ue = Math.PI,
  oo = (t, e, i) => new L(t, e, i),
  Fr = (t, e, i) => (i = Math.min(1, Math.max(0, (i - t) / (e - t))), i * i * (3 - 2 * i));
function vt(t, e) {
  let i = t.attributes.position,
    r = oo(0, 0, 0);
  for (let a = 0; a < i.count; a++) r.fromBufferAttribute(i, a), e(r), i.setXYZ(a, r.x, r.y, r.z);
  return t.computeVertexNormals(), t;
}
function pr(t) {
  let e = [],
    i = new ie(),
    r = (o, l, h = 0, c = 0, u = 0) => {
      o.index || o.setIndex([...Array(o.attributes.position.count).keys()]), o.translate(h, c, u);
      let f = o.attributes.position,
        d = new Float32Array(f.count * 3);
      for (let _ = 0; _ < f.count; _++) typeof l == "function" ? l(i, f.getX(_), f.getY(_), f.getZ(_)) : i.set(l), i.toArray(d, _ * 3);
      o.setAttribute("color", new ei(d, 3));
      for (let _ in o.attributes) ["position", "normal", "uv", "color"].includes(_) || o.deleteAttribute(_);
      e.push(o);
    },
    a = new ie(aa[t]),
    n = new ie("#f4f1ea"),
    s = (o, l) => a.clone().lerp(new ie(o), l);
  return {
    parts: e,
    add: r,
    M: a,
    W: n,
    mix: s,
    deep: s("#05070c", 0.45),
    light: s("#ffffff", 0.4),
    gold: "#d9a336",
    ball: (o, l = 20, h = 14) => new xe(o, l, h),
    dome: (o, l, h = 32, c = 18) => new xe(o, h, c, 0, 2 * Ue, 0, Ue / 2).scale(1, l, 1),
    tor: (o, l, h = 40) => new Ke(o, l, 12, h).rotateX(Ue / 2),
    tube: (o, l, h = l, c = 24, u = 9) => {
      let f = new Xn(o.map(p => oo(...p))),
        d = new tm(f, c, 1, u),
        _ = d.attributes.position;
      for (let p = 0; p <= c; p++) {
        let v = f.getPointAt(p / c),
          m = l + (h - l) * (p / c);
        for (let g = 0; g <= u; g++) {
          let x = p * (u + 1) + g;
          _.setXYZ(x, v.x + (_.getX(x) - v.x) * m, v.y + (_.getY(x) - v.y) * m, v.z + (_.getZ(x) - v.z) * m);
        }
      }
      return d;
    },
    fuzz: (o, l = 1, h = 1, c = 1) => vt(new xe(o, 26, 20), u => {
      let f = u.x / o,
        d = u.y / o,
        _ = u.z / o,
        p = 1 + 0.07 * Math.sin(f * 13 + 1) * Math.sin(d * 14) * Math.sin(_ * 12 + 2) + 0.05 * Math.sin(f * 25 + _ * 21 + d * 17);
      u.set(u.x * p * l, u.y * p * h, u.z * p * c);
    }),
    done: () => Si(e)
  };
}
var Lw = ["cone", "trapper", "frog", "freeze", "pan", "igloo", "antlers", "octo", "knight", "space"],
  Pw = ["trapper", "frog"];
function Dw(t, e) {
  let {
      add: i,
      M: r,
      W: a,
      mix: n,
      deep: s,
      light: o,
      gold: l,
      ball: h,
      dome: c,
      tor: u,
      tube: f,
      fuzz: d,
      done: _
    } = pr(e),
    p = 0.03;
  if (t === "cone" && (i(new Ei(0.42, 0.034, 0.42, 3, 0.015), n("#14161a", 0.75), 0, 0.29, p), i(new ge(0.028, 0.165, 0.44, 34, 40), (m, g, x) => m.copy(x > 0.42 && x < 0.5 || x > 0.58 && x < 0.63 ? a : r), 0, 0.52, p), i(u(0.026, 0.008, 24), s, 0, 0.74, p)), t === "trapper") {
    let m = n("#5a3a22", 0.35);
    i(c(0.205, 0.92), m, 0, 0.245, p), i(vt(d(0.1, 1.9, 0.62, 0.42), g => {
      let x = g.x / 0.205,
        y = 0.2 + g.z;
      g.x = Math.sin(x) * y, g.z = Math.cos(x) * y;
    }), a, 0, 0.292, p);
    for (let g of [-1, 1]) i(d(0.1, 0.42, 1.55, 0.95), a, g * 0.206, 0.14, p - 0.035), i(h(0.09).scale(0.4, 1.5, 0.85), m, g * 0.226, 0.16, p - 0.035), i(f([[g * 0.225, 0.02, p - 0.03], [g * 0.235, -0.06, p], [g * 0.21, -0.13, p + 0.02]], 0.008), m);
    i(d(0.1, 1.7, 1, 0.5), a, 0, 0.2, p - 0.175);
  }
  if (t === "frog") {
    i(c(0.212, 0.98), r, 0, 0.235, p), i(u(0.203, 0.024), s, 0, 0.24, p);
    for (let g of [-1, 1]) i(h(0.07), r, g * 0.105, 0.43, p + 0.055), i(h(0.053), a, g * 0.112, 0.442, p + 0.09), i(h(0.03), "#101317", g * 0.115, 0.446, p + 0.121), i(h(0.011), "#ffffff", g * 0.108, 0.46, p + 0.146), i(h(0.026).scale(1, 0.65, 0.5), "#ff8fa3", g * 0.135, 0.312, p + 0.152);
    let m = [];
    for (let g = 0; g <= 8; g++) {
      let x = -0.55 + g / 8 * 1.1,
        y = 0.335 + 0.03 * (x / 0.55) ** 2,
        M = 0.212 * Math.sqrt(1 - ((y - 0.235) / 0.208) ** 2) + 0.004;
      m.push([Math.sin(x) * M, y, p + Math.cos(x) * M]);
    }
    i(f(m, 0.009), "#12241a");
  }
  if (t === "freeze") {
    i(vt(new xe(0.215, 48, 26, 0, 2 * Ue, 0, Ue * 0.55), g => {
      let x = Math.atan2(g.z, g.x),
        y = Math.max(0, 0.1 - g.y) / 0.1;
      g.y -= y * (0.03 * Math.sin(x * 5) + 0.018 * Math.sin(x * 9 + 1));
      let M = 1 + 0.02 * Math.sin(g.y * 40 + x * 3);
      g.x *= M, g.z *= M;
    }), (g, x, y) => g.copy(r).lerp(a, 0.25), 0, 0.265, p), i(u(0.142, 0.017), "#b8792f", 0, 0.475, p), i(vt(new Gt(0.15, 0.4, 72, 46), g => {}), (g, x, y, M) => {
      let b = Math.atan2(M - p, x) / (2 * Ue),
        S = Math.abs(((b * 12 + y * 11) % 1 + 1) % 1 - 0.5),
        T = Math.abs(((b * 12 - y * 11) % 1 + 1) % 1 - 0.5);
      g.set("#e0a65a").lerp(new ie("#9c5f22"), Math.max(Fr(0.38, 0.47, S), Fr(0.38, 0.47, T)));
    }, 0, 0.675, p);
    let m = ["#ffd23f", "#ff5fa2", "#4fd1ff", "#ffffff", "#7be05a"];
    for (let g = 0; g < 26; g++) {
      let x = g * 2.4,
        y = 0.05 + g * 7 % 26 / 26 * 0.1,
        M = Math.sqrt(0.215 ** 2 - y * y) + 0.003;
      Math.sin(x) > 0.2 && y < 0.07 || i(new dr(0.0065, 0.022, 3, 6).rotateZ(g), m[g % 5], Math.cos(x) * M, 0.265 + y, p + Math.sin(x) * M);
    }
  }
  if (t === "pan") {
    let m = n("#1b1e23", 0.55);
    i(new ge(0.25, 0.215, 0.022, 44), m, 0, 0.335, p), i(new ge(0.275, 0.245, 0.06, 44, 1, !0), r, 0, 0.362, p), i(u(0.275, 0.011, 48), r, 0, 0.392, p), i(new ge(0.268, 0.238, 0.056, 44, 1, !0).scale(-1, 1, 1), m, 0, 0.363, p), i(new Ei(0.055, 0.028, 0.34, 3, 0.013).rotateX(0.16), m, 0, 0.405, p - 0.405), i(vt(new xe(0.2, 60, 16), g => {
      let x = Math.atan2(g.z, g.x),
        y = 1 + 0.1 * Math.sin(x * 3 + 0.6) + 0.06 * Math.sin(x * 5 + 2);
      g.set(g.x * y, g.y * 0.13, g.z * y);
    }), "#fffdf6", 0, 0.368, p), i(h(0.082, 28, 18).scale(1, 0.72, 1), "#ffb515", 0.015, 0.393, p + 0.015), i(h(0.017).scale(1.4, 0.5, 1), "#fff3c4", -0.012, 0.442, p + 0.045);
    for (let g = 0; g < 9; g++) i(h(0.0055, 6, 5), "#2a2420", Math.cos(g * 2.4) * (0.1 + 0.008 * g), 0.392, p + Math.sin(g * 2.4) * (0.1 + 0.006 * g));
  }
  if (t === "igloo") {
    let m = new ie("#86b4cf"),
      g = new ie("#f2f9fd");
    i(c(0.225, 1.02, 150, 60), (x, y, M, b) => {
      let S = (M - 0.265) / 0.23,
        T = S * 4.6,
        w = Math.atan2(b - p, y) / (2 * Ue) + 0.5,
        E = [15, 14, 12, 9, 5][Math.min(4, Math.floor(T))],
        A = w * E + Math.floor(T) % 2 * 0.5,
        D = Math.min(Math.abs(T - Math.round(T)) * 1, Math.abs(A - Math.round(A)) * 1);
      x.copy(g).lerp(m, 1 - Fr(0.03, 0.1, D));
    }, 0, 0.265, p), i(new ge(0.088, 0.088, 0.12, 28, 1, !1, -Ue / 2, Ue).rotateX(-Ue / 2).scale(1, 1.15, 1), g, 0, 0.27, p + 0.22), i(new Ke(0.082, 0.017, 10, 26, Ue).scale(1, 1.15, 1), m, 0, 0.27, p + 0.28), i(new Fp(0.068, 24, 0, Ue).scale(1, 1.15, 1), "#0d2334", 0, 0.272, p + 0.2825), i(new ge(0.007, 0.007, 0.2, 8), "#7b5a3a", 0, 0.58, p), i(vt(new Pi(0.16, 0.095, 0.007, 12, 4, 1), x => {
      x.z += 0.014 * Math.sin((x.x + 0.08) * 40), x.y *= 1 - 0.25 * (x.x + 0.08) / 0.16;
    }), r, 0.085, 0.63, p);
  }
  if (t === "antlers") {
    i(new Ke(0.2, 0.02, 10, 40, Ue).scale(1, 1, 1.6), r, 0, 0.2, p);
    let m = ["#ff4b4b", "#ffd23f", "#4fd1ff", "#6fe07a"],
      g = 0;
    for (let x of [-1, 1]) {
      let y = [[x * 0.1, 0.345, p], [x * 0.2, 0.52, p - 0.02], [x * 0.33, 0.62, p], [x * 0.38, 0.78, p + 0.03]];
      i(f(y, 0.026, 0.012, 26), "#8a5b34"), i(f([[x * 0.185, 0.5, p - 0.015], [x * 0.16, 0.6, p + 0.01], [x * 0.17, 0.68, p + 0.03]], 0.019, 0.009, 14), "#8a5b34"), i(f([[x * 0.32, 0.615, p], [x * 0.41, 0.63, p + 0.02], [x * 0.47, 0.69, p + 0.03]], 0.017, 0.009, 14), "#8a5b34"), i(f([[x * 0.355, 0.69, p + 0.01], [x * 0.3, 0.75, p + 0.02], [x * 0.285, 0.81, p + 0.03]], 0.014, 0.008, 12), "#8a5b34"), i(h(0.035).scale(1, 0.6, 1), r, x * 0.103, 0.375, p);
      let M = new Xn(y.map(S => oo(...S))),
        b = [];
      for (let S = 0; S <= 40; S++) {
        let T = M.getPointAt(S / 40),
          w = S * 0.75,
          E = 0.028 - S * 3e-4;
        b.push([T.x + Math.cos(w) * E, T.y + Math.sin(w) * E * 0.5, T.z + Math.sin(w) * E]), S % 7 === 3 && i(h(0.0205, 12, 10).scale(1, 1.3, 1), m[g++ % 4], T.x + Math.cos(w) * 0.03, T.y - 0.012, T.z + 0.036);
      }
      i(f(b, 0.0045, 0.0045, 110, 5), "#1d5a35");
    }
  }
  if (t === "octo") {
    i(vt(h(0.165, 34, 26), m => {
      m.y *= m.y > 0 ? 1.18 : 0.8;
      let g = 1 - 0.12 * Fr(0.02, -0.12, m.y);
      m.x *= g, m.z *= g;
    }), (m, g, x, y) => m.copy(r).lerp(o, 0.5 * Fr(0.5, 0.62, x)), 0, 0.46, p);
    for (let m = 0; m < 8; m++) {
      let g = (m + 0.5) / 8 * 2 * Ue,
        x = Math.cos(g),
        y = Math.sin(g),
        M = y > 0.3 ? 0.07 : 0,
        b = m % 2 ? 0.25 : -0.25,
        S = (T, w, E = 0) => [Math.cos(g + E) * T, w, p + Math.sin(g + E) * T];
      i(f([S(0.07, 0.38), S(0.17, 0.365), S(0.225, 0.29 + M * 0.7), S(0.262, 0.215 + M, b * 0.5), S(0.315, 0.2 + M, b), S(0.335, 0.25 + M, b * 1.3), S(0.3, 0.268 + M, b * 1.4)], 0.042, 0.013, 30, 10), r);
      for (let T = 0; T < 4; T++) i(h(0.013 - T * 0.0015, 8, 6), o, ...S(0.235 + T * 0.026, 0.245 + M - T * 0.012 + (T > 2 ? 0.012 : 0), b * T * 0.25));
    }
    for (let m of [-1, 1]) i(h(0.044), a, m * 0.064, 0.46, p + 0.128), i(h(0.023), "#101317", m * 0.066, 0.457, p + 0.156), i(h(0.008, 8, 6), "#ffffff", m * 0.06, 0.468, p + 0.176);
    i(new Ke(0.017, 0.007, 8, 18), s, 0, 0.405, p + 0.143);
  }
  if (t === "knight") {
    let m = n("#a9b2bb", 0.82),
      g = n("#3c444c", 0.8);
    i(c(0.222, 1.02, 40, 22), m, 0, 0.235, p), i(u(0.219, 0.017), l, 0, 0.24, p), i(vt(new xe(0.226, 26, 14, Ue * 0.72, Ue * 1.56 - Ue * 0, Ue * 0.5, Ue * 0.26), y => {}).rotateY(Ue * 0), m, 0, 0.245, p);
    let x = new xe(0.238, 40, 14, Ue * 0.12, Ue * 0.76, Ue * 0.36, Ue * 0.2);
    x.rotateX(-0.72), i(x, g, 0, 0.255, p);
    for (let y = -3; y <= 3; y++) {
      let M = y * 0.2;
      i(new dr(0.006, 0.035, 3, 6).rotateX(-0.95), "#0d1013", Math.sin(M) * 0.232, 0.41 - Math.abs(y) * 0.006, p + Math.cos(M) * 0.182);
    }
    for (let y of [-1, 1]) i(new ge(0.027, 0.027, 0.025, 18).rotateZ(Ue / 2), l, y * 0.226, 0.27, p + 0.01);
    for (let y = 0; y < 11; y++) {
      let M = y / 10,
        b = 1.35 + M * 2.1,
        S = 0.17 + 0.05 * Math.sin(M * Ue);
      i(d(0.066 * (1 - 0.45 * M), 0.62, 1, 1), y % 2 ? r : n("#fff", 0.14), 0, 0.42 + Math.sin(b) * S - 0.02 * M, p - 0.1 + Math.cos(b) * S * 1.35);
    }
    i(new ge(0.018, 0.026, 0.06, 12), l, 0, 0.475, p - 0.04);
  }
  if (t === "space") {
    i(u(0.232, 0.036, 48).scale(1, 0.9, 1), r, 0, 0, 0.03), i(u(0.24, 0.016, 48), "#dfe5ea", 0, 0.035, 0.03);
    for (let m = 0; m < 8; m++) i(h(0.013, 8, 6), "#8b949c", Math.cos(m * 0.785 + 0.4) * 0.268, 0, 0.03 + Math.sin(m * 0.785 + 0.4) * 0.268);
    for (let m of [-1, 1]) i(new ge(0.055, 0.062, 0.05, 24).rotateZ(Ue / 2), r, m * 0.34, 0.2, 0.05), i(new ge(0.034, 0.034, 0.02, 20).rotateZ(Ue / 2), "#dfe5ea", m * 0.37, 0.2, 0.05);
    i(f([[0.37, 0.22, 0.05], [0.395, 0.36, 0.04], [0.4, 0.5, 0.03]], 0.007), "#8b949c"), i(h(0.026), "#ff4b3a", 0.4, 0.515, 0.03);
  }
  let v = _();
  return t === "pan" && v.translate(0, -0.34, -0).rotateX(0.5).translate(0, 0.405, 0), t !== "space" && v.translate(0, -0.24, 0).rotateX(-0.13).translate(0, 0.24 + ({
    cone: 0.045,
    trapper: 0.045,
    frog: 0.045,
    freeze: 0.02,
    pan: 0.03,
    igloo: 0.02,
    antlers: 0,
    octo: 0,
    knight: 0.035
  }[t] || 0), -0.008), v;
}
var Nw = () => new xe(0.335, 40, 28).scale(1, 0.98, 1.02).translate(0, 0.21, 0.055),
  Uw = ["tache", "carrot", "goggles", "monocle"];
function zw(t, e) {
  let {
    add: i,
    M: r,
    W: a,
    mix: n,
    deep: s,
    light: o,
    gold: l,
    ball: h,
    tor: c,
    tube: u,
    done: f
  } = pr(e);
  if (t === "tache") {
    let d = n("#1d120b", 0.72);
    for (let _ of [-1, 1]) for (let p = 0; p < 5; p++) {
      let v = (p - 2) * 0.011;
      i(u([[_ * 0.008, 0.098 + v * 0.7, 0.236], [_ * 0.07, 0.088 + v, 0.25], [_ * 0.135, 0.066 + v * 0.7, 0.222], [_ * 0.19, 0.085 + v * 0.3, 0.18], [_ * 0.2, 0.128, 0.17], [_ * 0.172, 0.14, 0.186]], 0.0185, 0.0055, 26, 8), d);
    }
  }
  if (t === "carrot" && i(vt(new Gt(0.056, 0.4, 26, 40).rotateX(Ue / 2), d => {
    let _ = (d.z + 0.2) / 0.4,
      p = 1 + 0.05 * Math.sin(_ * 60) * (1 - _);
    d.x *= p, d.y = d.y * p + 0.035 * _ * _, d.x += 0.012 * Math.sin(_ * 4);
  }), (d, _, p, v) => d.set("#ff7f1e").lerp(new ie("#c94f08"), Math.max(0, Math.sin((v - 0.17) * 150)) ** 8 * 0.7), 0, 0.142, 0.385), t === "goggles") {
    i(((d, _) => vt(d, p => {
      let v = 1 + _ * (1 - (p.y / 0.065) ** 2);
      p.x *= v, p.z *= v;
    }))(((d, _, p) => new ge(d, d, _, 40, 6, !0, -p, 2 * p))(0.232, 0.118, 1.2), 0.05), (d, _, p, v) => d.set("#ff6a2b").lerp(new ie("#7a3bff"), Fr(0.15, 0.26, p)).lerp(new ie("#ffd36b"), 0.65 * Fr(0.03, 0, Math.abs(_ + 0.09 - (p - 0.2) * 0.8))), 0, 0.205, 0.03);
    for (let d of [-0.062, 0.062]) i(new Ke(0.236, 0.016, 10, 44, 2.44).rotateX(Ue / 2).rotateY(-(Ue / 2 - 1.22) - 0), r, 0, 0.205 + d, 0.03);
    for (let d of [-1, 1]) i(new dr(0.018, 0.11, 4, 10), r, d * 0.222, 0.205, 0.03 + 0.085);
    i(new ge(0.221, 0.221, 0.06, 40, 1, !0, 1.15, 2 * Ue - 2.3), s, 0, 0.205, 0.03), i(new ge(0.2225, 0.2225, 0.016, 40, 1, !0, 1.15, 2 * Ue - 2.3), a, 0, 0.205, 0.03);
  }
  if (t === "monocle") {
    let d = v => v.rotateY(0.68).translate(0.13, 0.19, 0.192);
    i(d(new Ke(0.068, 0.012, 12, 40)), l), i(d(new Ke(0.058, 0.004, 8, 40).translate(0, 0, 0.004)), r), i(h(0.014), l, 0.185, 0.137, 0.15);
    let _ = [];
    for (let v = 0; v <= 12; v++) {
      let m = v / 12;
      _.push([0.185 + 0.035 * Math.sin(m * Ue), 0.137 - 0.2 * m - 0.07 * Math.sin(m * Ue), 0.155 + 0.02 * m]);
    }
    let p = new Xn(_.map(v => oo(...v)));
    for (let v = 0; v < 30; v++) {
      let m = p.getPointAt(v / 29);
      i(new Ke(0.0095, 0.0035, 6, 10).rotateY(v % 2 ? 1.57 : 0), l, m.x, m.y, m.z);
    }
  }
  return f();
}
var kw = ["bowtie", "medal", "lei"];
function Ow(t, e, i) {
  let {
    add: r,
    M: a,
    W: n,
    mix: s,
    deep: o,
    light: l,
    gold: h,
    ball: c,
    tor: u,
    tube: f,
    done: d
  } = pr(e);
  if (t === "bowtie") {
    r(u(0.222, 0.04, 44).scale(1, 1.25, 1), n, 0, 1.03, 0);
    let _ = i(0.99) + 0.045;
    for (let p of [-1, 1]) r(vt(c(0.1, 26, 18), v => {
      let m = p * v.x / 0.1,
        g = 0.42 + 0.58 * Fr(-1, 0.75, m);
      v.x *= 1.05, v.y *= 0.95 * g, v.z *= 0.4 * g, v.z += 0.008 * Math.sin(v.y * 95) * Fr(0.6, -0.6, m);
    }), (v, m, g) => v.copy(Math.hypot((m * 24 % 1 + 1) % 1 - 0.5, (g * 24 % 1 + 1) % 1 - 0.5) < 0.24 ? n : a), p * 0.105, 1, _);
    r(c(0.038).scale(0.9, 1.1, 0.8), o, 0, 1, _ + 0.018);
  }
  if (t === "medal") {
    r(u(0.222, 0.034, 44).scale(1, 1.35, 1), a, 0, 1.035, 0);
    for (let v of [-1, 1]) {
      let m = new Pi(0.058, 1, 0.012, 2, 14, 1);
      r(vt(m, g => {
        let x = 0.5 - g.y,
          y = 1.04 - x * (1.04 - 0.7),
          M = g.x;
        g.set(v * 0.17 * (1 - x) + M, y, i(y) * Math.cos(Math.min(1, 0.2 * (1 - x) / 0.3)) + 0.02 + g.z - 0.03 * (1 - x));
      }), (g, x, y) => {
        let M = Math.abs(x - v * 0.17 * (1 - (1.04 - y) / 0.3400000000000001));
        g.copy(M < 0.013 ? n : a);
      });
    }
    let _ = i(0.62) + 0.035,
      p = -0.05;
    ((v, m, g, x) => r(new ge(v, v, m, 44).rotateX(Ue / 2 + p), g, 0, 0.62, _ + x))(0.115, 0.03, h, 0), r(new Ke(0.108, 0.014, 10, 44).rotateX(p), "#f0c35a", 0, 0.62, _ + 0.014), r(c(0.055, 22, 14).scale(1.05, 0.62, 0.32), "#fff0b8", -0.015, 0.62, _ + 0.02), r(new Gt(0.036, 0.05, 4).rotateZ(Ue / 2).scale(1, 1, 0.35), "#fff0b8", 0.052, 0.62, _ + 0.02), r(c(0.007, 8, 6), "#6b4708", -0.045, 0.628, _ + 0.036), r(u(0.02, 0.007, 18).rotateX(Ue / 2), h, 0, 0.742, _ - 0.005);
  }
  if (t === "lei") {
    let _ = [a, n, l, s("#ffd23f", 0.75)],
      p = 15;
    for (let v = 0; v < 2; v++) for (let m = 0; m < p; m++) {
      let g = (m + v * 0.5) / p * 2 * Ue,
        x = 0.235 + v * 0.035,
        y = 0.055 * Math.max(0, Math.sin(g)) + v * 0.055,
        M = _[(m + v * 2) % 4],
        b = [],
        S = Math.cos(g) * x,
        T = Math.sin(g) * x,
        w = new mn().setFromUnitVectors(oo(0, 0, 1), oo(Math.cos(g), 0.3 - v * 0.45, Math.sin(g)).normalize());
      for (let E = 0; E < 5; E++) {
        let A = E / 5 * 2 * Ue + m,
          D = c(0.031, 10, 8).scale(1, 0.72, 0.4).translate(0.03, 0, 0).rotateZ(A).applyQuaternion(w);
        r(D, M, S, 1.065 - y, T);
      }
      r(c(0.014, 8, 6).translate(0, 0, 0.012).applyQuaternion(w), "#ffc531", S, 1.065 - y, T);
    }
  }
  return d();
}
var Fw = ["stripe", "dots", "check", "zig", "candy", "race", "fair", "leo"],
  Bw = ["stripe", "check", "zig", "fair", "leo"];
function Vw(t, e, i, r) {
  let {
      add: a,
      M: n,
      W: s,
      mix: o,
      deep: l,
      light: h,
      ball: c,
      tor: u,
      tube: f,
      fuzz: d,
      done: _
    } = pr(e),
    p = (m, g, x, y, M, b, S = {}) => {
      let T = vt(new Pi(1, 1, 1, 8, 40, 1), w => {
        let E = 0.5 - w.y,
          A = x + (y - x) * E,
          D = w.x * M * (1 + (S.flare || 0) * E),
          N = m + (g - m) * E + D,
          z = r(A);
        w.set(N, A, i(A) - z + Math.sqrt(Math.max(0.001, z * z - N * N)) + 0.03 + w.z * (S.thick || 0.034) + (S.off || 0) + 0.006 * Math.sin(E * 11 + N * 9));
      });
      a(T, b);
    },
    v = (m, g, x, y, M, b = 0.085) => {
      for (let S = 0; S < y; S++) {
        let T = m + ((S + 0.5) / y - 0.5) * x,
          w = r(g);
        a(new ge(0.0085, 0.011, b, 6), M, T, g - b / 2 + 0.008, i(g) - w + Math.sqrt(Math.max(0.001, w * w - T * T)) + 0.03);
      }
    };
  if (t === "stripe") {
    let m = (g, x) => Math.floor((g - 0.02) / 0.105) % 2 ? s : n;
    a(vt(new Ke(0.215, 0.05, 14, 72).rotateX(Ue / 2), g => {
      g.y = g.y * 1.7 - 0.03 * Math.max(0, g.z / 0.2);
    }), (g, x, y, M) => g.copy(Math.sin(Math.atan2(M, x) * 7) > 0 ? n : s), 0, 1.045, 0);
    for (let g of [-1, 1]) {
      let x = g > 0 ? 0.42 : 0.36;
      p(g * 0.125, g * 0.15, 1.05, x, 0.165, (y, M, b) => y.copy(m(b)), {
        thick: 0.036
      }), v(g * 0.15, x, 0.16, 8, s);
    }
  }
  if (t === "dots") {
    let m = (x, y, M) => {
      let b = M / 0.066,
        S = y / 0.076 + (Math.floor(b) & 1) * 0.5;
      x.copy(Math.hypot(S - Math.floor(S) - 0.5, (b - Math.floor(b) - 0.5) * 0.87) < 0.27 ? s : n);
    };
    a(vt(new Ke(0.222, 0.036, 14, 60).rotateX(Ue / 2), x => {
      let y = Math.atan2(x.z, x.x);
      x.y = x.y * 1.5 + 0.007 * Math.sin(y * 9);
    }), n, 0, 1.035, 0);
    let g = vt(new ia(2, 1, 60, 56), x => {
      let y = 0.5 - x.y,
        M = 1.045 - 0.4 * y - 0.035 * (1 - y) * (1 - x.x * x.x),
        b = x.x * 1.25 * Math.pow(1 - y, 0.8),
        S = Math.max(0.24, r(M));
      x.set(Math.sin(b) * S, M, i(M) - r(M) + Math.cos(b) * S + 0.034 + 0.011 * Math.sin(b * 9) * (1 - y) + 0.02 * y);
    });
    a(g, m), a(vt(g.clone(), x => {
      x.z -= 0.012;
    }).scale(1, 1, 1), l), a(c(0.045).scale(1.1, 0.9, 0.8), n, 0, 1.03, -0.25);
    for (let x of [-1, 1]) a(vt(new Gt(0.06, 0.2, 14, 6), y => {
      y.z *= 0.3;
    }).rotateZ(x * 0.75), n, x * 0.075, 0.95, -0.29);
  }
  if (t === "check") {
    let m = o("#0a0c12", 0.62),
      g = o("#f7f0df", 0.72),
      x = M => (b, S, T, w) => {
        let E = (Math.atan2(w, S) / (2 * Ue) * 13 + 20) % 1,
          A = (T * 9.5 + 20) % 1,
          D = E < 0.42 ? 1 : 0,
          N = A < 0.42 ? 1 : 0;
        b.copy(D && N ? m : D || N ? o("#0a0c12", 0.3) : n), (Math.abs(E - 0.71) < 0.045 || Math.abs(A - 0.71) < 0.05) && b.copy(g);
      },
      y = (M, b, S, T, w) => a(vt(new Ke(M, b, 26, 150).rotateX(Ue / 2), E => {
        let A = Math.atan2(E.z, E.x),
          D = 1 + 0.035 * Math.sin(A * 5 + T * 40) + 0.02 * Math.sin(A * 11);
        E.x *= D, E.z *= D, E.y = E.y * 1.12 + T * E.x - w * Math.max(0, Math.sin(A));
      }), x(M), 0, S, 0.012);
    y(0.222, 0.068, 1.095, 0.1, 0), y(0.272, 0.076, 1, -0.09, 0.05);
  }
  if (t === "zig") {
    let m = b => 0.83 - 0.25 * Math.pow(Math.abs(Math.sin(b)), 2.2),
      g = (b, S) => {
        let T = 1.075 + (m(b) - 1.075) * S,
          w = Math.max(0.205 + 0.03 * S, r(T) * 1.02 + 0.05 + 0.012 * Math.sin(b * 11) * S);
        return [Math.cos(b) * w, T, Math.sin(b) * w + (Math.sin(b) > 0 ? i(T) - r(T) : 0) * Math.abs(Math.sin(b))];
      },
      x = new ia(1, 1, 132, 40),
      y = [];
    vt(x, b => {
      let S = -(b.x + 0.5) * 2 * Ue,
        T = 0.5 - b.y,
        w = g(S, T);
      y.push([S, T]), b.set(...w);
    });
    let M = 0;
    a(x, b => {
      let [S, T] = y[M++],
        w = T * 5.2 + 0.42 * Math.abs((S / (2 * Ue) * 18 % 1 + 1) % 1 - 0.5) * 2;
      b.copy([n, s, n, l, n, s, h][Math.floor(w + 0.2) % 7]);
    }), a(u(0.21, 0.034).scale(1, 1.3, 1), l, 0, 1.075, 0);
    for (let b = 0; b < 76; b++) {
      let S = b / 76 * 2 * Ue,
        T = g(S, 1);
      a(new ge(0.007, 0.0095, 0.062, 5), b % 2 ? s : n, T[0], T[1] - 0.026, T[2]);
    }
  }
  if (t === "candy") {
    let m = g => {
      let x = [];
      for (let y = 0; y <= 160; y++) {
        let M = y / 160 * 2 * Ue,
          b = M * 7 + g * Ue,
          S = 0.232 + 0.031 * Math.cos(b);
        x.push([Math.cos(M) * S, 1.04 + 0.036 * Math.sin(b) - 0.045 * Math.max(0, Math.sin(M)), Math.sin(M) * S]);
      }
      return x;
    };
    a(f(m(0), 0.039, 0.039, 220, 10), n), a(f(m(1), 0.039, 0.039, 220, 10), "#fbf8f1");
    for (let g of [-1, 1]) {
      let x = i(0.74) + 0.045,
        y = [],
        M = g * 0.085;
      y.push([M + g * 0.012, 0.56, x + 0.012], [M, 0.7, x], [M, 0.82, x - 0.02]);
      for (let w = 1; w <= 7; w++) {
        let E = w / 7 * Ue;
        y.push([M + g * 0.062 * (1 - Math.cos(E)), 0.83 + 0.07 * Math.sin(E) - (w === 7 ? 0.02 : 0), x - 0.028]);
      }
      let b = f(y, 0.029, 0.029, 90, 12),
        S = [];
      for (let w = 0; w <= 90; w++) for (let E = 0; E <= 12; E++) S.push((w / 90 * 8 + E / 12) % 1 < 0.5 ? 1 : 0);
      let T = 0;
      a(b, w => w.set(S[T++] ? n : "#fbf8f1"));
      for (let [w, E] of [[y[0], 0], [y[y.length - 1], 1]]) a(c(0.029, 12, 10), E ? n : "#fbf8f1", ...w);
      a(f([[M + g * 0.03, 1, i(0.98) + 0.03], [M + g * 0.05, 0.95, x - 0.02], [M + g * 0.06, 0.905, x - 0.03]], 0.008), l);
    }
  }
  if (t === "race") {
    a(vt(new Ke(0.218, 0.05, 16, 72).rotateX(Ue / 2), m => {
      let g = Math.atan2(m.z, m.x);
      m.y = m.y * 1.25 + 0.008 * Math.sin(g * 8);
    }), (m, g, x, y) => m.copy(Math.abs(x - 1.04) < 0.017 ? s : n), 0, 1.04, 0), a(c(0.066).scale(0.85, 1, 1), l, 0.2, 1.03, -0.13);
    for (let [m, g, x, y] of [[0.62, 0.1, 0.5, 0], [0.48, -0.1, 0.66, 2]]) {
      let M = [],
        b = vt(new Pi(1, 1, 1, 60, 24, 1), T => {
          let w = T.x + 0.5,
            E = T.y,
            A = 0.125 + 0.085 * w,
            D = 0.075 * w * Math.sin(w * 9 + y);
          M.push([w, E]), T.set(0.22 + x * w * 0.75 + D * 0.9 + T.z * 0.022, 1.03 + g * w + E * A + D * 0.55, -0.14 - m * w * 0.9 + T.z * 0.012);
        }),
        S = 0;
      a(b, T => {
        let [w, E] = M[S++];
        T.copy(w > 0.86 ? (Math.floor((w - 0.86) / 0.047) + Math.floor((E + 0.5) * 4)) % 2 ? s : new ie("#15181d") : Math.abs(E) < 0.13 ? s : n);
      });
    }
  }
  if (t === "fair") {
    let m = (x, y) => {
        let M = Math.abs(x - 0.5),
          b = Math.abs(y - 0.5),
          S = Math.max(M, b),
          T = Math.min(M, b);
        return S < 0.42 && (T < 0.055 || Math.abs(M - b) < 0.06) || Math.abs(S + T - 0.36) < 0.05 && T > 0.07;
      },
      g = [];
    for (let x = 0; x <= 34; x++) {
      let y = x / 34;
      g.push(new ae(0.252 + 0.062 * Math.sin(y * Ue) + 0.062 * (1 - y) ** 2, 0.885 + 0.285 * y));
    }
    a(new zu(g, 200), (x, y, M, b) => {
      let S = (M - 0.885) / 0.285,
        T = (Math.atan2(b, y) / (2 * Ue) * 9 + 9.75) % 1,
        w = S < 0.1 || S > 0.9;
      x.copy(w || S > 0.14 && S < 0.18 || S > 0.82 && S < 0.86 || S > 0.2 && S < 0.8 && m(T, (S - 0.2) / 0.6) ? s : n);
    }, 0, 0, 0.012), a(u(0.256, 0.026, 60), s, 0, 1.165, 0.012), a(u(0.314, 0.026, 60), s, 0, 0.89, 0.012);
    for (let [x, y] of [[-1, 0.66], [1, 0.59]]) {
      let M = i(y) + 0.06;
      a(f([[x * 0.03, 0.93, 0.33], [x * 0.05, 0.82, i(0.82) + 0.04], [x * 0.075, y + 0.05, M]], 0.011), s), a(d(0.072), x > 0 ? s : n, x * 0.078, y, M + 0.012);
    }
  }
  if (t === "leo") {
    let m = o("#e8c48a", 0.45),
      g = new ie("#1d130d"),
      x = [];
    for (let w = 0; w < 72; w++) x.push([w * 0.7549 % 1 * 2 * Ue, (w * 0.5698 + 0.13) % 1 * 2 * Ue, w]);
    let y = (w, E) => 1 + 0.045 * Math.sin(w.x * 95 + E) * Math.sin(w.y * 88) * Math.sin(w.z * 97 + 1) + 0.04 * Math.sin(w.x * 51 + w.y * 63 + w.z * 47),
      M = (w, E, A) => w.copy(E < 0.022 ? o("#5a3413", 0.6) : E < 0.042 && Math.sin(A * 2) > -0.7 ? g : m),
      b = 0.275,
      S = 0.093,
      T = new Ke(b, S, 40, 190).rotateX(Ue / 2);
    a(vt(T, w => {
      let E = y(w, 0),
        A = Math.atan2(w.z, w.x),
        D = Math.cos(A) * b,
        N = Math.sin(A) * b;
      w.set(D + (w.x - D) * E, w.y * E * 1.08 - 0.06 * Math.max(0, Math.sin(A)), N + (w.z - N) * E);
    }), (w, E, A, D) => {
      let N = Math.atan2(D, E),
        z = Math.atan2(A - 1.03 + 0.06 * Math.max(0, Math.sin(N)), Math.hypot(E, D) - b),
        G = 9,
        V = 0;
      for (let [k, H, $] of x) {
        let K = N - k,
          Te = z - H;
        K -= 2 * Ue * Math.round(K / (2 * Ue)), Te -= 2 * Ue * Math.round(Te / (2 * Ue));
        let ze = Math.hypot(K * b, Te * S);
        ze < G && (G = ze, V = Math.atan2(Te, K) + $);
      }
      M(w, G, V);
    }, 0, 1.03, 0);
    for (let w of [-1, 1]) {
      let E = w > 0 ? 0.43 : 0.5,
        A = 0.96,
        D = vt(new xe(1, 48, 60), N => {
          let z = A - E / 2 + N.y * E / 2,
            G = y(N, w);
          N.set(w * 0.115 + N.x * 0.093 * G, z, i(Math.max(0.3, z)) + 0.012 + N.z * 0.062 * G);
        });
      a(D, (N, z, G) => {
        let V = 9,
          k = 0;
        for (let H = 0; H < 22; H++) {
          let $ = z - w * 0.115 - ((H * 0.7549 + 0.2) % 1 - 0.5) * 0.19,
            K = G - (A - E * ((H * 0.5698 + 0.1) % 1)),
            Te = Math.hypot($, K);
          Te < V && (V = Te, k = Math.atan2(K, $) + H);
        }
        M(N, V, k), G < A - E + 0.075 && N.copy(g);
      });
    }
    a(new Ke(0.036, 0.012, 10, 26), "#e0ac3c", 0, 0.96, 0.372);
  }
  return _();
}
var Hw = ["surf", "balloons", "guitar", "key", "sushi", "chick"],
  Gw = [0, 0.64, -0.36];
function Ww(t, e, i) {
  let {
      add: r,
      M: a,
      W: n,
      mix: s,
      deep: o,
      light: l,
      gold: h,
      ball: c,
      dome: u,
      tor: f,
      tube: d,
      fuzz: _,
      done: p
    } = pr(e),
    v = m => {
      let g = new Ke(0.24, 0.02, 8, 26, Ue * 1.1).rotateY(Ue / 2).rotateX(-0.1);
      r(g, o, m * 0.2, 0.73, -0.14);
    };
  if (t === "surf") {
    let m = vt(c(1, 40, 60), g => {
      let x = g.y,
        y = 0.205 * Math.pow(Math.max(0, 1 - x * x), 0.08) * (1 - 0.12 * x);
      g.set(g.x * y, x * 0.72, g.z * 0.032 + 0.05 * x * x);
    });
    r(m.rotateZ(0.22), (g, x, y, M) => {
      let b = x * Math.cos(0.22) + (y - 0.72) * Math.sin(0.22),
        S = (y - 0.72) * Math.cos(0.22) - x * Math.sin(0.22);
      g.copy(Math.abs(b) < 0.012 ? o : S > 0.36 && S < 0.42 || S > 0.46 && S < 0.49 || S < -0.3 ? n : a);
    }, 0, 0.72, -0.475), r(new Gt(0.07, 0.17, 4).scale(0.16, 1, 1).rotateX(-1.9).rotateZ(0.22), o, 0.12, 0.2, -0.53), r(d([[-0.3, 0.92, -0.1], [-0.18, 0.95, -0.36], [0, 0.9, -0.53], [0.2, 0.8, -0.38], [0.33, 0.72, -0.12]], 0.017), o);
    for (let g of [-1, 1]) v(g);
  }
  if (t === "balloons") {
    let m = [[-0.27, 1.82, -0.5, a, 0.215], [0.25, 1.98, -0.56, l, 0.225], [0.02, 2.24, -0.42, s("#05070c", 0.22), 0.21]];
    for (let [g, x, y, M, b] of m) r(vt(c(b, 30, 24), S => {
      let T = Math.max(0, -S.y / b);
      S.x *= 1 - 0.32 * T * T, S.z *= 1 - 0.32 * T * T, S.y *= 1.16;
    }), M, g, x, y), r(new Gt(0.026, 0.035, 12), M, g, x - b * 1.2, y), r(c(b * 0.17).scale(0.7, 1.3, 0.3), "#ffffff", g - b * 0.42, x + b * 0.5, y + b * 0.78), r(d([[g, x - b * 1.2, y], [g * 0.75, x - b - 0.3, y + 0.03], [g * 0.2, 1.15, -0.46], [0, 0.82, -0.4]], 0.005, 0.005, 26, 5), "#e9eef1");
    r(c(0.045), h, 0, 0.8, -0.4);
    for (let g of [-1, 1]) v(g), r(d([[g * 0.2, 0.86, -0.32], [g * 0.1, 0.82, -0.39], [0, 0.8, -0.4]], 0.02), o);
  }
  if (t === "guitar") {
    let m = new Wa();
    m.moveTo(0, -0.24), m.bezierCurveTo(0.2, -0.26, 0.25, -0.05, 0.13, 0.02), m.bezierCurveTo(0.09, 0.06, 0.16, 0.12, 0.17, 0.24), m.bezierCurveTo(0.12, 0.2, 0.06, 0.17, 0, 0.17), m.bezierCurveTo(-0.06, 0.17, -0.12, 0.2, -0.17, 0.24), m.bezierCurveTo(-0.16, 0.12, -0.09, 0.06, -0.13, 0.02), m.bezierCurveTo(-0.25, -0.05, -0.2, -0.26, 0, -0.24);
    let g = [],
      x = (y, M, b = 0, S = 0, T = 0) => {
        y.translate(b, S, T), g.push([y, M]);
      };
    x(new Js(m, {
      depth: 0.05,
      bevelEnabled: !0,
      bevelSize: 0.014,
      bevelThickness: 0.014,
      bevelSegments: 3,
      curveSegments: 14
    }), a), x(new Ei(0.056, 0.62, 0.032, 2, 0.01), "#3b2416", 0, 0.42, 0.08), x(new Ei(0.1, 0.15, 0.03, 2, 0.012), o, 0, 0.79, 0.075);
    for (let y of [-0.08, 0, 0.07]) x(new Ei(0.1, 0.026, 0.016, 2, 0.006), "#14161a", 0, y, 0.07);
    x(new Ei(0.12, 0.024, 0.026, 2, 0.008), "#dfe5ea", 0, -0.145, 0.074);
    for (let y = 0; y < 7; y++) x(new Pi(0.056, 0.006, 0.004), "#d9c48a", 0, 0.26 + y * 0.062, 0.098);
    for (let y = 0; y < 4; y++) x(new ge(0.0022, 0.0022, 0.88, 4), "#ffffff", (y - 1.5) * 0.012, 0.29, 0.1);
    for (let y of [-1, 1]) for (let M = 0; M < 3; M++) x(c(0.014, 8, 6), "#dfe5ea", y * 0.063, 0.745 + M * 0.045, 0.075);
    for (let [y, M] of g) y.rotateY(Ue).rotateZ(-0.7).translate(-0.07, 0.56, -0.41), r(y, M);
    r(d([[-0.22, 0.44, -0.42], [-0.4, 0.62, -0.12], [-0.3, 0.82, 0.24], [0.02, 0.98, 0.29], [0.24, 1, 0.06], [0.24, 0.94, -0.3], [0.2, 0.86, -0.42]], 0.018, 0.018, 50), n);
  }
  if (t === "key" && (r(new ge(0.075, 0.095, 0.045, 26).rotateX(Ue / 2), a, 0, 0.64, -0.4), r(new Ke(0.075, 0.012, 10, 28), h, 0, 0.64, -0.425)), t === "sushi") {
    {
      let x = new Pi(1, 1, 1, 44, 60, 4),
        y = vt(x, M => {
          let b = M.x * 2,
            S = M.y * 2,
            T = M.z + 0.5,
            w = Math.pow(Math.max(0, 1 - Math.abs(b) ** 6), 0.35) * Math.pow(Math.max(0, 1 - Math.abs(S) ** 7), 0.35),
            E = 0.62 + S * 0.52,
            A = b * 1.08,
            D = i(E) * 0.98 + 0.03 + (1 - T) * 0.13 * (0.25 + 0.75 * w);
          M.set(Math.sin(A) * D, E, -Math.cos(A) * D - 0);
        });
      r(y, (M, b, S, T) => {
        let w = Math.sin((S + 0.55 * Math.abs(b)) * 46);
        M.set("#ff7f4a").lerp(new ie("#ffd9c2"), Fr(0.72, 0.92, w));
      });
    }
    let m = [];
    for (let x = 0; x <= 12; x++) {
      let y = 0.5 + x / 12 * 0.2;
      m.push(new ae(i(y), y));
    }
    let g = new zu(m, 72);
    r(vt(g, x => {
      let y = Math.atan2(x.x, -x.z),
        M = Fr(1.35, 0.95, Math.abs(y)),
        b = 1 + (0.025 + M * 0.155) / Math.hypot(x.x, x.z);
      x.x *= b, x.z = x.z * b + 0.05 * (1 - M);
    }), (x, y, M, b) => x.set("#17301f").lerp(new ie("#2c5236"), 0.5 + 0.5 * Math.sin(y * 70 + M * 120) * Math.sin(b * 90)));
  }
  if (t === "chick") {
    let m = new ie("#aab4bd"),
      g = new ie("#c9d1d8");
    r(_(0.2, 0.95, 1.15, 0.85), (x, y, M) => x.copy(m).lerp(g, Fr(0.6, 0.85, M)), 0, 0.74, -0.47), r(c(0.135, 30, 22), (x, y, M, b) => {
      let S = Math.abs(y),
        T = -(b + 0.49),
        w = T > 0.03 && M < 1.075 && S < 0.12 && Math.hypot(S - 0.05, M - 1.02) < 0.075;
      x.set(w ? "#f3f4f2" : "#22272d");
    }, 0, 1.02, -0.49);
    for (let x of [-1, 1]) r(c(0.02, 12, 10), "#0c0e11", x * 0.052, 1.035, -0.612), r(c(0.0065, 6, 5), "#ffffff", x * 0.048, 1.043, -0.63), r(_(0.07, 0.4, 1.2, 0.8).rotateZ(x * 0.55), m, x * 0.2, 0.86, -0.47);
    r(new Gt(0.022, 0.055, 12).rotateX(-Ue / 2), "#2a2622", 0, 1.005, -0.64), r(vt(new xe(0.265, 36, 20, 0, 2 * Ue, Ue * 0.45, Ue * 0.55), x => {
      x.y *= 1.2, x.z *= 0.88;
    }), a, 0, 0.75, -0.45), r(f(0.262, 0.022, 44).scale(1, 1, 0.88), l, 0, 0.765, -0.45);
    for (let x of [-1, 1]) v(x);
  }
  return p();
}
function Xw() {
  let {
      add: t,
      gold: e,
      ball: i,
      done: r
    } = pr(0),
    a = "#f0c35a";
  t(new ge(0.024, 0.024, 0.24, 16).rotateX(Ue / 2), e, 0, 0, -0.14);
  for (let n of [-1, 1]) t(new Ke(0.088, 0.03, 12, 34).scale(1, 0.9, 0.8), a, n * 0.115, 0, -0.29);
  return t(i(0.045), e, 0, 0, -0.28), r();
}
var {
    sin: gi,
    cos: Ja,
    PI: Lt,
    min: Lr,
    max: Ka,
    abs: lo,
    hypot: fl
  } = Math,
  os = (t, e, i) => new L(t, e, i),
  la = 0.68,
  ho = (t, e, i = 0) => t.rotateY(e * la).translate(e * (0.127 + i * gi(la)), 0.19, 0.188 + i * Ja(la)),
  C1 = ["clogs", "sandals", "bunny", "clown", "heels"];
function hh(t, e, i) {
  let {
    add: r,
    M: a,
    W: n,
    mix: s,
    deep: o,
    light: l,
    ball: h,
    tor: c,
    tube: u,
    fuzz: f,
    done: d
  } = pr(e);
  if (t === "clogs") {
    r(vt(h(1, 30, 22), _ => {
      let p = _.z;
      _.set(_.x * (0.105 + 0.022 * p), _.y > 0 ? _.y * (0.085 + 0.02 * p) : _.y * 0.03, p * 0.19);
    }), a, 0, 0.032, 0.07), r(new ge(0.066, 0.06, 0.05, 24).scale(1, 1, 1.1), o, 0, 0.095, -0.03), r(h(1).scale(0.121, 0.016, 0.2), l, 0, 0.012, 0.07);
    for (let [_, p] of [[-0.05, 0.1], [0, 0.1], [0.05, 0.1], [-0.028, 0.15], [0.028, 0.15], [0, 0.195]]) r(h(0.0125, 10, 8).scale(1, 0.7, 1), o, _, 0.03 + 0.1 * Math.sqrt(Ka(0, 1 - ((p - 0.07) / 0.19) ** 2 - (_ / 0.12) ** 2)), p);
    r(new Ke(0.088, 0.017, 8, 24, Lt).rotateX(-Lt / 2 - 0.35).rotateY(0), l, 0, 0.085, -0.045);
    for (let _ of [-1, 1]) r(h(0.02, 10, 8), n, _ * 0.09, 0.085, -0.04);
  }
  if (t === "sandals") {
    r(h(1, 26, 18).scale(0.082, 0.06, 0.16), n, 0, 0.066, 0.07), r(new ge(0.062, 0.07, 0.1, 24, 6), (_, p, v) => _.copy(v > 0.125 && v < 0.145 ? a : n), 0, 0.11, -0.03), r(c(0.063, 0.012, 26), n, 0, 0.16, -0.03), r(new Ei(0.2, 0.036, 0.4, 3, 0.017), "#6b4327", 0, 0.018, 0.07);
    for (let _ of [0, 0.12]) r(new Ke(0.086, 0.021, 8, 26, Lt).scale(1, 0.92, 1.5), "#8a5a34", 0, 0.03, _);
    r(new Ei(0.03, 0.03, 0.02, 2, 0.005), "#d9b24a", i * 0.075, 0.09, 0.12);
  }
  if (t === "bunny") {
    let _ = s("#ffffff", 0.62);
    r(f(0.13, 0.88, 0.62, 1.38), _, 0, 0.066, 0.08);
    for (let p of [-1, 1]) r(h(1, 14, 18).scale(0.026, 0.1, 0.018).rotateX(-0.7).rotateZ(p * -0.28), _, p * 0.045, 0.185, 0.125), r(h(1, 12, 14).scale(0.014, 0.075, 0.01).rotateX(-0.7).rotateZ(p * -0.28), "#ff9db3", p * 0.047, 0.194, 0.139), r(h(0.0165, 12, 10), "#14161a", p * 0.045, 0.112, 0.2), r(h(0.0055, 8, 6), "#ffffff", p * 0.041, 0.119, 0.2145), r(h(0.02, 10, 8).scale(1, 0.6, 0.5), "#ffc2cf", p * 0.074, 0.083, 0.214);
    r(h(0.0175, 12, 10).scale(1.2, 0.8, 1), "#ff6f91", 0, 0.09, 0.252), r(f(0.05), n, 0, 0.09, -0.12);
  }
  if (t === "clown") {
    r(vt(h(1, 34, 24), _ => {
      let p = _.z,
        v = 0.5 + 0.5 * p;
      _.set(_.x * (0.082 + 0.06 * v * v), _.y > 0 ? _.y * (0.07 + 0.05 * v * v) : _.y * 0.03, p * 0.31);
    }), (_, p, v, m) => m > 0.24 ? _.set("#ffd23f") : _.copy(a), 0, 0.034, 0.17), r(new ge(0.07, 0.08, 0.09, 24), a, 0, 0.1, -0.03), r(c(0.07, 0.016, 26), n, 0, 0.148, -0.03), r(h(1).scale(0.15, 0.015, 0.325), "#2a1c18", 0, 0.01, 0.17);
    for (let _ of [0.045, 0.09, 0.135]) r(new dr(0.0085, 0.075, 4, 8).rotateZ(Lt / 2 + 0.2 * (_ * 100 % 2 > 1 ? 1 : -1)), n, 0, 0.125 - _ * 0.12, _);
    for (let _ of [-1, 1]) r(new Ke(0.026, 0.0085, 8, 18).scale(1.3, 0.8, 1).rotateX(-0.5).rotateZ(_ * 0.3), n, _ * 0.036, 0.142, 0.05);
  }
  if (t === "heels") {
    let _ = "#e0142f";
    r(vt(new Pi(1, 1, 1, 8, 1, 26), p => {
      let v = p.z + 0.5,
        m = 0.135 * (1 - pl(0.12, 0.72, v)),
        g = 0.058 + 0.032 * gi(Lr(1, v * 1.15) * Lt * 0.62) - 0.055 * pl(0.72, 1, v);
      p.set(p.x * 2 * g, m + 0.012 + p.y * 0.022, -0.1 + v * 0.4);
    }), "#1c1014"), r(vt(h(1, 24, 16), p => {
      let v = p.z;
      p.set(p.x * (0.078 - 0.03 * Ka(0, v)), Ka(0, p.y) * 0.062, v * 0.11);
    }), _, 0, 0.018, 0.2), r(vt(new ge(0.07, 0.068, 0.085, 24, 4, !0, Lt * 0.42, Lt * 1.16), p => {
      p.z *= 1.15;
    }), _, 0, 0.185, -0.03), r(h(1, 16, 10).scale(0.066, 0.02, 0.075), _, 0, 0.148, -0.03), r(new ge(0.03, 0.0085, 0.14, 14), _, 0, 0.07, -0.085), r(new Ke(0.066, 0.009, 8, 26).rotateX(Lt / 2 - 0.15), _, 0, 0.225, -0.03), r(h(0.017, 10, 8), "#ffd76a", i * 0.067, 0.226, -0.02);
  }
  return d();
}
var pl = (t, e, i) => (i = Lr(1, Ka(0, (i - t) / (e - t))), i * i * (3 - 2 * i)),
  qw = ["plunger", "mullet", "lights", "driver"];
function Yw(t, e) {
  let {
      add: i,
      M: r,
      W: a,
      mix: n,
      deep: s,
      light: o,
      gold: l,
      ball: h,
      dome: c,
      tor: u,
      tube: f,
      fuzz: d,
      done: _
    } = pr(e),
    p = 0.03;
  if (t === "plunger") {
    let v = n("#c0261d", 0.55);
    i(vt(new xe(1, 36, 20, 0, 2 * Lt, 0, Lt / 2), g => {
      let x = fl(g.x, g.z),
        y = 0.196 * (1 + 0.1 * pl(0.75, 1, x));
      g.set(g.x * y, g.y * 0.17 + 0.02 * gi(x * 6), g.z * y);
    }), v, 0, 0.29, p), i(u(0.21, 0.022, 44), n("#7d1510", 0.6), 0, 0.29, p), i(new ge(0.045, 0.062, 0.06, 20), v, 0, 0.48, p);
    let m = new ge(0.021, 0.024, 0.46, 16);
    i(m.rotateZ(-0.1), "#c98f55", 0.022, 0.71, p), i(h(0.026, 14, 10), "#b47a43", 0.045, 0.94, p);
  }
  if (t === "mullet") {
    let v = new ie("#8a5a2b"),
      m = (g, x, y, M) => g.copy(v).lerp(new ie("#c78d4a"), 0.5 + 0.5 * gi(x * 95 + M * 30));
    i(vt(c(0.212, 0.86, 44, 20), g => g.multiplyScalar(1 + 0.022 * gi(Math.atan2(g.x, g.z) * 17))), m, 0, 0.24, p);
    for (let g = 0; g < 7; g++) {
      let x = (g / 6 - 0.5) * 1.5;
      i(new Gt(0.036, 0.13, 10).rotateX(0.9).translate(0, 0.045, 0).rotateY(x), m, gi(x) * 0.17, 0.335 + 0.03 * Ja(x * 2), p + Ja(x) * 0.15);
    }
    i(vt(new xe(1, 60, 34), g => {
      let x = (1 - g.y) / 2,
        y = Math.sqrt(Ka(1e-6, 1 - g.y * g.y)),
        M = g.x / y,
        b = g.z / y,
        S = M * (1.28 - 0.42 * x) * Lr(1, 0.55 + 6 * x),
        T = 0.206 + 0.05 * pl(0.3, 0.55, x) + 0.09 * x * x + 0.12 * pl(0.72, 1, x) + (b > 0 ? 0.045 : 0) * Lr(1, 9 * (1 - x) + 0.3) + (b > 0 ? 0.012 * gi(M * 17) : 0),
        w = 0.36 - x * (0.6 + 0.05 * Ja(M * 17) - 0.1 * M * M);
      g.set(gi(Lt + S) * T, w, p + Ja(Lt + S) * T);
    }), m), i(u(0.214, 0.014, 44).scale(1, 1.7, 1), r, 0, 0.292, p);
  }
  if (t === "lights") {
    i(new ge(0.09, 0.15, 0.05, 24), "#3a3f47", 0, 0.36, p), i(new Ei(0.2, 0.52, 0.17, 4, 0.04), n("#1d2126", 0.75), 0, 0.64, p);
    for (let v = 0; v < 3; v++) {
      let m = 0.8 - v * 0.16;
      i(new ge(0.066, 0.066, 0.02, 24).rotateX(Lt / 2), "#0f1114", 0, m, p + 0.084), i(new Ke(0.068, 0.011, 8, 22, Lt).scale(1, 1, 4), r, 0, m, p + 0.112), i(h(1, 18, 12).scale(0.052, 0.052, 0.02), ["#541a18", "#54441a", "#1b4a26"][v], 0, m, p + 0.094);
    }
  }
  return t === "driver" && (i(u(0.13, 0.03, 34), s, 0, 0.37, p), i(new ge(0.13, 0.16, 0.05, 30), r, 0, 0.35, p), i(new ge(0.011, 0.011, 0.2, 10).rotateX(-0.6), "#4b5058", 0, 0.44, p + 0.17)), _();
}
function jw(t) {
  let {
    add: e,
    M: i,
    W: r,
    ball: a,
    tor: n,
    tube: s,
    done: o
  } = pr(t);
  e(a(1, 26, 20).scale(0.1, 0.125, 0.095), (l, h, c, u) => l.set(u > 0.03 && fl(h, (c - 0.09) * 0.8) < 0.07 ? "#f6f8fa" : "#1c2026"), 0, 0.11, 0), e(a(0.078, 24, 18), "#1c2026", 0, 0.265, 0);
  for (let l of [-1, 1]) e(a(0.019, 12, 10), "#ffffff", l * 0.034, 0.278, 0.064), e(a(0.0095, 10, 8), "#0b0c0e", l * 0.034, 0.279, 0.0795), e(s([[l * 0.095, 0.17, 0.01], [l * 0.115, 0.15, 0.07], [l * 0.07, 0.15, 0.165]], 0.026, 0.017, 12, 8), "#1c2026"), e(a(1, 12, 8).scale(0.035, 0.016, 0.055), "#f0932b", l * 0.05, 0, 0.085);
  return e(new Gt(0.019, 0.055, 12).rotateX(Lt / 2), "#f0932b", 0, 0.25, 0.095), e(n(0.074, 0.02, 26), i, 0, 0.2, 0), e(new xe(0.083, 22, 10, 0, 2 * Lt, 0, Lt / 2), i, 0, 0.283, 0), e(a(1, 14, 8).scale(0.05, 0.01, 0.05), i, 0, 0.285, -0.1), o();
}
function Zw(t) {
  let {
    add: e,
    M: i,
    W: r,
    ball: a,
    tor: n,
    done: s
  } = pr(t);
  e(new Ke(0.075, 0.0135, 10, 30), "#22262c");
  for (let o of [0, 2.09, 4.19]) e(new ge(0.008, 0.008, 0.07, 8).translate(0, 0.037, 0).rotateZ(o), "#8d99a6");
  return e(a(0.02, 12, 10), i), s();
}
var Jw = ["clownnose", "googly", "cukes", "dork", "grill", "laser"],
  I1 = ["shades", "goggles", "googly", "cukes", "dork"];
function Kw(t, e) {
  let {
    add: i,
    M: r,
    W: a,
    mix: n,
    deep: s,
    gold: o,
    ball: l,
    tor: h,
    tube: c,
    fuzz: u,
    done: f
  } = pr(e);
  if (t === "clownnose" && (i(l(0.077, 28, 20), "#ff2f2f", 0, 0.142, 0.325), i(l(0.016, 10, 8).scale(1.3, 0.8, 0.6), "#ffd9d9", -0.027, 0.177, 0.383)), t === "googly") for (let d of [-1, 1]) {
    let _ = d < 0 ? 0.092 : 0.076;
    i(ho(l(1, 26, 18).scale(_, _, 0.034), d, 0.012), "#ffffff"), i(ho(new Ke(_, 0.0065, 8, 34), d, 0.012), "#22262c");
  }
  if (t === "cukes") for (let d of [-1, 1]) {
    let _ = (p, v = 0, m = 0, g = 0) => ho(p.translate(v, m, g), d, 0.012);
    i(_(new ge(0.08, 0.08, 0.026, 30).rotateX(Lt / 2)), "#2f7d32"), i(_(new ge(0.071, 0.071, 0.03, 30).rotateX(Lt / 2)), "#c9ec9f"), i(_(new ge(0.043, 0.043, 0.033, 6).rotateX(Lt / 2)), "#e4f7c6");
    for (let p = 0; p < 6; p++) i(_(l(1, 8, 6).scale(0.005, 0.0125, 0.004).translate(0, 0.031, 0).rotateZ(p / 6 * 2 * Lt), 0, 0, 0.0165), "#9cc66b");
  }
  if (t === "dork") {
    for (let d of [-1, 1]) {
      i(ho(new Ke(0.07, 0.0135, 10, 32), d, 0.006), "#a86a35"), i(new Pi(0.012, 0.016, 0.2).rotateY(d * 0.12), "#a86a35", d * 0.205, 0.2, 0.06);
      for (let _ = 0; _ < 5; _++) i(ho(l(1, 10, 8).scale(0.024, 0.019, 0.02).translate((_ - 2) * 0.026, 0.098 - lo(_ - 2) * 0.006, 0.012), d), "#7a4a26");
      for (let _ = 0; _ < 6; _++) i(l(1, 10, 8).scale(0.024, 0.03, 0.02), "#7a4a26", d * (0.012 + _ * 0.022), 0.052 - _ * 0.004, 0.292 - _ * _ * 0.0035);
    }
    i(new Ke(0.045, 0.012, 8, 16, Lt), "#a86a35", 0, 0.19, 0.236), i(l(1, 22, 16).scale(0.052, 0.062, 0.1), "#ffb39a", 0, 0.137, 0.32);
    for (let d of [-1, 1]) i(l(0.03, 14, 10), "#ff9f85", d * 0.036, 0.115, 0.335);
  }
  if (t === "grill") {
    i(vt(new Gt(0.066, 0.2, 26, 12).rotateX(Lt / 2), d => {
      let _ = (d.z + 0.1) / 0.2;
      d.y = d.y * 0.86 - 0.018 * _ * _;
    }), (d, _, p, v) => d.set("#ffcf40").lerp(new ie("#b8860b"), lo(p - 0.138 + 0.01) < 0.0075 ? 0.9 : 0), 0, 0.144, 0.302);
    for (let d of [-1, 1]) for (let _ = 0; _ < 4; _++) {
      let p = 0.15 + _ * 0.17,
        v = 0.066 * (1 - p);
      i(new ku(0.0145 - _ * 0.0015), _ % 2 ? "#bdf3ff" : "#ffffff", d * v * 0.92, 0.158 - _ * 0.004, 0.202 + p * 0.2);
    }
    i(new ku(0.02), "#ff5470", 0, 0.188, 0.24);
  }
  if (t === "laser") for (let d of [-1, 1]) i(ho(new Ke(0.058, 0.011, 10, 28), d, 0.01), "#30343c");
  return f();
}
var $w = ["shame", "seat"];
function Qw(t, e) {
  let {
    add: i,
    M: r,
    W: a,
    mix: n,
    deep: s,
    ball: o,
    tor: l,
    tube: h,
    done: c
  } = pr(e);
  if (t === "shame") {
    i(l(0.23, 0.03, 44), r, 0, 1, 0), i(l(0.47, 0.0135, 60), a, 0, 1.4, 0.02);
    for (let u = 0; u < 3; u++) i(new Pi(0.035, 0.05, 0.012).translate(0, 1.07, 0.275).rotateY(Lt + (u - 1) * 0.35), r);
  }
  if (t === "seat") {
    i((u => u.rotateX(0.2))(vt(new Ke(0.31, 0.075, 14, 54).rotateX(Lt / 2), u => (u.y *= 0.42, u.z *= u.z > 0 ? 1.2 : 1))), a, 0, 0.99, 0.02), i(vt(o(1, 36, 24), u => u.set(u.x * 0.33, u.y * 0.4, u.z * 0.022)).rotateX(-0.16), (u, f, d) => u.copy(fl(f / 0.33, (d - 1.42) / 0.4) > 0.86 ? n("#ffffff", 0.55) : a), 0, 1.42, -0.4);
    for (let u of [-1, 1]) i(new ge(0.022, 0.022, 0.06, 12).rotateZ(Lt / 2), "#aab5c0", u * 0.12, 1.06, -0.32);
  }
  return c();
}
var eS = ["kickme", "tp", "potty"],
  tS = {
    K: "101,110,100,110,101",
    I: "111,010,010,010,111",
    C: "111,100,100,100,111",
    M: "10001,11011,10101,10001,10001",
    E: "111,100,110,100,111"
  },
  Rd = t => t.rotateZ(0.09).rotateX(0.1).translate(0, 0.63, -0.455);
function iS() {
  let {
    add: t,
    done: e
  } = pr(0);
  return ["KICK", "ME"].forEach((i, r) => {
    let a = [...i].map(s => tS[s].split(",")),
      n = -a.reduce((s, o) => s + o[0].length + 1, -1) / 2;
    for (let s of a) s.forEach((o, l) => [...o].forEach((h, c) => {
      if (h !== "1") return;
      let u = (n + c + 0.5) * 0.0245;
      t(Rd(new Pi(0.0245 * 1.04, 0.0245 * 1.04, 0.01).translate(-u, 0.155 - r * 0.175 - l * 0.0245, 1.1 * u * u - 0.009)), r ? "#d8232a" : "#1a1a1a");
    })), n += s[0].length + 1;
  }), e();
}
function rS(t, e, i) {
  let {
    add: r,
    M: a,
    W: n,
    mix: s,
    deep: o,
    light: l,
    ball: h,
    tor: c,
    tube: u,
    done: f
  } = pr(e);
  if (t === "kickme" && (r(Rd(vt(new Pi(0.5, 0.4, 0.012, 14, 10, 1), d => d.z += 1.1 * d.x * d.x)), "#fffdf2"), r(Rd(new Pi(0.13, 0.05, 0.012).rotateZ(-0.3).translate(0, 0.2, 0)), "#e8d48a")), t === "tp") {
    r(new ge(0.115, 0.115, 0.19, 34).rotateZ(Lt / 2), (x, y, M, b) => x.set(lo(y) > 0.09 && fl(M - 0.5, b + 0.5) < 0.045 ? "#a9835a" : "#ffffff"), 0, 0.5, -0.5);
    for (let x of [-1, 1]) r(new ge(0.041, 0.041, 0.012, 22).rotateZ(Lt / 2), "#a9835a", x * 0.096, 0.5, -0.5);
    r(c(0.43, 0.02, 50), o, 0, 0.5, -0.01);
    let d = 60,
      _ = new ia(1, 1, 6, d),
      p = _.attributes.position,
      v = new Xn([os(0, 0.5, -0.617), os(0, 0.3, -0.625), os(0.02, 0.09, -0.65), os(0.05, 0.03, -0.78), os(-0.03, 0.045, -0.95), os(0.07, 0.025, -1.12), os(0, 0.05, -1.3)]);
    for (let x = 0; x < p.count; x++) {
      let y = 0.5 - p.getY(x),
        M = v.getPoint(y),
        b = y > 0.99 ? 0.02 * gi(p.getX(x) * 40) : 0;
      p.setXYZ(x, M.x + p.getX(x) * 0.185, M.y + 0.006 * gi(p.getX(x) * 7 + y * 22), M.z + b);
    }
    _.computeVertexNormals();
    let m = _.clone();
    m.setIndex([...m.index.array].reverse()), m.computeVertexNormals();
    let g = (x, y, M, b) => x.set(lo((b * 6.2 % 1 + 1) % 1 - 0.5) < 0.05 && b < -0.7 ? "#c9d3dc" : "#ffffff");
    r(_, g), r(m, g);
  }
  if (t === "potty") {
    let d = (_, p, v, m, g, x, y, M = 0.02) => r(new Ei(_, p, v, 3, M), y, m, g, x);
    d(0.56, 0.94, 0.42, 0, 0.72, -0.58, a, 0.03), d(0.6, 0.07, 0.46, 0, 1.2, -0.58, n, 0.03), r(h(1, 26, 12).scale(0.27, 0.07, 0.2), n, 0, 1.23, -0.58), d(0.6, 0.06, 0.46, 0, 0.26, -0.58, o), d(0.4, 0.76, 0.03, 0, 0.7, -0.79, l, 0.012), d(0.24, 0.07, 0.012, 0, 0.99, -0.808, o, 0.004), d(0.04, 0.1, 0.03, -0.15, 0.66, -0.812, "#8d99a6", 0.01), r(new ge(0.062, 0.062, 0.012, 28).rotateX(Lt / 2), "#ffe08a", 0, 0.84, -0.81), r(new ge(0.052, 0.052, 0.014, 28).rotateX(Lt / 2), l, -0.028, 0.853, -0.812), r(new ge(0.022, 0.022, 0.2, 12), "#4b5058", 0.2, 1.33, -0.66);
    for (let _ of [-1, 1]) r(new Ke(0.24, 0.024, 8, 26, Lt * 1.1).rotateY(Lt / 2).rotateX(-0.1), o, _ * 0.2, 0.73, -0.14);
  }
  return f();
}
var er = null,
  Cd = {};
function aS(t, e, i) {
  er ||= {
    pupil: (() => {
      let {
        add: n,
        ball: s,
        done: o
      } = pr(0);
      return n(s(1, 18, 12).scale(1, 1, 0.3), "#0b0c0e"), n(s(0.24, 10, 8), "#ffffff", -0.3, 0.35, 0.22), o();
    })(),
    ink: new at({
      vertexColors: !0,
      roughness: 0.3
    }),
    lamps: ["#ff3b30", "#ffc21f", "#38e06b"].map(n => new ai({
      color: n,
      toneMapped: !1
    })),
    lamp: new xe(1, 20, 14).scale(0.054, 0.054, 0.03),
    eye: new xe(1, 20, 14).scale(0.052, 0.052, 0.026),
    beam: new ge(0.013, 0.02, 1, 10, 1, !0).translate(0, 0.5, 0).rotateX(Lt / 2),
    halo: new ge(0.034, 0.05, 1, 12, 1, !0).translate(0, 0.5, 0).rotateX(Lt / 2),
    red: new ai({
      color: "#ff2a1f",
      toneMapped: !1
    }),
    aura: new ai({
      color: "#ff4a2a",
      transparent: !0,
      opacity: 0.35,
      depthWrite: !1,
      toneMapped: !1,
      blending: tc
    }),
    plastic: new at({
      color: "#eefaff",
      transparent: !0,
      opacity: 0.36,
      roughness: 0.2,
      side: Hi,
      depthWrite: !1
    }),
    cone: new ge(0.47, 0.235, 0.4, 48, 1, !0).translate(0, 1.2, 0.01)
  };
  let r = {},
    a = (n, s, o, l = {}) => {
      let h = Qn(s, o, l);
      return n.add(h), h;
    };
  return e.e === "googly" && t.spec && (r.pupils = [-1, 1].map(n => a(t.spec, er.pupil, er.ink))), e.e === "laser" && (r.eyes = [-1, 1].map(n => {
    let s = a(t.head, er.eye, er.red);
    return s.rotation.y = n * la, s.position.set(n * (0.127 + 0.008 * gi(la)), 0.19, 0.188 + 0.008 * Ja(la)), s;
  }), r.beams = [-1, 1].map(n => {
    let s = new Mt();
    return s.position.set(n * 0.133, 0.19, 0.2), s.rotation.y = n * 0.1, a(s, er.beam, er.red), a(s, er.halo, er.aura, {
      order: 5
    }), t.head.add(s), s;
  })), e.h === "lights" && t.hat && (r.lamp = a(t.hat, er.lamp, er.lamps[0])), e.h === "driver" && t.hat && (r.man = new Mt(), r.man.position.set(0, 0.37, 0.02), t.hat.add(r.man), a(r.man, Cd["d" + i] ||= jw(i), er.ink, {
    cast: !0,
    mirror: !0
  }), r.wheel = a(t.hat, Cd["w" + i] ||= Zw(i), er.ink, {
    cast: !0
  }), r.wheel.position.set(0, 0.535, 0.235)), e.x === "kickme" && a(t.torso, Cd.kick ||= iS(), er.ink), e.p === "shame" && a(t.torso, er.cone, er.plastic, {
    order: 4
  }), Object.keys(r).length ? r : null;
}
function nS(t, e, i, r) {
  let a = Lr(4, fl(e.x - (t.x ?? e.x), e.z - (t.z ?? e.z)) / Ka(0.001, r)),
    n = Ka(-6, Lr(6, (gi(e.yaw - (t.yaw ?? e.yaw)) || 0) / Ka(0.001, r)));
  t.x = e.x, t.z = e.z, t.yaw = e.yaw;
  let s = i + (e.seed || 0) * 3;
  if (t.pupils && (t.sh = (t.sh || 0) + (Lr(1, a * 0.5 + lo(e.sv || 0) * 0.3 + (e.moodT > 0 ? 0.7 : 0)) - (t.sh || 0)) * Lr(1, r * 6), t.a = (t.a || 0) + r * (0.7 + 13 * t.sh), t.pupils.forEach((o, l) => {
    let h = l ? 1 : -1,
      c = l ? 0.076 : 0.092,
      u = l ? -t.a * 1.27 + 1 : t.a,
      f = c * 0.47,
      d = Ja(u) * f,
      _ = (t.sh > 0.15 ? gi(u) : -0.55 + 0.45 * gi(u)) * f,
      p = 0.04 - 0.35 * (d * d + _ * _) / c;
    o.scale.setScalar(c * 0.45), o.rotation.y = h * la, o.position.set(h * 0.127 + d * Ja(la) + h * p * gi(la), 0.19 + _, 0.188 - h * d * gi(la) + p * Ja(la));
  })), t.beams) {
    let o = s % 5.5 / 5.5,
      l = (e.moodT > 0 ? gi(s * 9) > -0.2 : o < 0.16) && !(e.doze > 0.5);
    t.on = (t.on || 0) + ((l ? 1 : 0) - (t.on || 0)) * Lr(1, r * 22);
    for (let h of t.beams) h.visible = t.on > 0.04, h.scale.set(1 + 0.25 * gi(i * 60), 1 + 0.25 * gi(i * 60), 1.15 * t.on);
    for (let h of t.eyes) h.scale.setScalar(1 + 0.12 * gi(s * 7) + 0.25 * t.on);
  }
  if (t.lamp) {
    let o = s % 7,
      l = o < 3 ? 0 : o < 6 ? 2 : 1;
    t.lamp.mat = er.lamps[l], t.lamp.position.set(0, 0.8 - l * 0.16, 0.03 + 0.099);
  }
  if (t.man) {
    t.lean = (t.lean || 0) + (Ka(-0.5, Lr(0.5, n * 0.16)) - (t.lean || 0)) * Lr(1, r * 7);
    let o = 0.16 * gi(s * 1.7);
    t.man.rotation.set(0.03 * gi(s * 11) * Lr(1, a), 0.5 * o, -t.lean - o * 0.4), t.man.position.y = 0.37 + 0.02 * lo(gi(s * 10)) * Lr(1, a), t.wheel.rotation.set(-0.6, 0, (t.lean * 2.4 + o * 2.6) * -1);
  }
}
var ch = 14,
  Id = 15,
  L1 = 16,
  Ld = 17,
  uh = {
    [ch]: 7.4,
    [Id]: 7.4,
    [L1]: 3.5,
    [Ld]: 4.2
  },
  {
    sin: We,
    cos: xr,
    PI: vi,
    min: En,
    max: sr,
    abs: Br,
    hypot: dh,
    random: mr
  } = Math,
  pe = (t, e, i) => {
    let r = En(1, sr(0, (i - t) / (e - t)));
    return r * r * (3 - 2 * r);
  },
  Bi = (t, e, i) => i > t && i < e ? We((i - t) / (e - t) * vi) : 0,
  ls = (t, e) => e <= t ? 0 : 1 - Math.exp(-(e - t) * 11) * xr((e - t) * 19),
  fh = (t, e, i) => t + (e - t) * i,
  tr = () => mr() - 0.5,
  St = (t, e) => {
    let i = t.attributes.position,
      r = new Float32Array(i.count * 3),
      a = new ie();
    for (let n = 0; n < i.count; n++) typeof e == "string" ? a.set(e) : e(a, i.getX(n), i.getY(n), i.getZ(n)), a.toArray(r, n * 3);
    return t.setAttribute("color", new ei(r, 3)), t;
  },
  yr = t => Si(t.map(e => e.index ? e.toNonIndexed() : e)),
  Xi = (t, e, i, r, a, n, s = 18, o = 14) => new xe(1, s, o).scale(r, a, n).translate(t, e, i),
  ph = "#d3a273",
  sS = "#c08a59",
  co = "#fbf6ec",
  P1 = "#241c1c";
function oS() {
  let t = (_, p) => 0.13 * We(_ * 31 + 1) * We(p * 27) + 0.07 * We(_ * 53 + p * 41),
    e = new xe(1, 44, 34),
    i = e.attributes.position;
  for (let _ = 0; _ < i.count; _++) {
    let p = i.getX(_),
      v = i.getY(_),
      m = i.getZ(_),
      g = 1 - 0.24 * pe(0.25, -0.45, m) + 0.12 * pe(-0.5, -0.8, m);
    i.setXYZ(_, p * 0.125 * g, v * 0.145 * g + 0.05 * pe(0.1, -0.7, v) * pe(0.3, -0.4, m), m * 0.3 - 0.17);
  }
  e.computeVertexNormals();
  let r = yr([St(e, (_, p, v, m) => {
      let g = dh((m + 0.17) / 0.15, (v - 0.035) / 0.095) + t(m, v),
        x = dh((m + 0.42) / 0.07, (v - 0.06) / 0.07) + t(m, v);
      _.set(g < 1 && Br(p) > 0.02 || x < 1 ? ph : co);
    })]),
    a = yr([St(new ge(0.074, 0.102, 0.3, 24, 8).translate(0, 0.13, 0), (_, p, v, m) => _.set(v > 0.16 && m < 0.02 ? ph : co)), St(new Ke(0.087, 0.017, 10, 28).rotateX(vi / 2).translate(0, 0.17, 0), "#e2473f"), St(new ge(0.024, 0.024, 0.01, 16).rotateX(vi / 2).translate(0, 0.135, 0.105), "#ffcf3f")]),
    n = St(Xi(0, 0, 0, 0.122, 0.112, 0.125, 40, 30), (_, p, v, m) => {
      let g = 0.02 + 0.026 * pe(0.09, -0.02, v);
      _.set(Br(p) < g && m > -0.02 || v < -0.055 ? co : ph);
      let x = dh(Br(p) - 0.062, (v - 0.012) * 1.15);
      m > 0.04 && x < 0.047 && _.lerp(new ie(P1), 0.75);
    }),
    s = new xe(1, 30, 22),
    o = s.attributes.position;
  for (let _ = 0; _ < o.count; _++) {
    let p = o.getZ(_),
      v = 1 - 0.27 * pe(-0.4, 1, p);
    o.setXYZ(_, o.getX(_) * 0.078 * v, o.getY(_) * 0.066 * v - 0.036, p * 0.14 + 0.135);
  }
  s.computeVertexNormals();
  let l = St(s, (_, p, v, m) => {
      _.set("#fffaf2").lerp(new ie("#f3c0b8"), 0.6 * pe(0.17, 0.25, m)), p < -0.04 && dh((m - 0.14) / 0.028, (v + 0.063) / 0.013) < 1 && _.set(P1), v < -0.082 && m > 0.16 && _.set("#4a3a38");
    }),
    h = [n, l, St(Xi(0, -0.012, 0.264, 0.038, 0.032, 0.03), "#1d1718"), St(Xi(0.012, 0.007, 0.286, 0.01, 0.006, 0.006, 8, 6), "#8a8288")];
  for (let _ of [-1, 1]) h.push(St(Xi(_ * 0.061, 0.014, 0.098, 0.031, 0.03, 0.02), "#171012"), St(Xi(_ * 0.0625, 0.014, 0.107, 0.021, 0.022, 0.016), "#7a4526"), St(Xi(_ * 0.0635, 0.013, 0.116, 0.012, 0.013, 0.009), "#0d0909"), St(Xi(_ * 0.0635 + 0.008, 0.023, 0.1235, 0.0055, 0.0055, 0.004, 8, 6), "#ffffff"));
  let c = (_, p, v, m) => {
      let g = new Xn(_.map(N => new L(...N))),
        x = 22,
        y = 10,
        M = new xe(1, 2 * y, x),
        b = M.attributes.position,
        S = new Float32Array(b.count * 3),
        T = new L(...v).normalize(),
        w = new L(),
        E = new L(),
        A = new ie(),
        D = new ie("#dba08c");
      for (let N = 0; N < b.count; N++) {
        let z = Math.floor(N / (2 * y + 1)),
          G = N % (2 * y + 1),
          V = z / x,
          k = g.getPoint(V),
          H = g.getTangent(V),
          $ = G / (2 * y) * vi * 2,
          K = xr($),
          Te = V * (p.length - 1),
          ze = En(p.length - 2, Math.floor(Te)),
          Ie = fh(p[ze], p[ze + 1], pe(0, 1, Te - ze));
        w.copy(T).addScaledVector(H, -T.dot(H)).normalize(), E.crossVectors(w, H).normalize(), k.addScaledVector(w, Ie * K).addScaledVector(E, 0.012 * We($) + m * Ie * K * K), b.setXYZ(N, k.x, k.y, k.z), A.set(sS), We($) > 0.25 && Br(K) < 0.78 && V < 0.85 && A.lerp(D, 0.85), A.toArray(S, N * 3);
      }
      return M.setAttribute("color", new ei(S, 3)), M.computeVertexNormals(), M;
    },
    u = yr([c([[-0.07, 0.05, -0.02], [-0.108, 0.13, -0.03], [-0.158, 0.215, -0.03], [-0.205, 0.285, -0.015]], [0.05, 0.063, 0.06, 0.045, 0.02], [0.8, 0.45, 0.25], 0.45), c([[0.072, 0.05, -0.035], [0.098, 0.125, -0.038], [0.122, 0.158, -0.008], [0.142, 0.13, 0.03], [0.158, 0.07, 0.042], [0.176, -0.005, 0.03]], [0.05, 0.06, 0.066, 0.064, 0.044, 0.014], [0.95, -0.12, 0.1], 0.12)]),
    f = St(Xi(0, -0.03, 0.01, 0.055, 0.1, 0.075), co),
    d = _ => yr([...(_ ? [f] : []), St(new dr(0.03, 0.235, 5, 14).translate(0, -0.135, 0), (p, v, m) => p.set(co)), St(Xi(0, -0.27, 0.018, 0.036, 0.025, 0.05), "#f3e7d8"), ...[-1, 0, 1].map(p => St(Xi(p * 0.018, -0.279, 0.062, 0.006, 0.007, 0.01, 6, 5), "#6b5646"))]);
  return {
    body: r,
    neck: a,
    ears: u,
    head: yr(h),
    fore: d(!1),
    hind: d(!0),
    tail: St((() => {
      let _ = new Xn([new L(0, -0.03, 0.02), new L(0, 0.07, -0.015), new L(0, 0.16, 0), new L(0, 0.25, 0.05)]),
        p = new tm(_, 18, 1, 10),
        v = p.attributes.position;
      for (let m = 0; m <= 18; m++) {
        let g = _.getPointAt(m / 18),
          x = 0.027 * (1 - (m / 18) ** 2.2) + 0.002;
        for (let y = 0; y <= 10; y++) {
          let M = m * 11 + y;
          v.setXYZ(M, g.x + (v.getX(M) - g.x) * x, g.y + (v.getY(M) - g.y) * x, g.z + (v.getZ(M) - g.z) * x);
        }
      }
      return p;
    })(), (_, p, v) => _.set(v < 0.11 ? ph : co)),
    tongue: St(Xi(0, 0, 0.03, 0.022, 0.006, 0.04, 12, 8), "#ff8296"),
    link: St(new ge(0.0125, 0.0125, 1, 8), "#e2473f"),
    heart: St(yr([Xi(-0.03, 0.02, 0, 0.042, 0.042, 0.02), Xi(0.03, 0.02, 0, 0.042, 0.042, 0.02), new Gt(0.066, 0.1, 18).scale(1, 1, 0.32).rotateZ(vi).translate(0, -0.045, 0)]), "#ff4d6d")
  };
}
var lS = () => {
    let t = new Wa();
    return t.moveTo(-0.062, 0), t.quadraticCurveTo(-0.02, 0.048, 0.03, 0.012), t.lineTo(0.064, 0.036), t.lineTo(0.064, -0.036), t.lineTo(0.03, -0.012), t.quadraticCurveTo(-0.02, -0.048, -0.062, 0), new Js(t, {
      depth: 0.016,
      bevelEnabled: !0,
      bevelSize: 0.007,
      bevelThickness: 0.007,
      bevelSegments: 2,
      curveSegments: 8
    }).rotateX(-vi / 2).translate(0, 0.012, 0);
  },
  D1 = (t, e = 0, i = 0, r = 0) => {
    let a = [St(lS(), t ? "#d98e3c" : "#f6e3b8")];
    for (let [n, s] of [[-0.036, 0.004], [-0.01, -0.017], [-0.006, 0.018], [0.022, 0], [0.05, 0.012]]) a.push(St(Xi(n, 0.034, s, 0.0085, 0.007, 0.0085, 8, 6), "#3d1f12"));
    return a.map(n => n.rotateY(r).translate(e, 0, i));
  };
function hS() {
  let t = (a, n, s, o, l, h, c, u = 0.02) => St(new Ei(a, n, s, 3, u).translate(o, l, h), c),
    e = "#ffe9c9",
    i = "#e8524a",
    r = a => {
      let n = [t(0.5, 0.02, 0.34, 0, 0, 0, "#8d99a6", 0.009), t(0.52, 0.035, 0.018, 0, 0.012, 0.172, "#aab5c0", 0.008), t(0.52, 0.035, 0.018, 0, 0.012, -0.172, "#aab5c0", 0.008)];
      for (let s of [-0.16, 0, 0.16]) for (let o of [-0.085, 0.085]) a && !s && o > 0 || n.push(...D1(a, s, o, 0.3 * We(s * 40 + o * 9)));
      return yr(n);
    };
  return {
    oven: yr([t(0.78, 0.2, 0.56, 0, 0.86 - 0.1, 0, i), t(0.78, 0.14, 0.56, 0, 0.07, 0, i), t(0.09, 0.86 - 0.1, 0.56, -0.78 / 2 + 0.045, 0.86 / 2, 0, i), t(0.09, 0.86 - 0.1, 0.56, 0.78 / 2 - 0.045, 0.86 / 2, 0, i), t(0.78 - 0.06, 0.86 - 0.1, 0.05, 0, 0.86 / 2, -0.56 / 2 + 0.03, "#2a1510"), t(0.78 - 0.1, 0.02, 0.56 - 0.08, 0, 0.36, 0, "#6b7680", 0.008), t(0.78 + 0.04, 0.045, 0.56 + 0.04, 0, 0.86 + 0.01, 0, e), ...[-0.2, 0.2].map(a => St(new ge(0.115, 0.115, 0.02, 28).translate(a, 0.86 + 0.04, 0.02), "#39404a")), ...[-0.26, -0.13, 0.13, 0.26].map(a => St(new ge(0.034, 0.034, 0.03, 18).rotateX(vi / 2).translate(a, 0.86 - 0.1, 0.56 / 2 + 0.012), e)), St(new ge(0.05, 0.05, 0.022, 24).rotateX(vi / 2).translate(0, 0.86 - 0.1, 0.56 / 2 + 0.008), "#ffffff")]),
    glow: new Ei(0.78 - 0.19, 0.5, 0.02, 2, 0.008).translate(0, 0.4, -0.56 / 2 + 0.07),
    door: yr([t(0.78 - 0.14, 0.13, 0.05, 0, 0.475, 0, e), t(0.78 - 0.14, 0.1, 0.05, 0, 0.05, 0, e), t(0.1, 0.5, 0.05, -0.78 / 2 + 0.12, 0.27, 0, e), t(0.1, 0.5, 0.05, 0.78 / 2 - 0.12, 0.27, 0, e), St(new dr(0.017, 0.42, 4, 12).rotateZ(vi / 2).translate(0, 0.475, 0.055), "#aab5c0")]),
    pane: new Ei(0.78 - 0.3, 0.34, 0.02, 2, 0.008).translate(0, 0.26, 0),
    raw: r(!1),
    baked: r(!0),
    one: yr(D1(!0)),
    bowl: yr([St(new xe(0.2, 32, 16, 0, vi * 2, vi / 2, vi / 2).scale(1, 0.85, 1), (a, n, s) => a.set(s > -0.055 && s < -0.02 ? "#ffffff" : "#4fb3d9")), St(new Ke(0.2, 0.014, 8, 32).rotateX(vi / 2), "#ffffff"), St(Xi(0, -0.025, 0, 0.185, 0.04, 0.185, 24, 10), "#f6e3b8")]),
    spoon: yr([St(new dr(0.014, 0.34, 4, 10).translate(0, 0.2, 0), "#b9793f"), St(Xi(0, 0, 0, 0.04, 0.055, 0.016), "#b9793f")]),
    mitt: St(yr([Xi(0, 0, 0, 0.075, 0.1, 0.05), Xi(0.07, 0.01, 0, 0.03, 0.05, 0.03)]), "#ff8fab"),
    chef: yr([St(new ge(0.185, 0.19, 0.15, 36).translate(0, 0.3, 0), "#ffffff"), ...[...Array(7)].map((a, n) => St(new xe(0.105, 18, 14).translate(xr(n / 7 * 6.283) * 0.125, 0.44 + 0.015 * We(n * 2), 0.03 + We(n / 7 * 6.283) * 0.125), "#ffffff")), St(new xe(0.15, 20, 16).translate(0, 0.48, 0), "#ffffff")])
  };
}
var ha = null,
  Vr = null,
  qt = null,
  cS = 1.12,
  uS = t => -0.55 * pe(0, 0.35, t) + 0.6 * pe(0.35, 2.9, t) + 0.42 * pe(3.75, 4.7, t) - 0.47 * pe(6.6, 7.2, t);
function dS(t, e, i) {
  if (t === ch) {
    let n = pe(0.05, 0.35, i) * (1 - pe(6.85, 7.2, i)),
      s = pe(0.15, 0.4, i) * (1 - pe(2.8, 3, i)),
      o = We(i * 10.5),
      l = pe(3.78, 3.95, i) * (1 - pe(5.85, 6.2, i)),
      h = pe(3.8, 3.95, i) * (1 - pe(4.6, 4.85, i)),
      c = pe(5.95, 6.25, i);
    return e.yaw = cS * n * (1 - 0.75 * pe(6.1, 6.5, i)), e.go = uS(i), e.roll = 0.13 * o * s, e.y = 0.05 * Br(o) * s + 0.12 * Bi(3.74, 3.92, i) + 0.05 * Br(We(i * 26)) * h + 0.16 * Bi(6, 6.35, i), e.feet = 0.45 * o * s, e.lie = l, e.sq = 0.13 * Bi(3.72, 3.95, i) + 0.05 * We(i * 30) * h, e.swingL = -1.75 * n * (1 - l) - 0.5 * Bi(3.7, 3.85, i), e.fl = 0.15 + l * 2.75, e.fr = 0.3 + 0.35 * s * sr(0, -o) + 1.9 * pe(3.78, 3.9, i) * (1 - pe(5.7, 6, i)) + l * 0.35 * We(i * 30) * (h > 0.3 ? 1 : 0), e.hy = 0.25 * pe(3.05, 3.2, i) * (1 - pe(3.6, 3.75, i)) - 0.3 * c, e.hx = 0.18 * pe(3.05, 3.25, i) * (1 - pe(3.6, 3.7, i)) - 0.12 * s + 0.05 * We(i * 21) * Bi(5, 5.8, i), e.eye = h > 0.3 ? 1.35 : 1, e.face = i > 3.72 && i < 4.85 ? "shock" : "", e.smile = i > 0.3 && i < 2.8 || i > 5.05, e;
  }
  if (t === Id) {
    let n = pe(0.45, 0.7, i) * (1 - pe(1.6, 1.8, i)),
      s = pe(1.75, 1.95, i) * (1 - pe(2.45, 2.65, i)) + pe(4.35, 4.6, i) * (1 - pe(6.7, 6.95, i)),
      o = pe(1.9, 2.2, i) * (1 - pe(4.75, 5.15, i)),
      l = pe(2.8, 2.95, i) * (1 - pe(4, 4.1, i)),
      h = pe(5.05, 5.35, i) * (1 - pe(6.75, 7, i));
    return e.yaw = 1.36 * o, e.swing = -1.3 * s - 1.2 * n + 0.28 * We(i * 13) * n - 0.3 * h, e.swingL = -1.3 * s - 1.05 * n - 0.3 * h, e.fl = 0.1 + 0.25 * l - 0.32 * s - 0.3 * n, e.fr = 0.1 + 0.25 * l - 0.32 * s - 0.3 * n + 0.2 * xr(i * 13) * n, e.pitch = 0.2 * (Bi(2.15, 2.65, i) + Bi(4.25, 4.7, i)) + 0.16 * l, e.hx = 0.2 * n + 0.1 * l - 0.1 * h, e.roll = 0.05 * We(i * 13) * n + 0.06 * We(i * 9) * l + 0.05 * We(i * 6) * h, e.y = 0.09 * Br(We(i * 9)) * l + 0.2 * Bi(4.05, 4.3, i) + 0.05 * Br(We(i * 6)) * h, e.sq = 0.05 * We(i * 18) * l + 0.09 * We(i * 24) * pe(6.05, 6.1, i) * (1 - pe(6.5, 6.6, i)) + 0.12 * Bi(4.05, 4.3, i), e.puff = pe(5.98, 6.05, i) * (1 - pe(6.45, 6.6, i)), e.eye = i > 4.05 && i < 4.5 ? 1.35 : 1.1, e.smile = i > 0.4 && i < 1.7 || i > 5.1, e;
  }
  if (t === L1) {
    let n = i / 0.4375,
      s = n % 1,
      o = n & 1 ? -1 : 1,
      l = We(s * vi);
    if (e.smile = !0, n < 2) e.yaw = 0.5 * o * l, e.x = 0.17 * o * l, e.roll = -0.24 * o * l, e.y = 0.1 * Br(We(n * 2 * vi)), e.fl = 1.1 + 1.2 * o * l, e.fr = 1.1 - 1.2 * o * l, e.swing = -0.8 * l, e.swingL = -0.8 * l, e.hy = -0.45 * o * l;else if (n < 4) e.y = 0.34 * l, e.pitch = -0.3 * l, e.feet = 0.95 * o * l, e.yaw = -0.35 * o * l, e.swing = -2.3 * (o > 0 ? l : 0), e.swingL = -2.3 * (o < 0 ? l : 0), e.fl = 0.3 + 0.9 * (o > 0 ? l : 0), e.fr = 0.3 + 0.9 * (o < 0 ? l : 0), e.sq = 0.1 * l - 0.13 * Bi(0.8, 1, s);else if (n < 6) {
      let h = (n - 4) * vi * 2;
      e.fr = 2.75 + 0.3 * xr(h * 2), e.swing = 0.45 * We(h * 2), e.fl = 0.75, e.roll = 0.2 * We(h), e.x = -0.13 * We(h), e.y = 0.15 * Br(We(h)), e.hz = -0.25 * We(h), e.hx = -0.15;
    } else if (n < 7) e.yaw = 6.28318 * pe(0, 0.95, s), e.y = 0.5 * l, e.fl = e.fr = 1.65, e.sq = 0.1 * l, e.eye = 1.2;else {
      let h = pe(0, 0.22, s) * (1 - pe(0.88, 1, s));
      e.sq = -0.26 * Bi(0, 0.3, s), e.swing = e.swingL = -1.5 * h, e.fl = e.fr = 0.3 - 0.1 * h, e.roll = -0.15 * h, e.hz = 0.24 * h, e.wide = 0.35 * h, e.y = 0.05 * Bi(0.35, 0.55, s);
    }
    return e;
  }
  let r = ls(0.56, i) * (1 - pe(3.05, 3.3, i)),
    a = En(1, r);
  return e.sq = -0.2 * Bi(0.2, 0.6, i) - 0.12 * Bi(0.78, 1, i), e.y = 0.26 * Bi(0.46, 0.8, i) + 0.17 * N1(i), e.fl = 0.18 + 0.4 * Bi(0.25, 0.6, i) + 1.86 * r, e.long = 0.3 * a, e.fr = 0.18 + 0.4 * Bi(0.25, 0.6, i), e.roll = -0.15 * r, e.x = 0.07 * a, e.hy = -0.9 * r, e.hx = -0.16 * a, e.hz = 0.13 * a, e.smile = i > 3.55, e;
}
var N1 = t => pe(0.5, 0.74, t) * (1 - pe(3.7, 3.95, t)),
  Pr = new L(),
  $a = new L(),
  Tn = new L(),
  hs = new L(),
  Pd = new L(0, 1, 0),
  U1 = new ie("#ffe27a"),
  fS = new ie("#fffaf0"),
  z1 = new ie("#fff1de"),
  k1 = new ie("#f3fbff"),
  O1 = (t, e) => {
    let i = t.p;
    if (e.dog && (e.dog.root.visible = !1), e.kit && (e.kit.root.visible = e.kit.chef.visible = !1), e.pose && (e.pose.root.visible = e.pose.arm.visible = !1, i.all[1].visible = i.fl[1].visible = !t.bones), e.kit && e.kit.mitts.forEach(r => r.visible = !1), e.bare) {
      for (let r of [i.hat, i.prop, i.bowl]) r && (r.visible = !0);
      e.bare = !1;
    }
  };
function pS(t, e, i, r, a) {
  let n = t.p;
  if (i < 0 || !(e === ch || e === Id || e === Ld)) {
    n.act && n.act.on && (O1(t, n.act), n.act.on = 0);
    return;
  }
  let s = n.act ||= {};
  (s.on !== e || i < s.d) && (O1(t, s), s.on = e, s.did = 0), s.d = i, qt ||= {
    soft: new at({
      vertexColors: !0,
      roughness: 0.8
    }),
    shine: new at({
      vertexColors: !0,
      roughness: 0.35
    }),
    fire: new ai({
      color: "#ff9a3a",
      toneMapped: !1
    }),
    pane: new ai({
      color: "#ffc566",
      toneMapped: !1
    })
  };
  let o = (A, D, N, z = {
      cast: !0
    }) => {
      let G = Qn(D, N, z);
      return A.add(G), G;
    },
    l = n.g.rotation.y,
    h = (A, D, N, z = 0) => {
      let G = l - z,
        V = n.g.scale.x;
      return [n.g.position.x + (xr(G) * A + We(G) * N) * V, n.g.position.y + D * V, n.g.position.z + (xr(G) * N - We(G) * A) * V];
    };
  if (e === Ld) {
    let A = s.pose ||= (() => {
        let k = new Mt(),
          H = new Mt(),
          $ = new Mt();
        n.g.add(k), n.torso.add(H), H.add($);
        let K = t.dye || "#23272e",
          Te = (Ie, Oe, Z) => St((() => {
            let fe = new xe(1, 20, 26),
              ue = fe.attributes.position;
            for (let Ee = 0; Ee < ue.count; Ee++) {
              let Le = (1 - ue.getY(Ee)) / 2,
                Me = Oe * fh(1, Z, Le);
              ue.setXYZ(Ee, ue.getX(Ee) * 0.036, -Le * Ie, ue.getZ(Ee) * Me);
            }
            return fe.computeVertexNormals(), fe;
          })(), (fe, ue) => fe.set(ue < -0.012 ? "#eef1f4" : K));
        H.position.set(0.335, 0.9, 0), $.position.y = -0.26, o(H, Te(0.33, 0.1, 0.95), qt.soft), o($, Te(0.54, 0.1, 0.68).translate(0, 0.05, 0), qt.soft);
        let ze = St(new ge(0.052, 0.04, 1, 16), (Ie, Oe, Z) => Ie.set(Z > 0.12 ? "#eef1f4" : "#b07f70"));
        return {
          root: k,
          arm: H,
          elbow: $,
          legs: [-1, 1].map(() => o(k, ze, qt.soft)),
          feet: [-1, 1].map(Ie => o(k, C1.includes(t.wear.sh) ? hh(t.wear.sh, t.wear.ci, Ie).scale(1.15, 1.15, 1.15) : Ah(Ie), qt.soft)),
          tail: o(n.torso, cs(), qt.soft)
        };
      })(),
      D = N1(i),
      N = ls(0.56, i) * (1 - pe(3.05, 3.3, i)),
      z = D > 0.02,
      G = i > 0.3 && i < 3.6;
    A.root.visible = z, A.tail.visible = z, n.all[1].visible = !z && !t.bones;
    let V = (t.y - n.g.position.y) / n.g.scale.x + 0.24 * Bi(0.5, 0.78, i);
    if ([-1, 1].forEach((k, H) => {
      let $ = k * (0.15 + 0.3 * D) - 0.02 * D;
      $a.set(k * 0.17 + 0.03 * D, 0.16, 0.02), Tn.set($, V + 0.035, 0.03), A.legs[H].position.lerpVectors($a, Tn, 0.5), Pr.subVectors($a, Tn);
      let K = Pr.length();
      A.legs[H].scale.set(1, K, 1), A.legs[H].quaternion.setFromUnitVectors(Pd, Pr.multiplyScalar(1 / K)), A.feet[H].position.set($, V, 0), A.feet[H].rotation.y = (k < 0 ? -0.95 : 0.6) * D, A.feet[H].scale.setScalar(1.15);
    }), A.arm.visible = G, n.fl[1].visible = !G, A.arm.rotation.set(0, 0, 0.18 + 0.4 * Bi(0.25, 0.6, i) + 1.24 * N), A.elbow.rotation.set(-0.12 * N, 0, 2.12 * N), i > 0.86 && !s.did) {
      s.did = 1, n.fl[0].updateWorldMatrix(!0, !1);
      let {
        x: k,
        y: H,
        z: $
      } = n.fl[0].localToWorld($a.set(0, -0.52, 0));
      for (let K = 0; K < 9; K++) puff(k, H, $, xr(K * 0.7) * 1.5, We(K * 0.7) * 1.5, 0.2, 0.15, 0.42, U1, 0);
      for (let K = 0; K < 10; K++) puff(...h(K % 2 ? 0.4 : -0.4, 0.04, 0.05), tr() * 2.2, 0.5 + mr() * 0.8, tr() * 2.2, 0.16, 0.5, k1, 3);
    }
    return;
  }
  if (e === ch) {
    ha ||= oS();
    let A = s.dog ||= (() => {
        let j = new Mt(),
          ce = new Mt();
        n.g.add(j), j.add(ce);
        let le = {
          root: j,
          lean: ce,
          neck: o(j, ha.neck, qt.soft),
          body: o(ce, ha.body, qt.soft),
          tail: o(ce, ha.tail, qt.soft),
          head: o(j, ha.head, qt.shine)
        };
        return o(le.head, ha.ears, qt.soft), le.tongue = o(le.head, ha.tongue, qt.shine), le.fore = [-1, 1].map(() => o(j, ha.fore, qt.soft)), le.hind = [-1, 1].map(() => o(j, ha.hind, qt.soft)), le.rope = new Mt(), n.g.add(le.rope), le.bits = [...Array(9)].map(() => o(le.rope, ha.link, qt.shine)), le.heart = o(n.g, ha.heart, qt.shine), le;
      })(),
      D = pe(0.15, 0.4, i) * (1 - pe(2.75, 2.9, i)),
      N = pe(2.85, 3.05, i) * (1 - pe(3.32, 3.4, i)),
      z = pe(3.36, 3.44, i) * (1 - pe(3.7, 3.76, i)),
      G = pe(3.68, 3.76, i) * (1 - pe(4.6, 4.75, i)),
      V = pe(4.78, 5.02, i),
      k = pe(5, 5.1, i) * (1 - pe(5.75, 5.9, i)),
      H = pe(6, 6.35, i) * (1 - pe(6.95, 7.1, i)),
      $ = pe(0, 0.25, i) * (1 - pe(7.12, 7.35, i)),
      K = 1.12 * (1 - pe(6.9, 7.2, i)) + 0.12 * We(i * 3) * D + 0.4 * pe(3.7, 3.85, i) * (1 - pe(5.85, 6.15, i)) + 0.02 * pe(4.55, 4.75, i) * (1 - pe(5.85, 6.15, i));
    A.root.visible = A.rope.visible = $ > 0.02;
    let Te = K - 0.42 * pe(5.95, 6.3, i),
      ze = -0.34 + 0.28 * pe(3.7, 4, i) * (1 - pe(5.9, 6.25, i)) - 0.3 * pe(5.95, 6.3, i);
    A.root.position.set(ze, 0.05 * Br(We(i * 12)) * D + 0.13 * Br(We(i * 15)) * G - n.g.position.y / n.g.scale.x + t.y / n.g.scale.x, Te), A.root.rotation.y = vi * V - (vi + 0.5) * pe(5.9, 6.25, i) + 0.1 * We(i * 2.4) * D, A.root.scale.setScalar(1.36 * $);
    let Ie = D * 0.62 + G * 1.05,
      Oe = i * (i > 3.6 ? 30 : 12.5);
    A.lean.position.set(0, 0.36 - 0.03 * N, 0.14), A.lean.rotation.x = -0.74 * H + 0.09 * We(Oe) * G + 0.12 * N, A.tail.position.set(0, 0.07, -0.45), A.tail.rotation.set(-0.95 + 0.5 * z + 0.3 * H, 0, (0.55 + 0.35 * (k + H)) * We(i * 24) * (1 - N) * (1 - z) * (1 - 0.7 * G));
    let Z = A.lean.rotation.x,
      fe = 0.36 - 0.03 * N + -0.03 * xr(Z) + 0.33 * We(Z),
      ue = 0.14 - 0.03 * We(Z) - 0.33 * xr(Z);
    A.fore.forEach((j, ce) => {
      j.position.set(ce ? 0.065 : -0.065, 0.295, 0.13), j.rotation.x = Ie * We(Oe + (i > 3.6 ? ce * 0.5 : ce * vi)) - 0.25 * k * We(i * 9 + ce * 2) * 0.5;
    }), A.hind.forEach((j, ce) => {
      j.position.set(ce ? 0.066 : -0.066, sr(0.075, fe - 0.035), ue), j.rotation.set(Ie * We(Oe + vi + (i > 3.6 ? ce * 0.5 : ce * vi)) - 1.36 * H, 0, (ce ? 1 : -1) * 0.22 * H);
    });
    let Ee = A.head;
    Ee.position.set(0, 0.62 - 0.27 * N - 0.1 * k + 0.035 * z + 0.02 * We(Oe) * G, 0.29 + 0.07 * N + 0.09 * k), Ee.rotation.set(0.1 + 0.75 * N - 0.2 * z + 0.1 * We(i * 26) * N + (0.1 + 0.28 * We(i * 19)) * k - 0.12 * H, -0.35 * D * sr(0, We(i * 1.9)) - 0.55 * z * 0, 0.38 * H * (pe(6.3, 6.45, i) - 0) + 0.06 * We(i * 6) * D), hs.set(0, 0.42, 0.13), A.neck.position.copy(hs), Pr.copy(Ee.position).sub(hs), A.neck.scale.set(1, sr(0.75, En(1.25, Pr.length() / 0.27)), 1), A.neck.quaternion.setFromUnitVectors(Pd, Pr.normalize());
    let Le = sr(k, G * 0.8, D * 0.65, H * 0.7);
    A.tongue.visible = Le > 0.05, A.tongue.position.set(0, -0.09, 0.18 + 0.03 * k), A.tongue.rotation.x = 0.75 - 1.1 * k * sr(0, We(i * 19)), A.tongue.scale.set(1, 1, 0.6 + 0.8 * Le);
    let Me = $a.set(0, -0.5, 0),
      it = Tn.set(0, 0.17, -0.085);
    n.fl[0].updateWorldMatrix(!0, !1), A.neck.updateWorldMatrix(!0, !1), n.g.worldToLocal(n.fl[0].localToWorld(Me)), n.g.worldToLocal(A.neck.localToWorld(it));
    let P = 0.09 * (1 - G) * (1 - z * 0.4),
      te = A.bits.length,
      oe = (j, ce) => ce.lerpVectors(Me, it, j).setY(sr(0.03, fh(Me.y, it.y, j) - P * 4 * j * (1 - j)));
    A.bits.forEach((j, ce) => {
      oe(ce / te, hs), oe((ce + 1) / te, Pr);
      let le = Pr.distanceTo(hs);
      j.position.lerpVectors(hs, Pr, 0.5), j.quaternion.setFromUnitVectors(Pd, Pr.sub(hs).multiplyScalar(1 / (le || 1))), j.scale.set(1, le * 1.06, 1);
    });
    let he = (i - 5.15) / 1.3;
    if (A.heart.visible = he > 0 && he < 1, A.heart.visible && (A.heart.position.set(0.05 + 0.07 * We(he * 9), 0.85 + he * 0.75, 0.75), A.heart.rotation.y = -l + gS(t), A.heart.scale.setScalar(1.5 * En(1, he * 7) * En(1, (1 - he) * 5))), G > 0.3 && mr() < r * 70 && puff(...h(tr() * 0.4, 0.06, 0.1 + tr() * 0.5), tr() * 1.4, 0.7 + mr(), tr() * 1.4, 0.16 + mr() * 0.12, 0.6, k1, 4), i > 3.38 && !s.did) {
      s.did = 1;
      for (let j = 0; j < 6; j++) puff(...h(ze, 1.05, Te + 0.3), xr(j) * 0.8, 0.8 + We(j) * 0.4, 0, 0.09, 0.35, U1, 0);
    }
    return;
  }
  Vr ||= hS();
  let c = s.kit ||= (() => {
    let A = new Mt(),
      D = new Mt(),
      N = new Mt();
    n.g.add(A), A.add(D), D.add(N);
    let z = {
      root: A,
      oven: D,
      door: N
    };
    return o(D, Vr.oven, qt.shine), z.glow = o(D, Vr.glow, qt.fire, {}), o(N, Vr.door, qt.shine), z.pane = o(N, Vr.pane, qt.pane, {}), z.raw = o(A, Vr.raw, qt.soft), z.baked = o(A, Vr.baked, qt.soft), z.bowl = o(A, Vr.bowl, qt.shine), z.spoon = o(A, Vr.spoon, qt.soft), z.one = o(A, Vr.one, qt.soft), z.chef = o(n.head, Vr.chef, qt.soft), z.mitts = n.fl.map(G => {
      let V = o(G, Vr.mitt, qt.soft);
      return V.position.set(0, -0.5, 0), V;
    }), z;
  })();
  s.bare = !0;
  for (let A of [n.hat, n.prop, n.bowl]) A && (A.visible = !1);
  let u = 1 - pe(7.05, 7.3, i),
    f = ls(0.02, i) * u,
    d = a.yaw;
  c.root.visible = !0, c.root.rotation.y = -d, c.root.position.y = (t.y - n.g.position.y) / n.g.scale.x, c.chef.visible = !0, c.chef.scale.setScalar(sr(0.01, ls(0.12, i) * u) * 1.02);
  let _ = 1.02,
    p = -0.12,
    v = -0.62;
  c.oven.position.set(_, 0, p), c.oven.rotation.y = v;
  let m = pe(2.6, 3, i) * (1 - pe(4.6, 5.4, i)),
    g = m * pe(2.8, 3.4, i) * (1 - pe(4, 4.1, i));
  c.oven.scale.set(sr(0.01, f) * (1 + 0.02 * We(i * 31) * g), sr(0.01, f) * (1 - 0.03 * We(i * 31) * g), sr(0.01, f));
  let x = pe(1.95, 2.15, i) * (1 - pe(2.6, 2.75, i)) + pe(4.12, 4.3, i) * (1 - pe(5.2, 5.4, i));
  c.door.position.set(0, 0.14, 0.29), c.door.rotation.x = 1.5 * x;
  let y = A => A.set(We(d) * 0.56, 0.68 + 0.2 * pe(5.1, 5.4, i) + 0.03 * We(i * 6) * pe(5.3, 5.4, i), xr(d) * 0.56),
    M = A => A.set(_, 0.4, p),
    b = pe(2.2, 2.55, i) * (1 - pe(4.35, 4.68, i));
  y($a), M(Tn), Pr.lerpVectors($a, Tn, b);
  let S = ls(1.74, i);
  for (let [A, D] of [[c.raw, i > 1.74 && i < 3.4], [c.baked, i >= 3.4 && i < 7.3]]) A.visible = D, A.position.copy(Pr), A.rotation.set(0.32 * pe(5.1, 5.4, i) * (1 - b), fh(d, v, b), 0), A.scale.setScalar(sr(0.01, (A === c.raw ? En(1.15, S) : 1) * u));
  let T = ls(0.3, i) * (1 - pe(1.62, 1.76, i));
  c.bowl.visible = c.spoon.visible = i < 1.78 && T > 0.01, c.bowl.position.set(0, 0.68, 0.56), c.bowl.rotation.z = 0.05 * We(i * 13), c.bowl.scale.setScalar(sr(0.01, T)), c.spoon.position.set(0.075 * xr(i * 13), 0.67, 0.56 + 0.075 * We(i * 13)), c.spoon.rotation.set(0.35 * We(i * 13), 0, -0.35 * xr(i * 13)), c.spoon.scale.setScalar(sr(0.01, T));
  let w = pe(5.55, 5.98, i);
  c.one.visible = i > 3.4 && i < 5.98, $a.set(0, 0.03, 0.085).applyEuler(c.baked.rotation).add(Pr), Tn.set(0, 1.03, 0.36), c.one.position.lerpVectors($a, Tn, w), c.one.position.y += 0.4 * We(w * vi), c.one.position.z += 0.16 * We(w * vi), c.one.rotation.set(c.baked.rotation.x + w * 7, c.baked.rotation.y * (1 - w), 0), c.one.scale.setScalar(1 - 0.25 * w), c.glow.visible = c.oven.visible = f > 0.02;
  let E = i > 1.85 && i < 7;
  c.mitts.forEach(A => {
    A.visible = E, A.scale.setScalar(sr(0.01, En(1.1, ls(1.85, i)) * u));
  }), mS(i) && mr() < r * 26 && puff(...h(tr() * 0.3, 0.78, 0.56, d), tr() * 0.9, 0.7 + mr() * 0.8, tr() * 0.9, 0.09 + mr() * 0.08, 0.6, fS, 2.5), (i > 2.9 && i < 4.1 || i > 4.2 && i < 4.6) && mr() < r * (i > 4.1 ? 60 : 12) && puff(...h(_ + tr() * 0.4 + (i > 4.1 ? -0.25 : 0), i > 4.1 ? 0.6 : 1, p + (i > 4.1 ? 0.35 : 0), d), tr() * 0.4, 0.8 + mr() * 0.6, tr() * 0.4, 0.2 + mr() * 0.18, 0.9, z1, -0.5), i > 5.1 && i < 6.8 && mr() < r * 9 && puff(...h(tr() * 0.4, 1, 0.56, d), tr() * 0.1, 0.4, tr() * 0.1, 0.1, 0.8, z1, -0.3), i > 5.98 && i < 6.4 && mr() < r * 40 && puff(...h(tr() * 0.12, 1.05, 0.36, d), tr() * 1.2, 0.5 + mr() * 0.6, 0.5 + mr() * 0.6, 0.045, 0.5, new ie("#c9853a"), 6);
}
var mS = t => t > 0.55 && t < 1.65,
  gS = t => t.face || 0,
  {
    sin: F1,
    cos: ml,
    PI: mh,
    min: vS,
    max: _S
  } = Math,
  we = (t, e, i) => {
    let r = vS(1, _S(0, (i - t) / (e - t)));
    return r * r * (3 - 2 * r);
  },
  At = (t, e, i) => i > t && i < e ? F1((i - t) / (e - t) * mh) : 0,
  Vi = (t, e) => e <= t ? 0 : 1 - Math.exp(-(e - t) * 11) * ml((e - t) * 19),
  ye = (t, e, i, r = 0.2, a = r) => we(t, t + r, i) * (1 - we(e, e + a, i)),
  gh = (t, e, i) => t + (e - t) * i,
  kt = () => Math.random() - 0.5,
  ir = (t, e) => {
    let i = t.attributes.position,
      r = new Float32Array(i.count * 3),
      a = new ie();
    for (let n = 0; n < i.count; n++) typeof e == "function" ? e(a, i.getX(n), i.getY(n), i.getZ(n)) : a.set(e), a.toArray(r, n * 3);
    return t.setAttribute("color", new ei(r, 3)), t;
  },
  Yt = t => Si(t.map(e => {
    e = e.index ? e.toNonIndexed() : e;
    for (let i in e.attributes) ["position", "normal", "color"].includes(i) || e.deleteAttribute(i);
    return e;
  })),
  nt = (t, e, i, r, a, n = a, s = a, o = 18, l = 14) => ir(new xe(1, o, l).scale(a, n, s).translate(e, i, r), t),
  ti = (t, e, i, r, a, n, s, o = 0, l = 0, h = 22) => ir(new ge(a, n, s, h).rotateX(o).rotateZ(l).translate(e, i, r), t),
  Qa = (t, e, i, r, a, n, s, o = 0.02, l = 0, h = 0) => ir(new Ei(a, n, s, 3, o).rotateX(l).rotateZ(h).translate(e, i, r), t),
  en = (t, e, i, r, a, n, s = mh / 2, o = 2 * mh) => ir(new Ke(a, n, 10, 36, o).rotateX(s).translate(e, i, r), t),
  tn = (t, e, i, r, a, n, s = 0, o = 0) => ir(new Gt(a, n, 16).rotateX(s).rotateZ(o).translate(e, i, r), t),
  gl = (t, e, i = 0.012, r = 1) => {
    let a = new Wa();
    return e.forEach(([n, s], o) => a[o ? "lineTo" : "moveTo"](n * r, s * r)), ir(new Js(a, {
      depth: i,
      bevelEnabled: !1
    }), t);
  },
  Dd = [...Array(40)].map((t, e) => {
    let i = e / 40 * 2 * mh;
    return [F1(i) ** 3, (13 * ml(i) - 5 * ml(2 * i) - 2 * ml(3 * i) - ml(4 * i)) / 16];
  }),
  vl = (t, e, i, r, a, n, s = 0.008, o = 44) => {
    let l = new ia(2, 2, o, o),
      h = l.attributes.position,
      c = [];
    for (let f = 0; f < l.index.count; f += 3) {
      let d = [0, 1, 2].map(v => l.index.getX(f + v)),
        _ = d.reduce((v, m) => v + h.getX(m), 0) / 3,
        p = d.reduce((v, m) => v + h.getY(m), 0) / 3;
      e(_, p) && c.push(...d);
    }
    l.setIndex(c);
    let u = ir(l, typeof t == "function" ? (f, d, _) => t(f, d, _) : t);
    for (let f = 0; f < h.count; f++) {
      let d = h.getX(f) * r,
        _ = i + h.getY(f) * a;
      h.setXYZ(f, d, _, n(d, _) + s);
    }
    return u.computeVertexNormals(), u;
  },
  {
    sin: J,
    cos: jt,
    PI: Ft,
    min: Wt,
    max: ui,
    abs: Rt,
    hypot: Nd,
    random: Ea,
    floor: vh
  } = Math,
  or = t => new ie(t),
  Ud = or("#8fc24a"),
  _l = or("#b9d85a"),
  xl = [or("#ffd23f"), or("#ff8a1f"), or("#ff4a1f")],
  _h = or("#9aa3ab"),
  Mr = or("#f4f8fb"),
  uo = or("#8fd8ff"),
  xS = or("#ff9ac8"),
  yl = or("#eef2f5"),
  zd = or("#3a4049"),
  xh = or("#ffe27a"),
  yS = or("#f3fbff"),
  kd = 18,
  B1 = 19,
  V1 = 20,
  H1 = 21,
  yh = 22,
  G1 = 23,
  W1 = 24,
  X1 = 25,
  q1 = 26,
  Od = 27,
  Hr = 100,
  Y1 = {},
  j1 = t => Y1[t] ||= {
    soft: () => new at({
      vertexColors: !0,
      roughness: 0.8
    }),
    two: () => new at({
      vertexColors: !0,
      roughness: 0.7,
      side: Hi
    }),
    shine: () => new at({
      vertexColors: !0,
      roughness: 0.3
    }),
    lit: () => new ai({
      vertexColors: !0,
      toneMapped: !1
    }),
    ice: () => new at({
      color: "#a9e4ff",
      transparent: !0,
      opacity: 0.5,
      roughness: 0.05,
      depthWrite: !1,
      emissive: "#2f8fc4",
      emissiveIntensity: 0.25
    }),
    gum: () => new at({
      color: "#ff7ab8",
      transparent: !0,
      opacity: 0.72,
      roughness: 0.12,
      depthWrite: !1
    }),
    bald: () => new at({
      color: "#f3b3a2",
      roughness: 0.75
    })
  }[t](),
  MS = {},
  st = (t, e) => MS[t] ||= e(),
  bt = (t, e, i, r, a, n, s, o = 7) => {
    for (; t-- > 0;) puff(e[0], e[1], e[2], i[0] + kt() * r, i[1] + kt() * r, i[2] + kt() * r, a * (0.6 + Ea() * 0.8), n * (0.7 + Ea() * 0.6), s.isColor ? s : s[vh(Ea() * s.length)], o);
  },
  si = (t, e) => Ea() < t * e ? 1 : 0,
  Z1 = () => Yt([ir(new ge(0.66, 0.58, 0.62, 40, 1, !0), (t, e, i, r) => t.set(J(Math.atan2(e, r) * 16) > -0.75 ? "#b9793f" : "#8a5529")), ir(new ge(0.6, 0.53, 0.62, 40, 1, !0).scale(-1, 1, 1), "#7a4a26"), en("#c98f55", 0, 0.31, 0, 0.63, 0.035), en("#8d99a6", 0, 0.12, 0, 0.655, 0.022), en("#8d99a6", 0, -0.18, 0, 0.61, 0.022)]).translate(0, 0.31, 0),
  J1 = () => Yt([ir(new ge(0.6, 0.6, 0.02, 36), "#6fcdf2"), ...[...Array(9)].map((t, e) => Qa("#e8f9ff", jt(e * 2.4) * (0.5 + 0.04 * (e % 2)), 0.02, J(e * 2.4) * (0.5 + 0.03 * (e % 3)), 0.11, 0.09, 0.11, 0.015, e, e * 0.7))]),
  bS = (t, e) => {
    let i = aa[t];
    return Yt([nt((r, a, n, s) => r.set(s > 0.04 && Nd(a, (n - 0.13) * 0.8) < 0.1 ? "#f8fafc" : i), 0, 0.14, 0, 0.14, 0.15, 0.13), nt(i, 0, 0.35, 0, 0.115, 0.105, 0.11), nt("#f8fafc", -0.045, 0.355, 0.07, 0.045, 0.05, 0.045), nt("#f8fafc", 0.045, 0.355, 0.07, 0.045, 0.05, 0.045), nt("#101317", -0.045, 0.36, 0.108, 0.019, 0.021, 0.012), nt("#101317", 0.045, 0.36, 0.108, 0.019, 0.021, 0.012), tn("#f0932b", 0, 0.32, 0.135, 0.022, 0.06, Ft / 2), ...[-1, 1].flatMap(r => [nt(i, r * 0.145, 0.16, 0.01, 0.024, 0.08, 0.05), nt("#f0932b", r * 0.06, 0.005, 0.07, 0.045, 0.016, 0.065)])]);
  },
  wS = () => nt((t, e, i, r) => t.set(J(e * 41 + 2) * J(i * 37) * J(r * 39) > 0.34 ? "#b7c9b0" : "#fbf6e9"), 0, 0.19, 0, 0.145, 0.19, 0.145, 30, 24),
  K1 = t => {
    let e = new xe(1, 30, 12, 0, 2 * Ft, t ? 0 : Ft * 0.52, t ? Ft * 0.52 : Ft * 0.48).scale(0.145, 0.19, 0.145).translate(0, 0.19, 0),
      i = e.attributes.position;
    for (let r = 0; r < i.count; r++) Rt(i.getY(r) - 0.18) < 0.012 && i.setY(r, 0.18 + 0.035 * J(Math.atan2(i.getX(r), i.getZ(r)) * 9));
    return e.computeVertexNormals(), ir(e, "#fbf6e9");
  },
  Mh = t => Yt(t ? [nt("#f7fbff", 0, 0, 0, 0.17), nt("#14161a", -0.055, 0.045, 0.145, 0.02), nt("#14161a", 0.055, 0.045, 0.145, 0.02), tn("#ff8a2a", 0, 0, 0.23, 0.03, 0.17, Ft / 2), ...[-2, -1, 0, 1, 2].map(e => nt("#14161a", e * 0.03, -0.055 - 0.012 * (2 - Rt(e)), 0.153, 0.011)), ti("#22262c", 0, 0.15, 0, 0.19, 0.19, 0.02), ti("#22262c", 0, 0.24, 0, 0.12, 0.12, 0.18), ti("#e2473f", 0, 0.18, 0, 0.123, 0.123, 0.035)] : [nt("#f7fbff", 0, 0.24, 0, 0.29, 0.26, 0.29), nt("#f7fbff", 0, 0.6, 0, 0.215), en("#e2473f", 0, 0.77, 0, 0.15, 0.04), nt("#14161a", 0, 0.68, 0.2, 0.02), nt("#14161a", 0, 0.59, 0.212, 0.02), ...[-1, 1].map(e => ti("#6b4327", e * 0.32, 0.68, 0, 0.014, 0.017, 0.34, 0, e * -1.05))]),
  $1 = () => gl("#e0142f", [[-1, 0.05], [-0.62, 0.42], [-0.28, 0.6], [0, 0.42], [0.28, 0.6], [0.62, 0.42], [1, 0.05], [0.55, 0.04], [0, 0.1], [-0.55, 0.04], [-1, 0], [-0.6, -0.42], [0, -0.62], [0.6, -0.42], [0.98, -0.02], [0.5, -0.07], [0, -0.04], [-0.5, -0.07]], 0.006, 0.062),
  SS = () => {
    let t = [];
    for (let e = 0; e < 11; e++) {
      let i = e / 11 * 2 * Ft,
        r = e % 2 ? 0.17 : 0.28,
        a = rn(r) + 0.03;
      t.push(gl("#ff4d6d", Dd, 0.004, 0.045).rotateY(i).translate(J(i) * a, r, ui(jt(i) * a + Th(r) - rn(r), jt(i) > 0.1 ? An(J(i) * a * 0.97, r) + 0.03 : -9)));
    }
    return Yt(t);
  },
  Q1 = (t, e) => (t *= 1.25, e = e * 1.2 + 0.1, (t * t + e * e - 1) ** 3 - t * t * e * e * e < 0),
  bh = (t, e) => t.position.set(e[0], e[1], e[2]),
  Xt = (t, e) => {
    t.visible = e > 0.01, t.scale.setScalar(ui(0.01, e));
  },
  ca = {
    [kd]: {
      n: 6.9,
      pose(t, e) {
        let i = ye(0.2, 1.5, e),
          r = ye(1.75, 2.85, e, 0.15),
          a = ye(2.75, 6, e, 0.25, 0.35),
          n = ye(3.1, 5.05, e, 0.35, 0.18),
          s = ye(5.15, 5.85, e, 0.1);
        t.swing = -1.9 * i, t.fr = 0.1 - 0.25 * i + 0.2 * r + 2 * n + 0.5 * n * J(e * 30), t.fl = 0.1 + 0.2 * r + 2 * n + 0.5 * n * J(e * 30 + 1), t.swingL = -0.7 * r, t.hx = 0.12 * i * J(e * 16) + 0.28 * r - 0.35 * n, t.sq = 0.05 * i * J(e * 16) + r * (0.1 * J(e * 23) - 0.1) + 0.12 * n + 0.05 * n * J(e * 47), t.x = 0.03 * r * J(e * 34) + 0.03 * n * J(e * 51), t.yaw = 1.45 * a, t.pitch = 0.62 * n - 0.42 * s, t.y = 0.62 * n + 0.06 * J(e * 6) * n + 0.05 * s * Rt(J(e * 30)), t.go = 0.62 * we(3.2, 5, e) - 0.62 * we(5.15, 5.95, e), t.hy = -0.75 * a * (we(5.95, 6.1, e) + At(3.6, 4.6, e)), t.eye = r || n ? 1.35 : 1, t.face = e > 1.6 && e < 3.15 ? "shock" : n > 0.5 && e > 4 ? "" : e > 5.95 ? "smug" : "", t.smile = e > 0.25 && e < 1.5 || e > 3.6 && e < 5.1, t.puff = i * (0.5 + 0.5 * J(e * 16)) + 0.8 * r;
      },
      make: t => ({
        taco: t("R", st("taco", () => {
          let e = new Wa();
          e.absarc(0, 0, 0.15, 0, Ft);
          let i = r => ir(new Js(e, {
            depth: 0.016,
            bevelEnabled: !1,
            curveSegments: 20
          }).rotateX(r * 0.28).translate(0, 0, r * 0.028), "#f3b84a");
          return Yt([i(1), i(-1), ...[...Array(9)].map((r, a) => nt(["#5fbf3a", "#e2473f", "#ffe9a8"][a % 3], jt(0.25 + a * 0.33) * 0.13, J(0.25 + a * 0.33) * 0.14, 0.01, 0.035, 0.026, 0.035))]);
        }), "soft"),
        mark: t("S", st("skid", () => gl((e, i, r) => e.set(J(i * 40 + r * 90) > 0.3 ? "#6b4522" : "#7f552b"), [...Array(26)].map((e, i) => i < 13 ? [i / 12, 0.1 + 0.03 * J(i * 2.3)] : [(25 - i) / 12, -0.1 + 0.03 * J(i * 3.1)]), 0.004).rotateX(-Ft / 2)), "soft", {})
      }),
      tick(t, e, i, r) {
        let a = e < 0.7 ? 1 : e < 1.05 ? 0.78 : e < 1.4 ? 0.5 : 0;
        Xt(t.taco, a * Wt(1, Vi(0.05, e))), t.taco.position.set(-0.08, -0.52, 0.08), t.taco.rotation.set(1.5, 0, 0.3), e > 0.6 && e < 1.45 && bt(si(i, 18), r.at(r.p.head, 0, 0.1, 0.3), [0, 0.6, 0.2], 1, 0.05, 0.5, [or("#f3b84a"), or("#5fbf3a")], 5), e > 3.05 && e < 5.05 && bt(si(i, 110), r.at(r.p.torso, 0, 0.12, -0.38), [-r.fx * 2.4, -1 + kt(), -r.fz * 2.4], 1.1, 0.3, 0.8, [Ud, _l], -0.6);
        let n = 0.62 * we(5.15, 5.85, e);
        t.mark.visible = n > 0.03, t.mark.position.set(0.66, 0.008, 0.16), t.mark.rotation.y = Ft, t.mark.scale.set(n * 1.5, 1, 1.7), e > 5.15 && e < 5.85 && bt(si(i, 30), r.out(0.62 - n, 0.1, 0), [0, 0.7, 0], 1, 0.16, 0.5, yS, 4);
      },
      mark: [3.2, 20],
      left(t, e, i, r) {
        e > 1.5 && bt(si(i, 5), r.at(r.p.torso, kt() * 0.7, 0.3 + Ea() * 0.8, -0.2), [0, 0.35, 0], 0.25, 0.17, 1.4, [Ud, _l], -0.35);
      }
    },
    [kd + Hr]: {
      n: 6.9,
      pose(t, e) {
        let i = ye(0.25, 1.35, e),
          r = ye(1.65, 2.95, e, 0.3, 0.1),
          a = ye(3, 5.1, e, 0.12, 0.2);
        t.swing = -2.15 * i, t.fr = 0.1 - 0.2 * i + 0.9 * r + 1.9 * a, t.fl = 0.1 + 0.9 * r + 1.9 * a, t.hx = -0.45 * i - 0.3 * r + 0.12 * a, t.x = 0.045 * J(e * 58) * r + 0.02 * J(e * 70) * a, t.sq = 0.16 * r * we(1.6, 2.9, e) - 0.16 * a, t.blow = 0.22 * r * we(1.8, 2.9, e), t.yaw = 0.85 * J((e - 3) * 3) * a, t.pitch = -0.12 * r + 0.1 * a, t.go = -0.5 * we(3, 4.9, e) + 0.5 * we(5.9, 6.6, e), t.eye = 1 + 0.5 * r + 0.3 * a, t.face = e > 1.6 && e < 5.2 ? "shock" : "", t.puff = 0.6 * i + r, t.smile = e > 0.3 && e < 1.35 || e > 5.9, t.roll = 0.1 * J(e * 4) * we(5.2, 5.4, e) * (1 - we(5.9, 6.1, e));
      },
      make: t => ({
        jar: t("R", st("sauce", () => Yt([ti("#d8232a", 0, 0, 0, 0.055, 0.06, 0.2), ti("#d8232a", 0, 0.13, 0, 0.022, 0.055, 0.07), ti("#2f7d32", 0, 0.19, 0, 0.024, 0.024, 0.06), ti("#fff4d6", 0, -0.005, 0, 0.0605, 0.0625, 0.1), ...[-1, 0, 1].map(e => tn("#ff8a1f", e * 0.022, -0.005 + 0.012 * (1 - Rt(e)), 0.062, 0.012, 0.055))])), "shine")
      }),
      tick(t, e, i, r) {
        if (Xt(t.jar, Wt(1, Vi(0.05, e)) * (1 - we(1.5, 1.6, e))), t.jar.position.set(0, -0.5, 0.06), t.jar.rotation.set(-0.4, 0, 0), e > 1.8 && e < 3) for (let a of [-1, 1]) bt(si(i, 45), r.at(r.p.head, a * 0.23, 0.22, 0), [a * r.fz * 2, 1, -a * r.fx * 2], 0.4, 0.13, 0.6, Mr, -0.4);
        if (e > 3.02 && e < 5.1) {
          let a = r.at(r.p.head, 0, 0.14, 0.4);
          for (let n = 0; n < 3; n++) bt(si(i, 60), a, [r.fx * (3 + n), 0.15, r.fz * (3 + n)], 0.8, 0.2 + n * 0.05, 0.42, xl[n], -1.5);
        }
      },
      mark: [5.1, 14],
      left(t, e, i, r) {
        bt(si(i, 9), r.at(r.p.head, 0, 0.16, 0.38), [r.fx * 0.15, 0.55, r.fz * 0.15], 0.15, 0.1, 1.2, _h, -0.4);
      }
    },
    [B1]: {
      n: 7,
      pose(t, e) {
        let i = ye(0.3, 1.3, e),
          r = ye(1.75, 3.55, e, 0.1),
          a = At(1.4, 1.85, e) + 1.35 * At(3.55, 4.1, e),
          n = ye(4.1, 6.6, e),
          s = ye(4.55, 5.5, e, 0.25),
          o = ye(5.55, 6.7, e);
        t.go = -0.95 * (1 - we(1.4, 1.8, e)) * we(0, 0.25, e) + 0.95 * we(3.6, 4.05, e) - 0.95 * we(6.65, 6.95, e), t.y = 0.75 * a + 0.1 * r, t.fl = 0.1 + 0.8 * i + 2.4 * a + 0.6 * r * Rt(J(e * 29)) - 0.12 * n, t.fr = 0.1 + 0.8 * i + 2.4 * a + 0.6 * r * Rt(jt(e * 29)) - 0.12 * n, t.x = 0.03 * J(e * 66) * (r + 0.45 * n), t.sq = 0.1 * r * J(e * 45) + 0.14 * i - 0.1 * n - 0.2 * At(1.2, 1.45, e), t.hx = -0.2 * i - 0.25 * r + 0.62 * s, t.swing = -0.55 * o, t.swingL = -0.55 * o, o > 0.3 && (t.fl = t.fr = -0.3 * o), t.eye = r || s ? 1.4 : 1, t.face = r > 0.5 || s > 0.5 && e > 5 ? "shock" : o > 0.5 ? "sad" : i > 0.5 ? "smug" : "";
      },
      make: t => ({
        tub: t("S", st("tub", Z1), "two"),
        water: t("S", st("water", J1), "shine", {}),
        towel: t("B", st("towel", () => Yt([ir(new ge(0.42, 0.45, 0.34, 40, 1, !0), (e, i, r) => e.set(Rt(r + 0.1) < 0.025 ? "#4fb3d9" : "#fdfdfd")), en("#fdfdfd", 0, 0.17, 0, 0.42, 0.022)])), "two"),
        icicle: t("S", st("tiny", () => tn("#8fd8ff", 0, 0, 0, 0.034, 0.15, Ft)), "shine")
      }),
      tick(t, e, i, r) {
        let a = Wt(1, Vi(0.02, e)) * (1 - we(6.7, 6.95, e));
        Xt(t.tub, a), Xt(t.water, a), t.water.position.y = 0.5 + 0.02 * J(e * 9), t.water.rotation.y = e * 0.4;
        let n = we(1, 1.35, e);
        if (Xt(t.towel, e < 1.75 ? Wt(1, Vi(0.05, e)) : 0), t.towel.position.y = 0.42 - 0.36 * n, t.towel.scale.y = ui(0.05, 1 - 0.75 * n), e > 1.75 && !r.a.did) {
          r.a.did = 1;
          for (let o = 0; o < 22; o++) bt(1, r.out(jt(o) * 0.4, 0.6, J(o) * 0.4), [0, 3, 0], 2.6, 0.15, 0.7, uo, 9);
        }
        e > 1.9 && e < 3.5 && bt(si(i, 26), r.out(kt(), 0.6, kt()), [0, 1.5, 0], 1.2, 0.09, 0.5, uo, 8), e > 4.1 && e < 6.6 && bt(si(i, 8), r.at(r.p.head, 0, 0.14, 0.35), [r.fx * 0.5, 0.2, r.fz * 0.5], 0.2, 0.14, 0.7, Mr, -0.2);
        let s = e - 5.02;
        t.icicle.visible = e > 4.1 && e < 6.6, t.icicle.position.set(0, s < 0 ? 0.13 : ui(0.05, 0.13 - 4 * s * s), 0.95 + 0.36 + 0.1 * we(0, 0.3, s)), t.icicle.rotation.x = 1.4 * we(0.1, 0.25, s);
      },
      mark: [1.9, 18],
      left(t, e, i, r) {
        e > 6 && bt(si(i, 4), r.at(r.p.head, 0, 0.14, 0.35), [r.fx * 0.4, 0.2, r.fz * 0.4], 0.2, 0.12, 0.8, Mr, -0.2);
      }
    },
    [B1 + Hr]: {
      n: 7,
      pose(t, e) {
        let i = ye(0.8, 1.75, e, 0.35, 0.02),
          r = e > 1.8 && e < 5 ? 1 : 0,
          a = ye(5, 6.4, e, 0.1);
        t.go = -0.95 * we(0, 0.3, e) + 0.95 * we(6.4, 6.85, e), t.fl = t.fr = 0.1 + 0.5 * ye(0.3, 1.75, e) * (1 - r) + 2.3 * a * (1 - we(5.4, 5.7, e)), t.pitch = -0.22 * i, t.x = 0.05 * J(e * 60) * a, r && (t.fl = t.fr = 1.5, t.pitch = -0.22, t.hy = e > 2.4 ? 0.55 * J((e - 2.4) * 2.6) : 0, t.x = 0.02 * J(e * 40) * we(4.2, 4.9, e), t.face = "shock", t.eye = 1.3), t.y = 0.4 * At(5, 5.45, e), t.feet = 0.7 * i, t.sq = 0.1 * a * J(e * 40), t.smile = e > 6.1 || e > 0.2 && e < 1.2, a > 0.4 && e < 6 && (t.face = "shock");
      },
      make: t => ({
        tub: t("S", st("tub", Z1), "two"),
        water: t("S", st("water", J1), "shine", {}),
        block: t("B", st("block", () => new Ei(1.35, 1.62, 1.05, 4, 0.09).translate(0, 0.72, 0.05)), "ice", {
          order: 5
        })
      }),
      tick(t, e, i, r) {
        let a = Wt(1, Vi(0.02, e)) * (1 - we(6.3, 6.6, e));
        if (Xt(t.tub, a), Xt(t.water, a), t.water.position.y = 0.5, Xt(t.block, e > 1.8 && e < 5 ? 0.75 + 0.25 * Wt(1.15, Vi(1.8, e)) : 0), e > 5 && r.a.did !== 2) {
          r.a.did = 2;
          for (let n = 0; n < 40; n++) bt(1, r.out(kt() * 1.2, 0.2 + Ea() * 1.3, -0.95 + kt()), [kt() * 5, 2.4, kt() * 5], 1, 0.2, 0.7, [uo, Mr], 9);
        }
      },
      mark: [5, 14],
      left(t, e, i, r) {
        bt(si(i, 4), r.at(r.p.head, 0, 0.14, 0.35), [r.fx * 0.4, 0.2, r.fz * 0.4], 0.2, 0.12, 0.8, Mr, -0.2);
      }
    },
    [V1]: {
      n: 7.4,
      pose(t, e) {
        let i = ye(0.25, 1.75, e, 0.25),
          r = ye(2.35, 4, e, 0.3),
          a = ye(4.05, 4.85, e, 0.2, 0.05),
          n = ye(4.85, 5.7, e, 0.08, 0.2),
          s = ye(6, 7.1, e);
        t.swing = -2.2 * i - 2.2 * s, t.fr = 0.1 - 0.25 * i + 0.3 * s, t.fl = 0.15 + 0.4 * r, t.hx = -0.55 * i + 0.25 * n - 0.1 * a, t.sq = 0.12 * we(0.4, 1.7, e) * (1 - we(5.6, 5.8, e)) + 0.05 * i * J(e * 20) - 0.2 * n + 0.12 * At(1.95, 2.35, e), t.puff = 0.8 * i + 1.7 * a, t.yaw = 1 * r - 0.85 * ye(4.4, 5.8, e), t.roll = -0.24 * r + 0.1 * J(e * 2.6) * we(1.8, 2.2, e) * (1 - r), t.x = 0.16 * r * jt(1) + 0.07 * J(e * 2.6) * we(4.2, 4.4, e), r && (t.fr = 0.3 + 1.1 * r), t.pitch = 0.5 * n, t.hz = 0.25 * r, t.eye = a ? 1.4 : 0.55 + 0.45 * (1 - we(1.6, 2, e)), t.smile = e > 2.4 && e < 4 || e > 5.95, t.face = a > 0.5 ? "ko" : n > 0.5 ? "shock" : "";
      },
      make: t => ({
        mug: t("R", st("mug", () => Yt([ti("#f2a51f", 0, 0, 0, 0.1, 0.1, 0.2), ...[...Array(8)].map((e, i) => ti("#ffc95c", jt(i * 0.785) * 0.1, 0, J(i * 0.785) * 0.1, 0.014, 0.014, 0.19)), nt("#fffdf5", 0, 0.11, 0, 0.115, 0.05, 0.115), nt("#fffdf5", 0.06, 0.13, 0.04, 0.05), nt("#fffdf5", -0.05, 0.135, -0.03, 0.055), en("#ffc95c", 0.13, 0, 0, 0.06, 0.017, 0)])), "shine"),
        man: t("S", st("snow1", () => Mh(!1)), "soft"),
        face: t("S", st("snow2", () => Mh(!0)), "soft"),
        fish: t("S", st("fish9", () => Yt([nt("#7fb8d8", 0, 0, 0, 0.07, 0.085, 0.19), tn("#4f8fb8", 0, 0, -0.2, 0.085, 0.13, Ft / 2), nt("#ffffff", 0.05, 0.03, 0.12, 0.026), nt("#ffffff", -0.05, 0.03, 0.12, 0.026), nt("#101317", 0.066, 0.03, 0.128, 0.012), nt("#101317", -0.066, 0.03, 0.128, 0.012)])), "shine"),
        heart: t("S", st("heart2", () => gl("#ff4d6d", Dd, 0.035, 0.11)), "shine")
      }),
      tick(t, e, i, r) {
        Xt(t.mug, Wt(1, Vi(0.05, e)) * (1 - we(1.9, 2.05, e))), t.mug.position.set(-0.05, -0.52, 0.08), t.mug.rotation.set(1.9 - 0.4 * we(0.4, 1.7, e), 0, 0), e > 0.7 && e < 1.7 && bt(si(i, 14), r.at(r.p.head, 0, 0.08, 0.32), [0, 0.2, 0], 0.7, 0.07, 0.4, [xl[0], Mr], 6), e > 2 && e < 2.3 && bt(si(i, 40), r.at(r.p.head, 0, 0.14, 0.35), [r.fx, 0.4, r.fz], 0.4, 0.15, 0.7, _l, -0.3);
        let a = Wt(1.05, Vi(2.2, e)) * (1 - we(6.7, 7, e));
        Xt(t.man, a), Xt(t.face, a), t.man.position.set(0.74, 0, 0.12);
        let n = we(4.9, 5.1, e);
        t.face.position.set(0.74, 0.95 * a, 0.12), t.face.rotation.set(0, -0.55 + 1.5 * n, 0.08 * J(e * 3));
        let s = (e - 2.75) / 1.25;
        t.heart.visible = s > 0 && s < 1, t.heart.position.set(0.4, 1.35 + 0.5 * s, 0.2), t.heart.rotation.z = 0.25 * J(e * 8), Xt(t.heart, t.heart.visible ? Wt(1, s * 6) * Wt(1, (1 - s) * 5) : 0);
        let o = e - 4.95;
        o > 0 && o < 0.75 && bt(si(i, 90), r.at(r.p.head, 0, 0.1, 0.36), [r.fx * 1.8, 0.4, r.fz * 1.8], 0.7, 0.13, 0.7, [Ud, _l], 8), t.fish.visible = o > 0.1 && e < 7.1;
        let l = Wt(0.55, o - 0.1);
        t.fish.position.set(-0.12 - l * 0.35, ui(0.08, 1 + 1.2 * l - 5.4 * l * l), 0.45 + l * 1.15), t.fish.rotation.set(l * 5, 0.4, l < 0.55 ? l * 7 : 1.57 + 0.4 * J(e * 26) * ui(0, 1 - (o - 0.65) * 0.8));
      },
      mark: [1.9, 24],
      left(t, e, i, r) {
        r.k.dizzy = ui(r.k.dizzy, 0.12), Ea() < i * 0.5 && bt(3, r.at(r.p.head, 0, 0.14, 0.35), [r.fx * 0.7, 0.4, r.fz * 0.7], 0.3, 0.1, 0.7, _l, -0.3);
      }
    },
    [V1 + Hr]: {
      n: 6.6,
      pose(t, e) {
        let i = 12 * Ft * we(0.2, 3, e),
          r = ye(0.2, 2.9, e),
          a = ye(3, 4.4, e, 0.15),
          n = ye(4.6, 6.2, e, 0.15);
        t.yaw = i + Ft * we(4.4, 4.6, e) + Ft * we(5.75, 6, e), t.fl = 0.1 + 1.5 * r + 1.2 * a * Rt(J(e * 5)), t.fr = 0.1 + 1.5 * r + 1.2 * a * Rt(jt(e * 5)) + 2.45 * n, t.x = 0.34 * J((e - 3) * 4.2) * a, t.roll = 0.32 * J((e - 3) * 4.2 + 0.6) * a, t.pitch = 0.16 * J((e - 3) * 5.3) * a, t.hx = -0.1 * n, t.hz = 0.3 * J(e * 6) * a, t.feet = 0.8 * J(e * 9) * a, t.sq = 0.08 * n, t.smile = e < 2.9 && e > 0.2, t.face = a > 0.5 ? "ko" : e > 5.95 && e < 6.4 ? "shock" : "";
      },
      make: () => ({}),
      tick(t, e, i, r) {
        e > 0.7 && e < 3 && bt(si(i, 40), r.out(kt() * 0.8, 0.05, kt() * 0.8), [kt() * 3, 0.6, kt() * 3], 0.5, 0.13, 0.5, Mr, 3);
      },
      mark: [2.9, 12],
      left(t, e, i, r) {
        r.k.dizzy = ui(r.k.dizzy, 0.12);
      }
    },
    [H1]: {
      n: 7.2,
      pose(t, e) {
        let i = ye(0.2, 4, e, 0.35, 0.12),
          r = we(0.8, 3.9, e),
          a = e * (13 + 9 * r),
          n = ye(4.15, 5, e, 0.15),
          s = ye(5.05, 5.55, e, 0.15),
          o = ye(5.6, 6.35, e, 0.15);
        t.yaw = 2.55 * we(0.1, 0.45, e) * (1 - we(6.35, 6.65, e)), t.pitch = 0.5 * i + 0.75 * s, t.sq = i * (0.07 + 0.13 * r) * J(a) - 0.08 * i, t.roll = 0.13 * i * J(a * 0.5) * (0.4 + 0.6 * r), t.y = 0.05 * i * Rt(J(a * 0.5)), t.swing = t.swingL = -0.7 * i - 1.1 * s, t.fl = 0.35 * i + 0.1, t.fr = 0.35 * i + 0.1 + 0.2 * o, o && (t.swing = 0.95 * o), t.hy = -0.95 * i * (0.5 + 0.5 * J(e * 2)) - 0.9 * n, t.hx = -0.35 * i + 0.3 * n, t.eye = n ? 1.4 : 1, t.wide = 0.3 * i, t.smile = i > 0.5 && e < 4 || e > 6.45, t.face = e >= 4 && e < 5.1 ? "shock" : i > 0.5 ? "smug" : "";
      },
      make: (t, e) => ({
        feet: [-1, 1].map(i => t("B", Ah(i), "soft", {})),
        tail: t("S", cs().translate(0, -0.1, 0.37), "soft"),
        stub: t("B", cs(), "soft")
      }),
      tick(t, e, i, r) {
        let {
          p: a
        } = r;
        a.all[1].visible = !1, t.feet.forEach((o, l) => {
          o.position.set((l ? 1 : -1) * 0.17, 0, 0.15), o.scale.set(1.12, 1.3, 1.12), o.visible = !0;
        });
        let n = e > 4 && e < 6;
        t.stub.visible = !n, t.stub.rotation.set(e > 6 ? -0.5 : 0, e > 6 ? 0.45 : 0.25 * J(e * (13 + 9 * we(0.8, 3.9, e)) * 0.5), 0), e > 6 ? t.stub.position.set(0.13, 0.1, 0) : t.stub.position.set(0, 0, 0);
        let s = Wt(0.85, e - 4);
        t.tail.visible = n && e < 5.35, t.tail.position.set(-0.25 - s * 0.55, ui(0.05, 0.25 + 4.2 * s - 5.2 * s * s), 0.35 + s * 0.35), t.tail.rotation.set(s < 0.85 ? s * 17 : 1.3, 0, s < 0.85 ? s * 9 : 0.3), e > 5.35 && e < 6 && (t.tail.visible = !0, bh(t.tail, r.local(r.at(a.fl[1], 0, -0.52, 0)))), e > 4 && !r.a.did && (r.a.did = 1, bt(14, r.at(a.torso, 0, 0.15, -0.4), [0, 1.5, 0], 2.4, 0.16, 0.6, [yl, zd], 5)), e > 2.4 && e < 4 && bt(si(i, 22), r.at(a.torso, kt() * 0.5, 0.2, -0.35), [0, 0.8, 0], 1.4, 0.12, 0.5, Mr, 2);
      },
      done(t, e) {
        e.p.all[1].visible = !e.k.bones;
      }
    },
    [H1 + Hr]: {
      n: 7,
      pose(t, e) {
        let i = ye(0.15, 2, e, 0.25, 0.04),
          r = J(e * 11),
          a = ye(2.05, 3.2, e, 0.05),
          n = ye(3.25, 6.6, e, 0.25);
        t.x = 0.14 * r * i, t.roll = -0.22 * r * i - 0.4 * a * (1 - 0.4 * n) - 0.12 * n, t.yaw = 0.35 * r * i + 1.15 * n, t.fl = 0.3 + 1.6 * i * (0.5 + 0.5 * r), t.fr = 0.3 + 1.6 * i * (0.5 - 0.5 * r) + 0.35 * a, t.y = 0.08 * Rt(r) * i, t.sq = -0.12 * a - 0.12 * n, t.pitch = 0.36 * n, t.hx = -0.25 * n + 0.03 * J(e * 30) * n;
        let s = (e - 3.7) * 2.2,
          o = vh(ui(0, s));
        t.go = n * Wt(0.62, 0.105 * (o + we(0.45, 0.85, s - o))) - 0, t.swing = t.swingL = -1.15 * n, n && (t.fl = t.fr = 0.12), t.eye = a ? 1.45 : n ? 0.6 : 1, t.smile = i > 0.5, t.face = a > 0.5 && !n ? "shock" : n > 0.5 ? "sad" : "", e > 6.6 && (t.go *= 1 - we(6.6, 6.9, e));
      },
      make: t => ({
        walker: t("S", st("walker", () => Yt([...[-1, 1].flatMap(e => [ti("#c4ccd4", e * 0.26, 0.33, 0.13, 0.017, 0.017, 0.68, -0.12), ti("#c4ccd4", e * 0.26, 0.33, -0.13, 0.017, 0.017, 0.68, 0.12), ti("#3a4049", e * 0.26, 0.67, 0, 0.026, 0.026, 0.3, Ft / 2), nt("#d7f05a", e * 0.26, 0.03, 0.17, 0.045), nt("#d7f05a", e * 0.26, 0.03, -0.17, 0.045)]), ti("#c4ccd4", 0, 0.45, 0.1, 0.015, 0.015, 0.52, 0, Ft / 2), ti("#c4ccd4", 0, 0.25, 0.14, 0.015, 0.015, 0.52, 0, Ft / 2)])), "shine"),
        specs: t("H", st("specs", () => Yt([-1, 1].map(e => en("#ffd76a", 0, 0, 0, 0.06, 0.009, 0).rotateY(e * 0.6).translate(e * 0.1, 0.13, 0.235)))), "shine")
      }),
      tick(t, e, i, r) {
        let a = (e - 3.7) * 2.2,
          n = vh(ui(0, a)),
          s = Wt(1.05, Vi(3.1, e)) * (1 - we(6.65, 6.9, e));
        Xt(t.walker, s);
        let o = Wt(0.62, 0.105 * (n + we(0, 0.3, a - n))) + 0.55;
        t.walker.position.set(J(1.15) * o, 0.07 * At(0, 0.32, a - n), jt(1.15) * o), t.walker.rotation.y = 1.15, Xt(t.specs, Wt(1, Vi(3.25, e)) * (1 - we(6.7, 6.9, e))), e > 2.03 && !r.a.did && (r.a.did = 1, bt(10, r.at(r.p.torso, 0.35, 0.25, 0), [0, 1, 0], 2.6, 0.13, 0.4, xh, 0));
      }
    },
    [yh]: {
      n: 7.4,
      pose(t, e) {
        let i = ye(0.2, 3, e, 0.3, 0.06),
          r = [0.6, 1.35, 2.1].reduce((n, s) => n + At(s, s + 0.6, e), 0) + At(2.7, 3.02, e),
          a = ye(3.3, 6.9, e, 0.35);
        t.yaw = 1.5 * ye(0.05, 3.15, e, 0.3, 0.35) - 0.95 * a, t.sq = -0.2 * i - 0.13 * r + 0.2 * At(3, 3.4, e) + 0.03 * J(e * 60) * r, t.x = 0.02 * J(e * 70) * r, t.pitch = 0.16 * i, t.fl = 0.5 * i + 1.1 * r + 2 * At(3, 3.6, e) + 0.1, t.fr = 0.5 * i + 1.1 * r + 2 * At(3, 3.6, e) + 0.1, t.y = 0.65 * At(3, 3.4, e) + 0.1 * At(5.05, 5.3, e), t.hx = -0.45 * r + 0.42 * a, t.hy = 0.55 * i * (1 - r) * J(e * 1.5), t.wide = 0.4 * i, t.eye = r > 0.3 ? 1.4 : e > 5.05 && e < 6 ? 1.45 : 1, t.puff = 1.1 * r, t.face = r > 0.25 ? "shock" : i > 0.5 ? "sad" : e > 5.05 && e < 6.1 ? "shock" : "", t.smile = e > 6.15 || e > 3.6 && e < 4.9;
      },
      make: (t, e) => {
        let i = e.kid || {
            ci: ((e.wear.ci || 0) + 5) % 6,
            h: "beanie"
          },
          r = KS(i.h, i.ci);
        return {
          egg: t("S", st("egg", wS), "soft"),
          top: t("S", st("egg1", () => K1(!0)), "two"),
          low: t("S", st("egg2", () => K1(!1)), "two"),
          kid: t("MS", st("kid" + i.ci, () => bS(i.ci)), "soft"),
          cap: r && t("MS", r, "soft")
        };
      },
      tick(t, e, i, r) {
        let a = e - 3;
        t.egg.visible = a > 0 && e < 5;
        let n = a < 0.2 ? 0.18 * (1 - a / 0.2) : 0.12 * ui(0, J((a - 0.2) * 14)) * ui(0, 1 - (a - 0.2) * 2.4);
        t.egg.position.set(-0.62 + 0.24 * ui(0, 1 - a * 3), n, 0.28), t.egg.rotation.set(0, 0.3, (0.12 * J(e * 7) + 0.2 * J(e * 34) * we(4, 4.9, e)) * we(3.5, 3.8, e));
        let s = e - 5;
        t.top.visible = s > 0 && s < 0.9, t.top.position.set(-0.62 - s * 0.9, 2.2 * s - 3.4 * s * s + 0.02, 0.28 + s * 0.5), t.top.rotation.set(s * 6, 0, s * 9), t.low.visible = s > 0 && e < 7, t.low.position.set(-0.62, 0, 0.28), s > 0 && !r.a.did && (r.a.did = 1, bt(16, r.out(-0.62, 0.25, 0.28), [0, 1.8, 0], 2.4, 0.09, 0.6, [yl, xh], 6)), e > 0.7 && e < 3 && bt(si(i, 11), r.at(r.p.head, kt() * 0.4, 0.4, 0), [kt() * 1.5, 1.3, kt() * 1.5], 0.4, 0.06, 0.5, uo, 6);
      },
      mark: [5, 22],
      left(t, e, i, r) {
        let a = Wt(1.05, Vi(0, e)) * Wt(1, r.left * 3) * 1.12,
          n = Rt(J(e * 5)) * 0.06 * (e % 5 < 2.2 ? 1 : 0);
        for (let s of [t.kid, t.cap]) s && (s.visible = !0);
        t.kid.position.set(-0.62, n + 0.02, 0.28), t.kid.rotation.y = 0.5 * J(e * 1.3) + 0.35, t.kid.scale.setScalar(ui(0.01, a)), t.cap && (t.cap.scale.setScalar(ui(0.01, 0.52 * a)), t.cap.position.set(-0.62, n + 0.02 + 0.245 * a, 0.28), t.cap.rotation.y = t.kid.rotation.y);
      }
    },
    [G1]: {
      n: 6.6,
      pose(t, e) {
        let i = ye(0.45, 1.35, e),
          r = ye(1.4, 2.5, e, 0.25, 0.03),
          a = ye(2.52, 3, e, 0.05, 0.2),
          n = ye(2.55, 4.8, e, 0.05),
          s = ye(4.9, 6.2, e, 0.25);
        t.swing = -0.95 * i - 0.12 * i * J(e * 22) - 1 * r - 2.2 * a, t.fr = 0.1 - 0.45 * i - 0.4 * r + 0.6 * a + 1.6 * n * Rt(J(e * 12)) * (1 - a), t.fl = 0.1 + 0.8 * r + 1.8 * n * Rt(jt(e * 12)), t.hx = 0.42 * i - 0.35 * r - 0.4 * n * (1 - we(4, 4.6, e)) + 0.6 * s, t.hy = -0.5 * r, t.y = 0.95 * At(2.55, 3.05, e) + 0.3 * Rt(J(e * 8.5)) * ye(3.1, 4.6, e), t.yaw = 6.28318 * we(3.1, 4.6, e), t.x = 0.03 * J(e * 60) * n + 0.012 * J(e * 50) * r, t.sq = 0.1 * r + 0.2 * At(2.52, 2.9, e) - 0.1 * s, t.eye = n ? 1.5 : 1, t.puff = r, t.face = n > 0.5 ? "shock" : s > 0.5 ? "sad" : r > 0.5 ? "angry" : "", t.smile = i > 0.5, s && (t.swingL = t.swing = -0.5 * s);
      },
      make: t => ({
        strip: t("B", st("strip", () => vl((e, i, r) => e.set(Rt(r) > 0.86 ? "#ffe9a8" : "#fff6d8"), (e, i) => Rt(e) < 0.98 && Rt(i) < 0.98, 0.5, 0.17, 0.19, An, 0.016)), "two"),
        flag: t("R", st("flag", () => Yt([Qa("#fff6d8", 0, -0.17, 0, 0.3, 0.36, 0.014, 0.005), ...[...Array(24)].map((e, i) => tn("#dfe5ea", kt() * 0.24, -0.17 + kt() * 0.3, 0.02, 0.012, 0.06, 0.9))])), "soft"),
        bald: t("MB", st("bald", () => vl((e, i, r) => e.set(Nd((i * 9 % 1 + 1) % 1 - 0.5, (r * 9 % 1 + 1) % 1 - 0.5) < 0.13 ? "#e08a7c" : "#f7b8a8"), Q1, 0.5, 0.19, 0.19, An, 0.012)), "two", {})
      }),
      tick(t, e, i, r) {
        Xt(t.strip, e > 0.3 && e < 2.53 ? 1 : 0), t.flag.visible = e > 2.53 && e < 4.2, t.flag.position.set(0, -0.5, 0.03), t.flag.rotation.x = 1.4 + 0.3 * J(e * 20), e > 2.53 && !r.a.did && (r.a.did = 1, bt(26, r.at(r.p.torso, 0, 0.5, 0.45), [r.fx * 1.4, 1.2, r.fz * 1.4], 2.6, 0.11, 1, [yl, Mr], 2));
      },
      mark: [2.53, 24],
      left(t) {
        t.bald.visible = !0;
      }
    },
    [G1 + Hr]: {
      n: 7,
      pose(t, e) {
        let i = [0, 0.75, 1.5].reduce((n, s, o) => n + (0.45 + 0.3 * o) * At(0.35 + s, 1 + s, e), 0) + 1.15 * ye(2.35, 2.85, e, 0.35, 0.03),
          r = ye(2.9, 3.35, e, 0.03, 0.25),
          a = ye(3.5, 6.7, e, 0.3);
        t.hx = -0.5 * i + 0.75 * r, t.pitch = -0.16 * i + 0.5 * r, t.sq = 0.17 * i - 0.3 * r, t.y = 0.35 * At(2.9, 3.25, e), t.go = -0.35 * we(2.9, 3.2, e) + 0.35 * we(6.5, 6.9, e), t.fl = 0.2 + 0.7 * i + 0.4 * r, t.fr = 0.2 + 0.7 * i + 0.4 * r, a && (t.fl = t.fr = gh(t.fl, -0.32, a), t.swing = t.swingL = -0.62 * a, t.x = 0.022 * J(e * 48) * a, t.hx += 0.4 * At(3.6, 4.6, e), t.hy = 0.75 * J((e - 4.6) * 3) * ye(4.6, 6.5, e)), t.puff = i, t.eye = a ? 1.35 : 1 - 0.5 * i, t.face = e > 3.4 && e < 4.8 ? "shock" : e > 4.8 ? "sad" : "";
      },
      make: () => ({}),
      tick(t, e, i, r) {
        e > 2.92 && !r.a.did && (r.a.did = 1, bt(90, r.at(r.p.torso, 0, 0.7, 0.1), [0, 1.6, 0], 5, 0.13, 1.6, [yl, zd, Mr], 1.2), bt(16, r.at(r.p.head, 0, 0.14, 0.4), [r.fx * 4, 0.3, r.fz * 4], 1, 0.09, 0.5, uo, 4));
      },
      mark: [2.93, 9],
      left(t, e, i, r) {
        for (let a of [0, 3, 7, 8]) r.p.all[a].mat = r.left > 0.15 ? j1("bald") : r.p.all[a].base;
        r.left < 0.17 && !r.a.fluff && (r.a.fluff = 1, bt(24, r.at(r.p.torso, 0, 0.6, 0), [0, 0.6, 0], 2.6, 0.2, 0.5, [yl, zd], 1)), r.left > 1 && (r.a.fluff = 0);
      },
      clear(t, e) {
        for (let i of [0, 3, 7, 8]) e.p.all[i].mat === Y1.bald && (e.p.all[i].mat = e.p.all[i].base);
      }
    },
    [W1]: {
      n: 7.4,
      pose(t, e) {
        let i = ye(0.3, 3.1, e),
          r = At(1, 1.4, e) + At(2, 2.4, e),
          a = ye(3.5, 5.15, e, 0.15),
          n = ye(5.2, 6.05, e, 0.15),
          s = ye(6.25, 7.1, e);
        t.yaw = 0.8 * i * (1 - a) + a * (4 * Ft * we(3.5, 5.15, e)), t.swing = -1.15 * i * (1 - a) - 0.75 * r - 2.2 * s, t.fr = 0.15 + 2.1 * a + 0.4 * a * J(e * 32) + 0.3 * s, t.fl = 0.45 * i + 2.1 * a + 0.4 * a * jt(e * 32) + 0.1, t.hx = 0.2 * i - 0.5 * r - 0.2 * a, t.sq = -0.1 * i + 0.08 * J(e * 30) * a, t.y = 0.16 * Rt(J(e * 16)) * a + 0.4 * At(5.1, 5.4, e) + 0.06 * r, t.roll = 0.16 * J(e * 16) * a + 0.04 * J(e * 3) * i, t.go = 0.45 * a, t.lie = n, t.eye = a ? 1.45 : 1, t.face = a > 0.5 || e > 3.2 && e < 3.6 ? "shock" : i > 0.5 ? "smug" : "", t.smile = e > 6.2 || r > 0.2, t.feet = 0.7 * J(e * 32) * a;
      },
      make: t => ({
        grill: t("S", st("bbq", () => Yt([ir(new xe(0.3, 30, 14, 0, 2 * Ft, Ft / 2, Ft / 2).translate(0, 0.62, 0), "#30353d"), en("#8d99a6", 0, 0.62, 0, 0.3, 0.018), ti("#1c1f24", 0, 0.605, 0, 0.29, 0.29, 0.02), ...[-3, -2, -1, 0, 1, 2, 3].map(e => ti("#aab5c0", e * 0.075, 0.625, 0, 0.007, 0.007, 2 * Math.sqrt(0.083 - (e * 0.075) ** 2), Ft / 2)), ...[0, 2.1, 4.2].map(e => ti("#8d99a6", jt(e) * 0.2, 0.2, J(e) * 0.2, 0.014, 0.014, 0.44, J(e) * -0.25, jt(e) * 0.25)), nt("#ff7a2a", 0.08, 0.6, 0.05, 0.05, 0.012), nt("#ff7a2a", -0.1, 0.6, -0.06, 0.05, 0.012)])), "shine"),
        meat: [0, 1].map(() => t("S", st("patty", () => Yt([ti("#6b3a1e", 0, 0, 0, 0.085, 0.085, 0.035), ti("#ffc93f", 0, 0.02, 0, 0.09, 0.09, 0.01, 0, 0, 4)])), "soft")),
        tool: t("R", st("spatula", () => Yt([ti("#8a5a34", 0, 0.02, 0, 0.018, 0.018, 0.2), ti("#aab5c0", 0, -0.13, 0, 0.009, 0.009, 0.14), Qa("#aab5c0", 0, -0.26, 0, 0.13, 0.15, 0.012, 0.004)])), "shine"),
        apron: t("B", st("apron", () => Yt([vl((e, i, r) => e.set(Rt(i) > 0.9 || r < -0.92 ? "#ffffff" : "#d8323a"), (e, i) => Rt(e) < 1 && i > -0.98 && (i < 0.35 || Rt(e) < 0.62), 0.47, 0.34, 0.33, An, 0.02), vl("#ffffff", (e, i) => Q1(e, i), 0.46, 0.11, 0.1, An, 0.032)])), "two")
      }),
      tick(t, e, i, r) {
        let a = Wt(1.05, Vi(0.02, e)) * (1 - we(6.9, 7.2, e)),
          n = 0.72,
          s = 0.45;
        Xt(t.grill, a), t.grill.position.set(n, 0, s), t.meat.forEach((o, l) => {
          let h = l ? (e - 2.05) / 0.75 : (e - 1.05) / 0.75,
            c = h > 0 && h < 1 ? h : 0;
          Xt(o, a), o.position.set(n + (l ? 0.09 : -0.09), 0.66 + 3.4 * c * (1 - c), s + (l ? -0.05 : 0.06)), o.rotation.x = c * 3 * Ft, e > 3.1 && (o.visible = !1);
        }), t.tool.visible = e > 0.15 && e < 3.5, t.tool.position.set(0, -0.56, 0.02), Xt(t.apron, e > 0.1 && e < 5.6 ? 1 : 0), e > 0.4 && e < 6.8 && bt(si(i, e > 3 && e < 4.2 ? 80 : 9), r.out(n + kt() * 0.3, 0.7, s + kt() * 0.3), [0, e > 3 && e < 4.2 ? 2.4 : 0.6, 0], 0.4, e > 3 && e < 4.2 ? 0.26 : 0.14, 0.7, e > 3 && e < 4.2 ? xl : _h, -0.6), e > 3.3 && e < 5.3 && bt(si(i, 90), r.at(r.p.torso, kt() * 0.5, 0.3 + Ea() * 0.3, 0.4), [0, 1.7, 0], 0.7, 0.2, 0.45, xl, -1), e > 5.35 && e < 6.2 && bt(si(i, 60), r.out(kt(), 0.1, kt()), [0, 1.2, 0], 0.7, 0.25, 0.8, [Mr, _h], -0.5);
      },
      mark: [5.4, 16],
      left(t, e, i, r) {
        bt(si(i, 7), r.at(r.p.torso, kt() * 0.5, 0.5 + Ea() * 0.4, 0.3), [0, 0.5, 0], 0.2, 0.12, 1.1, _h, -0.4);
      }
    },
    [W1 + Hr]: {
      n: 7,
      pose(t, e) {
        let i = ye(0.2, 1.3, e) + ye(3.15, 4.9, e),
          r = ye(1.4, 2.9, e, 0.25),
          a = At(1.85, 2.05, e) + At(2.3, 2.5, e),
          n = ye(3.2, 4.6, e),
          s = ye(5, 6.5, e);
        t.fl = 0.1 + 0.62 * i, t.fr = 0.1 + 0.62 * i, t.swing = 0.3 * i - 1.5 * r + 0.9 * a - 0.55 * s * (0.5 + 0.5 * Rt(J(e * 7))), t.swingL = 0.3 * i - 0.55 * s * (0.5 + 0.5 * Rt(J(e * 7))), t.pitch = 0.85 * r - 0.1 * i, t.sq = -0.12 * r - 0.06 * i + 0.1 * At(6, 6.4, e), t.hx = -0.3 * r + 0.17 * n * J(e * 7), t.hy = 0.3 * J(e * 1.6) * ye(0.2, 1.4, e), t.roll = 0.06 * J(e * 5) * i, t.yaw = 0.5 * r, t.eye = 0.8, t.face = n > 0.5 || i > 0.5 ? "smug" : "", t.smile = e > 5.1;
      },
      make: (t, e) => ({
        feet: [-1, 1].map(i => t("B", hh("sandals", e.wear.ci, i).scale(1.2, 1.2, 1.2), "soft")),
        tail: t("B", cs(), "soft"),
        cap: t("H", st("dadcap", () => Yt([ir(new xe(0.212, 30, 14, 0, 2 * Ft, 0, Ft / 2).scale(1, 0.82, 1).translate(0, 0.27, 0.03), "#f4f1ea"), nt("#2f6db5", 0, 0.285, 0.24, 0.17, 0.016, 0.15), nt("#2f6db5", 0, 0.45, 0.03, 0.022), gl("#2f6db5", Dd, 0.012, 0.045).translate(0, 0.36, 0.215)])), "soft"),
        belt: t("B", st("belt", () => Yt([en("#5a3a22", 0, 0.36, 0.035, 0.415, 0.026).scale(1, 1, 1.02), Qa("#ffd76a", 0, 0.36, 0.47, 0.12, 0.09, 0.03, 0.01), Qa("#22262c", 0.33, 0.36, 0.32, 0.1, 0.12, 0.06, 0.012)])), "soft"),
        ice: t("S", st("cracks", () => Yt([0, 1.2, 2.3, 3.6, 4.9].map(i => Qa("#eafaff", jt(i) * 0.11, 0, J(i) * 0.11, 0.2, 0.008, 0.014, 0.003).rotateY(-i * 0.12)))), "soft", {})
      }),
      tick(t, e, i, r) {
        let a = Wt(1, Vi(0.05, e)) * (1 - we(6.6, 6.85, e));
        r.p.all[1].visible = a < 0.3, r.p.hat && (r.p.hat.visible = a < 0.3), t.feet.forEach((n, s) => {
          n.position.set((s ? 1 : -1) * 0.17, 0, 0.1), n.visible = a >= 0.3;
        }), t.tail.visible = a >= 0.3, Xt(t.cap, a >= 0.3 ? a : 0), Xt(t.belt, a >= 0.3 ? 1 : 0), t.ice.position.set(0.5, 0.012, 0.6), Xt(t.ice, e > 2 && e < 6.6 ? 1 + 0.4 * we(2.35, 2.45, e) : 0);
        for (let [n, s] of [[2, 1], [2.45, 2]]) e > n && (r.a.did || 0) < s && (r.a.did = s, bt(8, r.out(0.5, 0.06, 0.6), [0, 0.9, 0], 1.6, 0.12, 0.45, Mr, 3));
      },
      done(t, e) {
        e.p.all[1].visible = !e.k.bones, e.p.hat && (e.p.hat.visible = !0);
      }
    },
    [X1]: {
      n: 7,
      pose(t, e) {
        let i = ye(0.2, 1.15, e),
          r = ye(1.3, 2.2, e, 0.15),
          a = ye(2.3, 3.2, e, 0.15),
          n = ye(3.3, 4.1, e, 0.15),
          s = ye(4.75, 5.6, e, 0.2),
          o = ye(5.65, 6.7, e, 0.15);
        t.swing = -2.4 * i - 1 * a, t.fr = 0.1 + 0.3 * i + 2.35 * r + 0.5 * a + 1.55 * n, t.fl = 0.1 + 2.35 * r + 1.75 * a + 1.55 * n, t.swingL = -0.3 * n, n && (t.swing = -0.3 * n), t.sq = 0.12 * (r + a + n) + 0.03 * J(e * 24) * (r + a + n) - 0.22 * o, t.yaw = -0.6 * a + 0.45 * n, t.hy = 0.75 * r - 0.3 * a + 0.2 * n, t.hx = -0.2 * (r + a + n) - 0.3 * i + 0.65 * s + 0.2 * o, t.roll = 0.1 * r - 0.12 * a, t.wide = 0.35 * (r + a + n), t.eye = s ? 1.45 : 1, t.face = s > 0.5 ? "shock" : o > 0.5 ? "sad" : r || a || n ? "smug" : "";
      },
      make: t => ({
        oil: t("R", st("oil", () => Yt([ti("#ffb21f", 0, 0, 0, 0.055, 0.06, 0.19), ti("#8a5a34", 0, 0.12, 0, 0.026, 0.026, 0.05), Qa("#fff6d8", 0, 0, 0.056, 0.07, 0.08, 0.012, 0.003)])), "shine"),
        abs: t("B", st("abs", () => {
          let e = (i, r) => {
            let a = vh((r + 1) * 1.5),
              n = (r + 1) * 1.5 % 1;
            return Nd((Rt(i) - 0.42) / 0.4, (n - 0.5) / 0.44) < 1 && a < 3;
          };
          return vl((i, r, a) => i.set("#c98a5a").lerp(or("#8f5a34"), Wt(1, ui(0, 1.6 * (0.55 - (a + 1) * 1.5 % 1)))), (i, r) => e(i, r) || r > 0.99 && Rt(i) < 0, 0.45, 0.21, 0.25, An, 0.012, 56);
        }), "two", {}),
        pool: t("S", st("pool", () => Yt([nt("#c98a5a", 0, 0.008, 0, 0.3, 0.012, 0.17, 26, 8), nt("#8f5a34", 0.1, 0.012, 0.03, 0.12, 0.011, 0.08), nt("#c98a5a", -0.3, 0.008, 0.1, 0.07, 0.012, 0.05)])), "shine", {})
      }),
      tick(t, e, i, r) {
        Xt(t.oil, Wt(1, Vi(0.05, e)) * (1 - we(1.2, 1.3, e))), t.oil.position.set(0, -0.52, 0.04), t.oil.rotation.x = 0.4, e > 0.4 && e < 1.2 && bt(si(i, 40), r.at(r.p.torso, kt() * 0.3, 0.85, 0.35), [r.fx * 0.3, -0.4, r.fz * 0.3], 0.3, 0.07, 0.6, xl[0], 6);
        let a = we(4, 4.7, e);
        t.abs.visible = e > 1.15 && e < 4.8, t.abs.position.set(0, -0.36 * a * a, 0.05 * a), t.abs.scale.set(1 + 0.1 * a, 1 + 0.35 * a, 1), Xt(t.pool, we(4.45, 4.85, e) * (1 - we(6.7, 6.95, e))), t.pool.position.set(0, 0, 0.62), e > 1.3 && e < 4 && bt(si(i, 9), r.at(r.p.torso, kt() * 0.8, 0.3 + Ea() * 0.8, 0.4), [0, 0.1, 0], 0.2, 0.1, 0.3, xh, 0);
      }
    },
    [X1 + Hr]: {
      n: 7,
      pose(t, e) {
        let i = ye(0.2, 3.5, e, 0.3, 0.05),
          r = e < 1.25 ? 0 : e < 2.05 ? 1 : 2,
          a = ye(3.6, 5.4, e, 0.15),
          n = ye(5.5, 6.7, e);
        t.fr = 0.1 + 0.55 * i + 2.4 * a, t.swing = -1.75 * i, t.fl = 0.1 + [0.9, 2.5, 0.4][r] * i + 2.4 * a * Rt(J(e * 13)) + 0.6 * n, n && (t.fr = 0.1 + 0.6 * n), t.hz = [0.3, -0.3, 0][r] * i, t.hy = 0.5 * i, t.hx = -0.12 * i - 0.65 * a + 0.1 * n, t.roll = [-0.12, 0.14, 0][r] * i, t.yaw = -0.35 * i + 0.9 * a * we(4, 4.6, e), t.y = 0.55 * Rt(J(e * 7)) * a, t.go = 0.35 * a, t.sq = 0.06 * J(e * 30) * n, t.puff = r === 2 ? 0.9 * i : 0, t.smile = i > 0.5 && r < 2, t.face = a > 0.5 ? "shock" : n > 0.5 ? "angry" : "", t.eye = a ? 1.4 : 1;
      },
      make: t => ({
        phone: t("S", st("phone", () => Yt([Qa("#22262c", 0, 0, 0, 0.15, 0.27, 0.022, 0.012), Qa("#8fd8ff", 0, 0, -0.012, 0.13, 0.235, 0.006, 0.002), ti("#4a515b", 0.04, 0.095, 0.014, 0.02, 0.02, 0.01, Ft / 2)])), "shine"),
        flash: t("S", st("flash", () => nt("#ffffff", 0, 0, 0, 0.09)), "lit", {}),
        gull: t("S", st("gull", () => Yt([nt("#ffffff", 0, 0, 0, 0.1, 0.09, 0.2), nt("#ffffff", 0, 0.07, 0.2, 0.075), tn("#ffb21f", 0, 0.055, 0.31, 0.024, 0.11, Ft / 2), nt("#101317", 0.05, 0.09, 0.25, 0.014), nt("#101317", -0.05, 0.09, 0.25, 0.014), tn("#d5dce2", 0, 0.01, -0.24, 0.07, 0.14, -Ft / 2), ...[-1, 1].map(e => ti("#ffb21f", e * 0.035, -0.12, 0, 0.009, 0.009, 0.12))])), "soft"),
        wings: [-1, 1].map(e => t("S", st("wing" + e, () => Yt([nt("#c4ccd4", e * 0.2, 0, 0, 0.22, 0.016, 0.085), nt("#3a4049", e * 0.4, 0, -0.01, 0.07, 0.014, 0.05)])), "soft"))
      }),
      tick(t, e, i, r) {
        let a = Wt(1, Vi(0.1, e)),
          n = e < 3.5,
          s = e - 3.5,
          o = r.local(r.at(r.p.fl[1], 0, -0.56, 0.03)),
          l = [0.55 + 1.5 * ui(0, s) + (s < 0, 0), 1.15 + (s < 0 ? -s * 1.1 : s * 1.05), 0.55 + (s < 0 ? s * 0.9 : -s * 0.5)];
        s < 0 && (l[0] = 0.5 - s * 2.1), Xt(t.phone, a * (1 - we(5.2, 5.4, e))), n ? (bh(t.phone, o), t.phone.rotation.set(0.2, Ft + 0.3, 0)) : (t.phone.position.set(l[0], l[1] - 0.24, l[2]), t.phone.rotation.set(0.4 * J(e * 9), 0, 0.5 * J(e * 7)));
        let h = At(1.05, 1.2, e) + At(1.85, 2, e) + At(2.75, 2.9, e);
        Xt(t.flash, h * 1.4), bh(t.flash, o);
        let c = e > 2.5 && e < 5.35,
          u = s < 0 ? -2 : 1.9;
        t.gull.visible = c, t.gull.position.set(l[0], l[1], l[2]), t.gull.rotation.set(s < 0 ? 0.3 : -0.25, u, 0);
        let f = 0.75 * J(e * 19);
        t.wings.forEach((d, _) => {
          d.visible = c, d.position.set(l[0], l[1] + 0.04, l[2]), d.rotation.set(0, u, (_ ? 1 : -1) * f, "YXZ");
        });
      }
    },
    [q1]: {
      n: 7.4,
      pose(t, e) {
        let i = ye(0.2, 0.75, e, 0.15),
          r = At(0.95, 1.35, e),
          a = ye(1.4, 1.85, e, 0.12),
          n = e > 1.95,
          s = ye(3.25, 5.3, e, 0.2),
          o = ye(5.4, 6.8, e, 0.3);
        t.swing = -1.3 * i - 0.8 * At(0.5, 0.7, e), t.fr = 0.1 + 0.6 * a + (n ? 0.9 * (1 - o) : 0) + 0.7 * s, t.fl = 0.1 + 0.6 * a + (n ? 0.9 * (1 - o) : 0) + 0.7 * s, t.hx = -0.55 * ye(0.65, 1, e, 0.12) + 0.3 * r - 0.12 * s + 0.42 * o + 0.03 * J(e * 8) * o, t.beak = 1 + 1.6 * Wt(1.2, Vi(1.95, e)) + 1.8 * Wt(1.2, Vi(2.4, e)) + 2.4 * Wt(1.2, Vi(2.85, e));
        let l = At(1.95, 2.15, e) + At(2.4, 2.6, e) + At(2.85, 3.05, e);
        t.sq = -0.14 * r + 0.16 * l, t.go = -0.12 * we(1.95, 2.9, e) + 0.12 * we(6.8, 7.2, e), t.yaw = 0.95 * J((e - 3.25) * 3.1) * s, t.roll = -0.14 * J((e - 3.25) * 3.1 + 0.6) * s, t.pitch = 0.3 * o, t.swingL = -0.6 * o, o && (t.swing = -0.6 * o), t.eye = n && e < 5.4 ? 1.45 : 1, t.face = n && e < 3.9 ? "shock" : o > 0.5 ? "smug" : "", t.smile = e > 3.9 && e < 5.3;
      },
      make: t => ({
        pill: t("S", st("pill", () => nt((e, i) => e.set("#2f8fff"), 0, 0, 0, 0.055, 0.032, 0.04)), "shine"),
        man: t("S", st("snow1", () => Mh(!1)), "soft"),
        head: t("S", st("snow2", () => Mh(!0)), "soft")
      }),
      tick(t, e, i, r) {
        let a = (e - 0.55) / 0.5;
        t.pill.visible = e > 0.12 && a < 1;
        let n = r.local(r.at(r.p.fl[1], 0, -0.55, 0.05));
        a < 0 ? bh(t.pill, n) : t.pill.position.set(gh(n[0], 0, a), gh(n[1], 1.08, a) + 2.6 * a * (1 - a), gh(n[2], 0.34, a)), t.pill.rotation.z = e * 12;
        let s = Wt(1.05, Vi(2.9, e)) * (1 - we(6.8, 7.1, e)),
          o = 1.02,
          l = 0.62,
          h = e - 3.62;
        if (Xt(t.man, s), Xt(t.head, s), t.man.position.set(o, 0, l), h < 0) t.head.position.set(o, 0.95 * s, l), t.head.rotation.set(0, -0.9, 0);else {
          let c = Wt(0.8, h);
          t.head.position.set(o + c * 1.1, ui(0.16, 0.95 + 1.9 * c - 3.7 * c * c), l - c * 0.4), t.head.rotation.set(c * 4, -0.9, -c * 8), r.a.did || (r.a.did = 1, bt(16, r.out(o, 0.95, l), [1.5, 1, 0], 2.4, 0.16, 0.6, Mr, 5));
        }
        for (let c of [1.95, 2.4, 2.85]) e > c && e < c + 0.06 && bt(3, r.at(r.p.head, 0, 0.14, 0.4), [r.fx, 0.4, r.fz], 1.6, 0.12, 0.35, xh, 0);
      },
      mark: [6.6, 22],
      left(t, e, i, r) {
        r.k.long = r.left < 1 ? 1 + 2.4 * ui(0, r.left) : 3.4;
      },
      clear(t, e) {
        e.k.long = 0;
      }
    },
    [q1 + Hr]: {
      n: 7.4,
      pose(t, e) {
        let i = ye(0.15, 1.3, e),
          r = we(1.4, 3.1, e) * (1 - we(4.3, 4.34, e)),
          a = ye(2.3, 4.32, e, 1, 0.02),
          n = ye(4.34, 5.5, e, 0.05, 0.15),
          s = ye(5.7, 7, e);
        t.puff = 0.5 * i * Rt(J(e * 14)) + 0.8 * r, t.blow = 0.7 * r, t.y = 1.05 * a * (1 + 0.06 * J(e * 5)) + n * (0.95 - 0.55 * we(4.4, 5.5, e) + 0.3 * J(e * 15)), t.x = 0.75 * J((e - 4.34) * 11) * n, t.go = 0.35 * J((e - 4.34) * 8) * n, t.yaw = 6 * Ft * we(4.34, 5.6, e), t.roll = 0.12 * J(e * 3) * a + 1.1 * J((e - 4.34) * 9) * n, t.pitch = 0.5 * n, t.fl = 0.15 + 1.2 * a + 0.7 * a * J(e * 18) + 1.7 * n, t.fr = 0.15 + 1.2 * a + 0.7 * a * jt(e * 18) + 1.7 * n, t.feet = 0.7 * J(e * 14) * a, t.sq = 0.03 * i * J(e * 14) - 0.34 * At(5.6, 5.95, e), t.hx = -0.2 * r + 0.25 * s, t.eye = 1 + 0.5 * a, t.face = a > 0.4 || n > 0.5 ? "shock" : s > 0.5 ? "sad" : "", t.smile = i > 0.5;
      },
      make: t => ({
        bub: t("H", st("bub", () => new xe(1, 32, 24)), "gum", {
          order: 5
        }),
        goo: t("MH", st("goo", () => Yt([nt("#ff7ab8", 0, 0.13, 0.17, 0.16, 0.11, 0.09), nt("#ff7ab8", -0.13, 0.2, 0.15, 0.09, 0.075, 0.07), nt("#ff7ab8", 0.13, 0.25, 0.13, 0.075, 0.1, 0.07), nt("#ff7ab8", 0.02, 0, 0.21, 0.035, 0.1, 0.035), nt("#ff9ac8", -0.05, 0.16, 0.25, 0.04, 0.03, 0.02), nt("#ff7ab8", -0.1, 0.03, 0.19, 0.022, 0.075, 0.022)])), "shine")
      }),
      tick(t, e, i, r) {
        let a = 0.05 + 0.44 * we(1.4, 3.2, e) + 0.015 * J(e * 14) + 0.05 * we(3.9, 4.3, e);
        Xt(t.bub, e > 1.4 && e < 4.32 ? a : 0), t.bub.position.set(0, 0.14, 0.33 + a * 0.92), e > 4.32 && !r.a.did && (r.a.did = 1, bt(34, r.at(r.p.head, 0, 0.14, 0.6), [0, 0.4, 0], 4, 0.14, 0.7, xS, 5)), e > 4.34 && e < 5.5 && bt(si(i, 70), r.at(r.p.head, 0, 0.14, 0.3), [r.fx * 2, 0, r.fz * 2], 0.7, 0.13, 0.4, Mr, 0);
      },
      mark: [4.33, 20],
      left(t) {
        t.goo.visible = !0;
      }
    },
    [Od]: {
      n: 7.6,
      pose(t, e) {
        let i = ye(0.35, 2.7, e, 0.2, 0.05),
          r = ye(2.75, 4.2, e, 0.06, 0.2),
          a = ye(4.3, 6.6, e, 0.15),
          n = ye(0.05, 6.7, e, 0.25, 0.3),
          s = J(e * 8),
          o = J(e * 17);
        t.yaw = 1.45 * n * (1 - 0 * r), t.go = -0.75 * we(0, 0.3, e) + 0.75 * we(0.35, 2.7, e) + 0.75 * we(4.3, 6.4, e) - 0.75 * we(6.7, 7.2, e), t.roll = 0.1 * s * i + 0.05 * o * a, t.y = 0.03 * Rt(s) * i + 0.05 * Rt(o) * a, t.feet = 0.45 * s * i + 0.6 * o * a, t.pitch = 0.1 * i - 0.06 * r + 0.14 * a, t.sq = -0.08 * i - 0.14 * a + 0.08 * At(2.75, 3, e), t.hx = 0.26 * i + 0.1 * a, t.hy = -0.85 * ye(1.2, 1.7, e, 0.1) - 1.05 * r * we(3, 3.15, e) - 0.2 * a, t.swing = t.swingL = -0.6 * r - 0.95 * a, t.fl = 0.15 - 0.35 * r + 0.1 * a, t.fr = 0.15 - 0.35 * r + 0.1 * a, t.eye = r ? 1.5 : 0.7, t.face = r > 0.5 ? "shock" : i > 0.5 || a > 0.5 ? "sad" : "", t.smile = e > 6.8;
      },
      make: (t, e) => ({
        boxers: t("B", st("boxers", () => {
          let i = new ge(1, 1, 1, 60, 14, !0),
            r = i.attributes.position,
            a = [];
          for (let s = 0; s < r.count; s++) {
            let o = Math.atan2(r.getX(s), r.getZ(s)),
              l = 0.24 + r.getY(s) * 0.32,
              h = rn(l) + 0.022,
              c = Th(l) - rn(l);
            a.push([o, l]);
            let u = jt(o) * h + c;
            r.setXYZ(s, J(o) * h, l, jt(o) > 0.1 ? ui(u, An(J(o) * h * 0.97, l) + 0.024) : u);
          }
          i.computeVertexNormals();
          let n = 0;
          return ir(i, s => {
            let [, o] = a[n++];
            s.set(o > 0.365 ? "#e2473f" : "#fff4f6");
          });
        }), "two"),
        love: t("B", st("boxhearts", SS), "soft", {}),
        shoe: t("B", hh("heels", e.wear.ci, 1).scale(1.2, 1.2, 1.2), "soft"),
        bare: t("B", Ah(-1), "soft", {}),
        tail: t("B", cs(), "soft"),
        hair: t("H", st("bedhead", () => Yt([...Array(13)].map((i, r) => tn("#23272e", jt(r * 2.4) * 0.1, 0.35 + 0.02 * (r % 3), J(r * 2.4) * 0.1, 0.035, 0.16, J(r * 2.4) * 0.8, -jt(r * 2.4) * 0.8)))), "soft"),
        kiss: [[-0.19, 0.11, 0.13, -0.95, 0.3], [0.2, 0.2, 0.1, 1.1, -0.4], [0.05, 0.33, 0.185, 0.2, 0.25]].map(([i, r, a, n, s]) => {
          let o = t("MH", st("kiss", $1), "lit", {});
          return o.position.set(i * 1.02, r, a * 1.03 + 0.008), o.rotation.set(0, n, s), o;
        }),
        chest: t("MB", st("kiss", $1), "lit", {})
      }),
      tick(t, e, i, r) {
        let a = e > 0.1 && e < 7;
        r.p.all[1].visible = !a, r.p.hat && (r.p.hat.visible = !a);
        for (let s of [t.boxers, t.love, t.shoe, t.bare, t.tail, t.hair]) s.visible = a;
        let n = r.D.feet || 0;
        t.shoe.position.set(0.18, 0.04 * ui(0, n), 0.1 + 0.12 * n), t.bare.position.set(-0.17, 0.04 * ui(0, -n), 0.15 - 0.12 * n), t.bare.scale.set(1.12, 1.3, 1.12), e > 4.3 && e < 6.5 && bt(si(i, 14), r.at(r.p.head, kt() * 0.4, 0.35, 0), [kt(), 1, kt()], 0.4, 0.06, 0.5, uo, 6);
      },
      mark: [0.1, 28],
      left(t) {
        t.kiss.forEach(e => e.visible = !0), t.chest.visible = !0, t.chest.position.set(0.14, 0.62, An(0.14, 0.62) + 0.03), t.chest.rotation.set(-0.42, 0.42, -0.3);
      },
      done(t, e) {
        e.p.all[1].visible = !e.k.bones, e.p.hat && (e.p.hat.visible = !0);
      }
    },
    [Od + Hr]: {
      n: 7.4,
      pose(t, e) {
        let i = ye(0.35, 3.6, e, 0.2),
          r = ye(3.7, 4.9, e),
          a = ye(5, 5.7, e, 0.1),
          n = ye(5.75, 6.7, e, 0.12),
          s = ye(0.05, 3.6, e, 0.25, 0.3),
          o = J(e * 6.4);
        t.yaw = 1.35 * s + 1.35 * a + 0.8 * n, t.go = -0.75 * we(0, 0.3, e) + 1.2 * we(0.35, 3.6, e) - 0.45 * we(6.7, 7.1, e), t.roll = 0.17 * o * i, t.y = 0.06 * Rt(o) * i + 0.1 * Rt(J(e * 15)) * n, t.feet = 0.55 * o * i + 0.9 * J(e * 30) * n, t.sq = 0.1 * (i + r), t.hx = -0.28 * (i + r) + 0.55 * a + 0.35 * n, t.hy = -0.8 * i * (0.5 + 0.5 * J(e * 1.9)) - 0.8 * a, t.fl = 0.3 + 2 * i + 0.5 * i * J(e * 13) + 0.6 * r + 1.3 * n, t.fr = 0.3 + 0.6 * r + 0.35 * i * -o + 1.3 * n, t.x = 0.03 * J(e * 30) * n, t.eye = a ? 1.5 : 1, t.face = a > 0.5 ? "shock" : n > 0.5 ? "angry" : r > 0.5 ? "smug" : "", t.smile = i > 0.4;
      },
      make: t => ({
        paper: t("S", st("stuck", () => {
          let e = new ia(1, 1, 5, 40),
            i = e.attributes.position;
          for (let r = 0; r < i.count; r++) {
            let a = 0.5 - i.getY(r);
            i.setXYZ(r, i.getX(r) * 0.15 + 0.05 * J(a * 11), 0.014 + 0.028 * Rt(J(a * 13)) * a, -a);
          }
          return e.computeVertexNormals(), ir(e, (r, a, n, s) => r.set(Rt((s * 7 % 1 + 1) % 1 - 0.5) < 0.07 ? "#c3d0db" : "#ffffff"));
        }), "two", {})
      }),
      tick(t, e, i, r) {
        let a = r.local(r.at(r.p.torso, 0.16, 0, 0.05)),
          n = ui(0, e - 6.35);
        t.paper.visible = e > 0.1 && e < 7.2, t.paper.position.set(a[0] - n * 0.6, n ? 0.7 * At(0, 0.6, n) : 0.01, a[2]), t.paper.rotation.set(0, e < 5.05 ? 1.35 : 1.35 + 0.7 * J(e * 30) * ye(5.75, 6.35, e), n * 2), t.paper.scale.set(1, 1 + 0.9 * ye(5.75, 6.35, e) * Rt(J(e * 30)), 0.35 + 1 * we(0.3, 2.6, e));
      }
    }
  };
ca[yh + Hr] = ca[yh];
var Ml = Object.fromEntries(Object.entries(ca).map(([t, e]) => [t, e.n])),
  ES = (t, e, i) => (ca[t].pose(e, i), e),
  TS = ["S", "B", "H", "L", "R", "MB", "MH", "MS"],
  wh = new L();
function AS(t, e) {
  let i = t.p,
    r = {
      g: {}
    },
    a = {
      S: i.g,
      MS: i.g,
      B: i.torso,
      MB: i.torso,
      H: i.head,
      MH: i.head,
      L: i.fl[0],
      R: i.fl[1]
    },
    n = (s, o, l, h = {
      cast: !0
    }) => {
      r.g[s] || (r.g[s] = new Mt(), a[s].add(r.g[s]));
      let c = Qn(o, j1(l), h);
      return c.visible = !1, r.g[s].add(c), c;
    };
  return r.parts = ca[e].make(n, t), r;
}
function RS(t, e, i, r, a) {
  let n = t.p,
    s = t.acts2 ||= {
      q: {},
      on: 0,
      mark: 0
    },
    o = n.g.rotation.y,
    l = n.g.scale.x,
    h = i >= 0 && ca[e] ? e : 0,
    c = t.x - n.g.position.x,
    u = t.z - n.g.position.z,
    f = t.face || 0,
    d = v => {
      v.position.set((jt(o) * c - J(o) * u) / l, (t.y - n.g.position.y) / l, (J(o) * c + jt(o) * u) / l), v.rotation.y = f - o;
    },
    _ = {
      k: t,
      p: n,
      D: a,
      a: s,
      fx: J(o),
      fz: jt(o),
      left: 0,
      out: (v, m, g) => [t.x + (jt(f) * v + J(f) * g) * l, t.y + m * l, t.z + (jt(f) * g - J(f) * v) * l],
      at: (v, m, g, x) => (v.updateWorldMatrix(!0, !1), v.localToWorld(wh.set(m, g, x)), [wh.x, wh.y, wh.z]),
      local: ([v, m, g]) => {
        let x = (v - t.x) / l,
          y = (g - t.z) / l;
        return [jt(f) * x - J(f) * y, (m - t.y) / l, J(f) * x + jt(f) * y];
      }
    },
    p = (v, m, g) => {
      for (let x of TS) v.g[x] && x[0] === "M" == !m && (v.g[x].visible = g);
    };
  if (s.on && (s.on !== h || i < s.d) && (p(s.q[s.on], !0, !1), ca[s.on].done?.(s.q[s.on].parts, _), s.on = 0), h) {
    let v = h % Hr === yh && t.kid ? t.kid.ci + t.kid.h : "";
    if (v && s.kid !== v + h) {
      let x = s.q[h];
      if (x) for (let y in x.g) x.g[y].removeFromParent();
      delete s.q[h], s.kid = v + h;
    }
    let m = s.q[h] ||= AS(t, h);
    s.on || (s.on = h, s.did = 0, s.mark && eg(s, _, p), p(m, !0, !0)), s.d = i, m.g.S && d(m.g.S), ca[h].tick(m.parts, i, r, _);
    let g = ca[h].mark;
    g && i >= g[0] && !s.mark && (s.mark = h, s.t = 0, s.for = g[1], p(m, !1, !0));
  }
  if (s.mark) {
    let v = s.q[s.mark];
    s.t += r, _.left = s.for - s.t, _.left <= 0 ? eg(s, _, p) : (v.g.MS && d(v.g.MS), ca[s.mark].left(v.parts, s.t, r, _));
  }
}
function eg(t, e, i) {
  let r = t.q[t.mark];
  i(r, !1, !1), ca[t.mark].clear?.(r.parts, e), t.mark = 0;
}
var bl = t => ((t + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI,
  CS = (t, e, i) => t + (e - t) * i,
  tg = t => Math.min(1, Math.max(0, t)),
  qi = (t, e, i) => (i = tg((i - t) / (e - t)), i * i * (3 - 2 * i));
function Ta(t, e) {
  let i = 0;
  for (; i < t.length - 2 && e > t[i + 1][0];) i++;
  let r = g => t[Math.min(t.length - 1, Math.max(0, g))],
    [a, n] = r(i),
    [s, o] = r(i + 1),
    [l, h] = r(i - 1),
    [c, u] = r(i + 2),
    f = s - a,
    d = tg((e - a) / f),
    _ = i ? (o - h) / (s - l) * f : o - n,
    p = i < t.length - 2 ? (u - n) / (c - a) * f : o - n,
    v = d * d,
    m = v * d;
  return n * (2 * m - 3 * v + 1) + _ * (m - 2 * v + d) + o * (3 * v - 2 * m) + p * (m - v);
}
var wl = [[0, 0.015], [0.02, 0.17], [0.07, 0.285], [0.16, 0.356], [0.28, 0.392], [0.42, 0.388], [0.54, 0.354], [0.64, 0.3], [0.71, 0.232], [0.765, 0.19], [0.81, 0.182], [0.86, 0.194], [0.905, 0.19], [0.945, 0.158], [0.975, 0.105], [1, 0.004]],
  Sl = [[0, -0.05], [0.12, 0], [0.3, 0.05], [0.45, 0.065], [0.6, 0.035], [0.72, -0.004], [0.8, 0], [0.88, 0.03], [1, 0.03]],
  Gr = 1.42,
  Aa = 0.735;
function Sh(t, e, i, r) {
  let a = [],
    n = [],
    s = [];
  for (let h = 0; h <= i; h++) for (let c = 0; c <= r; c++) {
    let u = CS(t, e, h / i),
      f = c / r * 2 * Math.PI - Math.PI,
      d = Math.cos(f),
      _ = Math.sin(f),
      p = Math.max(0.002, Ta(wl, u)),
      v = 1 + 0.1 * qi(0.03, 0.22, u) * (1 - qi(0.45, 0.68, u)) * Math.max(0, d),
      m = 1 - 0.07 * qi(0.1, 0.4, u) * (1 - qi(0.6, 0.75, u)) * Math.max(0, -d),
      g = u > 0.8 ? 1.07 : 1,
      x = 1 + 0.025 * qi(0.35, 0.55, u) * (1 - qi(0.6, 0.7, u)) * Math.pow(Math.max(0, d), 8);
    a.push(_ * p * (u > 0.78 ? 0.92 : 1.02), u * Gr, Ta(Sl, u) + d * p * v * m * g * x * 0.97), n.push(c / r, u);
  }
  for (let h = 0; h < i; h++) for (let c = 0; c < r; c++) {
    let u = h * (r + 1) + c,
      f = u + r + 1;
    s.push(u, u + 1, f, f, u + 1, f + 1);
  }
  let o = new ci();
  o.setAttribute("position", new ht(a, 3)), o.setAttribute("uv", new ht(n, 2)), o.setIndex(s), o.computeVertexNormals();
  let l = o.attributes.normal;
  for (let h = 0; h <= i; h++) {
    let c = h * (r + 1),
      u = c + r,
      f = l.getX(c) + l.getX(u),
      d = l.getY(c) + l.getY(u),
      _ = l.getZ(c) + l.getZ(u),
      p = Math.hypot(f, d, _) || 1;
    l.setXYZ(c, f / p, d / p, _ / p), l.setXYZ(u, f / p, d / p, _ / p);
  }
  return o;
}
function oi(t, e) {
  let i = t.attributes.position,
    r = new Float32Array(i.count * 3),
    a = new ie();
  for (let n = 0; n < i.count; n++) e(a, i.getX(n), i.getY(n), i.getZ(n)), a.toArray(r, n * 3);
  return t.setAttribute("color", new ei(r, 3)), t;
}
var Fd = new ie("#141920"),
  IS = new ie("#2b353f"),
  LS = new ie("#e9ebe8");
function ig(t, e = 18, i = 24) {
  let r = new xe(1, e, i),
    a = r.attributes.position,
    n = r.attributes.uv,
    s = [];
  for (let l = 0; l < a.count; l++) {
    let h = a.getX(l),
      c = a.getY(l),
      u = a.getZ(l),
      f = (1 - c) / 2,
      d = 0.118 * (1 - 0.28 * f) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * f - 1), 5)), 0.5) / Math.max(0.05, Math.sqrt(1 - c * c));
    s.push(t * h), a.setXYZ(l, h * 0.03 * (1 + 0.5 * u) * (1 - 0.45 * f) + t * 0.05 * Math.sin(f * 2.7), -f * 0.7 + 0.06, u * d - 0.13 * f * f + 0.02 * Math.sin(f * 5)), n.setXY(l, n.getX(l) * 0.3, n.getY(l) * 0.5);
  }
  r.computeVertexNormals();
  let o = 0;
  return oi(r, (l, h, c, u) => {
    let f = s[o++];
    l.copy(f > -0.12 ? Fd : LS), f <= -0.12 ? l.lerp(Fd, qi(0.52, 0.66, -c) * 0.8 + qi(0.055, 0.1, Math.abs(u + 0.13 * c * c)) * 0.6) : l.lerp(IS, qi(0.02, 0.1, u));
  });
}
function PS() {
  let t = new ie("#120d0c"),
    e = [],
    i = (r, a, n, s, o, l) => {
      let h = new ie(o),
        c = new xe(1, 20, 16),
        u = c.attributes.position;
      for (let f = 0; f < u.count; f++) {
        let d = Math.max(0, u.getZ(f)),
          _ = 1 - 0.62 * d * d;
        u.setXYZ(f, u.getX(f) * r * _, u.getY(f) * r * l * _ - n * d * d * d, u.getZ(f) * a);
      }
      return c.translate(0, s, 0.185), c.computeVertexNormals(), oi(c, (f, d, _, p) => f.copy(h).lerp(t, qi(0.25, 0.8, (p - 0.185) / a)));
    };
  return e.push(i(0.038, 0.165, 0.028, 1.186, "#6e3324", 0.9)), e.push(i(0.031, 0.135, 0.004, 1.16, "#87452f", 0.62)), e;
}
var Eh = 1.232,
  Ra = 0.74;
function Bd(t, e = 1) {
  let i = [];
  for (let r of [-1, 1]) {
    let a = l => {
      l.rotateY(r * Ra), l.translate(r * Math.sin(Ra) * 0.186, 0, 0.03 + Math.cos(Ra) * 0.186), i.push(l);
    };
    if (t === "happy") {
      let l = new Ke(0.038, 0.0085, 8, 20, Math.PI);
      l.scale(1, 0.8, 1), l.translate(0, -0.012, 0.006), a(oi(l, h => h.set("#eef2f4")));
      continue;
    }
    let n = new Ke(0.0375, 0.0105, 10 * e | 0, 30 * e | 0);
    n.scale(0.96, 1.04, 0.8), n.translate(0, 0, 0.001), a(oi(n, l => l.set("#f3f5f4")));
    let s = new xe(0.0345, 24 * e | 0, 18 * e | 0);
    s.scale(1, 1.04, 0.62), a(oi(s, (l, h, c) => {
      let u = Math.hypot(h, c);
      l.set("#4b2a18").lerp(new ie("#050405"), 1 - qi(0.0165, 0.0195, u)).lerp(new ie("#0a0708"), qi(0.026, 0.031, u));
    }));
    let o = new xe(0.0068, 10, 8);
    o.scale(1, 1, 0.5), o.translate(-0.0095, 0.0125, 0.0185), a(oi(o, l => l.set("#ffffff")));
  }
  return Si(i);
}
var rg = (t, e, i = 0, r = 0) => (t.rotateY(e * Ra), t.translate(e * Math.sin(Ra) * (0.186 + r), i, 0.03 + Math.cos(Ra) * (0.186 + r)), t),
  DS = t => oi(new dr(0.0125, 0.062, 4, 10).rotateZ(Math.PI / 2), e => e.set("#f3f5f4"));
function NS() {
  let t = [];
  for (let e of [-1, 1]) for (let i of [-1, 1]) t.push(oi(rg(new dr(0.0105, 0.062, 4, 8).rotateZ(i * Math.PI / 4), e, 0, 0.012), r => r.set("#f6f8f8")));
  return Si(t);
}
function US() {
  let t = new xe(0.05, 20, 14).scale(0.86, 1, 0.5),
    e = new xe(0.03, 14, 10).scale(1, 0.55, 0.5).translate(0, -0.022, 0.014);
  return Si([oi(t, i => i.set("#3a0d10")), oi(e, i => i.set("#e2606a"))]);
}
var El = "#f3ecd9",
  Tl = (t, e, i, r, a, n = 0, s = 0) => {
    let o = [new dr(t, e, 4, 10)];
    for (let l of [-1, 1]) for (let h of [-1, 1]) o.push(new xe(t * 1.35, 10, 8).translate(h * t * 0.8, l * (e / 2 + t * 0.4), 0));
    return oi(Si(o.map(l => l.index ? l.toNonIndexed() : l)).rotateX(n).rotateZ(s).translate(i, r, a), l => l.set(El));
  };
function zS() {
  let t = [];
  for (let e = 0; e < 7; e++) t.push(oi(new xe(0.05, 12, 8).scale(1.1, 0.62, 1).translate(0, 0.28 + e * 0.1, -0.1 + 0.06 * Math.sin(e * 0.5)).toNonIndexed(), i => i.set(El)));
  for (let e = 0; e < 5; e++) {
    let i = [0.17, 0.23, 0.25, 0.23, 0.17][e];
    t.push(oi(new Ke(i, 0.022, 8, 26, Math.PI * 1.72).rotateZ(Math.PI * 1.64).rotateX(Math.PI / 2).scale(1, 1, 0.82).translate(0, 0.42 + e * 0.095, 0.07).toNonIndexed(), r => r.set(El)));
  }
  t.push(oi(new Ke(0.13, 0.038, 10, 22).rotateX(1.25).translate(0, 0.25, -0.03).toNonIndexed(), e => e.set(El)));
  for (let e of [-1, 1]) t.push(Tl(0.026, 0.15, e * 0.14, 0.13, 0.05, 0.2, e * 0.12), Tl(0.024, 0.2, e * 0.15, 0.025, 0.12, Math.PI / 2));
  return Si(t);
}
function kS() {
  let t = new xe(0.185, 28, 22),
    e = t.attributes.position;
  for (let r = 0; r < e.count; r++) e.getY(r) < -0.05 && e.setX(r, e.getX(r) * 0.82);
  t.computeVertexNormals();
  let i = [oi(t.translate(0, 0.16, 0.02).toNonIndexed(), r => r.set(El))];
  for (let r of [-1, 1]) i.push(oi(rg(new xe(0.062, 18, 14).scale(1, 1.06, 0.4), r, Eh - Aa * Gr, -0.004).toNonIndexed(), a => a.set("#1a1412")));
  for (let [r, a, n] of [[0.04, 0.165, 0.17], [0.032, 0.125, 0.13]]) i.push(oi(new Gt(r, n, 14).rotateX(Math.PI / 2).translate(0, a, 0.25).toNonIndexed(), s => s.set("#d8c9a4")));
  return Si(i);
}
function OS() {
  return Si([Tl(0.024, 0.2, 0, -0.12, 0), Tl(0.021, 0.18, 0, -0.37, -0.02, 0.15), ...[-1, 0, 1].map(t => Tl(0.013, 0.09, t * 0.032, -0.55, -0.05, 0.25, t * 0.25))]);
}
function FS() {
  let t = Si(PS());
  t.translate(0, -Aa * Gr, 0);
  let e = t.attributes.position;
  for (let i = 0; i < e.count; i++) e.getZ(i) < 0.185 && e.setZ(i, 0.185 - (0.185 - e.getZ(i)) * 0.12);
  return t;
}
function Vd(t, e) {
  if (!t || t === "none") return null;
  if (Lw.includes(t)) return Dw(t, e);
  if (qw.includes(t)) return Yw(t, e);
  let i = [],
    r = (p, v, m = 0, g = 0, x = 0.03) => {
      p.translate(m, g, x), i.push(oi(p, typeof v == "function" ? v : y => y.set(v)));
    },
    a = new ie(aa[e]),
    n = new ie("#f4f1ea"),
    s = (p, v) => a.clone().lerp(new ie(p), v),
    o = s("#05070c", 0.45),
    l = s("#07080c", 0.82),
    h = s("#ffffff", 0.35),
    c = "#c9952e",
    u = (p, v, m) => {
      let g = new xe(p, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2);
      return g.scale(1, v, 1), g.translate(0, m, 0), g;
    },
    f = (p, v) => new Ke(p, v, 12, 40).rotateX(Math.PI / 2),
    d = p => {
      let v = new xe(p, 22, 16),
        m = v.attributes.position;
      for (let g = 0; g < m.count; g++) {
        let x = m.getX(g) / p,
          y = m.getY(g) / p,
          M = m.getZ(g) / p,
          b = 1 + 0.13 * Math.sin(x * 11 + 1) * Math.sin(y * 12) * Math.sin(M * 10 + 2) + 0.07 * Math.sin(x * 23 + M * 19);
        m.setXYZ(g, x * p * b, y * p * b, M * p * b);
      }
      return v.computeVertexNormals(), v;
    };
  if (t === "beanie" && (r(u(0.196, 0.98, 0.235), (p, v, m) => p.copy(Math.sin(m * 62) > 0.55 ? n : a)), r(f(0.19, 0.031).scale(1, 1.45, 1), o, 0, 0.24), r(d(0.052), n, 0, 0.458)), t === "santa") {
    let p = new Gt(0.185, 0.36, 30, 14),
      v = p.attributes.position;
    for (let m = 0; m < v.count; m++) {
      let g = (v.getY(m) + 0.18) / 0.36,
        x = 1 + 0.05 * Math.sin(g * 16) * (1 - g);
      v.setX(m, v.getX(m) * x + 0.2 * g * g), v.setZ(m, v.getZ(m) * x), v.setY(m, v.getY(m) - 0.1 * g * g * g);
    }
    p.computeVertexNormals(), r(p, a, 0, 0.43), r(f(0.186, 0.042), n, 0, 0.255), r(d(0.052), n, 0.205, 0.515);
  }
  if (t === "bow") {
    for (let p of [-1, 1]) {
      let v = new xe(0.085, 20, 14),
        m = v.attributes.position;
      for (let g = 0; g < m.count; g++) {
        let x = Math.abs(m.getX(g)) / 0.085,
          y = p * m.getX(g) < 0 ? 1 - 0.55 * x : 1;
        m.setY(g, m.getY(g) * 0.8 * y), m.setZ(g, m.getZ(g) * 0.42 * y);
      }
      v.computeVertexNormals(), v.rotateZ(p * 0.32), r(v, (g, x, y) => g.copy(a).lerp(o, 0.5 * Math.max(0, Math.sin(y * 160)) ** 6), p * 0.083, 0.378, 0.07);
    }
    r(new xe(0.031, 14, 12), o, 0, 0.372, 0.092);
  }
  if (t === "party" && (r(new Gt(0.115, 0.33, 30, 24), (p, v, m) => p.copy(Math.sin(m * 52) > 0.1 ? a : n), 0, 0.485), r(d(0.04), n, 0, 0.652)), t === "prop" && (r(u(0.194, 0.8, 0.245), (p, v, m, g) => p.copy(Math.floor((Math.atan2(g - 0.03, v) / Math.PI + 1) * 3 + 0.001) % 2 ? a : n)), r(new ge(0.19, 0.2, 0.018, 28, 1).scale(1, 1, 0.8), o, 0, 0.25, 0.14), r(new ge(0.009, 0.009, 0.07, 8), "#8a8f96", 0, 0.43)), t === "phones") {
    r(new Ke(0.205, 0.018, 10, 34, Math.PI), "#202329", 0, 0.19);
    for (let p of [-1, 1]) {
      let v = new ge(0.07, 0.064, 0.05, 26);
      v.rotateZ(Math.PI / 2 * -p), r(v, a, p * 0.205, 0.19);
      let m = new Ke(0.052, 0.017, 10, 26).rotateY(Math.PI / 2);
      r(m, "#17191e", p * 0.185, 0.19);
    }
  }
  if (t === "top" && (r(new ge(0.225, 0.225, 0.016, 40), l, 0, 0.3), r(new Ke(0.225, 0.009, 8, 44).rotateX(Math.PI / 2), l, 0, 0.3), r(new ge(0.152, 0.134, 0.25, 40), l, 0, 0.43), r(new ge(0.1405, 0.1375, 0.055, 40), a, 0, 0.34)), t === "viking") {
    r(u(0.198, 0.85, 0.24), s("#8f979f", 0.35)), r(f(0.195, 0.021), c, 0, 0.245);
    let p = new Ke(0.2, 0.013, 8, 30, Math.PI).scale(1, 0.86, 1).rotateY(Math.PI / 2);
    r(p, c, 0, 0.24);
    for (let v of [-1, 1]) {
      let m = new Gt(0.045, 0.22, 16, 10),
        g = m.attributes.position;
      for (let x = 0; x < g.count; x++) {
        let y = (g.getY(x) + 0.11) / 0.22;
        g.setX(x, g.getX(x) + v * -0.09 * y * y);
      }
      m.computeVertexNormals(), m.rotateZ(-v * 0.85), r(m, "#e6d8b8", v * 0.24, 0.345);
    }
  }
  if (t === "crown") {
    r(new ge(0.155, 0.145, 0.07, 36, 1), c, 0, 0.345), r(u(0.142, 0.55, 0.355), a);
    for (let p = 0; p < 6; p++) {
      let v = p / 6 * 6.283;
      r(new Gt(0.042, 0.11, 10), c, Math.cos(v) * 0.137, 0.42, 0.03 + Math.sin(v) * 0.137), r(new xe(0.019, 12, 10), h, Math.cos(v) * 0.137, 0.482, 0.03 + Math.sin(v) * 0.137);
    }
  }
  if (t === "chef") {
    r(new ge(0.185, 0.19, 0.15, 36), (p, v, m) => p.copy(m < 0.285 ? a : n), 0, 0.3);
    for (let p = 0; p < 7; p++) {
      let v = p / 7 * 6.283;
      r(new xe(0.105, 18, 14), n, Math.cos(v) * 0.125, 0.44 + 0.015 * Math.sin(p * 2), 0.03 + Math.sin(v) * 0.125);
    }
    r(new xe(0.15, 20, 16), n, 0, 0.48);
  }
  if (t === "cowboy") {
    let p = new ge(0.33, 0.33, 0.016, 44, 1),
      v = p.attributes.position;
    for (let y = 0; y < v.count; y++) {
      let M = v.getX(y) / 0.33;
      v.setY(y, v.getY(y) + 0.13 * M * M * M * M + 0.03 * Math.abs(M)), v.setX(y, v.getX(y) * 0.92);
    }
    p.computeVertexNormals();
    let m = s("#6b4323", 0.62);
    r(p, m, 0, 0.27);
    let g = new ge(0.13, 0.175, 0.2, 36, 6),
      x = g.attributes.position;
    for (let y = 0; y < x.count; y++) {
      let M = (x.getY(y) + 0.1) / 0.2;
      x.setY(y, x.getY(y) - 0.05 * M * Math.exp(-((x.getX(y) / 0.05) ** 2))), x.setX(y, x.getX(y) * (1 - 0.12 * M));
    }
    g.computeVertexNormals(), r(g, m, 0, 0.37), r(new ge(0.168, 0.176, 0.04, 36, 1, !0), a, 0, 0.3), r(new xe(0.022, 12, 8), c, 0, 0.305, 0.205);
  }
  if (t === "pirate") {
    let p = new ge(0.3, 0.3, 0.018, 48, 1),
      v = p.attributes.position;
    for (let m = 0; m < v.count; m++) {
      let g = Math.atan2(v.getZ(m), v.getX(m)),
        x = Math.hypot(v.getX(m), v.getZ(m)) / 0.3;
      v.setY(m, v.getY(m) + x * x * (0.075 + 0.085 * Math.cos(3 * g - Math.PI / 2 + Math.PI)));
    }
    p.computeVertexNormals(), r(p, (m, g, x, y) => m.copy(Math.hypot(g, y - 0.03) > 0.275 ? a : l), 0, 0.27), r(u(0.18, 0.85, 0.27), l), r(new xe(0.045, 16, 12).scale(1, 0.95, 0.4), n, 0, 0.345, 0.2);
    for (let m of [-1, 1]) r(new xe(0.0115, 8, 8), "#0a0a0c", m * 0.017, 0.35, 0.219), r(new ge(0.009, 0.009, 0.13, 6).rotateZ(m * 0.95), n, 0, 0.305, 0.205);
  }
  if (t === "wizard") {
    let p = new Gt(0.17, 0.5, 34, 18),
      v = p.attributes.position;
    for (let g = 0; g < v.count; g++) {
      let x = (v.getY(g) + 0.25) / 0.5;
      v.setX(g, v.getX(g) * (1 + 0.05 * Math.sin(x * 24)) - 0.13 * x * x * x), v.setZ(g, v.getZ(g) * (1 + 0.05 * Math.sin(x * 24)) - 0.05 * x * x);
    }
    p.computeVertexNormals();
    let m = s("#0b0a26", 0.5);
    r(p, m, 0, 0.5), r(new ge(0.3, 0.31, 0.016, 44), m, 0, 0.262), r(new ge(0.163, 0.172, 0.045, 34, 1, !0), c, 0, 0.292);
    for (let g = 0; g < 9; g++) {
      let x = g * 2.4,
        y = 0.36 + g * 0.032,
        M = 0.172 * (1 - (y - 0.25) / 0.5) + 0.006;
      r(new ku(0.017), "#ffe27a", Math.cos(x) * M - 0.13 * ((y - 0.25) / 0.5) ** 3, y, 0.03 + Math.sin(x) * M);
    }
  }
  if (t === "shark") {
    let p = s("#5d7384", 0.55),
      v = new xe(0.235, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56),
      m = v.attributes.position;
    for (let x = 0; x < m.count; x++) {
      let y = m.getZ(x) / 0.235;
      m.setZ(x, m.getZ(x) * (y > 0 ? 1.28 : 1.1)), m.setY(x, m.getY(x) * (0.98 - 0.2 * Math.max(0, y)));
    }
    v.computeVertexNormals(), r(v, p, 0, 0.235);
    let g = new Gt(0.085, 0.2, 4).scale(0.25, 1, 1);
    g.rotateX(-0.45), r(g, p, 0, 0.52, -0.05);
    for (let x of [-1, 1]) r(new xe(0.03, 14, 10), n, x * 0.165, 0.345, 0.15), r(new xe(0.016, 10, 8), "#0a0a0c", x * 0.181, 0.35, 0.17);
    for (let x = 0; x < 15; x++) {
      let y = -0.35 + x / 14 * 3.84;
      r(new Gt(0.021, 0.062, 6).rotateX(Math.PI), "#ffffff", Math.cos(y) * 0.218, 0.178, 0.03 + Math.sin(y) * (Math.sin(y) > 0 ? 0.285 : 0.24));
    }
  }
  if (t === "halo" && (r(new Ke(0.17, 0.024, 14, 48).rotateX(Math.PI / 2).rotateZ(0.1), "#ffd96b", 0, 0.56), r(new Ke(0.17, 0.012, 8, 48).rotateX(Math.PI / 2).rotateZ(0.1), h, 0, 0.572)), t === "duck") {
    let p = "#ffd02e";
    r(new xe(0.125, 26, 18).scale(1, 0.78, 1.2), p, 0, 0.4, 0.02);
    let v = new Gt(0.05, 0.11, 14).rotateX(-0.9);
    r(v, p, 0, 0.46, -0.13), r(new xe(0.083, 24, 18), p, 0, 0.545, 0.1), r(new xe(0.034, 16, 10).scale(1.15, 0.45, 1.3), "#ff7a1c", 0, 0.532, 0.19);
    for (let m of [-1, 1]) r(new xe(0.0145, 10, 8), "#0a0a0c", m * 0.04, 0.568, 0.166), r(new xe(0.055, 16, 12).scale(0.35, 0.7, 1.15), "#f2b90f", m * 0.118, 0.415, 0);
    r(f(0.128, 0.02), a, 0, 0.345, 0.02);
  }
  if (t === "cake") {
    r(new ge(0.175, 0.175, 0.13, 40, 6), (p, v, m) => p.copy(m > 0.335 && m < 0.36 ? n : a), 0, 0.345), r(new ge(0.18, 0.18, 0.02, 40), n, 0, 0.415), r(new ge(0.112, 0.112, 0.095, 34, 4), s("#ffffff", 0.55), 0, 0.47);
    for (let p = 0; p < 10; p++) r(new xe(0.02, 12, 8), n, Math.cos(p * 0.628) * 0.17, 0.405 - p % 2 * 0.022, 0.03 + Math.sin(p * 0.628) * 0.17);
    for (let p = 0; p < 5; p++) {
      let v = Math.cos(p * 1.257) * 0.07,
        m = 0.03 + Math.sin(p * 1.257) * 0.07;
      r(new ge(0.009, 0.009, 0.085, 8), p % 2 ? "#58c7ff" : "#ff6fa5", v, 0.56, m), r(new xe(0.015, 10, 8).scale(0.8, 1.5, 0.8), "#ffc53a", v, 0.62, m);
    }
  }
  if (t === "cactus") {
    let p = (m, g) => {
        let x = m.attributes.position;
        for (let y = 0; y < x.count; y++) {
          let M = Math.atan2(x.getZ(y), x.getX(y)),
            b = 1 + 0.1 * Math.cos(M * 9);
          x.setX(y, x.getX(y) * b), x.setZ(y, x.getZ(y) * b);
        }
        return m.computeVertexNormals(), m;
      },
      v = "#2f8f4a";
    r(new ge(0.15, 0.115, 0.12, 30), a, 0, 0.345), r(f(0.15, 0.018), h, 0, 0.405), r(p(new dr(0.075, 0.2, 8, 36)), v, 0, 0.53);
    for (let m of [-1, 1]) r(new dr(0.032, 0.07, 6, 16).rotateZ(1.571), v, m * 0.1, 0.5 + m * 0.035), r(new dr(0.034, 0.08, 6, 16), v, m * 0.145, 0.555 + m * 0.035);
    for (let m = 0; m < 5; m++) r(new xe(0.024, 10, 8), "#ff7ab8", Math.cos(m * 1.257) * 0.027, 0.71, 0.03 + Math.sin(m * 1.257) * 0.027);
    r(new xe(0.018, 10, 8), "#ffd83d", 0, 0.722);
  }
  if (t === "ufo") {
    r(new xe(0.21, 40, 16).scale(1, 0.24, 1), "#aab4bd", 0, 0.56), r(new xe(0.1, 28, 18).scale(1, 0.95, 1), h, 0, 0.6), r(new ge(0.075, 0.12, 0.04, 30), a, 0, 0.51);
    for (let p = 0; p < 8; p++) r(new xe(0.021, 12, 8), p % 2 ? "#fff27a" : a, Math.cos(p * 0.785) * 0.188, 0.562, 0.03 + Math.sin(p * 0.785) * 0.188);
    r(new ge(0.006, 0.006, 0.09, 6), "#5d666e", 0, 0.72), r(new xe(0.018, 12, 8), "#ff4d4d", 0, 0.77);
  }
  if (!i.length) return null;
  let _ = ag(i);
  return t !== "phones" && (_.translate(0, -0.24, 0), _.rotateX(-0.13), _.translate(0, 0.24 + ({
    beanie: 0.052,
    santa: 0.052,
    prop: 0.05,
    viking: 0.045,
    crown: -0.012,
    bow: -0.01,
    chef: 0.02,
    cowboy: 0.035,
    pirate: 0.035,
    wizard: 0.035,
    shark: 0.01
  }[t] || 0), -0.008)), _;
}
var ag = t => Si(t.some(e => !e.index) ? t.map(e => e.index ? e.toNonIndexed() : e) : t);
function An(t, e) {
  let i = e / Gr,
    r = Math.max(0.002, Ta(wl, i)),
    a = Math.sqrt(Math.max(0, 1 - (t / (r * 1.02)) ** 2)),
    n = 1 + 0.1 * qi(0.03, 0.22, i) * (1 - qi(0.45, 0.68, i)) * a,
    s = 1 + 0.025 * qi(0.35, 0.55, i) * (1 - qi(0.6, 0.7, i)) * a ** 8;
  return Ta(Sl, i) + a * r * n * s * 0.97;
}
var rn = t => Ta(wl, t / Gr),
  Th = t => Ta(Sl, t / Gr) + rn(t);
function ng(t, e) {
  if (!t || t === "none") return null;
  if (Hw.includes(t)) return Ww(t, e, rn);
  if (eS.includes(t)) return rS(t, e, rn);
  let i = [],
    r = (h, c, u = 0, f = 0, d = 0) => {
      h.translate(u, f, d), i.push(oi(h, typeof c == "function" ? c : _ => _.set(c)));
    },
    a = new ie(aa[e]),
    n = new ie("#f6f4ee"),
    s = (h, c) => a.clone().lerp(new ie(h), c),
    o = s("#05070c", 0.5),
    l = (h, c, u, ...f) => new ge(h, c, u, 26, ...f);
  if (t === "shades") {
    for (let c of [-1, 1]) {
      let u = new Ke(0.06, 0.0125, 10, 30),
        f = new xe(0.06, 22, 14).scale(1, 1, 0.3);
      for (let _ of [u, f]) _.scale(1.12, 0.95, 1), _.rotateY(c * 0.68), _.translate(c * 0.127, 0.19, 0.188);
      r(u, a), r(f, "#07080b");
      let d = new Pi(0.012, 0.016, 0.2);
      d.rotateY(c * 0.12), r(d, a, c * 0.2, 0.2, 0.06);
    }
    let h = new Ke(0.062, 0.011, 8, 16, Math.PI);
    r(h, a, 0, 0.185, 0.232);
  }
  if (t === "pack") {
    let h = new Ei(0.4, 0.46, 0.22, 4, 0.08);
    r(h, a, 0, 0.62, -0.43), r(new Ei(0.3, 0.2, 0.1, 3, 0.04), o, 0, 0.52, -0.56), r(new Ei(0.42, 0.13, 0.24, 3, 0.06), s("#fff", 0.25), 0, 0.82, -0.43), r(new xe(0.022, 10, 8), "#d9b24a", 0, 0.56, -0.615);
    for (let c of [-1, 1]) {
      let u = new Ke(0.24, 0.024, 8, 26, Math.PI * 1.1);
      u.rotateY(Math.PI / 2), u.rotateX(-0.1), r(u, o, c * 0.2, 0.73, -0.14);
    }
  }
  if (t === "cape") {
    let h = new ia(1, 1, 26, 16),
      c = h.attributes.position;
    for (let u = 0; u < c.count; u++) {
      let f = c.getX(u) * 2,
        d = 0.5 - c.getY(u),
        _ = 0.97 - d * 0.88,
        p = f * (1.12 + 0.25 * d),
        v = Math.max(0.235 + 0.3 * Math.pow(d, 0.55), rn(_ / 0.95) + 0.05) + 0.035 * (1 + Math.sin(f * 13)) * d;
      c.setXYZ(u, Math.sin(p) * v, _, -Math.cos(p) * v * 1.02 - 0.01);
    }
    h.computeVertexNormals(), r(h, (u, f, d) => u.copy(a).lerp(n, d < 0.14 ? 0.8 : 0)), r(new Ke(0.235, 0.03, 8, 34).rotateX(Math.PI / 2), s("#fff", 0.3), 0, 0.965);
  }
  if (t === "shell") {
    let h = new xe(0.42, 84, 60),
      c = h.attributes.position;
    for (let u = 0; u < c.count; u++) {
      let f = c.getZ(u);
      c.setXYZ(u, c.getX(u) * 0.93, c.getY(u) * 1.02, f > 0 ? f * 0.1 : f * 0.72);
    }
    h.computeVertexNormals(), r(h, (u, f, d, _) => {
      let p = Math.atan2(d - 0.56, f),
        v = Math.hypot(f, d - 0.56),
        m = v < 0.17 ? Math.abs(v - 0.16) < 0.012 : Math.abs(Math.sin(p * 3)) < 0.07 || Math.abs(v - 0.33) < 0.014;
      u.copy(m ? o : a).lerp(n, m ? 0 : 0.12 * (v < 0.16 ? 1 : 0));
    }, 0, 0.56, -0.24), r(new Ke(0.4, 0.04, 12, 46).scale(0.95, 1.03, 1), "#e9dcae", 0, 0.56, -0.225);
  }
  if (t === "jet") {
    for (let h of [-1, 1]) r(l(0.1, 0.1, 0.4), a, h * 0.125, 0.62, -0.44), r(new xe(0.1, 22, 12, 0, 6.2832, 0, 1.5708).scale(1, 1.25, 1), n, h * 0.125, 0.82, -0.44), r(l(0.06, 0.1, 0.09), "#4b5058", h * 0.125, 0.375, -0.44), r(l(0.103, 0.103, 0.035), n, h * 0.125, 0.52, -0.44);
    r(new Ei(0.14, 0.26, 0.12, 3, 0.03), "#3a3f47", 0, 0.62, -0.42), r(new xe(0.03, 12, 10), "#ffd23f", 0, 0.68, -0.485);
  }
  if (t === "tube" && r(new Ke(0.47, 0.105, 18, 60).rotateX(Math.PI / 2), (h, c, u, f) => h.copy(Math.floor((Math.atan2(f, c) / Math.PI + 1) * 4 % 8) % 2 ? n : a), 0, 0.42, 0), t === "fish") {
    let h = d => d.rotateZ(0.95).translate(0, 0.62, -0.4),
      c = s("#9fc3d6", 0.35),
      u = new xe(1, 34, 22).scale(0.15, 0.4, 0.1),
      f = n;
    r(h(u), (d, _, p, v) => d.copy(c).lerp(f, Math.sin(_ * 60) * Math.sin(p * 60) > 0.35 ? 0.35 : 0));
    for (let d of [-1, 1]) r(h(new Gt(0.085, 0.2, 16).scale(1, 1, 0.3).rotateZ(Math.PI + d * 0.5).translate(d * 0.06, -0.46, 0)), o);
    r(h(new Gt(0.07, 0.2, 14).scale(1, 1, 0.25).rotateZ(-1.2).translate(0.16, 0.02, 0)), o);
    for (let d of [-1, 1]) r(h(new xe(0.032, 14, 10).translate(-0.045, 0.25, d * 0.075)), n), r(h(new xe(0.018, 10, 8).translate(-0.045, 0.25, d * 0.099)), "#0a0a0c");
  }
  if (t === "wings") for (let h of [-1, 1]) for (let c = 0; c < 2; c++) for (let u = 0; u < 7; u++) {
    let f = (c ? 0.34 : 0.56) * (1 - u * 0.075),
      d = new xe(1, 12, 10).scale(0.055, f / 2, 0.016);
    d.translate(0, -f / 2, 0), d.rotateZ(h * (2.15 - u * 0.235)), r(d, (_, p, v) => _.copy(n).lerp(a, c ? 0.55 : 0.12), h * (0.09 + u * 0.012), 0.86 - u * 0.012, -0.37 - c * 0.022);
  }
  return i.length ? ag(i) : null;
}
var BS = t => {
  let e = new xe(1, 14, 8);
  return e.scale(0.17, 0.008, 0.03), oi(e, i => i.set(aa[t]).lerp(new ie("#fff"), 0.25));
};
function VS(t) {
  let e = new Ke(0.4, 0.125, 14, 44);
  e.rotateX(Math.PI / 2);
  let i = new ie(t),
    r = new ie("#fffaf0");
  return oi(e, (a, n, s, o) => a.copy(Math.sin(Math.atan2(o, n) * 5) > 0 ? i : r));
}
function HS() {
  let t = new Wa();
  for (let e = 0; e < 10; e++) {
    let i = e % 2 ? 0.035 : 0.08,
      r = e / 10 * 6.283 + Math.PI / 2;
    t[e ? "lineTo" : "moveTo"](Math.cos(r) * i, Math.sin(r) * i);
  }
  return new cx(t);
}
function Ah(t) {
  let e = [],
    i = new xe(1, 14, 10),
    r = i.attributes.position;
  for (let a = 0; a < r.count; a++) r.setXYZ(a, r.getX(a) * 0.085, Math.max(-0.01, r.getY(a) * 0.05), r.getZ(a) * 0.11);
  i.translate(0, 0.014, 0), i.computeVertexNormals(), e.push(oi(i, a => a.set("#a87a6c")));
  for (let [a, n] of [[-0.36, 0.17], [0, 0.205], [0.36, 0.17]]) {
    let s = new dr(0.024, n, 4, 8);
    s.rotateX(Math.PI / 2), s.scale(1, 0.75, 1), s.translate(0, 0.017, n / 2 + 0.04), s.rotateY(a + t * 0.1), e.push(oi(s, (l, h, c, u) => l.set("#c0907f").lerp(new ie("#5a3f39"), qi(0.03, 0, c) * 0.6)));
    let o = new Gt(0.013, 0.06, 6);
    o.rotateX(Math.PI / 2 + 0.3), o.translate(0, 0.014, n + 0.085), o.rotateY(a + t * 0.1), e.push(oi(o, l => l.set("#1b1615")));
  }
  return Si(e);
}
function cs() {
  let t = new Gt(0.1, 0.34, 12);
  return t.scale(1, 1, 0.32), t.rotateX(-2.2), t.translate(0, 0.1, -0.37), oi(t, e => e.copy(Fd));
}
var GS = ["cone", "wizard", "party", "chef", "top", "cactus", "cake", "freeze", "plunger", "lights", "driver", "octo", "santa", "ufo", "antlers", "space"],
  WS = (t, e) => Si([...[-1, 1].map(i => hh(t, e, i).scale(...Array(3).fill(t === "clown" ? 1.04 : 1.2)).translate(i * 0.155, 0, 0.1)), cs()].map(i => (i.deleteAttribute("uv"), i))),
  XS = () => Si([...[-1, 1].map(t => Ah(t).translate(t * 0.15, 0, 0.14)), cs()]);
function sg(t) {
  let e = new Uint8Array(65536);
  for (let r = 0; r < 128; r++) for (let a = 0; a < 128; a++) {
    let n = a % 16 / 16,
      s = (r + Math.abs(n - 0.5) * 18) % 10 / 10,
      o = 120 + 130 * Math.pow(Math.sin(s * Math.PI), 0.7) * (0.45 + 0.55 * Math.abs(Math.sin(n * Math.PI * 2))) + Math.sin(a * 12.9 + r * 78.2) * 43758.5 % 1 * 14,
      l = (r * 128 + a) * 4,
      h = a / 128,
      c = r / 128,
      u = t === "stripe" ? Math.floor(h * 4) % 2 : t === "dots" ? Math.hypot(h * 4 % 1 - 0.5, c * 2 % 1 - 0.5) < 0.27 : t === "check" ? (Math.floor(h * 4) + Math.floor(c * 2)) % 2 : t === "zig" ? (c * 3 + Math.abs(h * 4 % 1 - 0.5) * 1.4) % 1 < 0.42 : t === "candy" ? (h * 3 + c * 2) % 1 < 0.45 : t === "race" ? Math.abs(c * 2 % 1 - 0.5) < 0.2 : 0;
    e[l] = e[l + 1] = e[l + 2] = Math.min(255, o), e[l + 3] = u ? 0 : 255;
  }
  let i = new Ip(e, 128, 128);
  return i.wrapS = i.wrapT = Co, i.repeat.set(7, 1), i.generateMipmaps = !0, i.minFilter = fn, i.magFilter = zr, i.anisotropy = 4, i.needsUpdate = !0, i;
}
function og(t = 1) {
  let e = new Ke(0.205, 0.06, 12 * t | 0, 36 * t | 0);
  {
    let n = e.attributes.position;
    for (let s = 0; s < n.count; s++) {
      let o = n.getX(s),
        l = n.getY(s),
        h = Math.atan2(l, o),
        c = 1 + 0.05 * Math.sin(h * 5 + n.getZ(s) * 30);
      n.setXYZ(s, o * c, l * c, n.getZ(s) * 1.45 + 0.012 * Math.sin(h * 3));
    }
  }
  e.rotateX(Math.PI / 2), e.translate(0, 1.045, 0);
  let i = [e],
    r = (n, s, o, l) => {
      let h = new Pi(0.125, n, 0.032, 4, 8, 1),
        c = h.attributes.position;
      for (let u = 0; u < c.count; u++) {
        let f = 0.5 - c.getY(u) / n,
          d = (1.02 - f * n) / Gr,
          _ = Ta(wl, d);
        c.setZ(u, c.getZ(u) + Ta(Sl, d) + _ * 0.97 * (1 + 0.1 * (1 - qi(0.45, 0.68, d))) * Math.cos(Math.min(1, s / _)) + 0.034 + 0.008 * Math.sin(f * 9 + s * 20)), c.setX(u, c.getX(u) * (1 + 0.12 * f));
      }
      if (h.rotateZ(o), h.translate(s, 1.02 - n / 2, l), i.push(h), t === 1) for (let u = 0; u < 6; u++) {
        let f = new ge(0.007, 0.009, 0.07, 5),
          d = (1 - n) / Gr;
        f.translate((u - 2.5) * 0.023, -n / 2 - 0.03, Ta(Sl, d) + Ta(wl, d) * 1.04 + 0.04), f.rotateZ(o), f.translate(s, 1.02 - n / 2, l), i.push(f);
      }
    };
  r(0.36, 0.1, 0.14, 0), r(0.25, 0.03, -0.1, 0.012);
  let a = Si(i);
  return a.computeVertexNormals(), a;
}
var Rn;
function lg() {
  let t = new at({
    color: "#d8f1ff",
    transparent: !0,
    opacity: 1,
    roughness: 0.04,
    envMapIntensity: 1.6,
    depthWrite: !1
  });
  return t.onBeforeCompile = e => {
    e.fragmentShader = e.fragmentShader.replace("#include <opaque_fragment>", `float gv = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = .07 + .8 * pow(gv, 2.6) + .9 * smoothstep(.93, .97, dot(normal, normalize(vec3(-.45, .55, .7))));
 outgoingLight += .35 * pow(gv, 3.);
#include <opaque_fragment>`);
  }, t;
}
function Rh(t, e) {
  return t.onBeforeCompile = i => {
    i.fragmentShader = i.fragmentShader.replace("#include <opaque_fragment>", `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${e};
#include <opaque_fragment>`);
  }, t;
}
function us() {
  if (Rn) return Rn;
  let t = $n("skin_c", 1),
    e = $n("skin_n"),
    i = a => (a.translate(0, -Aa * Gr, 0), a),
    r = $n("ice_n");
  Rn = {
    body: {
      hi: Sh(0, Aa + 0.035, 44, 44),
      lo: Sh(0, Aa + 0.035, 20, 22)
    },
    head: {
      hi: i(Sh(Aa - 0.035, 1, 28, 38)),
      lo: i(Sh(Aa - 0.035, 1, 15, 22))
    },
    hg: FS(),
    feet: XS(),
    fl: [-1, 1].map(a => ({
      hi: ig(a),
      lo: ig(a, 8, 10)
    })),
    scarf: {
      hi: og(),
      lo: og(0.55)
    },
    eye: {
      hi: Bd(),
      lo: Bd("", 0.5)
    },
    happy: Bd("happy"),
    prop: {},
    star: HS(),
    rings: {},
    hats: {},
    gear: {},
    pats: {},
    sheet: new at({
      vertexColors: !0,
      roughness: 0.75,
      side: Hi
    }),
    mstar: new ai({
      color: "#ffd83d",
      side: Hi,
      toneMapped: !1
    }),
    ring: new at({
      vertexColors: !0,
      roughness: 0.28
    }),
    cloth: new at({
      vertexColors: !0,
      roughness: 0.55
    }),
    wool: Rh(new at({
      vertexColors: !0,
      roughness: 1,
      bumpMap: sg("solid"),
      bumpScale: 2.6
    }), ".7"),
    yarn: Rh(new at({
      vertexColors: !0,
      roughness: 1,
      side: Hi
    }), ".6"),
    ball: new Ks(0.36, 4),
    skin: Bm(Rh(new at({
      map: t,
      normalMap: e,
      normalScale: new ae(0.55, 0.55),
      roughness: 0.6
    }), "1.1")),
    wing: Rh(new at({
      vertexColors: !0,
      normalMap: e,
      normalScale: new ae(0.45, 0.45),
      roughness: 0.55,
      side: Hi
    }), ".8"),
    gloss: new at({
      vertexColors: !0,
      roughness: 0.16
    }),
    foot: new at({
      vertexColors: !0,
      roughness: 0.5
    }),
    ghost: new at({
      color: "#bff2ff",
      emissive: "#5fd4ff",
      emissiveIntensity: 0.45,
      transparent: !0,
      opacity: 0.34,
      roughness: 0.2,
      depthWrite: !1
    }),
    coal: new at({
      color: "#161413",
      roughness: 1,
      normalMap: r,
      normalScale: new ae(1.4, 1.4)
    }),
    stone: new at({
      color: "#8d949b",
      normalMap: r,
      normalScale: new ae(2.2, 2.2),
      roughness: 0.92
    }),
    mw: new at({
      color: "#f4f8fc",
      roughness: 0.92,
      normalMap: r,
      normalScale: new ae(1.2, 1.2)
    })
  };
  {
    let a = Rn.ball.attributes.position;
    for (let n = 0; n < a.count; n++) {
      let s = a.getX(n),
        o = a.getY(n),
        l = a.getZ(n),
        h = 1 + 0.035 * Math.sin(s * 21 + 1) * Math.sin(o * 19) * Math.sin(l * 23 + 2);
      a.setXYZ(n, s * h, o * h, l * h);
    }
    Rn.ball.computeVertexNormals();
  }
  return Rn;
}
function hg(t, e) {
  let i = us(),
    r = t + e;
  if (i.pats[r]) return i.pats[r];
  let a = i.pats["t" + e] ||= sg(e),
    n = new at({
      color: aa[t],
      map: a,
      bumpMap: a,
      bumpScale: 2.2,
      roughness: 0.95
    });
  return n.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;");
  }, i.pats[r] = n;
}
function qS(t) {
  let e = us(),
    i = e.coats ||= {};
  if (i[t]) return i[t];
  let r = new ie(aa[t]),
    a = r.r * 0.3 + r.g * 0.59 + r.b * 0.11,
    n = (s, o) => {
      let l = s.map ? Bm(s.clone()) : s.clone();
      return l.onBeforeCompile = h => {
        h.uniforms.uTint = {
          value: r
        }, h.uniforms.uRim = {
          value: o
        }, h.fragmentShader = h.fragmentShader.replace("#include <common>", `#include <common>
uniform vec3 uTint; uniform float uRim;`).replace("#include <color_fragment>", `#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace("#include <opaque_fragment>", `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;
#include <opaque_fragment>`);
      }, l.customProgramCacheKey = () => "coat", l;
    };
  return i[t] = {
    skin: n(e.skin, 0.8),
    wing: n(e.wing, 0.6),
    foot: n(e.foot, 0)
  };
}
var YS = 0.05,
  Ch = 1.2;
function jS(t, e) {
  let i = us(),
    r = e.f === 0 ? qS(t) : i,
    a = new Mt(),
    n = new Mt(),
    s = new Mt(),
    o = new Mt();
  a.add(n), n.add(s, o), s.scale.set(1.02, 0.9, 1.02), o.position.y = 0.925, o.scale.setScalar(Ch);
  let l = [],
    h = (Ie, Oe, Z = s, fe = {}) => {
      let ue = Qn(Ie, Oe, {
        receive: !0,
        ...fe
      });
      return ue.base = Oe, Z.add(ue), l.push(ue), ue;
    },
    c = {
      cast: !0,
      mirror: !0
    };
  h(i.body, r.skin, s, c);
  let u = C1.includes(e.sh);
  h(u ? i.gear["sh" + e.sh + t] ||= WS(e.sh, t) : i.feet, i.foot, s, u ? {
    cast: !0
  } : {}).scale.set(1.12, u ? 1.12 : 1.3, 1.12);
  let f = $w.includes(e.p),
    d = kw.includes(e.p) || f,
    _ = Fw.includes(e.p),
    p = d ? h(i.gear[e.p + t] ||= f ? Qw(e.p, t) : Ow(e.p, t, Th), e.p === "medal" || f ? i.ring : i.cloth, s, c) : _ ? h(i.gear[e.p + t] ||= Vw(e.p, t, Th, rn), Bw.includes(e.p) ? i.yarn : e.p === "candy" ? i.ring : i.sheet, s, c) : h(i.scarf, hg(t, "solid"), s, {
      mirror: !0
    });
  p.scale.set(_ ? 1.03 : f ? 1 : 1.12, _ ? 1.06 : 1, _ ? 1.03 : f ? 1 : 1.12), _ && (p.position.y = -0.05);
  let v = ["fair", "check", "leo", "zig"].includes(e.p);
  v && e.h === "space" ? p.position.y = -0.13 : v && ["tache", "dork"].includes(e.e) && (p.position.y = -0.1), p.tuck = d || _ ? 0.08 : 0.45, h(i.head, r.skin, o, c), h(i.hg, i.gloss, o, {
    mirror: !0
  });
  let m = h(i.eye, i.gloss, o, {
      mirror: !0
    }),
    g = h(i.happy, i.gloss, o);
  m.position.y = g.position.y = Eh - Aa * Gr, g.visible = !1;
  let x = [h(i.fl[0], r.wing, s, {
    cast: !0
  }), h(i.fl[1], r.wing, s, {
    cast: !0
  })];
  x[0].position.set(-0.335, 0.9, 0), x[1].position.set(0.335, 0.9, 0), x.forEach(Ie => Ie.scale.set(1.1, 0.92, 1.1));
  let y = e.h && e.h !== "none" ? i.hats[e.h + t] ||= Vd(e.h, t) : null,
    M = null,
    b = null,
    S = null,
    T = null,
    w = e.h === "shark" && I1.includes(e.e);
  y && (T = h(y, ["beanie", "santa", ...Pw].includes(e.h) ? i.wool : i.cloth, o, c));
  let E = e.x && e.x !== "none" && e.x !== "shades" ? i.gear[e.x + t] ||= ng(e.x, t) : null;
  if (E && h(E, e.x === "cape" || e.x === "wings" ? i.sheet : i.cloth, s, e.x === "cape" ? {
    ...c,
    ink: !1
  } : c), E && e.x === "balloons" && GS.includes(e.h)) {
    let Ie = l[l.length - 1];
    Ie.rotation.x = -0.34, Ie.position.set(0, 0.07, 0.3);
  }
  w && T.position.set(0, 0.075, -0.02);
  let A = e.e && e.e !== "none" ? e.e : e.x === "shades" ? "shades" : null;
  if (A) {
    let Ie = A === "shades" ? i.gear[A + t] ||= ng(A, t) : Uw.includes(A) ? i.gear[A + t] ||= zw(A, t) : Jw.includes(A) ? i.gear[A + t] ||= Kw(A, t) : null,
      Oe = Ie && h(Ie, ["shades", "goggles", "monocle", "clownnose", "googly", "cukes", "grill", "laser"].includes(A) ? i.gloss : i.cloth, o, c);
    I1.includes(A) && (b = Oe), ["carrot", "clownnose", "dork", "grill"].includes(A) && (S = Oe), Oe && A === "carrot" && e.h === "space" && (Oe.scale.set(0.9, 0.9, 0.42), Oe.position.set(0, 0.014, 0.105));
  }
  let D = e.h === "space" ? h(i.bubble ||= Nw(), i.glass ||= lg(), o, {
      order: 4
    }) : null,
    N = null;
  e.x === "key" && (N = h(i.keyG ||= Xw(), i.gloss, s, c), N.position.set(...Gw)), e.h === "prop" && (M = h(i.prop[t] ||= BS(t), i.cloth, o), M.position.set(0, 0.515, 0));
  let z = Eh - Aa * Gr,
    G = [-1, 1].map(Ie => {
      let Oe = new Mt(),
        Z = h(i.brow ||= DS(), i.gloss, Oe);
      return Oe.rotation.y = Ie * Ra, Oe.position.set(Ie * Math.sin(Ra) * 0.2, z + 0.068, 0.03 + Math.cos(Ra) * 0.2), o.add(Oe), Oe.visible = !1, Oe.b = Z, Oe;
    }),
    V = h(i.ko ||= NS(), i.gloss, o),
    k = h(i.wail ||= US(), i.gloss, o);
  V.position.y = z, V.visible = !1, k.position.set(0, z - 0.118, 0.208), k.visible = !1;
  let H = [0, 1, 2, 3].map(() => {
      let Ie = h(i.tear ||= new xe(0.02, 10, 8).scale(1, 1.35, 1), i.drop ||= new at({
        color: "#7fd0ff",
        roughness: 0.05,
        emissive: "#2a86c8",
        emissiveIntensity: 0.35
      }), o);
      return Ie.visible = !1, Ie;
    }),
    $ = [h(i.sb ||= zS(), i.boneM ||= new at({
      vertexColors: !0,
      roughness: 0.55
    }), s, c), h(i.sh ||= kS(), i.boneM, o, c), ...x.map(Ie => h(i.sa ||= OS(), i.boneM, Ie, {
      cast: !0
    }))];
  $.forEach(Ie => {
    Ie.visible = !1;
  });
  let K = h(i.rings[t] ||= VS(aa[t]), i.ring, n);
  K.position.y = 0.34, K.visible = !1;
  let Te = new Mt();
  for (let Ie = 0; Ie < 4; Ie++) Te.add(Qn(i.star, i.mstar));
  Te.position.y = 0.62, o.add(Te), Te.visible = !1;
  let ze = {
    g: a,
    tilt: n,
    head: o,
    torso: s,
    fl: x,
    all: l,
    eye: m,
    happy: g,
    ring: K,
    prop: M,
    key: N,
    bowl: D,
    stars: Te,
    brows: G,
    ko: V,
    mouth: k,
    tears: H,
    sk: $,
    spec: b,
    nose: S,
    hat: T
  };
  return ze.drip = aS(ze, e, t), ze;
}
var tt = (t, e, i) => {
    let r = Math.min(1, Math.max(0, (i - t) / (e - t)));
    return r * r * (3 - 2 * r);
  },
  ii = (t, e, i) => i > t && i < e ? Math.sin((i - t) / (e - t) * Math.PI) : 0,
  ZS = {
    angry: {
      a: 0.5,
      y: -0.016,
      lid: 0.8
    },
    sad: {
      a: -0.5,
      y: 0.006,
      lid: 0.9,
      m: 0.62
    },
    shock: {
      a: -0.18,
      y: 0.034,
      e: 1.12,
      m: 1
    },
    smug: {
      a: 0.12,
      y: 0.004,
      lid: 0.55
    },
    ko: {
      a: -0.3,
      y: 0.02,
      m: 0.55
    }
  },
  cg = 3.5,
  ug = t => Ml[t] || uh[t] || (t === Sn || t === Sd ? R1 : cg);
function dg(t, e) {
  let i = {
    flip: 0,
    z: 0,
    x: 0,
    y: 0,
    yaw: 0,
    roll: 0,
    pitch: 0,
    sq: 0,
    fl: 0.3,
    fr: 0.3,
    fx: 0,
    hx: 0,
    hy: 0,
    hz: 0,
    lie: 0,
    eye: 1,
    smile: !1
  };
  if (Ml[t]) return ES(t, i, e);
  if (uh[t]) return dS(t, i, e);
  if (t >= Sn) return Aw(t, i, e);
  if (t === 0) {
    let r = e * 2.2 * Math.PI,
      a = Math.abs(Math.sin(r)),
      n = ii(1.5, 2.3, e),
      s = Math.sin(r);
    i.y = a * 0.34 + n * 0.55, i.sq = a < 0.3 ? -(0.3 - a) * 0.75 : 0.07, i.roll = 0.26 * s * (1 - n), i.x = 0.12 * s, i.yaw = 6.28318 * tt(1.5, 2.3, e), i.fl = 1.75 + 0.75 * s, i.fr = 1.75 - 0.75 * s, n && (i.fl = i.fr = 2.5), i.hz = -0.35 * s, i.hx = -0.12, i.smile = !0;
  } else if (t === 1) {
    let r = Math.sin(e * 14),
      a = tt(1.55, 1.8, e) * (1 - tt(2.95, 3.25, e));
    i.pitch = 0.1 * (1 - a), i.hx = 0.1 + 0.1 * Math.sin(e * 2.6) - 0.45 * a + 0.05 * r, i.hy = 0.3 * Math.sin(e * 3.2), i.sq = -0.12 + 0.05 * r, i.roll = 0.06 * Math.sin(e * 2.4) + a * 0.1 * Math.sin(e * 21), i.fl = 0.06 + a * (1.5 + 0.8 * Math.sin(e * 21)), i.fr = 0.06 + a * (1.5 - 0.8 * Math.sin(e * 21)), i.lie = a, i.eye = 0.42;
  } else if (t === 3) {
    let r = tt(0.35, 1.05, e),
      a = tt(1.5, 2.25, e),
      n = ii(0.35, 1.05, e),
      s = ii(1.5, 2.25, e),
      o = ii(0.1, 0.38, e) + ii(1.2, 1.52, e),
      l = ii(1.03, 1.3, e) + ii(2.23, 2.55, e);
    i.y = 1.25 * n + 1.7 * s, i.flip = -6.28318 * (r + a), i.yaw = 6.28318 * a, i.sq = -0.32 * o - 0.3 * l + 0.1 * (n + s), i.fl = i.fr = 0.3 + 2 * Math.max(n, s) + 2.1 * tt(2.4, 2.65, e), i.smile = e > 2.4, i.eye = 1.25, i.hx = -0.15 * tt(2.4, 2.6, e);
  } else if (t === 4) {
    let r = tt(0.05, 0.3, e) * (1 - tt(3.05, 3.35, e)),
      a = e * 8.6;
    i.lie = r, i.flip = 0.42 * Math.sin(a) * r, i.y = 0.16 * Math.abs(Math.sin(a)) * r, i.z = (0.55 * Math.sin(e * 1.9) - 0.1) * r, i.sq = 0.16 * Math.sin(a + 1.2) * r, i.fl = i.fr = 1.5 + 0.5 * Math.sin(a + 2), i.hx = -0.35 * Math.sin(a - 0.8) * r - 0.15, i.eye = 1.15, i.smile = e % 1.2 > 0.75, i.yaw = 0.9 * Math.sin(e * 1.1) * r;
  } else if (t === 5) {
    let r = tt(0.1, 0.35, e) * (1 - tt(2.35, 2.5, e)),
      a = tt(2.35, 2.85, e),
      n = Math.sin(e * 11);
    i.yaw = 1.5708 * r + 12.56637 * a, i.z = (0.85 - 1.7 * tt(0.3, 2.35, e)) * r, i.pitch = (-0.13 + 0.05 * n) * r, i.roll = 0.05 * n * r, i.hx = (0.16 * Math.sin(e * 5.5) + 0.06) * r, i.sq = -0.05 * Math.abs(n) * r, i.fl = 0.25 + 0.35 * r * (n > 0 ? 1 : 0), i.fr = 0.25 + 0.35 * r * (n > 0 ? 0 : 1) + 2.45 * tt(2.8, 2.95, e), i.hz = -0.28 * tt(2.8, 2.95, e), i.smile = e > 2.85, i.y = 0.28 * ii(2.35, 2.85, e), i.feet = 0.5 * n * r;
  } else if (t === 6) {
    let r = tt(0.25, 0.6, e) * (1 - tt(2.55, 2.95, e)),
      a = tt(0.5, 1.3, e) + tt(1, 2.6, e) * 3;
    i.flip = Math.PI * r, i.y = 0.3 * ii(0.2, 0.62, e) + 0.35 * ii(2.5, 3, e) + 0.02 * r * Math.abs(Math.sin(e * 16)), i.yaw = 6.28318 * a, i.sq = -0.2 * ii(0.05, 0.3, e) - 0.25 * ii(2.92, 3.2, e), i.fl = i.fr = 0.4 + 1.1 * r + 2 * tt(2.95, 3.1, e), i.feet = 0.7 * Math.sin(e * 13) * r, i.eye = 1.3, i.smile = e > 2.95;
  } else if (t === 7) {
    let r = tt(0.1, 0.35, e) * (1 - tt(2.5, 2.7, e)),
      a = e * 7.5,
      n = ii(1.35, 2.35, e),
      s = tt(2.65, 2.85, e);
    i.pitch = 0.42 * r, i.yaw = 1.1 * Math.sin(e * 1.6) * r, i.roll = 0.2 * Math.sin(a) * r, i.fl = 0.4 + 1.35 * r * (1 + Math.sin(a)) + 0.1, i.fr = 0.4 + 1.35 * r * (1 - Math.sin(a)) + 2.1 * s + 0.35 * s * Math.sin(e * 22), i.sq = -0.62 * n, i.x = 0.16 * Math.sin(a * 0.5) * r, i.hy = 0.55 * Math.sin(a * 0.5) * r, i.hx = -0.2 * r, i.y = 0.05 * Math.abs(Math.sin(a)) * r + 0.22 * ii(2.4, 2.75, e), i.eye = n > 0.5 ? 0.5 : 1.1, i.smile = s > 0.5;
  } else if (t === 8) {
    let r = tt(1.25, 1.55, e) * (1 - tt(2.95, 3.25, e)),
      a = Math.sin(e * 27),
      n = tt(0.05, 0.2, e) * (1 - tt(1.1, 1.3, e));
    i.yaw = 1.05 * r, i.flip = -1.42 * r, i.y = -0.2 * r + 0.05 * Math.abs(a) * (1 - r) + 0.03 * Math.abs(a) * r, i.pitch = -0.2 * n + 0.07 * a * n, i.sq = 0.09 * a, i.fr = 0.25 + 1.45 * n + r * 0.35, i.fl = 0.15 + r * (0.3 + 0.25 * Math.abs(a)), i.swing = -1.25 * n, i.hx = -0.3 * n - 0.1 * a, i.hz = 0.12 * Math.sin(e * 9), i.roll = 0.2 * Math.sin(e * 7) * r, i.feet = 0.5 * Math.sin(e * 19) * r, i.smile = !0;
  } else if (t === 9) {
    let r = tt(0.3, 0.62, e) * (1 - tt(2.7, 2.95, e)),
      a = Math.sin((e - 0.7) * 6.2);
    i.yaw = 1.2 * r, i.flip = -1.5 * r, i.y = -0.23 * r + 0.45 * ii(2.66, 3.05, e) + 0.1 * ii(0.3, 0.6, e), i.sq = -0.2 * ii(0.58, 0.85, e), i.fl = i.fr = 0.3 + (0.95 + 0.85 * a) * r + 2.2 * tt(2.8, 3, e), i.feet = 0.3 * a * r, i.hz = 0.1 * a * r, i.smile = e > 0.7, i.hx = -0.15 * tt(2.8, 3, e);
  } else if (t === 10) {
    let r = [[0, 1.57, 0.2, 0, 0], [0.6, 1.57, 1.57, 0.7, 0], [0.6, 0.2, 1.57, -0.7, 0], [-0.6, 0.2, 2.6, -0.7, 0.22], [-0.6, 1.57, 2.6, 0.5, -0.22], [0, 2.6, 1.57, 0, 0], [0, 1.57, 1.57, 0.8, 0.2], [0, 1.57, 1.57, -0.8, -0.2]],
      a = Math.min(7, Math.floor(e / 0.32)),
      n = r[Math.max(0, a - 1)],
      s = r[a],
      o = tt(0, 0.09, e - a * 0.32),
      l = tt(2.62, 3.05, e),
      h = c => n[c] + (s[c] - n[c]) * o;
    i.yaw = h(0), i.fl = h(1) * (1 - l) + 0.05 * l, i.fr = h(2) * (1 - l) + 0.05 * l, i.hy = h(3) * (1 - l), i.hz = h(4) * (1 - l), i.sq = 0.06 * ii(0, 0.12, e - a * 0.32) - 0.12 * l, i.hx = 0.62 * l, i.pitch = 0.24 * l, i.eye = l > 0.5 ? 0.12 : 1.1;
  } else if (t === 11) {
    let r = tt(1.15, 1.5, e) * (1 - tt(3.05, 3.3, e)),
      a = tt(0, 0.15, e) * (1 - tt(1.05, 1.2, e)),
      n = e > 2.55 && e < 3.05;
    i.yaw = 6.28318 * tt(0.25, 1.15, e), i.roll = 0.24 * Math.sin(e * 9) * a + 1.5 * r, i.x = 0.1 * Math.sin(e * 9) * a, i.y = 0.4 * r + 0.13 * ii(1.48, 1.68, e) + 0.35 * ii(3, 3.3, e), i.fr = 0.1 + 2.3 * a + 0.6 * r + 0.7 * ii(1.95, 2.2, e), i.fl = 0.1 + 0.2 * r, i.hx = -0.4 * a - 0.15 * r, i.feet = 0.5 * ii(1.95, 2.2, e), i.sq = -0.16 * ii(1.48, 1.72, e), i.face = e < 1.2 ? "shock" : e > 1.4 && !n && e < 3.05 ? "ko" : "", i.hy = n ? 0.5 * Math.sin((e - 2.55) * 12) : 0, i.smile = e > 3.1;
  } else if (t === 12) {
    let r = tt(0, 0.5, e) * (1 - tt(0.75, 0.82, e)),
      a = e > 0.75 && e < 1.75,
      n = e >= 1.75 && e < 2.8,
      s = tt(2.8, 3.12, e);
    i.sq = -0.34 * r + (e > 0.8 && e < 1.2 ? 0.25 : 0) - 0.16 * ii(1.75, 1.95, e), i.x = 0.03 * Math.sin(e * 70) * r, i.y = a ? 5.2 * Math.sin(Math.PI * (e - 0.75) / 1) : 0, i.flip = 3.14159 * (tt(1.15, 1.45, e) + s), e > 1.45 && e < 2.8 && (i.y += -0.12), i.y += 0.75 * ii(2.78, 3.15, e) - (e >= 2.8 ? 0.12 * (1 - s) : 0), i.fl = i.fr = n ? 1.2 + 0.7 * Math.sin(e * 24) : a ? e < 1.2 ? 0.05 : 2.4 : 0.3 + 0.5 * r + 2.2 * tt(3.05, 3.2, e), n && (i.fr = 1.2 - 0.7 * Math.sin(e * 24), i.roll = 0.13 * Math.sin(e * 17), i.feet = 0.6 * Math.sin(e * 24)), i.eye = 1.3, i.face = a ? "shock" : "", i.smile = e > 3.1;
  } else {
    let r = 1 - tt(1.4, 1.6, e),
      a = tt(1.42, 1.62, e) * (1 - tt(2.6, 2.78, e)),
      n = tt(2.72, 2.9, e),
      s = Math.sin(e * 19);
    i.yaw = Math.PI * tt(0, 0.25, e) + Math.PI * 3 * tt(1.45, 2.8, e), i.roll = 0.36 * s * r, i.x = -0.13 * s * r, i.y = 0.08 * Math.abs(s) * r + 0.6 * ii(2.66, 3.02, e), i.pitch = 0.28 * r, i.lie = a, i.fl = 1.1 * r + 1.5 * a + 2.45 * n, i.fr = i.fl, i.hy = 1.15 * r * (e % 0.9 < 0.45 ? 1 : -1) * tt(0.2, 0.35, e), i.hz = 0.2 * s * r, i.smile = n > 0.5 || e > 0.3 && e < 1.4 && e % 0.9 > 0.3, i.eye = a > 0.5 ? 1.3 : 1, i.hx = -0.2 * n;
  }
  return i;
}
var JS = t => Sw.dirty ? t : t === Sn ? Sd : t >= kd && t <= Od ? t + Hr : t,
  KS = (t, e) => !t || t === "none" ? null : us().hats[t + e] ||= Vd(t, e),
  fg = class {
    constructor(t, e = {}) {
      aa[e.c] && (t = e.c), this.p = jS(t, e), this.wear = {
        ci: t,
        ...e
      }, this.dye = e.f === 0 ? aa[t] : null, Ub(this.p.g), Object.assign(this, {
        x: 0,
        y: 0,
        z: 0,
        yaw: 0,
        lie: 0,
        seed: Math.random() * 99,
        spin: 0,
        hy: 0,
        look: null,
        cheer: 0,
        fx: "",
        big: 1,
        bigTo: 1,
        sq: 0,
        sv: 0,
        dizzy: 0,
        scared: 0,
        mood: 0,
        moodT: 0,
        face: 0,
        dk: 0,
        ringOn: !1,
        floating: !1
      });
    }
    haunt(t) {
      if (!t == !this.spook) return;
      if (this.spook = !1, this.effect(""), !t) {
        this.p.halo && (this.p.halo.visible = !1);
        return;
      }
      this.bare(!1), this.whole(), this.effect("ghost"), this.spook = !0;
      let e = us();
      this.dizzy = 0;
      let i = this.p.halo ||= (() => {
        let r = Qn(e.hats["halo" + this.wear.ci] ||= Vd("halo", this.wear.ci), e.gloss, {});
        return this.p.head.add(r), r;
      })();
      i.visible = !0;
    }
    whole() {
      this.p.head.visible = !0, this.p.hat && (this.p.hat.visible = !0), this.p.prop && (this.p.prop.visible = !0);
    }
    effect(t) {
      if (this.fx === t || this.spook) return;
      this.fx = t;
      let e = t && us()[t];
      this.p.all.forEach((i, r) => {
        i !== this.p.bowl && (i.mat = e && !(t === "stone" && r === 2) && !(t === "coal" && (r === 5 || r === 6 || i.base === Rn.gloss || i.base === Rn.drop)) ? e : i.base);
      }), this.p.g.mirror = t !== "ghost";
    }
    feel(t, e = 1.6) {
      this.mind = t, this.mindT = e;
    }
    bare(t) {
      if (!!this.bones == !!t) return;
      this.bones = t;
      let e = this.p;
      e.sk.forEach(i => {
        i.visible = t;
      });
      for (let i of [0, 1, 3, 4]) e.all[i].visible = !t;
      for (let i of e.fl) t ? (i.g0 = i.geo, i.geo = null) : i.g0 && (i.geo = i.g0);
    }
    bonk(t) {
      this.sv -= Math.min(9, t * 1.5), t > 4 && (this.dizzy = Math.min(2.2, t * 0.22));
    }
    emote(t, e) {
      t = JS(t), this.mood = t, this.moodT = ug(t), e !== void 0 && (this.face = e);
    }
    pose(t, e, i = 0, r = 0) {
      let a = Math.hypot(i, r),
        n = a > 1.2 && !this.floating ? 1 : 0;
      n && !this.was && (this.leap = 0.3), this.was = n, this.leap = Math.max(0, (this.leap || 0) - e), this.lie += (n - this.lie) * Math.min(1, e * (n ? 15 : 4.5)), a > 0.4 && (this.yaw += bl(Math.atan2(i, r) - this.yaw) * Math.min(1, e * 12));
      let s = this.fx === "stone",
        o = s ? 0 : 1,
        l = t * o + this.seed,
        h = this.spin > 0 || this.scared > 0.5;
      this.moodT = Math.max(0, this.moodT - e);
      let c = (this.moodT > 0 || this.cheer) && !s && !n && !this.spin ? 1 : 0,
        u = this.moodT > 0 || !this.cheer && this.dk > 0.004 ? dg(this.mood, ug(this.mood) - this.moodT) : dg(0, t % 2.7273);
      this.dk += ((this.moodT > 0.25 || this.cheer && c ? c : 0) - this.dk) * Math.min(1, e * 11);
      let f = this.dk < 0.004 ? 0 : this.dk > 0.97 ? 1 : this.dk;
      f < 1 && (u.flip = bl(u.flip), u.yaw = bl(u.yaw));
      let d = 1 - f,
        _ = this.floating ? 0 : u.lie * f,
        p = Math.min(1, this.lie + _),
        v = 1 - p;
      for (let k = 0; k < 2; k++) this.sv += (-this.sq * 190 - this.sv * 11) * e / 2, this.sq += this.sv * e / 2;
      this.sq = Math.max(-0.42, Math.min(0.42, this.sq)), this.big += (this.bigTo - this.big) * Math.min(1, e * 7), this.dizzy = Math.max(0, this.dizzy - e);
      let m = Math.sin(l * 2.1),
        g = Math.sin(l * 2.1) * 0.014,
        x = (Math.sin(l * 1.05) * 0.055 + (h ? Math.sin(t * 24) * 0.08 : 0) + (this.dizzy ? Math.sin(t * 7) * 0.16 : 0)) * v * d,
        y = Math.pow(Math.max(0, Math.sin(l * 0.41)), 60) * Math.abs(Math.sin(l * 9)) * 0.12 * o * v * d,
        M = this.look ? Qc.clamp(bl(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw), -1.2, 1.2) : Math.sin(l * 0.37) * Math.sin(l * 0.23 + 2) * 0.9;
      this.hy += (M * v - this.hy) * Math.min(1, e * 5) * o, this.doze = (this.doze || 0) + ((this.nap ? 1 : 0) - (this.doze || 0)) * Math.min(1, e * 3);
      let b = Math.sin(l * 0.53 + 1) * 0.06 * v * d - p * 0.9 + u.hx * f + this.doze * (0.42 + 0.07 * Math.sin(t * 1.6)),
        S = Math.sin(l * 0.31 + 2) * 0.16 * v * d,
        T = this.doze > 0.5 || !o || l * 0.37 % 1 < 0.045 || (l * 0.23 + 0.4) % 1 < 0.03 ? 0.08 : 1 + (u.eye - 1) * f,
        w = h || this.scared ? 1.22 : 1,
        E = f > 0.5 && u.smile && !h,
        A = this.big,
        D = this.sq + u.sq * f,
        N = 1 + D * 0.8 - g,
        z = 1 - D * 0.55 + g,
        G = this.yaw + (bl(this.face - this.yaw) + u.yaw) * f,
        V = u.x * f;
      {
        let k = this.p;
        k.g.position.set(this.x + Math.cos(G) * V, this.y + y + u.y * f + Math.sin(Math.PI * this.leap / 0.3) * 0.16, this.z - Math.sin(G) * V), k.g.rotation.y = G, k.g.scale.setScalar(A), k.tilt.rotation.set(p * 1.42 + this.spin + u.pitch * f, 0, x + u.roll * f + this.lie * Math.min(1, a / 5) * Math.sin(t * 9 + this.seed) * 0.07), k.tilt.position.set(0, p * (0.37 + YS + Math.max(0, z - 1) * 0.5), -p * 0.55), k.tilt.scale.set(z, N, z), k.head.rotation.set(b, this.hy * d + u.hy * f, S - x * 0.9 + u.hz * f), this.mindT = Math.max(0, (this.mindT || 0) - e);
        let H = this.mindT > 0 ? this.mind : u.face && f > 0.5 ? u.face : h || this.scared ? "shock" : f > 0.5 && this.moodT > 0 && this.mood === 1 ? "sad" : "",
          $ = H === "ko",
          K = ZS[H];
        if (k.ko.visible = $, k.eye.visible = !E && !$, k.happy.visible = E && !$, k.eye.scale.set(w * (K?.e || 1), T * w * (K?.e || 1) * (K?.lid || 1), 1), k.brows.forEach((Le, Me) => {
          if (Le.visible = !!K && !E, K) {
            let it = Me ? 1 : -1;
            Le.b.rotation.z += (it * K.a - Le.b.rotation.z) * Math.min(1, e * 16), Le.b.position.y += (K.y + (H === "smug" && Me ? 0.022 : 0) - Le.b.position.y) * Math.min(1, e * 16);
          }
        }), k.mouth.visible = !!K?.m && !this.bones, K?.m && k.mouth.scale.set(K.m, K.m * (1 + 0.22 * Math.sin(t * 27)), 1), k.tears.forEach((Le, Me) => {
          let it = H === "sad" && !this.bones,
            P = (t * 1.5 + Me * 0.5 + (Me > 1 ? 0.25 : 0)) % 1,
            te = Me % 2 ? 1 : -1;
          Le.visible = it, it && Le.position.set(te * (0.128 + 0.07 * P), 0.19 - 0.02 + 0.05 * P - 0.3 * P * P, 0.17 + 0.09 * P);
        }), k.all[1].rotation.x = p * 1.25, k.all[1].position.y = p * 0.17, k.all[1].position.z = -p * 0.03, k.all[2].scale.z = k.all[2].scale.x - p * k.all[2].tuck, u.flip || this.roll) {
          let Le = u.flip * f + (this.roll || 0),
            Me = k.tilt.rotation.x;
          k.tilt.rotation.x += Le, k.tilt.position.y += 0.62 * (Math.cos(Me) - Math.cos(Me + Le)), k.tilt.position.z += 0.62 * (Math.sin(Me) - Math.sin(Me + Le));
        }
        u.z && (k.g.position.x += Math.sin(this.face) * u.z * f * (this.mood === 5 ? 0 : 1) + (this.mood === 5 ? Math.cos(this.face) * u.z * f : 0), k.g.position.z += Math.cos(this.face) * u.z * f * (this.mood === 5 ? 0 : 1) - (this.mood === 5 ? Math.sin(this.face) * u.z * f : 0)), u.go && (k.g.position.x += Math.sin(G) * u.go * f, k.g.position.z += Math.cos(G) * u.go * f), k.all[1].rotation.y = (u.feet || 0) * f, k.all[1].scale.x = 1.12 * (1 + (u.wide || 0) * f);
        let Te = (0.3 + 0.1 * Math.max(0, m) * v + this.lie * (0.55 + 0.12 * Math.sin(t * 9 + this.seed)) + (h ? 1.2 + 0.8 * Math.sin(t * 34) : 0) + (this.floating ? 0.5 : 0)) * d,
          ze = this.floating && Math.sin(l * 0.5) > 0.3 ? (1.4 + 0.4 * Math.sin(t * 11)) * d : 0;
        k.fl[0].rotation.z = -Te - u.fl * f, k.fl[1].rotation.z = Te + ze + u.fr * f, k.fl[0].rotation.x = k.fl[1].rotation.x = this.lie * 0.35, k.fl[1].rotation.x += (u.swing || 0) * f, k.fl[0].rotation.x += (u.swingL || 0) * f, k.all[1].rotation.z = u.wide ? -u.roll * f : 0, k.fl[0].scale.y = 0.92 * (1 + (u.long || 0) * f), k.fl[1].scale.y = 0.92 * (1 - (u.short || 0) * f);
        let Ie = (u.puff || 0) * f,
          Oe = 1 + (u.blow || 0) * f;
        k.head.scale.set(Ch * (1 + 0.2 * Ie) * Oe, Ch * (1 - 0.03 * Ie) * Oe, Ch * (1 + 0.1 * Ie) * Oe);
        let Z = Math.max(1 + ((u.beak || 1) - 1) * f, this.long || 1),
          fe = 1 + 0.17 * (Z - 1);
        k.all[4].scale.set(fe, fe, Z), k.all[4].position.set(0, 0.137 * (1 - fe), 0.185 * (1 - Z)), k.nose && (k.nose.visible = Z < 1.2);
        let ue = this.moodT > 0 && uh[this.mood] && f > 0.02;
        (Ml[this.mood] ? this.moodT > 0 || this.acts2 : this.acts2?.on || this.acts2?.mark) && RS(this, this.mood, Ml[this.mood] && this.moodT > 0 && f > 0.02 ? Ml[this.mood] - this.moodT : -1, e, u), (ue || k.act) && pS(this, this.mood, ue ? uh[this.mood] - this.moodT : -1, e, u);
        let Ee = this.moodT > 0 && (this.mood === Sn || this.mood === Sd) && f > 0.02;
        (Ee || this.buzz > 0 || k.hot) && Iw(this, Ee ? R1 - this.moodT : -1, e, Ra, Eh - Aa * Gr, this.wear.f === 0 && aa[this.wear.ci]), k.drip && nS(k.drip, this, t, e), k.ring.visible = (this.ringOn || this.floating) && !this.spook, k.prop && (k.prop.rotation.y = t * (6 + a * 5)), k.key && (k.key.rotation.z = -t * (1.6 + a * 2) - 0.5 * Math.sin(t * 6)), k.stars.visible = this.dizzy > 0, this.dizzy && k.stars.children.forEach((Le, Me) => {
          let it = t * 5 + Me * 1.571;
          Le.position.set(Math.cos(it) * 0.24, 0.03 * Math.sin(t * 8 + Me), Math.sin(it) * 0.24), Le.rotation.y = t * 4 + Me;
        });
      }
    }
    bits() {
      if (this.dk < 0.5 || this.hidden) return -1;
      let t = cg - this.moodT,
        e = this.mood;
      return e >= Sn ? -1 : this.moodT ? e < 2 ? e : e === 2 ? t > 1.6 && t < 2.6 ? 2 : -1 : e === 3 ? t > 2.25 ? 0 : -1 : e === 4 ? t > 0.3 && t < 3 ? 2 : -1 : e === 7 ? t > 0.3 && t < 2.4 ? 2 : -1 : e === 8 ? t > 0.3 && t < 2.9 ? 2 : -1 : e === 11 ? -1 : t > 2.8 ? 0 : -1 : this.cheer ? 0 : -1;
    }
    show(t) {
      this.hidden = !t, this.p.g.visible = t;
    }
    dispose() {
      zb(this.p.g);
    }
  },
  $S = () => {
    let t = us();
    return [t.skin, t.wing, t.gloss, t.foot, t.cloth, t.wool, t.yarn, t.sheet, t.ring, t.ghost, t.stone, t.mstar, t.mw, t.glass ||= lg(), hg(0, "solid")];
  };
export { ci, ia, vr, $S, Ba, Bb, Fp, Gt, H0, It, Jb, Js, Ke, Ks, L, Mt, Mw, Pi, Qh, Qi, Qt, Sb, Si, Wa, Ys, ai, at, camCtl, camera, dd, ei, f1, fg, g1, ge, ie, l1, lw, mn, nd, puff, render, scene, vw, weather, world, xe };
