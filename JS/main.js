import * as api from './api.js'
import * as ui from './ui.js'
import * as val from './validation.js'
import { cities } from '../data/meteo.js'

let plantsList = []

async function init() {
    const plants = await api.Plants()
    plantsList = [...plants]
    // ui.afficherPlants(plants)
    filtrer()
    ui.affichicherKPIS(plantsList)
}

ui.btnAdd.addEventListener('click', ui.openModal)
ui.btnClose.addEventListener('click', ui.closeModal)
ui.btnCancel.addEventListener('click', ui.closeModal)

ui.formplant.addEventListener('submit', function (e) {
    e.preventDefault()
    if (!val.validation()) {
        return
    }
    const donnesDlaplante = ui.AjoutPlant(plantsList)
    if (ui.plantIdInput.value !== "") {
        donnesDlaplante.id = ui.plantIdInput.value // si lid nest pas vide jgarde lancienne carte et la modifie

        plantsList.forEach(function (plant, index) {
            if (plant.id == ui.plantIdInput.value) {
                plantsList[index] = donnesDlaplante
            }
        })
    } else {
        plantsList.push(donnesDlaplante)
    }
    // ui.afficherPlants(plantsList)
    filtrer()
    ui.affichicherKPIS(plantsList)
    ui.closeModal()
})
init()


// ui.plantsGrid.addEventListener('click',function(e){
//     if(e.target.classlist.contains('btn-supprimer')){
//         const id = e.target.dataset.id
//         plantsList=plantsList.filter(function(plant){
//             return plant.id !=id
//         })
// ui.afficherPlants(plantsList)
//   }
// })


ui.plantsGrid.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn-supprimer')
    if (!btn) return

    const id = btn.dataset.id

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#12a855",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            plantsList = plantsList.filter(function (plant) {
                return plant.id != id
            })
            // ui.afficherPlants(plantsList)
            filtrer()
            ui.affichicherKPIS(plantsList)
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    })
})



ui.plantsGrid.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn-modifier')
    if (!btn) return
    const id = btn.dataset.id
    const plant = plantsList.find(function (plant) {
        return plant.id === id
    })
    if (plant) {
        ui.remplirFormulaire(plant)
    }
})


//mes filtres 

function filtrer() {
    let res = [...plantsList]
    const textchrch = ui.searchInput.value.trim().toLowerCase()
    if (textchrch) {
        res = res.filter(function (plant) {
            const nom = plant.name.toLowerCase()
            const sci = plant.scientificName.toLowerCase()
            return nom.includes(textchrch) || sci.includes(textchrch)
        })
    }

    const categorie = ui.filterCatg.value
    if (categorie && categorie !=="all" ) {
        res = res.filter(function (plant) {
            return plant.category == categorie
        })
    }

    const typeDeTri = ui.filtreSelect.value
    if (typeDeTri) {
        res = res.sort(function (a, b) {
            if (typeDeTri === "price-asc") return a.price - b.price
            if (typeDeTri === "price-desc") return b.price - a.price
            if (typeDeTri === "name-asc") return a.name.localeCompare(b.name)
            if (typeDeTri === "name-desc") return b.name.localeCompare(a.name)
            if (typeDeTri === "quantity-asc") return a.quantity - b.quantity
            if (typeDeTri === "quantity-desc") return b.quantity - a.quantity
        })
    }
    ui.afficherPlants(res)
}
ui.filtreSelect.addEventListener('change', filtrer)
ui.searchInput.addEventListener('input', filtrer)
ui.filterCatg.addEventListener('change', filtrer)

function SelectedCity(){
cities.forEach(location => {
        const options = document.createElement('option')
        options.textContent = location.city
        ui.listeDesVilles.append(options)
    })
}
SelectedCity() 
