import { getToken } from "../utils/token.js"

/*
 * HANDLES API INTERACTIONS. 
 */
class Api {
    constructor(options) {
        this._options = options;
        this._headers = this._options.headers;

        /*
         * STORES USER ENDPOINT.
         */        
        this._userDataUrl = `${this._options.baseUrl}/users`;

        /*
         * STORES CARDS ENDPOINT.
         */        
        this._cardsDataUrl = `${this._options.baseUrl}/cards`;
    }

    /*
     * INSERTS TOKEN IN THE HEADERS:
    */
    _getHeaders() {
        const token = getToken();

        return {
            ...this._headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
    }

    /*
     * HANDLE PROMISE RETURN AND RESPONSE LOG:
    */
    async _handleResponseReturn(response) {
        if (!response.ok) {
            throw new Error(`Transaction Error: ${response.status}`);
        }

        const jsonResponse = await response.json();

        return jsonResponse;
    }

    /*
     * HANDLES USER DATA:
    */
    async getUserInfo() {
        const response = await fetch(`${this._userDataUrl}/me`, { headers: this._getHeaders() });
        return this._handleResponseReturn(response);
    }

    async getUser(token) {
        return await fetch(`${this._userDataUrl}/me`, { 
            method: "GET",    
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            } 
        })
        .then(response => (response.ok) 
            ? response.json() 
            : Promise.reject(`Error: ${response.status}`)
        );
    }
    
    async setUserInfo(newUserName, newUserAbout) {
        const response = await fetch(this._userDataUrl, {
            method: "PATCH",
            headers: this._getHeaders(),
            body: JSON.stringify({
                name: newUserName,
                about: newUserAbout
            })
        });

        return this._handleResponseReturn(response);
    }

    async setUserAvatar(newUserAvatar) {
        const response = await fetch(`${this._userDataUrl}/avatar`, {
            method: "PATCH",
            headers: this._getHeaders(),
            body: JSON.stringify({
                avatar: newUserAvatar
            })
        });

        return this._handleResponseReturn(response);
    }
    
    /*
     * HANDLES CARDS DATA:
    */
    async getCards() {
        const response = await fetch(this._cardsDataUrl, { headers: this._getHeaders() });
        return this._handleResponseReturn(response);
    }

    async newCard(cardTitle, cardLink) {
        const response = await fetch(this._cardsDataUrl, {
            method: "POST",
            headers: this._getHeaders(),
            body: JSON.stringify({
                name: cardTitle,
                link: cardLink
            })
        });
        return this._handleResponseReturn(response);
    }
    
    async deleteCard(cardId) {
        const response = await fetch(`${this._cardsDataUrl}/${cardId}`, {
            method: "DELETE",
            headers: this._getHeaders()
        });

        return this._handleResponseReturn(response);
    }

    async likeCard(cardId) {
        const response = await fetch(`${this._cardsDataUrl}/${cardId}/likes`, {
            method: "PUT",
            headers: this._getHeaders()
        });

        return this._handleResponseReturn(response);
    }

    async dislikeCard(cardId) {
        const response = await fetch(`${this._cardsDataUrl}/${cardId}/likes`, {
            method: "DELETE",
            headers: this._getHeaders()
        });

        return this._handleResponseReturn(response);
    }
}

import { getToken } from "../utils/token.js"

/*
 * HANDLES API INTERACTIONS. 
 */
class Api {
    constructor(options) {
        this._options = options;
        this._headers = this._options.headers;

        /*
         * STORES USER ENDPOINT.
         */        
        this._userDataUrl = `${this._options.baseUrl}/users`;

        /*
         * STORES CARDS ENDPOINT.
         */        
        this._cardsDataUrl = `${this._options.baseUrl}/cards`;
    }

    /*
     * INSERTS TOKEN IN THE HEADERS:
    */
    _getHeaders() {
        const token = getToken();

        return {
            ...this._headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
    }

    /*
     * HANDLE PROMISE RETURN AND RESPONSE LOG:
    */
    async _handleResponseReturn(response) {
        if (!response.ok) {
            throw new Error(`Transaction Error: ${response.status}`);
        }

        const jsonResponse = await response.json();

        return jsonResponse;
    }

    /*
     * HANDLES USER DATA:
    */
    async getUserInfo() {
        const response = await fetch(`${this._userDataUrl}/me`, { headers: this._getHeaders() });
        return this._handleResponseReturn(response);
    }

    async getUser(token) {
        return await fetch(`${this._userDataUrl}/me`, { 
            method: "GET",    
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            } 
        })
        .then(response => (response.ok) 
            ? response.json() 
            : Promise.reject(`Error: ${response.status}`)
        );
    }
    
    async setUserInfo(newUserName, newUserAbout) {
        const response = await fetch(this._userDataUrl, {
            method: "PATCH",
            headers: this._getHeaders(),
            body: JSON.stringify({
                name: newUserName,
                about: newUserAbout
            })
        });

        return this._handleResponseReturn(response);
    }

    async setUserAvatar(newUserAvatar) {
        const response = await fetch(`${this._userDataUrl}/avatar`, {
            method: "PATCH",
            headers: this._getHeaders(),
            body: JSON.stringify({
                avatar: newUserAvatar
            })
        });

        return this._handleResponseReturn(response);
    }
    
    /*
     * HANDLES CARDS DATA:
    */
    async getCards() {
        const response = await fetch(this._cardsDataUrl, { headers: this._getHeaders() });
        return this._handleResponseReturn(response);
    }

    async newCard(cardTitle, cardLink) {
        const response = await fetch(this._cardsDataUrl, {
            method: "POST",
            headers: this._getHeaders(),
            body: JSON.stringify({
                name: cardTitle,
                link: cardLink
            })
        });
        return this._handleResponseReturn(response);
    }
    
    async deleteCard(cardId) {
        const response = await fetch(`${this._cardsDataUrl}/${cardId}`, {
            method: "DELETE",
            headers: this._getHeaders()
        });

        return this._handleResponseReturn(response);
    }

    async likeCard(cardId) {
        const response = await fetch(`${this._cardsDataUrl}/${cardId}/likes`, {
            method: "PUT",
            headers: this._getHeaders()
        });

        return this._handleResponseReturn(response);
    }

    async dislikeCard(cardId) {
        const response = await fetch(`${this._cardsDataUrl}/${cardId}/likes`, {
            method: "DELETE",
            headers: this._getHeaders()
        });

        return this._handleResponseReturn(response);
    }
}

export const api = new Api({
  baseUrl: import.meta.env.PROD
    ? "https://api-around-higor.mooo.com"
    : "http://localhost:3000",
  headers: {
    "Content-Type": "application/json"
  }
});