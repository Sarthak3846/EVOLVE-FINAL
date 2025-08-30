// Mock image data with base64 encoded placeholder images
export const mockImages = {
  // Gallery images
  'galaxy-artwork': {
    id: '1',
    name: 'Galactic Dreamscape',
    description: 'A cosmic landscape with swirling nebulas and distant stars',
    prompt: 'A beautiful cosmic landscape with swirling nebulas, distant stars, and ethereal light, highly detailed, 4k',
    imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2dhbGF4eSkiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ2FsYXh5IiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNGY0NmU1O3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzVhMjFhNjtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYzYyODNhO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEyMCIgY3k9IjE1MCIgcj0iMjAiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuOCIvPgo8Y2lyY2xlIGN4PSIzMDAiIGN5PSIyMDAiIHI9IjE1IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMTAwIiByPSIyNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC43Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjM1MCIgcj0iMTgiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuNSIvPgo8Y2lyY2xlIGN4PSIzNTAiIGN5PSIzMDAiIHI9IjIyIiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjkiLz4KPGNpcmNsZSBjeD0iNDUwIiBjeT0iNDAwIiByPSIyMCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC40Ii8+Cjwvc3ZnPgo=',
    size: '2.4 MB',
    uploadedAt: new Date('2024-01-15'),
    status: 'completed'
  },
  'neon-city': {
    id: '2',
    name: 'Neon City Nights',
    description: 'Cyberpunk cityscape with neon lights and futuristic architecture',
    prompt: 'Cyberpunk cityscape with neon lights, futuristic architecture, rain-slicked streets, highly detailed, 4k',
    imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2N5YmVycHVuaykiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iY3liZXJwdW5rIiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzFhMWExYTtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iMjAiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuOSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxNTAiIHI9IjE1IiBmaWxsPSIjMDBmZmZmIiBvcGFjaXR5PSIwLjgiLz4KPGNpcmNsZSBjeD0iMzAwIiBjeT0iMTAwIiByPSIyNSIgZmlsbD0iI2ZmMDA4MCIgb3BhY2l0eT0iMC43Ii8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjIwMCIgcj0iMTgiIGZpbGw9IiMwMGZmZmYiIG9wYWNpdHk9IjAuNiIvPgo8Y2lyY2xlIGN4PSIxNTAiIGN5PSIzMDAiIHI9IjIyIiBmaWxsPSIjZmYwMDgwIiBvcGFjaXR5PSIwLjkiLz4KPGNpcmNsZSBjeD0iMzUwIiBjeT0iMzAwIiByPSIyMCIgZmlsbD0iIzAwZmZmZiIgb3BhY2l0eT0iMC40Ii8+CjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjQwMCIgcj0iMjAiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4K',
    size: '1.8 MB',
    uploadedAt: new Date('2024-01-14'),
    status: 'completed'
  },
  'forest-magic': {
    id: '3',
    name: 'Enchanted Forest',
    description: 'Mystical forest with glowing mushrooms and fairy lights',
    prompt: 'Enchanted forest with glowing mushrooms, fairy lights, mystical atmosphere, highly detailed, 4k',
    imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2ZvcmVzdCkiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZm9yZXN0IiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMjI1YzIyO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzE2NWExNjtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMGM0YTBjO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iMjAiIGZpbGw9IiNmZmZmMDAiIG9wYWNpdHk9IjAuOSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxNTAiIHI9IjE1IiBmaWxsPSIjZmZmMDAwMCIgb3BhY2l0eT0iMC44Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjEwMCIgcj0iMjUiIGZpbGw9IiNmZmZmMDAiIG9wYWNpdHk9IjAuNyIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIyMDAiIHI9IjE4IiBmaWxsPSIjZmZmMDAwMCIgb3BhY2l0eT0iMC42Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjMwMCIgcj0iMjIiIGZpbGw9IiNmZmZmMDAiIG9wYWNpdHk9IjAuOSIvPgo8Y2lyY2xlIGN4PSIzNTAiIGN5PSIzMDAiIHI9IjIwIiBmaWxsPSIjZmZmMDAwMCIgb3BhY2l0eT0iMC40Ii8+CjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjQwMCIgcj0iMjAiIGZpbGw9IiNmZmZmMDAiIG9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4K',
    size: '3.1 MB',
    uploadedAt: new Date('2024-01-13'),
    status: 'completed'
  }
};

// Function to generate a new image based on prompt
export const generateImageFromPrompt = async (prompt: string): Promise<string> => {
  // Simulate AI generation delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Create a unique image based on the prompt
  const seed = prompt.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const colors = [
    ['#4f46e5', '#7c3aed', '#ec4899'], // Purple theme
    ['#059669', '#0d9488', '#0891b2'], // Green theme
    ['#dc2626', '#ea580c', '#d97706'], // Red theme
    ['#1e40af', '#3730a3', '#7c3aed'], // Blue theme
    ['#059669', '#16a34a', '#65a30d']  // Green theme
  ];
  
  const colorSet = colors[seed % colors.length];
  
  // Generate SVG with the prompt-based colors
  const svg = `
    <svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" fill="url(#gradient)"/>
      <defs>
        <linearGradient id="gradient" x1="0" y1="0" x2="512" y2="512">
          <stop offset="0%" style="stop-color:${colorSet[0]};stop-opacity:1" />
          <stop offset="50%" style="stop-color:${colorSet[1]};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colorSet[2]};stop-opacity:1" />
        </linearGradient>
      </defs>
      ${Array.from({ length: 8 }, (_, i) => {
        const x = (i * 64) % 512;
        const y = (i * 64 + seed) % 512;
        const r = 15 + (seed % 20);
        const opacity = 0.3 + (seed % 7) * 0.1;
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="white" opacity="${opacity}"/>`;
      }).join('')}
      ${Array.from({ length: 5 }, (_, i) => {
        const x = (i * 100 + seed * 2) % 512;
        const y = (i * 80 + seed * 3) % 512;
        const r = 20 + (seed % 15);
        const opacity = 0.2 + (seed % 8) * 0.1;
        return `<circle cx="${x}" cy="${y}" r="${r}" fill="white" opacity="${opacity}"/>`;
      }).join('')}
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};
