

export async function Plants() {
    const res = await axios.get('./data/plants.JSON')
    return res.data.plants
}

export function chargerVille(ville) {
    return axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`)
        .then(resp => {
            if (!resp.data.results || resp.data.results.length === 0) {
                return null
            }
            return resp.data.results[0]
        })
        .catch(error => {
            console.error(error)
            return null
        })
}
export async function getMeteo(lat,long){
        const resp = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,precipitation,wind_speed_10m,weather_code`)
    return resp.data.current 
}