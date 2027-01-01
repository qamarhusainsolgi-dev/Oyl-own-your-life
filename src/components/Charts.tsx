import React from 'react';

export const OylBarChart: React.FC<{
  data: { label: string; value: number }[];
  height?: number;
  unit?: string;
}> = ({ data, height = 150, unit = '' }) => {
  const maxVal = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2" style={{ height }}>
        {data.map((item, idx) => {
          const pct = item.value > 0 ? Math.max(8, Math.round((item.value / maxVal) * 100)) : 0;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5 min-w-0">
              <span className="font-mono text-[11px] tabular-nums text-[#6B7280] h-4">
                {item.value > 0 ? `${item.value}${unit}` : ''}
              </span>
              <div className="w-full flex-1 flex items-end bg-[#F3F4F6] rounded-md overflow-hidden">
                <div
                  className="w-full bg-[#E5484D] rounded-t-sm transition-transform duration-200 origin-bottom"
                  style={{ height: `${pct}%` }}
                />
              </div>
              <span className="text-[11px] text-[#6B7280] truncate max-w-full">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const OylLineChart: React.FC<{
  points: { label: string; value: number }[];
  height?: number;
}> = ({ points, height = 140 }) => {
  if (points.length === 0) return null;
  const width = 360;
  const padX = 16;
  const padY = 16;
  const maxVal = Math.max(1, ...points.map((p) => p.value));
  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y =
      height - padY - (p.value / maxVal) * (height - padY * 2);
    return { x, y, ...p };
  });
  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPath = `M ${coords[0].x},${height - padY} L ${coords
    .map((c) => `${c.x},${c.y}`)
    .join(' L ')} L ${coords[coords.length - 1].x},${height - padY} Z`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="#E5E7EB"
          strokeWidth="1"
        />
        <path d={areaPath} fill="#FCEEEF" />
        <polyline
          fill="none"
          stroke="#E5484D"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polyline}
        />
        {coords.map((c, i) => (
          <circle key={i} cx={c.x} cy={c.y} r="3.5" fill="#E5484D" />
        ))}
      </svg>
      <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#6B7280] px-1 mt-1.5">
        <span>{points[0]?.label}</span>
        <span>{points[Math.floor(points.length / 2)]?.label}</span>
        <span>{points[points.length - 1]?.label}</span>
      </div>
    </div>
  );
};
