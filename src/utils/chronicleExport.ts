export interface WeeklyChronicleData {
  displayName: string;
  titleLabel: string;
  level: number;
  weekLabel: string;
  weeklyXp: number;
  activeDays: number;
  habitsCompleted: number;
  skillMinutes: number;
  streak: number;
  aetheriaStanding: number;
  aetheriaMarks: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Generates an obsidian/crimson/gold 1080x1350 PNG Weekly Chronicle card
 * completely offline using HTML5 Canvas — zero network dependencies.
 */
export function exportWeeklyChroniclePng(card: WeeklyChronicleData): void {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Obsidian radial background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0E1224');
  bg.addColorStop(0.55, '#12101F');
  bg.addColorStop(1, '#26101B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Top crimson glow
  const glow = ctx.createRadialGradient(width * 0.5, 180, 40, width * 0.5, 180, 520);
  glow.addColorStop(0, 'rgba(229, 62, 77, 0.30)');
  glow.addColorStop(1, 'rgba(229, 62, 77, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, 680);

  // Border frame
  ctx.strokeStyle = 'rgba(252, 211, 77, 0.32)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 48, 48, width - 96, height - 96, 36);
  ctx.stroke();

  // Brand header
  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 26px system-ui, -apple-system, sans-serif';
  ctx.fillText('OYL  ·  WEEKLY CHRONICLE', 100, 145);

  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '500 24px ui-monospace, Menlo, monospace';
  ctx.fillText(card.weekLabel, 100, 188);

  // Identity block
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 68px system-ui, -apple-system, sans-serif';
  ctx.fillText(card.displayName.slice(0, 20), 100, 305);

  ctx.fillStyle = '#FF7B80';
  ctx.font = '600 30px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Level ${card.level}  ·  ${card.titleLabel}`, 100, 355);

  // Hero XP metric
  drawRoundedRect(ctx, 100, 420, width - 200, 210, 28);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('XP EARNED THIS WEEK', 148, 486);

  ctx.fillStyle = '#FCD34D';
  ctx.font = '800 88px ui-monospace, Menlo, monospace';
  ctx.fillText(`+${card.weeklyXp.toLocaleString()} XP`, 148, 582);

  // 2x2 Stats Grid
  const stats = [
    { label: 'ACTIVE DAYS', value: `${card.activeDays} / 7` },
    { label: 'CURRENT STREAK', value: `${card.streak} d` },
    { label: 'HABITS DONE', value: `${card.habitsCompleted}` },
    { label: 'SKILL MINUTES', value: `${card.skillMinutes}m` },
  ];
  const cardW = (width - 200 - 32) / 2;
  const cardH = 185;
  stats.forEach((stat, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 100 + col * (cardW + 32);
    const y = 668 + row * (cardH + 28);
    drawRoundedRect(ctx, x, y, cardW, cardH, 24);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(stat.label, x + 36, y + 66);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 58px ui-monospace, Menlo, monospace';
    ctx.fillText(stat.value, x + 36, y + 140);
  });

  // Aetheria Standing bar
  drawRoundedRect(ctx, 100, 1098, width - 200, 118, 24);
  ctx.fillStyle = 'rgba(229, 62, 77, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(229, 62, 77, 0.45)';
  ctx.stroke();

  ctx.fillStyle = '#FDE68A';
  ctx.font = '700 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('AETHERIA  ·  GREYWATCH MARCH', 142, 1148);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 28px ui-monospace, Menlo, monospace';
  ctx.fillText(
    `${card.aetheriaStanding} Standing   ·   ${card.aetheriaMarks} M Purse`,
    142,
    1190
  );

  // Footer
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('Plan. Progress. Level Up.  —  Own Your Life', 100, 1272);

  const link = document.createElement('a');
  link.download = `oyl-chronicle-${card.weekLabel.replace(/[^0-9-]/g, '') || 'week'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
