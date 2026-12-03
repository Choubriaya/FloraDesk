

const nameInput = document.querySelector('#nom-plante')
const scicNameInput = document.querySelector('#scientific-nom')
const categInput = document.querySelector('#category')
const exposureInput = document.querySelector('#exposure')
const imgInput = document.querySelector('#image-url')
const quantityInput = document.querySelector('#quantity')
const priceInput = document.querySelector('#prix')
const wateringInput = document.querySelector('#watering')



const errorName = nameInput.nextElementSibling
const errorScientificName = scicNameInput.nextElementSibling
const errorCategory = categInput.nextElementSibling
const errorExposition = exposureInput.nextElementSibling
const errorQuantity = quantityInput.nextElementSibling
const errorPrice = priceInput.nextElementSibling
const errorImage = imgInput.nextElementSibling
const errorWatering = wateringInput.nextElementSibling



export function validation() {
    let valide = true

    const regex_nom = /^[\p{L} '-]{3,50}$/u
    const regex_nom_scientifique = /^[\p{L} .-]{2,80}$/u
    const regex_prix = /^\d+(\.\d{1,2})?$/
    const regex_quantite = /^\d+$/
    const regex_image = /^https?:\/\/\S+$/i
    const regex_watering = /^(Faible|Modéré|Fréquent)$/

    if (!regex_nom.test(nameInput.value.trim())) {
        errorName.classList.remove('hidden')
        errorName.textContent = 'Le nom doit contenir entre 3 et 50 caractères.'
        valide = false
    } else {
        errorName.classList.add('hidden')
    }

    if (!regex_nom_scientifique.test(scicNameInput.value.trim())) {
        errorScientificName.classList.remove('hidden')
        errorScientificName.textContent = 'Veuillez saisir un nom scientifique valide.'
        valide = false
    } else {
        errorScientificName.classList.add('hidden')
    }

    if (categInput.value.trim() === '') {
        errorCategory.classList.remove('hidden')
        errorCategory.textContent = 'Veuillez sélectionner une catégorie.'
        valide = false
    } else {
        errorCategory.classList.add('hidden')
    }

    if (exposureInput.value.trim() === '') {
        errorExposition.classList.remove('hidden')
        errorExposition.textContent = 'Veuillez saisir une exposition.'
        valide = false
    } else {
        errorExposition.classList.add('hidden')
    }

    if (!regex_quantite.test(quantityInput.value.trim())) {
        errorQuantity.classList.remove('hidden')
        errorQuantity.textContent = 'Veuillez saisir un nombre entier positif ou nul.'
        valide = false
    } else {
        errorQuantity.classList.add('hidden')
    }

    if (!regex_prix.test(priceInput.value.trim())) {
        errorPrice.classList.remove('hidden')
        errorPrice.textContent = 'Veuillez saisir un prix positif ou nul.'
        valide = false
    } else {
        errorPrice.classList.add('hidden')
    }


    if (imgInput.value.trim() !== '' && !regex_image.test(imgInput.value.trim())) {
        errorImage.classList.remove('hidden')
        errorImage.textContent = 'Veuillez saisir une URL valide.'
        valide = false
    } else {
        errorImage.classList.add('hidden')
    }

    if (!regex_watering.test(wateringInput.value.trim())) {
        errorWatering.classList.remove('hidden')
        errorWatering.textContent = 'Veuillez sélectionner une fréquence d’arrosage.'
        valide = false
    } else {
        errorWatering.classList.add('hidden')
    }


    return valide
}
nameInput.addEventListener('input', () => validation())
scicNameInput.addEventListener('input', () => validation())
categInput.addEventListener('change', () => validation())
exposureInput.addEventListener('input', () => validation())
quantityInput.addEventListener('input', () => validation())
priceInput.addEventListener('input', () => validation())
imgInput.addEventListener('input', () => validation())
wateringInput.addEventListener('change', () => validation())


