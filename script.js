//=============================================
// RH SMART
// Desenvolvido por Queila dos Santos
//=============================================

// URL do Google Apps Script
const URL = "https://script.google.com/macros/s/AKfycbyWh6LTS2HLjIvKxFX4khk7d-yMB1WBRIpJTiZOGFCUJxsD9Bi9vjqHwn4SoEnlABOF/exec";

// Lista de colaboradores
let colaboradores = [];

// Botão
const botao = document.getElementById("btnCadastrar");
botao.addEventListener("click", cadastrar);

//=============================================
// CADASTRAR COLABORADOR
//=============================================

function cadastrar() {

    // Campos
    const nome = document.getElementById("nome");
    const cpf = document.getElementById("cpf");
    const cargo = document.getElementById("cargo");
    const departamento = document.getElementById("departamento");
    const salario = document.getElementById("salario");
    const admissao = document.getElementById("admissao");
    const status = document.getElementById("status");

    // Validação

    if (nome.value.trim() === "") {
        alert("Informe o nome.");
        nome.focus();
        return;
    }

    if (cpf.value.trim() === "") {
        alert("Informe o CPF.");
        cpf.focus();
        return;
    }

    if (cargo.value.trim() === "") {
        alert("Informe o cargo.");
        cargo.focus();
        return;
    }

    if (departamento.value === "") {
        alert("Selecione o departamento.");
        departamento.focus();
        return;
    }

    // Objeto

    const dados = {

        nome: nome.value,
        cpf: cpf.value,
        cargo: cargo.value,
        departamento: departamento.value,
        salario: salario.value,
        admissao: admissao.value,
        status: status ? status.value : "Ativo"

    };

    console.log(dados);

    // Envia para Google Sheets

    fetch(URL, {

        method: "POST",
        body: JSON.stringify(dados)

    })

    .then(resposta => resposta.text())

    .then(resultado => {

        console.log(resultado);

        colaboradores.push(dados);

        atualizarTabela();

        atualizarDashboard();

        mostrarMensagem("✅ Colaborador cadastrado com sucesso!");

        limparFormulario();

    })

    .catch(erro => {

        console.error(erro);

        alert("Erro ao cadastrar colaborador.");

    });

}

//=============================================
// LIMPAR FORMULÁRIO
//=============================================

function limparFormulario(){

    document.getElementById("nome").value = "";
    document.getElementById("cpf").value = "";
    document.getElementById("cargo").value = "";
    document.getElementById("departamento").value = "";
    document.getElementById("salario").value = "";
    document.getElementById("admissao").value = "";

    const status = document.getElementById("status");

    if(status){
        status.value = "Ativo";
    }

    document.getElementById("nome").focus();

}

//=============================================
// TABELA
//=============================================

function atualizarTabela(){

    const tabela = document.getElementById("tabelaColaboradores");

    tabela.innerHTML = "";

    colaboradores.forEach((colaborador, indice)=>{

        tabela.innerHTML += `

        <tr>

            <td>${colaborador.nome}</td>

            <td>${colaborador.cargo}</td>

            <td>${colaborador.departamento}</td>

            <td>${Number(colaborador.salario).toLocaleString('pt-BR',{
                style:'currency',
                currency:'BRL'
            })}</td>

            <td>${colaborador.status}</td>

            <td>

                <button onclick="editar(${indice})">✏️</button>

                <button onclick="excluir(${indice})">🗑️</button>

            </td>

        </tr>

        `;

    });

}

//=============================================
// DASHBOARD
//=============================================

function atualizarDashboard(){

    document.getElementById("totalColaboradores").textContent =
        colaboradores.length;

    const departamentos = [
        ...new Set(colaboradores.map(c => c.departamento))
    ];

    document.getElementById("totalDepartamentos").textContent =
        departamentos.length;

    let soma = 0;

    colaboradores.forEach(c=>{

        soma += Number(c.salario);

    });

    let media = 0;

    if(colaboradores.length > 0){

        media = soma / colaboradores.length;

    }

    document.getElementById("mediaSalarial").textContent =
        media.toLocaleString("pt-BR",{
            style:"currency",
            currency:"BRL"
        });

}

//=============================================
// DATA E HORA
//=============================================

function atualizarDataHora(){

    const agora = new Date();

    const opcoes = {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };

    document.getElementById("dataHora").textContent =
        agora.toLocaleString("pt-BR", opcoes);

}

setInterval(atualizarDataHora,1000);

atualizarDataHora();

//=============================================
// MENSAGEM
//=============================================

function mostrarMensagem(texto){

    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = texto;

    mensagem.style.display = "block";

    setTimeout(()=>{

        mensagem.style.display = "none";

    },3000);

}

//=============================================
// EDITAR
//=============================================

function editar(indice){

    alert("Função editar será implementada na próxima versão.");

}

//=============================================
// EXCLUIR
//=============================================

function excluir(indice){

    if(confirm("Deseja realmente excluir este colaborador?")){

        colaboradores.splice(indice,1);

        atualizarTabela();

        atualizarDashboard();

        mostrarMensagem("🗑️ Colaborador removido.");

    }

}