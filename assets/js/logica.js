/*
==========================================================
 NeoGym — Aula 09: Analisador de turmas (dados -> classificar -> resumir)
==========================================================

 TEMA:          turmas de uma academia (musculação, spinning, yoga etc.)
 ENTRADA:       busca acessível por nome da turma no modal
 PROCESSAMENTO: calcular a ocupação de cada turma, classificar em faixas
                (Lotada / Últimas vagas / Disponível), indicar a sala por
                modalidade e resumir o conjunto
 SAÍDA:         tabela e resumo no modal, além de console.table para a atividade

 PSEUDOCÓDIGO:
   1. Declarar o array de turmas
    2. Ler os dados de cada turma e calcular ocupação
   3. Para cada turma:
        calcular ocupação = inscritos / vagas * 100
        classificar em faixa (if / else if / else)
        descobrir a sala pela modalidade (switch)
        atualizar contador de lotadas, acumulador de vagas livres
        e a maior turma (máximo)
   4. Mostrar o relatório com console.table e o resumo
  5. Consultar turmas pelo campo de busca e exibir vagas sem alert

 TESTE DE MESA (3 primeiras voltas do for...of principal)
 ---------------------------------------------------------------------
 volta | turma             | ocupação | faixa          | lotadas | vagasLivres | maiorTurma
 ------|-------------------|----------|----------------|---------|-------------|--------------------
   1   | Musculação Manhã  |   95     | Últimas vagas  |    0    |  0 + 2  = 2 | Musculação Manhã (38)
   2   | Spinning Noite    |  100     | Lotada         |    1    |  2 + 0  = 2 | Musculação Manhã (38)
   3   | Funcional Tarde   |   48     | Disponível     |    1    |  2 + 13 = 15| Musculação Manhã (38)
 ---------------------------------------------------------------------
 (conferir com as 3 primeiras linhas que o console.log mostra)
*/

const turmas = [
  { nome: "Musculação Manhã",  modalidade: "musculacao",  vagas: 40, inscritos: 38 },
  { nome: "Spinning Noite",    modalidade: "spinning",    vagas: 20, inscritos: 20 },
  { nome: "Funcional Tarde",   modalidade: "funcional",   vagas: 25, inscritos: 12 },
  { nome: "Yoga Manhã",        modalidade: "yoga",        vagas: 15, inscritos: 14 },
  { nome: "Crossfit Noite",    modalidade: "crossfit",    vagas: 30, inscritos: 9 },
  { nome: "Alongamento Tarde", modalidade: "alongamento", vagas: 10, inscritos: 5 }
];

// ---------- 3. CLASSIFICAÇÃO (if / else if / else) ----------
// A ordem importa: do maior limite para o menor.
function classificarOcupacao(ocupacao) {
  let situacao;

  if (ocupacao >= 100) {
    situacao = "Lotada";
  } else if (ocupacao >= 80) {
    situacao = "Últimas vagas";
  } else {
    situacao = "Disponível";
  }

  return situacao;
}

// ---------- 4. SWITCH sobre a modalidade (texto) ----------
function salaDaModalidade(modalidade) {
  let sala;

  switch (modalidade) {
    case "musculacao":
      sala = "Salão de musculação";
      break;
    case "spinning":
      sala = "Sala de bikes";
      break;
    case "funcional":
    case "crossfit":
      sala = "Área funcional";
      break;
    case "yoga":
      sala = "Sala de práticas leves";
      break;
    default:
      sala = "Sala multiuso";
  }

  return sala;
}

// Remove acentos e maiúsculas para a busca não falhar por detalhe de digitação
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const modalRelatorio = document.querySelector("#modal-relatorio");
const botaoAbrirRelatorio = document.querySelector("#gerar-relatorio");
const botaoFecharRelatorio = document.querySelector("#fechar-relatorio");
const buscaTurma = document.querySelector("#busca-turma");
const linhasRelatorio = document.querySelector("#linhas-relatorio");
const resumoRelatorio = document.querySelector("#resumo-relatorio");
const resultadoBusca = document.querySelector("#resultado-busca");

function atualizarRelatorio() {
  if (
    !(linhasRelatorio instanceof HTMLTableSectionElement) ||
    !(resumoRelatorio instanceof HTMLParagraphElement)
  ) return;

  // ---------- 5. PROCESSAMENTO PRINCIPAL ----------
  let lotadas = 0;
  let vagasLivres = 0;
  let maiorTurma = turmas[0];
  const relatorio = [];

  for (const turma of turmas) {
    const ocupacao = Math.round((turma.inscritos / turma.vagas) * 100);
    const situacao = classificarOcupacao(ocupacao);
    const sala = salaDaModalidade(turma.modalidade);

    if (situacao === "Lotada") lotadas++;
    vagasLivres += turma.vagas - turma.inscritos;

    if (turma.inscritos > maiorTurma.inscritos) {
      maiorTurma = turma;
    }

    relatorio.push({ turma, ocupacao, situacao, sala });
  }

  linhasRelatorio.replaceChildren();

  for (const item of relatorio) {
    const linha = document.createElement("tr");
    const valores = [
      item.turma.nome,
      `${item.turma.inscritos}/${item.turma.vagas}`,
      item.situacao,
      item.sala
    ];

    for (const valor of valores) {
      const celula = document.createElement("td");
      celula.textContent = valor;
      linha.append(celula);
    }

    linhasRelatorio.append(linha);
  }

  if (relatorio.length === 0) {
    const linha = document.createElement("tr");
    const celula = document.createElement("td");
    celula.colSpan = 4;
    celula.textContent = "Nenhuma turma disponível no momento.";
    linha.append(celula);
    linhasRelatorio.append(linha);
  }

  resumoRelatorio.textContent =
    `${lotadas} turma(s) lotada(s) · ${vagasLivres} vaga(s) livre(s) no total · ` +
    `Maior turma: ${maiorTurma.nome} (${maiorTurma.inscritos} inscritos).`;

  // Mantém a saída didática no console, além do relatório visual no modal.
  console.log("Relatório completo de turmas:");
  console.table(relatorio.map(({ turma, situacao, sala }) => ({
    turma: turma.nome,
    inscritosVagas: `${turma.inscritos}/${turma.vagas}`,
    situacao,
    sala
  })));
  console.log(resumoRelatorio.textContent);
}

function consultarTurma() {
  if (
    !(buscaTurma instanceof HTMLInputElement) ||
    !(resultadoBusca instanceof HTMLParagraphElement)
  ) return;

  const termo = normalizar(buscaTurma.value.trim());
  if (!termo) {
    resultadoBusca.textContent = "Digite o nome de uma turma para consultar as vagas.";
    return;
  }

  const encontrada = turmas.find((turma) => normalizar(turma.nome).includes(termo));

  if (!encontrada) {
    resultadoBusca.textContent = `Nenhuma turma encontrada para “${buscaTurma.value.trim()}”.`;
    return;
  }

  const livres = encontrada.vagas - encontrada.inscritos;
  resultadoBusca.textContent =
    `${encontrada.nome}: ${livres} vaga(s) livre(s) de ${encontrada.vagas}.`;
}

botaoAbrirRelatorio?.addEventListener("click", () => {
  if (!(modalRelatorio instanceof HTMLDialogElement)) return;

  atualizarRelatorio();
  modalRelatorio.showModal();
  buscaTurma?.focus();
});

botaoFecharRelatorio?.addEventListener("click", () => {
  if (modalRelatorio instanceof HTMLDialogElement) modalRelatorio.close();
});

modalRelatorio?.addEventListener("click", (event) => {
  if (event.target === modalRelatorio) modalRelatorio.close();
});

modalRelatorio?.addEventListener("cancel", () => {
  if (modalRelatorio instanceof HTMLDialogElement) modalRelatorio.close();
});

modalRelatorio?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalRelatorio instanceof HTMLDialogElement) {
    modalRelatorio.close();
  }
});

buscaTurma?.addEventListener("input", consultarTurma);
