export async function Plants() {
    const res = await axios.get('./data/plants.JSON')
    return res.data.plants
}