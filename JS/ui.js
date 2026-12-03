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
export const formMeteo= document.querySelector('#form-meteo')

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

        const title = document.createElement('h3')
        title.className = 'text-lg font-bold text-gray-900'
        title.textContent = plant.name

        const sciName = document.createElement('p')
        sciName.className = 'text-xs italic text-gray-500'
        sciName.textContent = plant.scientificName

        const category = document.createElement('p')
        category.className = 'mt-2 text-sm text-gray-600'
        category.textContent = `Catégorie : ${plant.category}`

        const exposition = document.createElement('p')
        exposition.className = 'text-sm text-gray-600'
        exposition.textContent = `Exposition : ${plant.exposition}`

        const watering = document.createElement('p')
        watering.className = 'text-sm text-gray-600'
        watering.textContent = `Arrosage : ${plant.watering}`

        const stockPrice = document.createElement('p')
        stockPrice.className = 'mt-2 text-sm font-semibold text-gray-900'
        stockPrice.textContent = `Stock : ${plant.quantity} — ${plant.price} DH`

        const buttons = document.createElement('div')
        buttons.className = 'flex justify-between gap-3 mt-3'

        const btnModifier = document.createElement('button')
        btnModifier.textContent = 'Modifier'
        btnModifier.dataset.id = plant.id
        btnModifier.className = 'btn-modifier text-green-600 hover:underline text-sm font-semibold'

        const btnSupprimer = document.createElement('button')
        btnSupprimer.textContent = 'Supprimer'
        btnSupprimer.dataset.id = plant.id
        btnSupprimer.className = 'btn-supprimer text-red-600 hover:underline text-sm font-semibold'

        buttons.append(btnModifier, btnSupprimer)

        bodyCard.append(title, sciName, category, exposition, watering, stockPrice, buttons)
        card.append(img, bodyCard)
        plantsGrid.append(card)

    })

}


export function openModal() {
    formplant.reset()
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
    plantIdInput.value = plant.id
    nameInput.value = plant.name
    scicNameInput.value = plant.scientificName
    categInput.value = plant.category
    exposureInput.value = plant.exposition
    wateringInput.value = plant.watering
    quantityInput.value = plant.quantity
    priceInput.value = plant.price
    imgInput.value = plant.image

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
    kpiUnit.textContent= totalUnites
    kpiInv.textContent=`${valeurTotal} DH`
    kpiStat.textContent= critiqStock
}