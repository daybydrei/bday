// ============================================================
// Reusable inline SVG art. Kept separate so visual motifs can be
// swapped without touching page logic.
// ============================================================
const MOTIFS = {
  // Hand-drawn white spider lily line art — the site's recurring signature.
  spiderLily: (opts = {}) => {
    const stroke = opts.stroke || "#7A2039";
    const fill = opts.fill || "none";
    const width = opts.width || 240;
    return `
    <svg viewBox="0 0 200 200" width="${width}" fill="${fill}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="${stroke}" stroke-width="1.4" stroke-linecap="round">
        <line x1="100" y1="120" x2="100" y2="195" stroke-width="2" />
        <path d="M100 150 C 90 155, 80 165, 76 178" />
        <path d="M100 160 C 110 165, 118 172, 122 184" />
        ${[0, 60, 120, 180, 240, 300].map((rot) => `
          <g transform="rotate(${rot} 100 100)">
            <path d="M100 100 C 96 78, 88 55, 100 20 C 112 55, 104 78, 100 100 Z" />
            <path d="M100 30 C 96 45, 100 60, 100 72" stroke-width="0.8" />
            <path d="M100 22 C 122 40, 138 30, 150 14" stroke-width="1" />
            <circle cx="150" cy="14" r="1.6" fill="${stroke}" stroke="none" />
          </g>
        `).join("")}
        <circle cx="100" cy="100" r="4" fill="${stroke}" stroke="none" />
      </g>
    </svg>`;
  },

  envelope: `<svg viewBox="0 0 64 64" width="56"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="6" y="16" width="52" height="38" rx="3"/><path d="M6 18 L32 40 L58 18"/></g></svg>`,

  // Larger illustrated envelope with a ribbon-tied letter peeking out,
  // used as the tap-to-open moment on the Letter page.
  envelopeScene: (opts = {}) => {
    const body = opts.body || "#7a2039";
    const bodyDeep = opts.bodyDeep || "#5c1729";
    const paper = opts.paper || "#fffaf2";
    const ribbon = opts.ribbon || "#d9536b";
    return `
    <svg viewBox="0 0 240 200" width="240" xmlns="http://www.w3.org/2000/svg">
      <g class="env-paper">
        <rect x="70" y="18" width="100" height="120" rx="4" fill="${paper}" />
        <path d="M85 96 C 95 86, 105 100, 120 90 C 128 84, 138 92, 150 84" stroke="${ribbon}" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="M140 78 l14 -14 l-4 20 l14 -6 l-16 14z" fill="${ribbon}" />
      </g>
      <g class="env-flap-back">
        <path d="M30 70 L120 20 L210 70 L210 165 L30 165 Z" fill="${bodyDeep}" />
      </g>
      <g class="env-body">
        <rect x="30" y="70" width="180" height="95" rx="6" fill="${body}" />
        <path d="M30 76 L120 130 L210 76" stroke="${bodyDeep}" stroke-width="2" fill="none" />
      </g>
      <g class="env-flap-front">
        <path d="M30 70 L120 130 L210 70 L210 78 L120 138 L30 78 Z" fill="${bodyDeep}" />
      </g>
    </svg>`;
  },

  tickets: `<svg viewBox="0 0 64 64" width="56"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M8 24c0-3 2-5 5-5h38c3 0 5 2 5 5s-2 3-2 6 2 3 2 6-2 5-5 5H13c-3 0-5-2-5-5s2-3 2-6-2-3-2-6z"/><line x1="32" y1="19" x2="32" y2="45" stroke-dasharray="3 3"/></g></svg>`,

  cake: `<svg viewBox="0 0 64 64" width="56"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M30 10c0 3-3 3-3 6a3 3 0 0 0 6 0c0-3-3-3-3-6z"/><line x1="30" y1="20" x2="30" y2="26"/><path d="M10 30h40v18a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V30z"/><path d="M10 30c0-5 4-6 4-10 0 4 4 5 4 10M22 30c0-5 4-6 4-10 0 4 4 5 4 10M34 30c0-5 4-6 4-10 0 4 4 5 4 10M46 30c0-5 4-6 4-10 0 4 4 5 4 10"/><line x1="10" y1="40" x2="50" y2="40"/></g></svg>`,

  question: `<svg viewBox="0 0 64 64" width="56"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 24a10 10 0 1 1 14 9c-3 2-4 4-4 8"/><line x1="32" y1="48" x2="32" y2="49"/></g></svg>`,

  candle: `<svg viewBox="0 0 24 40" width="18"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="8" y="14" width="8" height="24" rx="1.5"/><path d="M12 2c-2 3-3 5-1 7 2-1 2-3 1-7z" fill="currentColor" stroke="none"/></g></svg>`,

  heart: `<svg viewBox="0 0 24 24" width="22" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7.2-4.4-9.8-8.7C0.4 9 2 5.3 5.6 5.3c2.1 0 3.7 1.2 4.3 2.7 0.6-1.5 2.2-2.7 4.3-2.7 3.6 0 5.2 3.7 3.4 7-2.6 4.3-9.6 8.7-9.6 8.7z"/></svg>`,
};