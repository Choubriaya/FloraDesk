const REGEX = {
    name: /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9 '-]{3,30}$/,
    scientificName: /^[A-Z][a-z]+ [a-z]+$/,
    exposition: /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ '-]{2,39}$/,
    category: /^(Plante d'intérieur|Aromatique|Arbre fruitier|Succulente)$/,
    watering: /^(Faible|Modéré|Fréquent)$/,
    quantity: /^\d+$/,
    image: /^https?:\/\/\S+$/
}

export function validationDajout(valeur){
    const mesErreurs ={}
    const valid ={}
    const name = valeur.name.trim()
    const sci = valeur.scientificName.trim()
    const exposition = valeur.exposition.trim()
    const quantity = valeur.quantity.trim()
    const price = valeur.price.trim()
    const image = valeur.image.trim()

    if(!name){
        mesErreurs.name = 'Le nom est obligatoire.'
    }else if(!REGEX.name.test(name)){
        mesErreurs.name ='3 à 30 caractères : lettres, chiffres, espace, apostrophe ou tiret.'
    }else{
     valid.name ='Champ valide'
    }

   if(!sci){
    mesErreurs.scientificName= 'Le nom scientifique est obligatoire.'
   }else if(!REGEX.scientificName.test(sci)){
    mesErreurs.scientificName = 'Format attendu (ex. Mentha spicata).'
   }else{
     valid.scientificName ='Champ valide'
    }

    if (!REGEX.category.test(values.category)) {
        mesErreurs.category = 'Choisissez une catégorie.'
    }else{
     valid.category ='Champ valide'
    }

    if (!exposition) {
        errors.exposition = "L'exposition est obligatoire."
    } else if (!REGEX.exposition.test(exposition)) {
        mesErreurs.exposition = '3 à 40 lettres, sans chiffres (ex. Plein soleil).'
    }else{
     valid.exposition ='Champ valide'
    }

    if (!REGEX.watering.test(values.watering)) {
        mesErreurs.watering = "Choisissez un niveau d'arrosage."
    }else{
     valid.watering='Champ valide'
    }

    if (!quantity) {
        mesErreurs.quantity = 'La quantité est obligatoire.'
    } else if (!REGEX.quantity.test(quantity)) {
        mesErreurs.quantity = 'Entrez un nombre positif.'
    }else{
     valid.quantity ='Champ valide'
    }

     if (!price) {
        errors.price = 'Le prix est obligatoire.'
    } else if (!REGEX.price.test(price) || Number(price) <= 0) {
        errors.price = 'Prix invalide (> 0, 2 décimales max).'
    }else{
     valid.price ='Champ valide'
    }

     if (image && !REGEX.image.test(image)) {
        errors.image = 'URL invalide.'
    }
    return {mesErreurs , valid} 
}