const AREAS_DATA = [
    { label: "AES-CEMO", count: 22, cor: "#4d9fff" },
    { label: "AES-AAE", count: 18, cor: "#fb923c" },
    { label: "VIEP", count: 10, cor: "#fbbf24" },
    { label: "AES-SM", count: 10, cor: "#a855f7" },
    { label: "VIAM", count: 10, cor: "#f472b6" },
    { label: "AES-ODONTO", count: 7, cor: "#2dd4bf" },
    { label: "AES-FARMÁCIA", count: 6, cor: "#34d399" },
];
const OBJ_AREAS = [
    { label: "AES-AAE", count: 10, cor: "#fb923c" },
    { label: "AES-SM", count: 13, cor: "#a855f7" },
    { label: "VIEP", count: 10, cor: "#fbbf24" },
    { label: "VIAM", count: 8, cor: "#f472b6" },
    { label: "AES-CEMO", count: 8, cor: "#4d9fff" },
    { label: "APS", count: 13, cor: "#34d399" },
    { label: "REG/AUDITORIA", count: 4, cor: "#fb923c" },
    { label: "REG/TRANSPORTE", count: 3, cor: "#f472b6" },
    { label: "AES-ODONTO", count: 3, cor: "#2dd4bf" },
    { label: "VISA", count: 4, cor: "#00d4ff" },
    { label: "AES-FARMÁCIA", count: 2, cor: "#34d399" },
];
new Chart(document.getElementById("cDonut").getContext("2d"), {
    type: "doughnut",
    data: { labels: AREAS_DATA.map(a => a.label), datasets: [{ data: AREAS_DATA.map(a => a.count), backgroundColor: AREAS_DATA.map(a => a.cor), borderWidth: 0, hoverOffset: 4 }] },
    options: { responsive: true, maintainAspectRatio: true, cutout: "72%", plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => " " + ctx.label + ": " + ctx.raw } } } }
});
const leg = document.getElementById("donutLeg");
AREAS_DATA.forEach(a => { leg.innerHTML += `<div class="dl-item"><div class="dl-dot" style="background:${a.cor}"></div><span>${a.label.replace("AES-", "")}</span><span class="dl-val">${a.count}</span></div>`; });
new Chart(document.getElementById("cBarArea").getContext("2d"), {
    type: "bar",
    data: { labels: OBJ_AREAS.map(a => a.label), datasets: [{ label: "Objetivos", data: OBJ_AREAS.map(a => a.count), backgroundColor: OBJ_AREAS.map(a => a.cor + "cc"), borderRadius: 4 }] },
    options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => " " + c.raw + " objetivos" } } }, scales: { x: { ticks: { color: "#7a8fb5", font: { size: 9 } }, grid: { color: "rgba(255,255,255,.05)" } }, y: { ticks: { color: "#e8f0fe", font: { size: 9 } }, grid: { display: false } } } }
});
const BLOCOS = { "Espc/Cuidado": 10, "Infra/Farm": 3, "Odontologia": 1, "Saúde Mental": 5, "Vigilância": 8, "Transp/Reg": 2, "Gestão/Outros": 3 };
const blColors = ["#4d9fff", "#34d399", "#2dd4bf", "#a855f7", "#fbbf24", "#f472b6", "#fb923c"];
new Chart(document.getElementById("cBlocos").getContext("2d"), {
    type: "bar",
    data: { labels: Object.keys(BLOCOS), datasets: [{ label: "Diretrizes", data: Object.values(BLOCOS), backgroundColor: blColors.map(c => c + "cc"), borderRadius: 4 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => " " + c.raw + " diretrizes" } } }, scales: { x: { ticks: { color: "#7a8fb5", font: { size: 9 }, maxRotation: 30 }, grid: { color: "rgba(255,255,255,.05)" } }, y: { ticks: { color: "#7a8fb5", font: { size: 9 } }, grid: { color: "rgba(255,255,255,.05)" } } } }
});
new Chart(document.getElementById("cDirGeral").getContext("2d"), {
    type: "bar",
    data: { labels: ["D1-D5", "D6-D8", "D9-D13", "D14-D17", "D18-D25", "D26-D30"], datasets: [{ label: "Diretrizes no eixo", data: [10, 4, 7, 5, 11, 7], backgroundColor: ["#4d9fffcc", "#34d399cc", "#a855f7cc", "#fb923ccc", "#fbbf24cc", "#f472b6cc"], borderRadius: 4 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => " " + c.raw + " diretrizes" } } }, scales: { x: { ticks: { color: "#7a8fb5", font: { size: 9 } }, grid: { color: "rgba(255,255,255,.05)" } }, y: { ticks: { color: "#7a8fb5", font: { size: 9 } }, grid: { color: "rgba(255,255,255,.05)" } } } }
});