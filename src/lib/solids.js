import { prism, pyramid, rect, regularPolygon } from "./geometry";

export const fmt = (x, d = 2) => Number.isFinite(x) ? x.toLocaleString("hu-HU", { maximumFractionDigits: d }) : "—";

/* ============ solid definitions ============ */
export const SOLIDS = {
  kocka: { name: "Kocka", params: [["a", "él", 5, 1, 10]], faces: p => prism(rect(p.a, p.a), p.a),
    q: p => [["Térfogat", "V = a³", `V = ${fmt(p.a)}³`, p.a ** 3, "cm³"], ["Felszín", "A = 6·a²", `A = 6·${fmt(p.a)}²`, 6 * p.a ** 2, "cm²"], ["Testátló", "d = a·√3", `d = ${fmt(p.a)}·√3`, p.a * Math.sqrt(3), "cm"]],
    help: p => [["d", [-p.a / 2, 0, p.a / 2], [p.a / 2, p.a, -p.a / 2]], ["f", [-p.a / 2, 0, p.a / 2], [p.a / 2, 0, -p.a / 2]]] },
  teglatest: { name: "Téglatest", params: [["a", "hosszúság", 7, 1, 10], ["b", "szélesség", 4, 1, 10], ["c", "magasság", 3, 1, 10]], faces: p => prism(rect(p.a, p.b), p.c),
    q: p => [["Térfogat", "V = a·b·c", `V = ${fmt(p.a)}·${fmt(p.b)}·${fmt(p.c)}`, p.a * p.b * p.c, "cm³"], ["Felszín", "A = 2(ab + bc + ac)", `A = 2(${fmt(p.a * p.b)} + ${fmt(p.b * p.c)} + ${fmt(p.a * p.c)})`, 2 * (p.a * p.b + p.b * p.c + p.a * p.c), "cm²"], ["Testátló", "d = √(a² + b² + c²)", `d = √(${fmt(p.a)}² + ${fmt(p.b)}² + ${fmt(p.c)}²)`, Math.hypot(p.a, p.b, p.c), "cm"]],
    help: p => [["d", [-p.a / 2, 0, p.b / 2], [p.a / 2, p.c, -p.b / 2]]] },
  hasab: { name: "Szabályos hatszög alapú hasáb", params: [["a", "alapél", 3, 1, 6], ["m", "magasság", 7, 1, 12]], faces: p => prism(regularPolygon(6, p.a), p.m),
    q: p => { const T = 6 * p.a ** 2 / (4 * Math.tan(Math.PI / 6)); return [["Alapterület", "T = 3√3·a²/2", `T = 3√3·${fmt(p.a)}²/2`, T, "cm²"], ["Térfogat", "V = T·m", `V = ${fmt(T)}·${fmt(p.m)}`, T * p.m, "cm³"], ["Felszín", "A = 2T + 6·a·m", `A = 2·${fmt(T)} + 6·${fmt(p.a)}·${fmt(p.m)}`, 2 * T + 6 * p.a * p.m, "cm²"]]; },
    help: p => [["m", [0, 0, 0], [0, p.m, 0]]] },
  gula: { name: "Négyzet alapú gúla", params: [["a", "alapél", 6, 1, 10], ["m", "magasság", 8, 1, 12]], faces: p => pyramid(rect(p.a, p.a), p.m),
    q: p => { const mo = Math.hypot(p.m, p.a / 2); return [["Térfogat", "V = a²·m / 3", `V = ${fmt(p.a)}²·${fmt(p.m)} / 3`, p.a ** 2 * p.m / 3, "cm³"], ["Oldallap magassága", "mₒ = √(m² + (a/2)²)", `mₒ = √(${fmt(p.m)}² + ${fmt(p.a / 2)}²)`, mo, "cm"], ["Felszín", "A = a² + 2·a·mₒ", `A = ${fmt(p.a)}² + 2·${fmt(p.a)}·${fmt(mo)}`, p.a ** 2 + 2 * p.a * mo, "cm²"]]; },
    help: p => [["m", [0, 0, 0], [0, p.m, 0]], ["mₒ", [0, 0, p.a / 2], [0, p.m, 0]]] },
  henger: { name: "Henger", round: true, params: [["r", "sugár", 3, 0.5, 6], ["m", "magasság", 8, 1, 12]],
    q: p => [["Térfogat", "V = r²·π·m", `V = ${fmt(p.r)}²·π·${fmt(p.m)}`, p.r ** 2 * Math.PI * p.m, "cm³"], ["Palást", "P = 2rπ·m", `P = 2·${fmt(p.r)}·π·${fmt(p.m)}`, 2 * p.r * Math.PI * p.m, "cm²"], ["Felszín", "A = 2rπ(r + m)", `A = 2·${fmt(p.r)}·π·(${fmt(p.r)} + ${fmt(p.m)})`, 2 * p.r * Math.PI * (p.r + p.m), "cm²"]],
    help: p => [["m", [0, 0, 0], [0, p.m, 0]], ["r", [0, 0, 0], [p.r, 0, 0]]] },
  kup: { name: "Kúp", round: true, params: [["r", "sugár", 4, 0.5, 6], ["m", "magasság", 7, 1, 12]],
    q: p => { const a = Math.hypot(p.r, p.m); return [["Alkotó", "a = √(r² + m²)", `a = √(${fmt(p.r)}² + ${fmt(p.m)}²)`, a, "cm"], ["Térfogat", "V = r²·π·m / 3", `V = ${fmt(p.r)}²·π·${fmt(p.m)} / 3`, p.r ** 2 * Math.PI * p.m / 3, "cm³"], ["Felszín", "A = rπ(r + a)", `A = ${fmt(p.r)}·π·(${fmt(p.r)} + ${fmt(a)})`, p.r * Math.PI * (p.r + a), "cm²"]]; },
    help: p => [["m", [0, 0, 0], [0, p.m, 0]], ["a", [p.r, 0, 0], [0, p.m, 0]]] },
  gomb: { name: "Gömb", round: true, params: [["r", "sugár", 5, 0.5, 8]],
    q: p => [["Térfogat", "V = 4r³π / 3", `V = 4·${fmt(p.r)}³·π / 3`, 4 * p.r ** 3 * Math.PI / 3, "cm³"], ["Felszín", "A = 4r²π", `A = 4·${fmt(p.r)}²·π`, 4 * p.r ** 2 * Math.PI, "cm²"]],
    help: p => [["r", [0, p.r, 0], [p.r, p.r, 0]]] },
};
