import * as api from './api.js'
import * as ui from './ui.js'

async function init() {
    const plants = await api.Plants()
    ui.afficherPlants(plants)
}

ui.btnAdd.addEventListener('click',ui.openModal)
ui.btnClose.addEventListener('click',ui.closeModal)
ui.btnCancel.addEventListener('click',ui.closeModal)

init()
