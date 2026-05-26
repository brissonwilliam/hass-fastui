type Color32 = number;

function unpackRGBA(color: Color32): { r: number; g: number; b: number; a: number } {
  return {
    r: (color >>> 24) & 0xff,
    g: (color >>> 16) & 0xff,
    b: (color >>> 8) & 0xff,
    a: color & 0xff,
  };
}

function toRgbaString(color: Color32): string {
  const { r, g, b, a } = unpackRGBA(color);
  return `rgba(${r}, ${g}, ${b}, ${a / 255})`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export class Component {
  public row: number;
  public col: number;
  private _width: number;
  private _height: number;
  private _bgColor: Color32;
  private _fgColor: Color32;
  public borderRadius: number = 0;
  public borderWidth: number = 0;
  private _borderColor: Color32 = 0;
  public text: string = '';
  public fontSize: number = 16;

  constructor(
    row: number,
    col: number,
    width: number,
    height: number,
    bgColor: Color32,
    fgColor: Color32
  ) {
    this.row = row;
    this.col = col;
    this._width = clamp(width, 1, 12);
    this._height = clamp(height, 1, 12);
    this._bgColor = bgColor;
    this._fgColor = fgColor;
  }

  get width(): number {
    return this._width;
  }

  set width(value: number) {
    this._width = clamp(value, 1, 12);
  }

  get height(): number {
    return this._height;
  }

  set height(value: number) {
    this._height = clamp(value, 1, 12);
  }

  get bgColor(): Color32 {
    return this._bgColor;
  }

  set bgColor(value: Color32) {
    this._bgColor = value;
  }

  get fgColor(): Color32 {
    return this._fgColor;
  }

  set fgColor(value: Color32) {
    this._fgColor = value;
  }

  get borderColor(): Color32 {
    return this._borderColor;
  }

  set borderColor(value: Color32) {
    this._borderColor = value;
  }

  render(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    xstep: number,
    ystep: number
  ): void {
    const pixelWidth = this._width * xstep;
    const pixelHeight = this._height * ystep;

    ctx.beginPath();
    ctx.roundRect(x, y, pixelWidth, pixelHeight, this.borderRadius);

    ctx.fillStyle = toRgbaString(this._bgColor);
    ctx.fill();

    if (this.borderWidth > 0 && this._borderColor !== 0) {
      ctx.lineWidth = this.borderWidth;
      ctx.strokeStyle = toRgbaString(this._borderColor);
      ctx.stroke();
    }

    if (this.text) {
      ctx.fillStyle = toRgbaString(this._fgColor);
      ctx.font = `${this.fontSize}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.text, x + pixelWidth / 2, y + pixelHeight / 2);
    }
  }
}
