export const BASE_URL = import.meta.env.PROD
  ? "https://api-around-higor.mooo.com/users"
  : "http://localhost:3000/users";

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