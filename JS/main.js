import * as api from './api.js'
import * as ui from './ui.js'
import * as val from './validation.js'

let plantsList =[]

async function init() {
    const plants = await api.Plants()
    plantsList =[...plants]
    ui.afficherPlants(plants)
}

ui.btnAdd.addEventListener('click',ui.openModal)
ui.btnClose.addEventListener('click',ui.closeModal)
ui.btnCancel.addEventListener('click',ui.closeModal)

ui.formplant.addEventListener('submit',function(e){
    e.preventDefault()
    const nouvPlante = ui.AjoutPlant(plantsList)
     plantsList.push(nouvPlante)
     ui.afficherPlants(plantsList)
     ui.closeModal()
})


init()

