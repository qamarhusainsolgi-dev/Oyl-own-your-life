import { en as require_react, jt as require_jsx_runtime } from "./index-EdEQTjos.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var OylBarChart = ({ data, height = 150, unit = "" }) => {
	const maxVal = Math.max(1, ...data.map((d) => d.value));
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "w-full",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "flex items-end justify-between gap-2",
			style: { height },
			children: data.map((item, idx) => {
				const pct = item.value > 0 ? Math.max(8, Math.round(item.value / maxVal * 100)) : 0;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 flex flex-col items-center justify-end h-full gap-1.5 min-w-0",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-mono text-[11px] tabular-nums text-[#6B7280] h-4",
							children: item.value > 0 ? `${item.value}${unit}` : ""
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-full flex-1 flex items-end bg-[#F3F4F6] rounded-md overflow-hidden",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-full bg-[#E5484D] rounded-t-sm transition-transform duration-200 origin-bottom",
								style: { height: `${pct}%` }
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[11px] text-[#6B7280] truncate max-w-full",
							children: item.label
						})
					]
				}, idx);
			})
		})
	});
};
var OylLineChart = ({ points, height = 140 }) => {
	if (points.length === 0) return null;
	const width = 360;
	const padX = 16;
	const padY = 16;
	const maxVal = Math.max(1, ...points.map((p) => p.value));
	const coords = points.map((p, idx) => {
		return {
			x: points.length === 1 ? width / 2 : padX + idx / (points.length - 1) * 328,
			y: height - padY - p.value / maxVal * (height - 32),
			...p
		};
	});
	const polyline = coords.map((c) => `${c.x},${c.y}`).join(" ");
	const areaPath = `M ${coords[0].x},${height - padY} L ${coords.map((c) => `${c.x},${c.y}`).join(" L ")} L ${coords[coords.length - 1].x},${height - padY} Z`;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "w-full",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: `0 0 ${width} ${height}`,
			className: "w-full h-auto overflow-visible",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: padX,
					y1: height - padY,
					x2: 344,
					y2: height - padY,
					stroke: "#E5E7EB",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: areaPath,
					fill: "#FCEEEF"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polyline", {
					fill: "none",
					stroke: "#E5484D",
					strokeWidth: "2",
					strokeLinejoin: "round",
					strokeLinecap: "round",
					points: polyline
				}),
				coords.map((c, i) => /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: c.x,
					cy: c.y,
					r: "3.5",
					fill: "#E5484D"
				}, i))
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex justify-between font-mono text-[11px] tabular-nums text-[#6B7280] px-1 mt-1.5",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: points[0]?.label }),
				/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: points[Math.floor(points.length / 2)]?.label }),
				/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: points[points.length - 1]?.label })
			]
		})]
	});
};
export { OylLineChart as n, OylBarChart as t };
