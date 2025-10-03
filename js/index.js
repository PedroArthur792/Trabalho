import { db } from './firebaseConfig.js';
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

function getInput(){
    return {
        NomedoPaciente: document.getElementById("NomedoPaciente"),
        Especialidade: document.getElementById("Especialidade"),
         dataConsulta: document.getElementById("dataConsulta")
    }
}
function getValores({NomedoPaciente,Especialidade,dataConsulta}){
    return {
        NomedoPaciente: NomedoPaciente.value.trim(),
        Especialidade: Especialidade.value.trim(),
        dataConsulta : dataConsulta.value.trim()
    }
}

document.getElementById("btnEnviar").addEventListener("click", async function (){
    const Inputs = getInput()
    const dados = getValores(Inputs)

    console.log("Dados", dados)

    try{
        const ref = await addDoc(collection(db, "Consulta"), dados)
        console.log("ID do documento", ref.id)
        alert("Consulta marcada!")
    } catch (e){
        console.log("Erro:", e)
    }
})