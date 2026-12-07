import * as api from './api.js'
import * as ui from './ui.js'
import * as val from './validation.js'
import { cities } from '../data/meteo.js'

let plantsList = []

async function init() {
    ui.afficherCharge()
    plantsList = await api.Plants()
    if (!plantsList) {
        ui.afficherErreur()
        return 
    }
    filtrer()
    ui.cacherCharge()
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
        title: "Êtes-vous sûr ?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#12a855",
        cancelButtonColor: "#d33",
        confirmButtonText: "Oui, Supprime la !"
    }).then((result) => {
        if (result.isConfirmed) {
            plantsList = plantsList.filter(function (plant) {
                return plant.id != id
            })
            // ui.afficherPlants(plantsList)
            filtrer()
            ui.affichicherKPIS(plantsList)
            Swal.fire({
                title: "Supprimé!",
                text: "Ta plant à été supprimé.",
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
    if (categorie && categorie !== "all") {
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

    if (res.length === 0) {
        ui.vide.classList.remove('hidden')
    } else {
        ui.vide.classList.add('hidden')
    }
    ui.afficherPlants(res)
}
ui.filtreSelect.addEventListener('change', filtrer)
ui.searchInput.addEventListener('input', filtrer)
ui.filterCatg.addEventListener('change', filtrer)

function SelectedCity() {
    // cities.forEach(location => {
    //         const options = document.createElement('option')
    //         options.textContent = location.city
    //         ui.listeDesVilles.append(options)
    //     })

    const resp = cities.map(function (location) {
        const option = document.createElement('option')
        option.value = location.city
        option.textContent = location.city
        return option
    })
    ui.listeDesVilles.append(...resp)
}
SelectedCity()


async function VilleTrouve(ville) {
    const nomVille = ville.trim()
    if (!nomVille) {
        ui.afficherErreurMeteo("Veuillez saisir une ville.")
        return
    }

    ui.afficherChargMeteo()
    const resp = await api.chargerVille(nomVille)

    if (!resp) {
        ui.afficherErreurMeteo("Aucune ville trouvée !!!")
        return
    }

    const data = await api.getMeteo(resp.latitude, resp.longitude)
    if (!data) {
        ui.afficherErreurMeteo("Impossible de charger la météo.")
        return
    }

    ui.villeSelec.textContent = `${resp.name}, ${resp.country ?? 'Maroc'}`
    ui.temp.textContent = `${data.temperature_2m} °C`
    ui.vent.textContent = `${data.wind_speed_10m} km/h`
    ui.precip.textContent = `${data.precipitation} mm`
    ui.afficherConseilMeteo(data)
    ui.cacherChargMeteo()
}

ui.formMeteo.addEventListener('submit', async function (e) {
    e.preventDefault()
    await VilleTrouve(ui.inputVille.value)
})
await VilleTrouve(ui.inputVille.value)
