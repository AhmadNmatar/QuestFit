import { EXERCISES_KEY, EXERCISES_URL } from "./apiconfig";

export function getExercises(name) {
    const url = EXERCISES_URL + name

    const options = {
        method: "GET",
        headers: {
            "Accept": "application/json",
            "X-API-KEY": EXERCISES_KEY
        }
    }

    try {
        return fetch(url, options).then(gotResponseACB)
    } catch (error) {
        console.error(error)
    }

    function gotResponseACB(resp) {
        if(resp.status !== 200) {
            throw new Error("API status error: "+resp.status)
        } else {
            return resp.json();
        }
    }
}