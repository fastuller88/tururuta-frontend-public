import axios from 'axios'

// Environment configuration

var endpoint
let url
let server

if (process.env.NODE_ENV === 'production') {
	endpoint = 'https://tururuta.com/api/'
	url = 'https://tururuta.com/'
	server = 'https://tururuta.com/'
} else {
	endpoint = 'http://localhost:3000/lomodeboa/'
	url = 'http://localhost:8080/'
	server = 'http://localhost:3000'
	// endpoint = 'https://tururuta.com/api/'
	// url = 'https://tururuta.com/'
	// server = 'https://tururuta.com/'
}

export const URLWEB = url

export const OPEN_CALENDAR = true

export const SERVER = server

export const APIENDPOINT = endpoint

export const VALOR_SERVICIO = 1.20

export const APP_NAME = 'tururuta'

export const TIEMPO_CADUCA = 60

export const HTTP = axios.create({
	baseURL: APIENDPOINT
})

// esto se pone en el create de cada componente
// axios.defaults.headers.common['Authorization'] = "Bearer " +localStorage.getItem('token');

export const MBOX_ACC_TOKEN = 'EXAMPLE_MAPBOX_TOKEN_NOT_VALID'

export const PLACES_ALGOLIA_TOKEN = 'EXAMPLE_GEOCODING_KEY_NOT_VALID'

export const PLACES_ALGOLIA_API_ID = 'plPDIG46ZYXW'

export const KEY_TIMEZONEDB = 'EXAMPLE_VALUE_NOT_VALID'
export const URL_TIMEZINEDB = 'https://api.timezonedb.com/'