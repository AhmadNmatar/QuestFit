import { IPSTACK_KEY, IPSTACK_URL, WEATHERSTACK_KEY, WEATHERSTACK_URL } from "./apiconfig";

// gets IP and location, We will use latitude and longitude
export function getLocation() {
    const url = IPSTACK_URL + IPSTACK_KEY

    const options = {
        method: "GET",
        headers: {Accept: "application/json"}
    }

    try {
        return fetch(url, options).then(gotResponseACB)
    } catch (error) {
        console.error(error)
    }
}

function gotResponseACB(resp) {
    if(resp.status !== 200) {
        throw new Error("API status error: "+resp.status)
    } else {
        return resp.json();
    }
}

// gets Weather from latitude and longitude
export function getWeather(searchParams) {
    const latitude = searchParams.latitude;
    const longitude = searchParams.longitude;
    
    const url = WEATHERSTACK_URL + WEATHERSTACK_KEY+ "&query=" + latitude + "," + longitude;

    const options = {
        method: "GET",
        headers: {Accept: "application/json"}
    }

    try {
        return fetch(url, options).then(gotResponseACB)
    } catch (error) {
        console.error(error)
    }
}