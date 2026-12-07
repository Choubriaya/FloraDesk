export const plantsGrid = document.querySelector('#plants-grid')

const dialog = document.querySelector('#plant-dialog')
export const formplant = document.querySelector('#plant-form')
export const btnAdd = document.querySelector('#btn-ajt-plant')
export const btnClose = document.querySelector('#btnferm-dialog')
export const btnCancel = document.querySelector('#cancel-dialog-btn')

export const btnDialogSubmit = document.querySelector('#btn-dialog-submit')
const nameInput = document.querySelector('#nom-plante')
const scicNameInput = document.querySelector('#scientific-nom')
const categInput = document.querySelector('#category')
const exposureInput = document.querySelector('#exposure')
const imgInput = document.querySelector('#image-url')
const quantityInput = document.querySelector('#quantity')
const priceInput = document.querySelector('#prix')
const wateringInput = document.querySelector('#watering')
export const plantIdInput = document.querySelector('#plant-id')
export const searchInput = document.querySelector('#search-input')
export const filterCatg = document.querySelector('#filter-catg')
export const filtreSelect = document.querySelector('#filtre-select')

const kpiUnit = document.querySelector('#kpi-unit')
const kpiRef = document.querySelector('#kpi-ref')
const kpiInv = document.querySelector('#kpi-inv')
const kpiStat = document.querySelector('#kpi-crit-stat')
export const afficherMeteo = document.querySelector('#btn-meteo')

export const listeDesVilles = document.querySelector('#liste-des-villes')
export const inputVille = document.querySelector('#city-input')

export const precip = document.querySelector('#precip')
export const vent = document.querySelector('#vent')
export const temp = document.querySelector('#temp')
export const villeSelec = document.querySelector('#villeSelec')
export const formMeteo = document.querySelector('#form-meteo')

export const meteoErrMsg = document.querySelector('#meteo-err-msg')
export const meteoSkeleton = document.querySelector('#meteo-skeleton')
export const meteoContenu = document.querySelector('#meteo-contenu')

export const vide = document.querySelector('#vide')
export const plantsSkeleton = document.querySelector('#plants-skeleton')
export const attente = document.querySelector('#attente')
export const citymssg = document.querySelector('#city-mssg')
export const conseilMeteo = document.querySelector('#conseil-meteo')

export function afficherPlants(plants) {
    plantsGrid.textContent = ''

    plants.forEach(plant => {
        const card = document.createElement('article');
        card.className = 'rounded-xl border border-gray-200 bg-white'

        const img = document.createElement('img')
        img.src = plant.image
        img.alt = plant.name
        img.className = 'h-40 w-full object-cover'

        const bodyCard = document.createElement('div')
        bodyCard.className = 'p-4'

         const divName = document.createElement('div')
         divName.className = 'flex justify-between gap-3 mt-3'

        const title = document.createElement('h3')
        title.className = 'text-xl font-bold text-gray-900'
        title.textContent = plant.name
        
        const stockCritique = document.createElement('p')
        if(plant.quantity<=5){
            stockCritique.className ='rounded-lg bg-red-50 px-3 py-1 text-sm font-medium text-red-500'
            stockCritique.textContent= 'Stock critique'
        }
        divName.append(title,stockCritique)

        const sciName = document.createElement('p')
        sciName.className = 'text-base italic text-gray-500'
        sciName.textContent = plant.scientificName

        const category = document.createElement('p')
        category.className = 'py-1 text-sm font-medium text-green-800'
        category.textContent = `Catégorie : ${plant.category}`

        const exposition = document.createElement('p')
        exposition.className = 'text-sm text-gray-600'
        exposition.textContent = `Exposition : ${plant.exposition}`

        const watering = document.createElement('p')
        watering.className = 'text-sm text-gray-600'
        watering.textContent = `Arrosage : ${plant.watering}`

        const stockPrice = document.createElement('p')
        stockPrice.className = 'mt-2 text-lg font-semibold text-gray-900'
        stockPrice.textContent = `Stock : ${plant.quantity} — ${plant.price} DH`


        const buttons = document.createElement('div')
        buttons.className = 'flex justify-between gap-3 mt-3'

        const btnModifier = document.createElement('button')
        btnModifier.textContent = 'Modifier'
        btnModifier.dataset.id = plant.id
        btnModifier.className = 'btn-modifier rounded-lg border border-gray-300 px-3.5 py-1.5 text-base font-medium text-green-700 hover:bg-green-100'
        const btnSupprimer = document.createElement('button')
        btnSupprimer.textContent = 'Supprimer'
        btnSupprimer.dataset.id = plant.id
        btnSupprimer.className = 'btn-supprimer rounded-lg bg-red-50 px-3.5 py-1.5 text-base font-medium text-red-500 hover:bg-red-200'

        buttons.append(btnModifier, btnSupprimer)

        bodyCard.append(divName, sciName, category, exposition, watering, stockPrice, buttons)
        card.append(img, bodyCard)
        plantsGrid.append(card)

    })

}



export function openModal() {
    formplant.reset()
    formplant.querySelectorAll('p').forEach(p => p.classList.add('hidden'))
    nameInput.readOnly = false
    scicNameInput.readOnly = false
    exposureInput.readOnly = false
    wateringInput.readOnly = false
    imgInput.readOnly = false

    dialog.showModal()
    plantIdInput.value = ''
    btnDialogSubmit.textContent = 'Enregistrer'
}

export function closeModal() {
    dialog.close()
}


function NextPlantId(plants) {
    const nextNumber = plants.length + 1
    return `plt-${String(nextNumber).padStart(3, '0')}`
}


export function AjoutPlant(plants) {
    return {
        id: NextPlantId(plants),
        name: nameInput.value.trim(),
        scientificName: scicNameInput.value.trim(),
        category: categInput.value,
        exposition: exposureInput.value.trim(),
        watering: wateringInput.value,
        quantity: Number(quantityInput.value),
        price: Number(priceInput.value),
        image: imgInput.value.trim()
    }
}


export function remplirFormulaire(plant) {
    formplant.querySelectorAll('p').forEach(p => p.classList.add('hidden'))
    plantIdInput.value = plant.id
    nameInput.value = plant.name
    nameInput.disabled = true
    scicNameInput.value = plant.scientificName
    scicNameInput.disabled = true
    categInput.value = plant.category
    exposureInput.value = plant.exposition
    exposureInput.disabled = true
    wateringInput.value = plant.watering
    wateringInput.disabled = true
    quantityInput.value = plant.quantity
    priceInput.value = plant.price
    imgInput.value = plant.image
    nameInput.readOnly = true
    scicNameInput.readOnly = true
    exposureInput.readOnly = true
    wateringInput.readOnly = true
    imgInput.readOnly = true

    btnDialogSubmit.textContent = 'Modifier'
    dialog.showModal()
}

export function affichicherKPIS(plants) {
    const totalReference = plants.length
    let totalUnites = 0
    let valeurTotal = 0
    let critiqStock = 0

    plants.forEach(function (plant) {
        totalUnites += plant.quantity
        valeurTotal += (plant.quantity * plant.price)

        if (plant.quantity <= 5) {
            critiqStock += 1
        }
    })
    kpiRef.textContent = totalReference
    kpiUnit.textContent = totalUnites
    kpiInv.textContent = `${valeurTotal} DH`
    kpiStat.textContent = critiqStock
}

export function afficherCharge() {
    plantsSkeleton.classList.remove('hidden')
    plantsGrid.classList.add('hidden')
    vide.classList.add('hidden')
}

export function cacherCharge() {
    plantsSkeleton.classList.add('hidden')
    plantsGrid.classList.remove('hidden')
}

export function afficherErreur() {
    plantsSkeleton.classList.add("hidden")
    inventErreur.classList.remove("hidden")
    plantsGrid.classList.add("hidden")
}

export function afficherChargMeteo() {
    meteoSkeleton.classList.remove('hidden')
    meteoErrMsg.classList.add('hidden')
    meteoContenu.classList.add('hidden')
}

export function cacherChargMeteo() {
    meteoSkeleton.classList.add('hidden')
    meteoContenu.classList.remove('hidden')
}

export function afficherErreurMeteo() {
    meteoSkeleton.classList.add("hidden")
    meteoErrMsg.classList.remove("hidden")
    meteoContenu.classList.add("hidden")
}

export function afficherConseilMeteo(data) {
    const temp = data.temperature_2m
    const vent = data.wind_speed_10m
    const pluie = data.precipitation
    const code = data.weather_code

    let conseil = ""

    if (pluie > 0 || (code >= 51 && code <= 99)) {
        conseil = "🌧️ Pluie ou averse : suspendez l'arrosage extérieur et vérifiez le drainage des pots."
    } else if (vent >= 20) {
        conseil = "💨 Vent modéré à fort : abritez les plantes fragiles et tuteurez les jeunes plants."
    } else if (temp >= 28) {
        conseil = "☀️ Forte chaleur : arrosez tôt le matin ou le soir et ombragez les plantes sensibles."
    } else if (temp <= 12) {
        conseil = "❄️ Temps frais : réduisez l'arrosage et protégez les plantes sensibles au froid."
    } else if (code === 45 || code === 48) {
        conseil = "🌫️ Brouillard / humidité : espacez les arrosages pour éviter l'excès d'humidité."
    } else if (code === 0) {
        conseil = "🌤️ Ciel dégagé : surveillez l'évaporation des plantes exposées en plein soleil."
    } else if (code === 1 || code === 2 || code === 3) {
        conseil = "⛅ Temps nuageux : conditions douces, maintenez un arrosage modéré."
    } else {
        conseil = "🌿 Conditions stables : poursuivez l'entretien habituel de la pépinière."
    }
    conseilMeteo.textContent = conseil
}