export async function Plants() {
    const res = await fetch('./data/plants.JSON')
    if (!res.ok) throw new Error('Erreur chargement plants.json')
    const data = await res.json()
    return data.plants
}