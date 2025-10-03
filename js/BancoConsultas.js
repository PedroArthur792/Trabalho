import { db } from "./firebaseConfig.js"
import { getDoc, getDocs, collection, doc, deleteDoc, setDoc} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";


async function buscarPacientes() {
    const dadosBanco = await getDocs(collection(db, "Consulta"))
    const Pacientes = [ ]
    for (const doc of dadosBanco.docs){
        Pacientes.push({id: doc.id, ...doc.data()})
    }
    return Pacientes;
}

const listaPacientesDiv = document.getElementById("listar-Pacientes");

async function carregarListaDeConsultas() {
    listaPacientesDiv.innerHTML = '<p> Carregando Consultas </p>'
    try{
        const Pacientes = await buscarPacientes()
        console.log(Pacientes)
        renderizarListaDeConsultas(Pacientes)
    }catch (error) {
        console.log("Erro ao carregar consultas: ", error);
        listaPacientesDiv.innerHTML = '<p> Erro ao Carregar consultas </p>'
    }
}

function renderizarListaDeConsultas(Pacientes){
    listaPacientesDiv.innerHTML = " "

    if(Pacientes.length === 0){
        listaPacientesDiv.innerHTML = '<p> Nenhum funcionario cadastrado ainda ;( </p>'
        return
    }

    for (let Paciente of Pacientes){
        const PacienteDiv = document.createElement("div");
        PacienteDiv.classList.add('Paciente-item');
        PacienteDiv.innerHTML = ` 
        <strong>  Nome: </strong> ${Paciente.NomedoPaciente} <br>
        <strong> Especialidade: </strong> ${Paciente.Especialidade} <br>
        <strong> Data: </strong> ${Paciente.dataConsulta} <br>
        <button class="btn-Excluir" data-id="${Paciente.id}"> Excluir </button>
        <button class="btn-Editar" data-id="${Paciente.id}"> Editar </button>
        `
        listaPacientesDiv.appendChild(PacienteDiv)
    } 
    addEventListener();
}

async function excluirConsulta(idConsulta) {
    try{
        const documentoDeletar = doc(db, "Consulta", idConsulta);
        await deleteDoc(documentoDeletar)
        console.log("Funcionario com ID" + idConsulta + "foi excluído.")
        return true;
    }catch (erro){
        console.log("Erro ao excluir o funcionario", erro)
        alert("Ocorreu um erro ao excluir o funcionario. Tente novamente!")
        return false;
    }
}

let edicao = null;


async function lidarClique(eventoDeClique) {
    const btnExcluir = eventoDeClique.target.closest('.btn-Excluir')
    if(btnExcluir){
        const certeza = confirm("Tem certeza que deseja fazer essa exclusão?")
        if(certeza){
            
            const idConsulta = btnExcluir.dataset.id;
            const exclusaoBemSucedida = await excluirConsulta(idConsulta)

            if(exclusaoBemSucedida) {
                carregarListaDeConsultas();
                alert("Consulta excluído com sucesso ")
            } 
        } else {
                alert("Exclusão cancelada")
        }
    }

    const btnEditar = eventoDeClique.target.closest('.btn-Editar')
    if (btnEditar){
        const idConsulta = btnEditar.dataset.id
        const Consulta = await buscarConsultaPorId(idConsulta)

        edicao = getValoresEditar()

        edicao.editarNome.value = Consulta.NomedoPaciente
        edicao.editarEspecialidade.value = Consulta.Especialidade
        edicao.editarData.value = Consulta.dataConsulta
        edicao.editarId.value = Consulta.id

        edicao.formularioEdicao.style.display = 'block'
    }
}

function getValoresEditar() {
    return {
        editarNome: document.getElementById("editarnome"),
        editarEspecialidade: document.getElementById("editarEspecialidade"),
        editarData: document.getElementById("editarData"),
        editarId: document.getElementById("editarid"),
        formularioEdicao: document.getElementById("formularioedicao")

    }
}

async function buscarConsultaPorId(id) {
    try{
        const ConsultaDoc = doc(db, "Consulta", id)
        const dadoAtual = await getDoc(ConsultaDoc)

        if (dadoAtual.exists()){
            return {id: dadoAtual.id, ...dadoAtual.data()}
        }else {
            console.log("Consulta não encontrando com o ID", id);
            return null;
        }
    } catch (erro){
        console.log("Erro ao buscar a consulta por ID ", erro)
        alert("Erro ao buscar Consulta para editar")
        return null
    }
    
}

document.getElementById("btnSalvarEdicao").addEventListener("click", async () => {
    const id = edicao.editarId.value;
    const novoDados={
        NomedoPaciente: edicao.editarNome.value.trim(),
        Especialidade: parseInt(edicao.editarEspecialidade.value),
        dataConsulta: edicao.editarData.value.trim(),
    }

    try{
        const ref = doc(db, "Consulta", id)
        await setDoc(ref, novoDados)
        alert("Consulta atualizado com sucesso!")
        edicao.formularioEdicao.style.display = 'none'
        carregarListaDeConsultas();
    } catch (error){
        console.log("Erro ao salvar edicão", error);
        alert("Erro ao atualizar Consulta.")
    }
})

document.getElementById('btnCancelarEdicao').addEventListener('click', () => {
    document.getElementById("formulario-edicao").style.display = 'none'
})

function addEventListener(){
    listaPacientesDiv.addEventListener("click", lidarClique)
}

document.addEventListener("DOMContentLoaded", carregarListaDeConsultas)