// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import VueResource from 'vue-resource'
import App from './App'
import router from './router'
import Vuetify from 'vuetify'
import theme from './theme'
import store from './store'
// import i18n from 'voo-i18n'
import ElementUI from 'element-ui'
import locale from 'element-ui/lib/locale/lang/es'
import moment from 'moment'
// progress bar
import VueProgressBar from 'vue-progressbar'

import VueI18n from 'vue-i18n'

import 'vuetify/dist/vuetify.min.css' // Ensure you are using css-loader
import './stylus/main.styl'

import '../static/theme-primary/index.css'
import 'vue-material-design-icons/styles.css'

// -----------CASL-----------------------
import ability from './security/ability'
import { abilitiesPlugin } from '@casl/vue'
// TODO: the next line is added for debugging purposes and should be removed for production build
// window.ability = ability
// ----------------------------------------

// graficos estadísticos
import 'chartist/dist/chartist.min.css'

import VueTour from 'vue-tour'

import { APIENDPOINT } from './app.config'
import axios from 'axios'
Vue.use(abilitiesPlugin, ability)
Vue.use(require('vue-chartist'))

Vue.use(VueI18n)

Vue.use(ElementUI, { locale })
require('vue-tour/dist/vue-tour.css')

Vue.use(VueTour)
axios.create({
	baseURL: APIENDPOINT
})
Vue.prototype.$http = axios
Vue.prototype.$http.defaults.baseURL = APIENDPOINT

const translations = {
	'en': {
		'Horarios de Buses y Busetas': 'Locaso'
	},
	'fr': {
		'Horarios de Buses y Busetas': "Horaires d'autobus et de shuffles"
	},
	'pirate': {
		'Hello world': 'Land ho!'
	}
}

Vue.use(VueProgressBar, {
	color: '#007eff',
	failedColor: 'red',
	height: '2px'
})

const numberFormats = {
	'en-US': {
		currency: {
			style: 'currency',
			currency: 'USD'
		}
	},
	'ja-JP': {
		currency: {
			style: 'currency',
			currency: 'JPY',
			currencyDisplay: 'symbol'
		}
	}
}

// Vue.use(i18n, translations)

const i18n = new VueI18n({
	locale: 'es', // set locale
	translations, // set locale messages
	numberFormats
})

Vue.use(Vuetify,
	{theme}
)

Vue.config.productionTip = false

router.beforeEach(function (to, from, next) {
	let path = to.path
	let resolved = router.resolve(path)
	// document.title = to.meta.title(to);
	document.title = path.slice(1, path.length)
	window.scrollTo(0, 0)
	let isFree =
  	path == '/account/login'
///////////////////////////docs////////////////////////
		|| path == '/doc/'
		|| path == '/doc/places'
		|| path == '/doc/routes'
		|| path == '/doc/prices'
		|| path == '/doc/templates'
		|| path == '/doc/timetables'
		|| path == '/doc/transport'
		|| path == '/doc/users'
		|| path == '/doc/tickets'
		|| path == '/doc/profile'
		|| path == '/doc/company'
		|| path == '/doc/payout'
		|| path == '/doc/terms'
		|| path == '/doc/ticketshop'
		|| path == '/doc/ticket'
		|| path == '/doc/tablero'
//////////////////////////////////////////////////////  	
  	|| path == '/' ||
    path == '/account/signup' ||
    path == '/about' ||
    path == '/infocom' ||
    path == '/features' ||
    path == '/companies' ||
    path == '/about-us' ||
    path == '/terms' ||
    path == '/faq' ||
    path == '/timeout' ||
    path == '/account/reset-password' ||
    path == '/account/reset' ||
    path == '/account/invite' ||
    path == '*' ||
    resolved.route.name == '404'

	if (isFree) {
		if (localStorage.getItem('token')) {
			if (to.meta == 'both') {
				next()
			} else {
				store.dispatch('tryAutoLogin')
				if (path = '/') {
					next('/' + localStorage.getItem('domain') + '/dashboard')
				}
			}
		}
		next()
	} else {
		if (localStorage.getItem('token')) {
			store.dispatch('fillData')
			next()
		} else {
			next('/account/login')
		}
	}
})

/* eslint-disable no-new */
new Vue({
	el: '#app',
	i18n,
	router,
	store,
	components: { App },
	template: '<App/>'
})
