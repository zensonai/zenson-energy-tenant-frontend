import API from "./api";

export async function websiteEnergy() {
    const res = await API.get('energy-location/website-energy-cost')
    return res.data
}

