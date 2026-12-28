// Live link between phones. Each phone publishes its own small state; everyone reads everyone's.
// Phones meet at public message relays (MQTT over secure WebSocket), so any network that can load
// this page can play. Everything goes through every relay at once, so one being down doesn't matter.
export const web = true;
const RELAYS = window.__relays || [
  'wss://mqtt.eclipseprojects.io:443/mqtt',
  'wss://public:public@public.cloud.shiftr.io:443',
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];
const LIVE = 180_000,
  LOBBY = 600_000,
  EXPIRE = 1800; // ms, ms, seconds
const base = c => `last-floe/v1-40/${c}/`;
let clients = [],
  sent = {},
  seen = new Map(),
  lib,
  readyAt = 0,
  stamp = 0,
  last = 0,
  queued = false;
const subs = new Set();
let onFast = () => {};
const tell = () => subs.forEach(f => f()),
  up = () => clients.filter(c => c.connected);
export const load = () =>
  (lib ||= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = 'js/mqtt.min.js?v=1';
    s.onload = ok;
    s.onerror = () => {
      lib = null;
      no();
    };
    document.head.append(s);
  }));

// Something left at the relays that keep things for a week at most, and left again at every visit. '' takes it away.
const pins = new Map(),
  pinTo = (c, topic, s) => {
    if (c.options.protocolVersion === 5 || window.__relays)
      c.publish(topic, s, { qos: 0, retain: true, ...(c.options.protocolVersion === 5 && s ? { properties: { messageExpiryInterval: 604800 } } : {}) });
  };
async function connect() {
  if (clients.length) return;
  try {
    await load();
  } catch {
    setTimeout(connect, 2000);
    return;
  }
  if (clients.length) return;
  clients = RELAYS.map(url => {
    const v4 = window.__relays || url.includes('shiftr'),
      u = new URL(url),
      who = u.username ? { username: u.username, password: u.password } : {};
    u.username = u.password = '';
    const c = window.mqtt.connect(u.href, {
      ...who,
      protocolVersion: v4 ? 4 : 5,
      clean: true,
      keepalive: 20,
      reconnectPeriod: 1500,
      connectTimeout: 8000,
      queueQoSZero: false,
      clientId: 'lf' + Math.random().toString(36).slice(2, 14),
    });
    c.on('connect', () => {
      pins.forEach((s, t) => pinTo(c, t, s));
      if (sent.code) enter(c);
    });
    c.on('error', () => {});
    c.on('message', (topic, buf) => {
      if (topic.endsWith('/f')) {
        const id = topic.split('/')[3];
        if (sent.code && topic.startsWith(base(sent.code)) && id !== sent.pid && buf.length < 3000)
          try {
            onFast(id, JSON.parse(buf.toString()));
          } catch {}
        return;
      }
      const code = sent.code,
        pid = topic.split('/')[3];
      if (!code || !topic.startsWith(base(code)) || pid === sent.pid) return;
      if (!buf.length) {
        if (seen.delete(pid)) tell();
        return;
      }
      if (buf.length > 9000) return;
      let m;
      try {
        m = JSON.parse(buf.toString());
      } catch {
        return;
      }
      if (!m || typeof m.p !== 'object' || !m.p || m.p.pid !== pid || !Number.isFinite(m.t)) return;
      const old = seen.get(pid);
      if (old && m.t <= old.t) return;
      seen.set(pid, { p: m.p, t: m.t, at: old ? Date.now() : Math.min(Date.now(), Math.max(m.t, Date.now() - LOBBY)) });
      tell();
    });
    return c;
  });
}
function enter(c) {
  c.subscribe(base(sent.code) + '+/f', { qos: 0 });
  c.subscribe(base(sent.code) + '+', { qos: 0 }, e => {
    if (!e && !readyAt) readyAt = Date.now();
  });
  post([c]);
}
function post(to = up()) {
  // kept by the relay, so late joiners get it at once
  if (!sent.code || !sent.pid) return;
  stamp = Math.max(stamp + 1, Date.now());
  last = Date.now();
  const s = JSON.stringify({ t: stamp, p: sent });
  for (const c of to)
    c.publish(base(sent.code) + sent.pid, s, {
      qos: 0,
      retain: true,
      ...(c.options.protocolVersion === 5 ? { properties: { messageExpiryInterval: EXPIRE } } : {}),
    });
}
function soon() {
  if (queued) return;
  queued = true;
  setTimeout(() => {
    queued = false;
    post();
  }, 4);
}
setInterval(() => {
  if (sent.code && Date.now() - last > 2500) post();
}, 1000);
let hidAt = 0;
document.addEventListener('visibilitychange', () => {
  // phones cut sockets in the background without saying so
  if (document.hidden) {
    hidAt = Date.now();
    return;
  }
  if (Date.now() - hidAt > 6000)
    clients.forEach(c => {
      try {
        c.connected ? c.stream.destroy() : c.reconnect();
      } catch {}
    });
  else post();
});
connect();

export const net = {
  pin(topic, s) {
    pins.set(topic, s);
    for (const c of up()) pinTo(c, topic, s);
  },
  fast(d) {
    if (!sent.code || !sent.pid) return;
    const s = JSON.stringify(d);
    for (const c of up().slice(0, 3)) c.publish(base(sent.code) + sent.pid + '/f', s, { qos: 0 });
  }, // quick, throwaway positions during a race
  onFast: f => {
    onFast = f;
  },
  ready: Promise.resolve(true),
  live: () => true,
  up: () => up().length > 0,
  connected: () => up().length > 0 && readyAt > 0 && Date.now() - readyAt > 2500,
  relays: () => up().length,
  status: () => RELAYS.map((u, i) => [new URL(u).hostname, !!clients[i]?.connected]),
  onChange: f => subs.add(f),
  publish(patch) {
    const was = sent.code;
    if (was && 'code' in patch && patch.code !== was)
      for (const c of up()) {
        c.publish(base(was) + sent.pid, '', { qos: 0, retain: true });
        c.unsubscribe([base(was) + '+', base(was) + '+/f']);
      }
    Object.assign(sent, patch);
    for (const k in sent) if (sent[k] === null) delete sent[k];
    if (sent.code !== was) {
      seen.clear();
      readyAt = 0;
      if (sent.code) up().forEach(enter);
    } else if (sent.code) soon();
  },
  age: pid => {
    const e = seen.get(pid);
    return e ? Date.now() - e.at : 1e9;
  },
  peers: () => {
    const n = Date.now();
    return [...seen.values()].filter(e => n - e.at < (e.p.g?.ph === 'lobby' ? LOBBY : LIVE)).map(e => e.p);
  },
};
