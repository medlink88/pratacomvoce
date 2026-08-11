import { useEffect, useRef } from 'react';

// ----- Configuration -----
const CONFIG = {
  NODE_COUNT_DESKTOP: 120,
  NODE_COUNT_MOBILE: 60,
  CONNECTION_RADIUS: 180,
  BASE_LINE_OPACITY: 0.3,
  BASE_NODE_OPACITY: 0.5,
  ACTIVATION_CHANCE: 0.06,

  MAX_SIMULTANEOUS: 12,
  PULSE_DURATION: 2200,
  SPREAD_HOPS: 3,
  SPREAD_DELAY: 300,
};

function rgba(r, g, b, a) {
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

const STRUCT_R = 0, STRUCT_G = 77, STRUCT_B = 128;
const PULSE_R = 0, PULSE_G = 153, PULSE_B = 204;

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function generateNodes(count, w, h) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const spread = Math.min(w, h) * 0.4;
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    nodes.push({
      id: i,
      x: Math.max(0, Math.min(w, cx + (Math.random() - 0.5) * spread)),
      y: Math.max(0, Math.min(h, cy + (Math.random() - 0.5) * spread)),
      radius: 1.2 + Math.random() * 1.4,
      activatedAt: null,
      pulseIntensity: 0,
    });
  }
  return nodes;
}

function buildEdges(nodes, radius) {
  const edges = [];
  const neighbours = Array.from({ length: nodes.length }, () => []);
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < radius) {
        const weight = 1 - dist / radius;
        edges.push({ a: i, b: j, weight });
        neighbours[i].push(j);
        neighbours[j].push(i);
      }
    }
  }
  return { edges, neighbours };
}

function spreadPulse(nodes, neighbours, sourceIdx, hops, delay, now) {
  if (hops <= 0) return;
  const sources = neighbours[sourceIdx] || [];
  for (const nIdx of sources) {
    const n = nodes[nIdx];
    if (!n.activatedAt || now - n.activatedAt > CONFIG.PULSE_DURATION * 0.5) {
      n.activatedAt = now - CONFIG.PULSE_DURATION * 0.1 + delay + Math.random() * 150;
    }
  }
  if (hops > 1) {
    for (const nIdx of sources.slice(0, 4)) {
      spreadPulse(nodes, neighbours, nIdx, hops - 1, delay + CONFIG.SPREAD_DELAY, now);
    }
  }
}

export default function NeuralBackground() {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = null;
    let running = false;

    function init() {
      const parent = canvas.parentElement;
      if (!parent) return false;
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      if (w < 10 || h < 10) return false;

      canvas.width = w;
      canvas.height = h;

      const isMobile = w < 768;
      const nodeCount = isMobile ? CONFIG.NODE_COUNT_MOBILE : CONFIG.NODE_COUNT_DESKTOP;
      const nodes = generateNodes(nodeCount, w, h);
      const { edges, neighbours } = buildEdges(nodes, CONFIG.CONNECTION_RADIUS);
      stateRef.current = { nodes, edges, neighbours, w, h };
      return true;
    }

    function draw(now) {
      const s = stateRef.current;
      if (!s) return;
      const { nodes, edges, w, h } = s;
      ctx.clearRect(0, 0, w, h);

      if (!reduced) {
        const active = nodes.filter(n => n.activatedAt && now - n.activatedAt < CONFIG.PULSE_DURATION);
        if (active.length < CONFIG.MAX_SIMULTANEOUS && Math.random() < CONFIG.ACTIVATION_CHANCE) {
          const target = nodes[Math.floor(Math.random() * nodes.length)];
          if (!target.activatedAt || now - target.activatedAt > CONFIG.PULSE_DURATION) {
            target.activatedAt = now;
            spreadPulse(nodes, s.neighbours, target.id, CONFIG.SPREAD_HOPS, CONFIG.SPREAD_DELAY, now);
          }
        }
      }

      for (const n of nodes) {
        if (n.activatedAt && !reduced) {
          const age = now - n.activatedAt;
          if (age < CONFIG.PULSE_DURATION) {
            const p = age / CONFIG.PULSE_DURATION;
            n.pulseIntensity = p < 0.15
              ? easeInOut(p / 0.15)
              : easeInOut(1 - (p - 0.15) / 0.85);
          } else {
            n.pulseIntensity = 0;
            n.activatedAt = null;
          }
        } else {
          n.pulseIntensity = 0;
        }
      }

      for (const edge of edges) {
        const na = nodes[edge.a];
        const nb = nodes[edge.b];
        const cp = Math.max(na.pulseIntensity, nb.pulseIntensity) * edge.weight;
        if (cp > 0.01) {
          const t = Math.min(cp, 1);
          const r = Math.round(STRUCT_R + (PULSE_R - STRUCT_R) * t);
          const g = Math.round(STRUCT_G + (PULSE_G - STRUCT_G) * t);
          const b = Math.round(STRUCT_B + (PULSE_B - STRUCT_B) * t);
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.strokeStyle = rgba(r, g, b, CONFIG.BASE_LINE_OPACITY + t * 0.5 * edge.weight);
          ctx.lineWidth = 1 + t * 1.5;

          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.strokeStyle = rgba(STRUCT_R, STRUCT_G, STRUCT_B, CONFIG.BASE_LINE_OPACITY * edge.weight);
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        const pulse = n.pulseIntensity;
        if (pulse > 0.01) {
          const haloR = n.radius * (3 + pulse * 8);
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
          grad.addColorStop(0, rgba(PULSE_R, PULSE_G, PULSE_B, pulse * 0.5));

          grad.addColorStop(1, rgba(PULSE_R, PULSE_G, PULSE_B, 0));
          ctx.beginPath();
          ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * (1 + pulse * 0.8), 0, Math.PI * 2);
          ctx.fillStyle = rgba(
            Math.round(STRUCT_R + (PULSE_R - STRUCT_R) * pulse),
            Math.round(STRUCT_G + (PULSE_G - STRUCT_G) * pulse),
            Math.round(STRUCT_B + (PULSE_B - STRUCT_B) * pulse),
            CONFIG.BASE_NODE_OPACITY + pulse * 0.7

          );
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
          ctx.fillStyle = rgba(STRUCT_R, STRUCT_G, STRUCT_B, CONFIG.BASE_NODE_OPACITY);
          ctx.fill();
        }
      }
    }

    function loop(now) {
      draw(now);
      animId = requestAnimationFrame(loop);
    }

    function start() {
      if (running) {
        cancelAnimationFrame(animId);
        animId = null;
        running = false;
      }
      const ok = init();
      if (!ok) return;
      running = true;
      if (reduced) {
        draw(0);
      } else {
        animId = requestAnimationFrame(loop);
      }
    }

    // ResizeObserver: fires when parent gains its real height
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 10 && height > 10) {
          start();
          break;
        }
      }
    });
    ro.observe(canvas.parentElement);

    // Try immediately too
    start();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="neural-bg-canvas"
      aria-hidden="true"
    />
  );
}
