export const BASE_URL = "https://se-register-api.en.tripleten-services.com/v1";

export const register = (email, password) => 
    fetch(`${BASE_URL}/signup`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password })
    }).then(response => (response.ok) ? response.json() : Promise.reject(`Error: ${response.status}`));

export const authorize = (email, password) => 
    fetch(`${BASE_URL}/signin`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password })
    }).then(response => (response.ok) ? response.json() : Promise.reject(`Error: ${response.status}`));