// =====================================================================
// WALLVAULT SHARED DATA & PROCEDURAL RENDERER
// =====================================================================

const CATEGORIES = [
  'All',
  'AMOLED',
  'Dark',
  'Minimal',
  'Abstract',
  'Sci-Fi',
  'Nature',
  'Aesthetic',
  'Cyberpunk',
];

const WALLPAPERS = [
  {
    id: 1,
    title: 'AMOLED Obsidian Mountains',
    category: 'AMOLED',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    fullWidth: 1440,
    fullHeight: 2560,
    thumbWidth: 360,
    thumbHeight: 640,
    tags: ['amoled', 'black', 'mountains', 'oled', 'dark'],
    style: 'obsidianMountains',
  },
  {
    id: 2,
    title: 'Neon Cyber Horizon',
    category: 'Sci-Fi',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['cyberpunk', 'neon', 'synthwave', '4k', 'grid'],
    style: 'neonCyberHorizon',
  },
  {
    id: 3,
    title: 'Minimal Sunset Dunes',
    category: 'Minimal',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['minimal', 'desert', 'sunset', 'warm', '4k'],
    style: 'minimalSunsetDunes',
  },
  {
    id: 4,
    title: 'Cosmic Nebula',
    category: 'Sci-Fi',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['space', 'nebula', 'stars', 'galaxy', '4k'],
    style: 'cosmicNebula',
  },
  {
    id: 5,
    title: 'Liquid Aurora',
    category: 'Abstract',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    fullWidth: 1440,
    fullHeight: 2560,
    thumbWidth: 360,
    thumbHeight: 640,
    tags: ['aurora', 'northern lights', 'fluid', 'amoled', 'glow'],
    style: 'liquidAurora',
  },
  {
    id: 6,
    title: 'Geometric Dark Grid',
    category: 'Dark',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['geometric', 'dark', 'clean', 'hex', '4k'],
    style: 'geometricDarkGrid',
  },
  {
    id: 7,
    title: 'Velvet Ocean Waves',
    category: 'Nature',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['ocean', 'waves', 'blue', 'calm', '4k'],
    style: 'velvetOceanWaves',
  },
  {
    id: 8,
    title: 'Pastel Sky Gradient',
    category: 'Minimal',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    fullWidth: 1440,
    fullHeight: 2560,
    thumbWidth: 360,
    thumbHeight: 640,
    tags: ['pastel', 'minimal', 'soft', 'aesthetic', 'sky'],
    style: 'pastelSkyGradient',
  },
  {
    id: 9,
    title: 'Cyberpunk Rain Grid',
    category: 'Sci-Fi',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    fullWidth: 1440,
    fullHeight: 2560,
    thumbWidth: 360,
    thumbHeight: 640,
    tags: ['cyberpunk', 'rain', 'neon', 'dark', 'mobile'],
    style: 'cyberpunkRainGrid',
  },
  {
    id: 10,
    title: 'Midnight Forest',
    category: 'Nature',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['forest', 'night', 'moon', 'nature', 'dark'],
    style: 'midnightForest',
  },
  {
    id: 11,
    title: 'Solar Eclipse AMOLED',
    category: 'AMOLED',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    fullWidth: 1440,
    fullHeight: 2560,
    thumbWidth: 360,
    thumbHeight: 640,
    tags: ['eclipse', 'amoled', 'oled', 'pure black', 'space'],
    style: 'solarEclipseAmoled',
  },
  {
    id: 12,
    title: 'Abstract Glass Ribbons',
    category: 'Abstract',
    orientation: 'Desktop',
    resolution: '3840×2160',
    aspect: '16:9',
    fullWidth: 3840,
    fullHeight: 2160,
    thumbWidth: 640,
    thumbHeight: 360,
    tags: ['abstract', 'glass', 'ribbons', '3d', '4k'],
    style: 'abstractGlassRibbons',
  },
  {
    id: 13,
    title: 'Red Canyon Desert',
    category: 'Nature',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    tags: ['nature', 'desert', 'canyon', 'rocks', 'sky', 'mobile'],
    image: 'images/red-canyon-desert.jpeg',
  },
  {
    id: 14,
    title: 'Celestial Floating Tree 4K',
    category: 'Aesthetic',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    tags: ['pastel', 'galaxy', 'moon', 'aesthetic', 'mobile', '4k'],
    image: 'images/celestial-floating-tree.webp',
  },
  {
    id: 15,
    title: 'Misty Forest Sunbeams 4K',
    category: 'Nature',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    tags: ['forest', 'nature', 'sunbeams', 'calm', 'mobile', '4k'],
    image: 'images/misty-forest-sunbeams.webp',
  },
  {
    id: 16,
    title: 'Lofi Rainy Cyberpunk Window 4K',
    category: 'Cyberpunk',
    orientation: 'Mobile',
    resolution: '1440×2560',
    aspect: '9:16',
    tags: ['lofi', 'cyberpunk', 'rain', 'cozy', 'android', '4k'],
    image: 'images/lofi-cyberpunk-rainy-window.webp',
  },
  {
    id: 17,
    title: 'Sheru Bhai Trillionaire Monochrome Suit',
    category: 'Dark',
    orientation: 'Mobile',
    aspect: '9:16',
    resolution: '1440×2560',
    image: 'images/sheru-bhai-trillionaire-bw.jpeg',
    tags: ['sheru bhai', 'sherubhai', 'lion', 'white lion', 'trillionaire', 'suit', 'monochrome', 'attitude', 'viral', '4k'],
  },
  {
    id: 18,
    title: 'Sheru Bhai Boss White Suit & Sunglasses',
    category: 'Minimal',
    orientation: 'Mobile',
    aspect: '9:16',
    resolution: '1440×2560',
    image: 'images/sheru-bhai-sunglasses-suit.jpeg',
    tags: ['sheru bhai', 'sherubhai', 'lion', 'sunglasses', 'white suit', 'boss', 'sigma', 'viral', '4k'],
  },
  {
    id: 19,
    title: 'Sheru Bhai Purple Edition 4K Wallpaper',
    category: 'Dark',
    orientation: 'Mobile',
    aspect: '9:16',
    resolution: '1440×2560',
    image: 'images/sheru-bhai-purple-4k.jpeg',
    tags: ['sheru bhai', 'sherubhai', 'purple', 'typography', 'lion', 'viral', 'amoled', '4k'],
  },
];

// Seeded RNG so thumbnail & 4K canvas download always match
function createRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Procedural Canvas Renderer for IDs 1–12
function renderWallpaperToCanvas(canvas, wp, isFullRes = false) {
  const w = isFullRes ? wp.fullWidth : wp.thumbWidth;
  const h = isFullRes ? wp.fullHeight : wp.thumbHeight;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = createRng(wp.id * 9973);

  ctx.save();
  switch (wp.style) {
    case 'obsidianMountains': {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.02, w * 0.5, h * 0.48, w * 0.75);
      glow.addColorStop(0, 'rgba(139, 92, 246, 0.45)');
      glow.addColorStop(0.5, 'rgba(59, 130, 246, 0.12)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 140; i++) {
        const x = rng() * w;
        const y = rng() * h * 0.58;
        const r = (rng() * 1.4 + 0.4) * (w / 360);
        ctx.fillStyle = `rgba(255,255,255,${rng() * 0.7 + 0.2})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      const layers = [
        { yBase: 0.55, amp: 0.12, color: '#11111a' },
        { yBase: 0.66, amp: 0.10, color: '#09090f' },
        { yBase: 0.78, amp: 0.08, color: '#000000' },
      ];
      layers.forEach((layer, idx) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
          const px = (i / steps) * w;
          const py = h * layer.yBase - Math.abs(Math.sin(i * 1.3 + idx * 2)) * h * layer.amp - rng() * h * 0.04;
          ctx.lineTo(px, py);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
        if (idx === 0) {
          ctx.strokeStyle = 'rgba(167, 139, 250, 0.35)';
          ctx.lineWidth = Math.max(1.5, w / 300);
          ctx.stroke();
        }
      });
      break;
    }
    case 'neonCyberHorizon': {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
      sky.addColorStop(0, '#070312');
      sky.addColorStop(0.6, '#1f083d');
      sky.addColorStop(1, '#581c87');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);
      const sunR = Math.min(w, h) * 0.22;
      const sunGrad = ctx.createLinearGradient(w * 0.5, h * 0.55 - sunR, w * 0.5, h * 0.55 + sunR);
      sunGrad.addColorStop(0, '#fde047');
      sunGrad.addColorStop(0.5, '#f43f5e');
      sunGrad.addColorStop(1, '#a855f7');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.52, sunR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2d0b4e';
      for (let i = 0; i < 6; i++) {
        const sy = h * 0.52 + sunR * (0.1 + i * 0.14);
        const sh = sunR * (0.025 + i * 0.012);
        ctx.fillRect(w * 0.5 - sunR, sy, sunR * 2, sh);
      }
      ctx.fillStyle = '#090214';
      ctx.fillRect(0, h * 0.58, w, h * 0.42);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
      ctx.lineWidth = Math.max(1.2, w / 800);
      const horizonY = h * 0.58;
      for (let i = -14; i <= 14; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * (w * 0.03), horizonY);
        ctx.lineTo(w * 0.5 + i * (w * 0.18), h);
        ctx.stroke();
      }
      for (let j = 1; j <= 12; j++) {
        const t = Math.pow(j / 12, 2);
        const y = horizonY + t * (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      break;
    }
    case 'minimalSunsetDunes': {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1e1b4b');
      bg.addColorStop(0.35, '#9d174d');
      bg.addColorStop(0.65, '#f97316');
      bg.addColorStop(1, '#fde68a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 247, 237, 0.9)';
      ctx.beginPath();
      ctx.arc(w * 0.72, h * 0.34, Math.min(w, h) * 0.11, 0, Math.PI * 2);
      ctx.fill();
      const dunes = [
        { y: 0.62, c1: '#7c2d12', c2: '#431407', offset: 0.2 },
        { y: 0.74, c1: '#431407', c2: '#270b04', offset: 0.6 },
        { y: 0.86, c1: '#1c0a09', c2: '#0c0404', offset: 1.0 },
      ];
      dunes.forEach((d) => {
        const grad = ctx.createLinearGradient(0, h * d.y - h * 0.1, 0, h);
        grad.addColorStop(0, d.c1);
        grad.addColorStop(1, d.c2);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, h * d.y);
        ctx.bezierCurveTo(w * 0.33, h * (d.y - 0.12 * d.offset), w * 0.66, h * (d.y + 0.1), w, h * (d.y - 0.04));
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      });
      break;
    }
    case 'cosmicNebula': {
      ctx.fillStyle = '#04040a';
      ctx.fillRect(0, 0, w, h);
      const clouds = [
        { x: 0.3, y: 0.4, r: 0.55, c: 'rgba(124, 58, 237, 0.42)' },
        { x: 0.68, y: 0.55, r: 0.5, c: 'rgba(236, 72, 153, 0.35)' },
        { x: 0.5, y: 0.3, r: 0.4, c: 'rgba(6, 182, 212, 0.28)' },
      ];
      clouds.forEach((cl) => {
        const g = ctx.createRadialGradient(w * cl.x, h * cl.y, 0, w * cl.x, h * cl.y, w * cl.r);
        g.addColorStop(0, cl.c);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });
      for (let i = 0; i < 320; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const r = (rng() * 1.6 + 0.3) * (w / 640);
        ctx.fillStyle = `rgba(255,255,255,${rng() * 0.85 + 0.15})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'liquidAurora': {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);
      const ribbons = [
        { y: 0.25, c1: 'rgba(16, 185, 129, 0.65)', c2: 'rgba(6, 182, 212, 0.05)' },
        { y: 0.48, c1: 'rgba(56, 189, 248, 0.55)', c2: 'rgba(139, 92, 246, 0.05)' },
        { y: 0.68, c1: 'rgba(168, 85, 247, 0.55)', c2: 'rgba(236, 72, 153, 0.05)' },
      ];
      ribbons.forEach((rb) => {
        const g = ctx.createLinearGradient(0, h * rb.y - h * 0.18, 0, h * rb.y + h * 0.22);
        g.addColorStop(0, rb.c2);
        g.addColorStop(0.5, rb.c1);
        g.addColorStop(1, rb.c2);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, h * rb.y);
        ctx.bezierCurveTo(w * 0.3, h * (rb.y - 0.15), w * 0.7, h * (rb.y + 0.18), w, h * (rb.y - 0.05));
        ctx.lineTo(w, h * (rb.y + 0.22));
        ctx.bezierCurveTo(w * 0.65, h * (rb.y + 0.32), w * 0.3, h * (rb.y + 0.04), 0, h * (rb.y + 0.18));
        ctx.closePath();
        ctx.fill();
      });
      break;
    }
    case 'geometricDarkGrid': {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.6);
      glow.addColorStop(0, 'rgba(99, 102, 241, 0.18)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      const size = w / 16;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = Math.max(1, w / 900);
      for (let x = 0; x < w; x += size) {
        for (let y = 0; y < h; y += size) {
          ctx.strokeRect(x, y, size, size);
          if (rng() > 0.88) {
            ctx.fillStyle = 'rgba(124, 92, 255, 0.16)';
            ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
          }
        }
      }
      break;
    }
    case 'velvetOceanWaves': {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#0c4a6e');
      bg.addColorStop(0.5, '#082f49');
      bg.addColorStop(1, '#020617');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        const yBase = h * (0.28 + i * 0.11);
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, yBase);
        for (let x = 0; x <= w; x += w / 20) {
          const y = yBase + Math.sin((x / w) * Math.PI * 3 + i * 1.1) * (h * 0.045);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(14, 165, 233, ${0.08 + i * 0.035})`;
        ctx.fill();
      }
      break;
    }
    case 'pastelSkyGradient': {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#fbcfe8');
      bg.addColorStop(0.35, '#ddd6fe');
      bg.addColorStop(0.7, '#bae6fd');
      bg.addColorStop(1, '#fef08a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      const orbs = [
        { x: 0.25, y: 0.3, r: 0.45, c: 'rgba(255,255,255,0.45)' },
        { x: 0.78, y: 0.68, r: 0.5, c: 'rgba(244,114,182,0.22)' },
      ];
      orbs.forEach((o) => {
        const g = ctx.createRadialGradient(w * o.x, h * o.y, 0, w * o.x, h * o.y, w * o.r);
        g.addColorStop(0, o.c);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });
      break;
    }
    case 'cyberpunkRainGrid': {
      ctx.fillStyle = '#05050a';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 95; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const len = (rng() * 0.14 + 0.04) * h;
        const isPink = rng() > 0.5;
        const g = ctx.createLinearGradient(x, y, x, y + len);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, isPink ? 'rgba(236, 72, 153, 0.85)' : 'rgba(34, 211, 238, 0.85)');
        ctx.strokeStyle = g;
        ctx.lineWidth = Math.max(1.5, w / 260);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + len);
        ctx.stroke();
      }
      break;
    }
    case 'midnightForest': {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#020617');
      sky.addColorStop(0.55, '#0f172a');
      sky.addColorStop(1, '#1e293b');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);
      const moonX = w * 0.78;
      const moonY = h * 0.24;
      const moonR = Math.min(w, h) * 0.08;
      const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 4);
      halo.addColorStop(0, 'rgba(226, 232, 240, 0.35)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#020617';
      const treeCount = 34;
      for (let i = 0; i < treeCount; i++) {
        const tx = (i / treeCount) * w + (rng() - 0.5) * (w * 0.03);
        const th = h * (0.18 + rng() * 0.22);
        const tw = w * (0.035 + rng() * 0.025);
        ctx.beginPath();
        ctx.moveTo(tx, h - th);
        ctx.lineTo(tx - tw, h);
        ctx.lineTo(tx + tw, h);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case 'solarEclipseAmoled': {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.45;
      const r = Math.min(w, h) * 0.24;
      const corona = ctx.createRadialGradient(cx, cy, r * 0.92, cx, cy, r * 2.1);
      corona.addColorStop(0, 'rgba(255, 237, 213, 0.95)');
      corona.addColorStop(0.15, 'rgba(249, 115, 22, 0.65)');
      corona.addColorStop(0.45, 'rgba(194, 65, 12, 0.18)');
      corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = corona;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'abstractGlassRibbons': {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#0f0720');
      bg.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      const palette = [
        ['rgba(124, 92, 255, 0.55)', 'rgba(236, 72, 153, 0.15)'],
        ['rgba(56, 189, 248, 0.5)', 'rgba(124, 92, 255, 0.12)'],
        ['rgba(244, 114, 182, 0.45)', 'rgba(251, 191, 36, 0.12)'],
      ];
      palette.forEach((cols, i) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, cols[0]);
        g.addColorStop(1, cols[1]);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-w * 0.1, h * (0.2 + i * 0.22));
        ctx.bezierCurveTo(w * 0.3, h * (0.05 + i * 0.18), w * 0.65, h * (0.55 + i * 0.1), w * 1.1, h * (0.3 + i * 0.2));
        ctx.lineTo(w * 1.1, h * (0.52 + i * 0.2));
        ctx.bezierCurveTo(w * 0.65, h * (0.75 + i * 0.1), w * 0.3, h * (0.25 + i * 0.18), -w * 0.1, h * (0.42 + i * 0.22));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = Math.max(1.2, w / 900);
        ctx.stroke();
      });
      break;
    }
  }
  ctx.restore();
}
