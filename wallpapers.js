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
        { x: 0.3, y: 0.4, r: 0.5
