// script.js - Edição Corrigida e Ultra-Compatível

// Banco de Dados Expandido de Campeonatos
const bancoCampeonatos = {
    copa: {
        grupoA: [
            { name: "Brasil", flag: "🇧🇷", p:0, v:0, e:0, d:0, sg:0 },
            { name: "França", flag: "🇫🇷", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Japão", flag: "🇯🇵", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Senegal", flag: "🇸🇳", p:0, v:0, e:0, d:0, sg:0 }
        ],
        grupoB: [
            { name: "Argentina", flag: "🇦🇷", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Alemanha", flag: "🇩🇪", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Marrocos", flag: "🇲🇦", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Portugal", flag: "🇵🇹", p:0, v:0, e:0, d:0, sg:0 }
        ]
    },
    champions: {
        grupoA: [
            { name: "Real Madrid", flag: "🇪🇸", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Man. City", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Inter de Milão", flag: "🇮🇹", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Benfica", flag: "🇵🇹", p:0, v:0, e:0, d:0, sg:0 }
        ],
        grupoB: [
            { name: "Bayern Munique", flag: "🇩🇪", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Barcelona", flag: "🇪🇸", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Arsenal", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", p:0, v:0, e:0, d:0, sg:0 },
            { name: "PSG", flag: "🇫🇷", p:0, v:0, e:0, d:0, sg:0 }
        ]
    },
    brasileirao: {
        grupoA: [
            { name: "Palmeiras", flag: "🐷", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Flamengo", flag: "🔴", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Cruzeiro", flag: "🦊", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Bahia", flag: "🔵", p:0, v:0, e:0, d:0, sg:0 }
        ],
        grupoB: [
            { name: "Botafogo", flag: "⭐", p:0, v:0, e:0, d:0, sg:0 },
            { name: "São Paulo", flag: "🇾🇪", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Atlético-MG", flag: "🐔", p:0, v:0, e:0, d:0, sg:0 },
            { name: "Internacional", flag: "🇦🇹", p:0, v:0, e:0, d:0, sg:0 }
        ]
    }
};

let campeonatoAtual = {};
let vencedoresMataMata = { sf1: null, sf2: null };

// Função para criar atraso/delay de forma assíncrona
const esperar = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Atualizar e renderizar as tabelas visuais na tela
function renderizarTabelas() {
    const grupos = ['grupoA', 'grupoB'];
    for (let i = 0; i < grupos.length; i++) {
        const gKey = grupos[i];
        
        // Ordena por Pontos, depois por Saldo de Gols
        campeonatoAtual[gKey].sort((a, b) => b.p - a.p || b.sg - a.sg);
        
        const tbody = document.getElementById("corpo-" + gKey);
        if (tbody) {
            tbody.innerHTML = "";
            campeonatoAtual[gKey].forEach((time, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${index + 1}º</td>
                    <td>${time.flag} ${time.name}</td>
                    <td><strong>${time.p}</strong></td>
                    <td>${time.v}</td>
                    <td>${time.e}</td>
                    <td>${time.d}</td>
                    <td>${time.sg}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    }
}

// Inicializa ou limpa o Torneio
function inicializarTorneio() {
    const selectElem = document.getElementById("tournament-select");
    if (!selectElem) return;
    
    const selecao = selectElem.value;
    campeonatoAtual = JSON.parse(JSON.stringify(bancoCampeonatos[selecao]));
    vencedoresMataMata = { sf1: null, sf2: null };
    
    renderizarTabelas();

    // Resetar estado visual das seções
    const faseMataMata = document.getElementById("fase-mata-mata");
    if (faseMataMata) faseMataMata.classList.add("disabled-section");
    
    const avisoFase = document.querySelector(".aviso-fase");
    if (avisoFase) avisoFase.classList.remove("hidden");
    
    const btnSimGrupos = document.getElementById("btn-sim-grupos");
    if (btnSimGrupos) btnSimGrupos.disabled = false;
    
    // Limpar textos do mata-mata
    const idsReset = ["sf1-t1-name", "sf1-t2-name", "sf2-t1-name", "sf2-t2-name", "f-t1-name", "f-t2-name"];
    idsReset.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) {
            elem.textContent = id.includes('f-') ? "Aguardando..." : "Classificando...";
        }
    });
    
    document.querySelectorAll(".score-display").forEach(s => s.textContent = "-");
    document.querySelectorAll(".btn-action").forEach(b => b.disabled = true);
    
    const champBox = document.getElementById("champion-box");
    if (champBox) champBox.classList.add("hidden");
}

// Lógica de simulação de confrontos da fase de grupos
function jogarPartida(time1, time2) {
    const g1 = Math.floor(Math.random() * 5);
    const g2 = Math.floor(Math.random() * 5);

    time1.sg += (g1 - g2);
    time2.sg += (g2 - g1);

    if (g1 > g2) {
        time1.p += 3; time1.v += 1; time2.d += 1;
    } else if (g2 > g1) {
        time2.p += 3; time2.v += 1; time1.d += 1;
    } else {
        time1.p += 1; time2.p += 1; time1.e += 1; time2.e += 1;
    }
}

// Simular Fase de Grupos com efeito de Delay
async function simularFaseDeGrupos() {
    const btnSimGrupos = document.getElementById("btn-sim-grupos");
    if (btnSimGrupos) btnSimGrupos.disabled = true;
    
    const statusBox = document.getElementById("simulation-status");
    const statusText = document.getElementById("status-text");
    
    if (statusBox) statusBox.classList.remove("hidden");

    for (let rodada = 1; rodada <= 3; rodada++) {
        if (statusText) statusText.textContent = "Rodada " + rodada + "/3 em andamento...";
        await esperar(1200); 

        ['grupoA', 'grupoB'].forEach(gKey => {
            const t = campeonatoAtual[gKey];
            if (rodada === 1) { jogarPartida(t[0], t[1]); jogarPartida(t[2], t[3]); }
            if (rodada === 2) { jogarPartida(t[0], t[2]); jogarPartida(t[1], t[3]); }
            if (rodada === 3) { jogarPartida(t[0], t[3]); jogarPartida(t[1], t[2]); }
        });

        renderizarTabelas();
    }

    if (statusText) statusText.textContent = "Consolidando classificações...";
    await esperar(800);
    if (statusBox) statusBox.classList.add("hidden");

    // Identificar os classificados de forma segura
    const time1A = campeonatoAtual.grupoA[0];
    const time2A = campeonatoAtual.grupoA[1];
    const time1B = campeonatoAtual.grupoB[0];
    const time2B = campeonatoAtual.grupoB[1];

    // Preenche chaves visuais da Semifinal 1
    document.getElementById("sf1-t1-flag").textContent = time1A.flag;
    document.getElementById("sf1-t1-name").textContent = time1A.name;
    document.getElementById("sf1-t2-flag").textContent = time2B.flag;
    document.getElementById("sf1-t2-name").textContent = time2B.name;

    // Preenche chaves visuais da Semifinal 2
    document.getElementById("sf2-t1-flag").textContent = time1B.flag;
    document.getElementById("sf2-t1-name").textContent = time1B.name;
    document.getElementById("sf2-t2-flag").textContent = time2A.flag;
    document.getElementById("sf2-t2-name").textContent = time2A.name;

    // Libera a próxima seção
    document.getElementById("fase-mata-mata").classList.remove("disabled-section");
    document.querySelector(".aviso-fase").classList.add("hidden");
    document.getElementById("btn-sf1").disabled = false;
    document.getElementById("btn-sf2").disabled = false;
}

// Simular Partidas Eliminatórias
async function simularMataMata(faseKey) {
    const statusBox = document.getElementById("simulation-status");
    const statusText = document.getElementById("status-text");
    
    if (statusBox) statusBox.classList.remove("hidden");
    if (statusText) statusText.textContent = "Calculando penalidades e prorrogação...";
    
    await esperar(1500); 

    let g1 = Math.floor(Math.random() * 5);
    let g2 = Math.floor(Math.random() * 5);

    // Desempate obrigatório no mata-mata
    if (g1 === g2) {
        Math.random() > 0.5 ? g1++ : g2++;
    }

    if (faseKey === 'sf1') {
        document.getElementById("sf1-t1-score").textContent = g1;
        document.getElementById("sf1-t2-score").textContent = g2;
        
        vencedoresMataMata.sf1 = g1 > g2 ? { 
            name: document.getElementById("sf1-t1-name").textContent, 
            flag: document.getElementById("sf1-t1-flag").textContent 
        } : { 
            name: document.getElementById("sf1-t2-name").textContent, 
            flag: document.getElementById("sf1-t2-flag").textContent 
        };

        document.getElementById("f-t1-flag").textContent = vencedoresMataMata.sf1.flag;
        document.getElementById("f-t1-name").textContent = vencedoresMataMata.sf1.name;
        document.getElementById("btn-sf1").disabled = true;
    } 
    
    else if (faseKey === 'sf2') {
        document.getElementById("sf2-t1-score").textContent = g1;
        document.getElementById("sf2-t2-score").textContent = g2;

        vencedoresMataMata.sf2 = g1 > g2 ? { 
            name: document.getElementById("sf2-t1-name").textContent, 
            flag: document.getElementById("sf2-t1-flag").textContent 
        } : { 
            name: document.getElementById("sf2-t2-name").textContent, 
            flag: document.getElementById("sf2-t2-flag").textContent 
        };

        document.getElementById("f-t2-flag").textContent = vencedoresMataMata.sf2.flag;
        document.getElementById("f-t2-name").textContent = vencedoresMataMata.sf2.name;
        document.getElementById("btn-sf2").disabled = true;
    } 
    
    else if (faseKey === 'final') {
        document.getElementById("f-t1-score").textContent = g1;
        document.getElementById("f-t2-score").textContent = g2;

        const campeao = g1 > g2 ? vencedoresMataMata.sf1 : vencedoresMataMata.sf2;
        
        document.getElementById("champion-display").innerHTML = `${campeao.flag} ${campeao.name} 🎉`;
        document.getElementById("champion-box").classList.remove("hidden");
        document.getElementById("btn-final").disabled = true;
    }

    if (statusBox) statusBox.classList.add("hidden");

    // Ativa botão da final apenas se ambas as SF terminarem
    if (vencedoresMataMata.sf1 && vencedoresMataMata.sf2 && faseKey !== 'final') {
        document.getElementById("btn-final").disabled = false;
    }
}

// Configuração segura dos Event Listeners após o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", () => {
    const tournamentSelect = document.getElementById("tournament-select");
    const btnReset = document.getElementById("btn-reset");
    const btnSimGrupos = document.getElementById("btn-sim-grupos");

    if (tournamentSelect) tournamentSelect.addEventListener("change", inicializarTorneio);
    if (btnReset) btnReset.addEventListener("click", inicializarTorneio);
    if (btnSimGrupos) btnSimGrupos.addEventListener("click", simularFaseDeGrupos);

    // Arranca o simulador pela primeira vez
    inicializarTorneio();
});