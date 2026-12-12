// 직접 그린 랜드마크 그림(SVG). 사진이 아니라 저작권 걱정 없이 쓸 수 있다.
// 같은 그림이 한 화면에 두 번 나올 수 있어서 그라데이션 id 에 접두어(p)를 붙인다.
const ART = {
  roof(x, y, w, color) { // 한옥 지붕: 끝이 살짝 들린 곡선
    const h = w * 0.22;
    return `<path d="M${x} ${y + h} Q${x + w * 0.08} ${y + h * 0.35} ${x + w * 0.2} ${y + h * 0.25} L${x + w * 0.8} ${y + h * 0.25} Q${x + w * 0.92} ${y + h * 0.35} ${x + w} ${y + h} Q${x + w * 0.5} ${y + h * 0.7} ${x} ${y + h}Z" fill="${color}"/>`;
  },
  stars(n, seed, color = '#fff') {
    let s = '', r = seed;
    for (let i = 0; i < n; i++) { r = (r * 9301 + 49297) % 233280; const x = (r / 233280) * 320; r = (r * 9301 + 49297) % 233280; const y = (r / 233280) * 90; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i % 3 === 0 ? 1.4 : 0.8)}" fill="${color}" opacity=".8"/>`; }
    return s;
  },

  tower(p) {
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of N Seoul Tower above a hanok roof at night">
      <defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b6b"/><stop offset=".6" stop-color="#7b2d8b"/><stop offset="1" stop-color="#ff5fae"/></linearGradient>
      <radialGradient id="${p}g"><stop offset="0" stop-color="#5ee1ff" stop-opacity=".9"/><stop offset="1" stop-color="#5ee1ff" stop-opacity="0"/></radialGradient></defs>
      <rect width="320" height="180" fill="url(#${p}s)"/>${this.stars(26, 7)}
      <circle cx="262" cy="34" r="14" fill="#ffd166"/><circle cx="268" cy="30" r="13" fill="#3a2273"/>
      <path d="M0 150 Q80 92 160 104 T320 140 V180 H0Z" fill="#1b1240"/>
      <circle cx="160" cy="62" r="30" fill="url(#${p}g)"/>
      <rect x="157" y="18" width="6" height="30" fill="#f4f1ff"/><rect x="159" y="6" width="2" height="14" fill="#ff5fae"/>
      <ellipse cx="160" cy="58" rx="14" ry="9" fill="#f4f1ff"/><rect x="146" y="56" width="28" height="3" fill="#5ee1ff"/>
      <path d="M154 66 L152 108 H168 L166 66Z" fill="#e9e4ff"/>
      ${this.roof(30, 128, 150, '#0b0b1f')}<rect x="52" y="150" width="106" height="30" fill="#0b0b1f"/>
      <rect x="64" y="156" width="10" height="16" fill="#ffd166" opacity=".85"/><rect x="100" y="156" width="10" height="16" fill="#ffd166" opacity=".85"/><rect x="136" y="156" width="10" height="16" fill="#ffd166" opacity=".85"/>
    </svg>`;
  },

  bridge(p) {
    const lights = ['#ff5fae', '#ffd166', '#5ee1ff', '#a78bfa', '#7cf29a'];
    let cables = '';
    for (let i = 0; i < 9; i++) { const x = 20 + i * 14; cables += `<line x1="${x}" y1="${106 - Math.abs(4 - i) * 0}" x2="88" y2="52" stroke="${lights[i % 5]}" stroke-width="1.4" opacity=".9"/>`; }
    for (let i = 0; i < 9; i++) { const x = 300 - i * 14; cables += `<line x1="${x}" y1="106" x2="232" y2="52" stroke="${lights[i % 5]}" stroke-width="1.4" opacity=".9"/>`; }
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of Gwangan Bridge lit up at night over the sea">
      <defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b4d"/><stop offset="1" stop-color="#3b2a8a"/></linearGradient>
      <linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5fbf"/><stop offset="1" stop-color="#0b0b1f"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#${p}s)"/>${this.stars(20, 31)}
      <circle cx="56" cy="30" r="12" fill="#f4f1ff"/>
      <rect y="112" width="320" height="68" fill="url(#${p}w)"/>
      ${cables}
      <path d="M0 106 Q160 92 320 106" stroke="#f4f1ff" stroke-width="3" fill="none"/>
      <rect x="84" y="48" width="8" height="64" fill="#e9e4ff"/><rect x="228" y="48" width="8" height="64" fill="#e9e4ff"/>
      <path d="M0 112 H320" stroke="#ff5fae" stroke-width="2"/>
      <g opacity=".35"><rect x="84" y="114" width="8" height="40" fill="#e9e4ff"/><rect x="228" y="114" width="8" height="40" fill="#e9e4ff"/></g>
      <path d="M0 132 Q40 128 80 132 T160 132 T240 132 T320 132" stroke="#5ee1ff" stroke-width="1" fill="none" opacity=".5"/>
    </svg>`;
  },

  busstop(p) {
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of a seaside bus stop at sunrise">
      <defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3cc4"/><stop offset=".55" stop-color="#ff5fae"/><stop offset="1" stop-color="#ffd166"/></linearGradient>
      <linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8fb8"/><stop offset="1" stop-color="#1f5fbf"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#${p}s)"/>
      <circle cx="210" cy="96" r="30" fill="#ffd166"/><circle cx="210" cy="96" r="42" fill="#ffd166" opacity=".25"/>
      <rect y="96" width="320" height="50" fill="url(#${p}w)"/>
      <path d="M150 110 H270 M170 120 H250 M185 130 H235" stroke="#ffe7a8" stroke-width="2" opacity=".8"/>
      <path d="M0 146 Q160 136 320 148 V180 H0Z" fill="#f2d39a"/>
      <rect x="40" y="96" width="96" height="8" rx="2" fill="#f4f1ff"/>
      <rect x="44" y="104" width="4" height="48" fill="#f4f1ff"/><rect x="128" y="104" width="4" height="48" fill="#f4f1ff"/>
      <rect x="48" y="112" width="80" height="26" fill="#5ee1ff" opacity=".35"/>
      <rect x="56" y="140" width="64" height="5" fill="#0b0b1f"/>
      <rect x="152" y="98" width="4" height="56" fill="#0b0b1f"/><circle cx="154" cy="96" r="10" fill="#1f5fbf" stroke="#f4f1ff" stroke-width="2"/>
      <text x="154" y="100" font-size="10" text-anchor="middle" fill="#f4f1ff" font-weight="700">BUS</text>
    </svg>`;
  },

  hallasan(p) {
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of Hallasan mountain and a stone grandfather statue">
      <defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5fbf"/><stop offset="1" stop-color="#5ee1ff"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#${p}s)"/>
      <circle cx="60" cy="40" r="16" fill="#ffd166"/>
      <path d="M0 140 L110 70 Q130 58 150 60 L170 60 Q190 58 210 70 L320 140 V180 H0Z" fill="#2c7a5a"/>
      <path d="M140 62 Q160 70 180 62" stroke="#0b0b1f" stroke-width="3" fill="none"/>
      <path d="M118 66 L140 62 L132 74Z M202 66 L180 62 L190 74Z" fill="#f4f1ff" opacity=".9"/>
      <path d="M0 150 Q160 130 320 150 V180 H0Z" fill="#1d5a43"/>
      <circle cx="230" cy="150" r="7" fill="#ff9f1c"/><circle cx="248" cy="156" r="6" fill="#ff9f1c"/><circle cx="214" cy="158" r="6" fill="#ff9f1c"/>
      <g fill="#4b4b66"><ellipse cx="86" cy="98" rx="20" ry="9"/><rect x="72" y="98" width="28" height="56" rx="12"/></g>
      <g fill="#2e2e44"><circle cx="80" cy="114" r="5"/><circle cx="92" cy="114" r="5"/><ellipse cx="86" cy="126" rx="5" ry="7"/><rect x="74" y="138" width="10" height="5" rx="2"/><rect x="88" y="142" width="10" height="5" rx="2"/></g>
    </svg>`;
  },

  mask(p) {
    let dan = '';
    const cols = ['#1f5fbf', '#d7263d', '#ffd166', '#f4f1ff', '#2c7a5a'];
    for (let i = 0; i < 16; i++) dan += `<rect x="${i * 20}" y="0" width="20" height="14" fill="${cols[i % 5]}"/>`;
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of a smiling Hahoe mask over a traditional village">
      <defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1f5e"/><stop offset="1" stop-color="#d7263d"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#${p}s)"/>${dan}
      <path d="M0 160 Q40 136 80 160 Q120 136 160 160 Q200 136 240 160 Q280 136 320 160 V180 H0Z" fill="#c99a5b"/>
      <path d="M0 168 Q40 146 80 168 Q120 146 160 168 Q200 146 240 168 Q280 146 320 168 V180 H0Z" fill="#8a6533"/>
      <ellipse cx="160" cy="88" rx="46" ry="58" fill="#e8c48f" stroke="#5a3b1c" stroke-width="3"/>
      <path d="M128 70 Q138 62 148 70" stroke="#2b1a0b" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M172 70 Q182 62 192 70" stroke="#2b1a0b" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M126 56 Q138 50 150 56 M170 56 Q182 50 194 56" stroke="#5a3b1c" stroke-width="2" fill="none"/>
      <path d="M160 76 Q154 98 162 102" stroke="#5a3b1c" stroke-width="2.5" fill="none"/>
      <path d="M134 112 Q160 136 186 112" stroke="#2b1a0b" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="134" cy="96" r="7" fill="#ff5fae" opacity=".35"/><circle cx="186" cy="96" r="7" fill="#ff5fae" opacity=".35"/>
    </svg>`;
  },

  ferry(p) {
    let lamps = '';
    for (let i = 0; i < 6; i++) lamps += `<circle cx="${196 + i * 12}" cy="118" r="3" fill="#ffd166"/><circle cx="${196 + i * 12}" cy="118" r="8" fill="#ffd166" opacity=".25"/>`;
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of a ferry and squid boats near the volcanic cliffs of Ulleungdo">
      <defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b4d"/><stop offset="1" stop-color="#2b5ba8"/></linearGradient>
      <linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5fbf"/><stop offset="1" stop-color="#0b0b1f"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#${p}s)"/>${this.stars(18, 53)}
      <path d="M0 120 L30 60 L52 72 L74 34 L104 78 L130 66 L160 120Z" fill="#2c7a5a"/>
      <path d="M30 60 L52 72 L74 34 L80 46 L60 84 L40 74Z" fill="#1d5a43"/>
      <path d="M118 120 L126 88 L134 120Z" fill="#3b3b5a"/>
      <rect y="118" width="320" height="62" fill="url(#${p}w)"/>
      <path d="M190 122 H272 L264 134 H198Z" fill="#f4f1ff"/>${lamps}
      <line x1="196" y1="118" x2="268" y2="118" stroke="#f4f1ff" stroke-width="1"/>
      <path d="M40 150 H150 L138 164 H52Z" fill="#f4f1ff"/><rect x="70" y="138" width="56" height="12" rx="3" fill="#d7263d"/>
      <rect x="78" y="141" width="8" height="6" fill="#5ee1ff"/><rect x="92" y="141" width="8" height="6" fill="#5ee1ff"/><rect x="106" y="141" width="8" height="6" fill="#5ee1ff"/>
      <path d="M150 158 Q190 154 230 160" stroke="#5ee1ff" stroke-width="1.5" fill="none" opacity=".6"/>
    </svg>`;
  },

  skyline() {
    return `<svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice">
      <defs><linearGradient id="skyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5fae"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#5ee1ff"/></linearGradient></defs>
      <path d="M0 190 L120 120 L170 140 L250 96 L330 150 L380 140 V220 H0Z" fill="#141433"/>
      <path d="M880 200 L980 120 Q1000 108 1020 110 L1040 110 Q1060 108 1080 120 L1200 190 V220 H880Z" fill="#141433"/>
      <g fill="#0b0b1f" stroke="url(#skyl)" stroke-width="2">
        <path d="M420 150 Q440 126 470 122 L630 122 Q660 126 680 150 Q550 138 420 150Z"/>
        <rect x="460" y="150" width="180" height="70"/>
        <path d="M480 150 Q495 136 515 134 L585 134 Q605 136 620 150" fill="none"/>
        <rect x="770" y="60" width="10" height="160"/><ellipse cx="775" cy="70" rx="22" ry="12"/><line x1="775" y1="20" x2="775" y2="58"/>
        <path d="M690 220 V170 H720 V150 H740 V220" />
        <path d="M200 220 Q260 170 330 205 Q400 170 470 205" fill="none"/>
        <rect x="245" y="160" width="8" height="60"/><rect x="380" y="160" width="8" height="60"/>
      </g>
      <g fill="#ffd166"><rect x="500" y="170" width="16" height="26"/><rect x="542" y="170" width="16" height="26"/><rect x="584" y="170" width="16" height="26"/></g>
      <rect y="212" width="1200" height="8" fill="url(#skyl)" opacity=".8"/>
    </svg>`;
  },
};
