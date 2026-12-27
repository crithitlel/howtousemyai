type Brush = CanvasRenderingContext2D;
export function flare(c: Brush, x: number, y: number, r: number, tint: string) {
  const shine = c.createRadialGradient(x, y, 0, x, y, r);
  shine.addColorStop(0, "#ffffff");
  shine.addColorStop(0.09, "#eaf1ff");
  shine.addColorStop(0.24, tint + "bc");
  shine.addColorStop(0.52, tint + "42");
  shine.addColorStop(1, tint + "00");
  c.fillStyle = shine;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
