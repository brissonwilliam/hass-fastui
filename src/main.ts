import { Component } from './component';

const canvas = document.getElementById('ui-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

let components: Component[] = [];

const HEADER_HEIGHT_PERCENT = 0.15;
const GRID_SIZE = 12;

const CATPPUCCIN = {
  base: '#1e1e2e',
  surface0: '#313244',
  surface1: '#45475a',
  surface2: '#585b70',
  overlay0: '#6c7086',
  overlay1: '#7f849c',
  overlay2: '#9399b2',
  subtext0: '#a6adc8',
  subtext1: '#bac2de',
  text: '#cdd6f4',
  rosewater: '#f5e0dc',
  flamingo: '#f2cdcd',
  pink: '#f5c2e7',
  mauve: '#cba6f7',
  red: '#f38ba8',
  maroon: '#eba0ac',
  peach: '#fab387',
  yellow: '#f9e2af',
  green: '#a6e3a1',
  teal: '#94e2d5',
  sky: '#89dceb',
  sapphire: '#74c7ec',
  blue: '#89b4fa',
  lavender: '#b4befe',
};

const SECTION_COLORS: string[] = [];

function initSectionColors() {
  const palette = [
    CATPPUCCIN.red,
    CATPPUCCIN.peach,
    CATPPUCCIN.yellow,
    CATPPUCCIN.green,
    CATPPUCCIN.teal,
    CATPPUCCIN.sky,
    CATPPUCCIN.sapphire,
    CATPPUCCIN.blue,
    CATPPUCCIN.lavender,
    CATPPUCCIN.pink,
    CATPPUCCIN.mauve,
    CATPPUCCIN.flamingo,
  ];
  let idx = 0;
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      SECTION_COLORS[row * GRID_SIZE + col] = palette[idx % palette.length];
      idx++;
    }
  }

  const WHITE = 0xffffffff;
  const BLACK = 0x000000ff;
  components.push(new Component(2, 3, 5, 5, WHITE, BLACK));
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
}

function render() {
  const width = canvas.width;
  const height = canvas.height;
  const headerHeight = Math.floor(height * HEADER_HEIGHT_PERCENT);
  const gridHeight = height - headerHeight;
  const cellWidth = width / GRID_SIZE;
  const cellHeight = gridHeight / GRID_SIZE;

  ctx.fillStyle = CATPPUCCIN.base;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = CATPPUCCIN.mauve;
  ctx.fillRect(0, 0, width, headerHeight);

  ctx.font = `${Math.min(cellWidth, cellHeight) * 0.3}px ${CATPPUCCIN.text}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const colorIndex = row * GRID_SIZE + col;
      ctx.fillStyle = SECTION_COLORS[colorIndex];
      ctx.fillRect(
        col * cellWidth,
        headerHeight + row * cellHeight,
        cellWidth + 1,
        cellHeight + 1
      );

      ctx.fillStyle = CATPPUCCIN.base;
      ctx.fillText(
        colorIndex.toString(),
        col * cellWidth + cellWidth / 2,
        headerHeight + row * cellHeight + cellHeight / 2
      );
    }
  }

  for (const component of components) {
    const x = component.col * cellWidth;
    const y = headerHeight + component.row * cellHeight;
    component.render(ctx, x, y, cellWidth, cellHeight);
  }
}

initSectionColors();

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
