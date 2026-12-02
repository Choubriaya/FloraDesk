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
    if(!val.validation()){
        return
    }
    const nouvPlante = ui.AjoutPlant(plantsList)
     plantsList.push(nouvPlante)
     ui.afficherPlants(plantsList)
     ui.closeModal()
})
init()


ui.plantsGrid.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-supprimer')) {
        const id = e.target.dataset.id
        plantsList = plantsList.filter(function(plant) {
            return plant.id !== id
        })
        ui.afficherPlants(plantsList)
    }
})

ui.plantsGrid.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-modifier')) {
        const id = e.target.dataset.id
        const plant = plantsList.find(function(plant) {
            return plant.id === id
        })
        ui.remplirFormulaire(plant)
    }
})