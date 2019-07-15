import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'
import router from './router'
import { HTTP } from './app.config'

Vue.use(Vuex)

export default new Vuex.Store({
	state: {
		idToken: null,
		userId: null,
		companyId: null,
		user: null,
		domain: null,
		role: null
	},
	mutations: {
		authUser (state, userData) {
			state.idToken = userData.token
			state.userId = userData.userId
			state.companyId = userData.companyId
			state.logo = userData.logo,
			state.domain = userData.domain,
			state.role = userData.role,
			state.private = userData.private,
			state.office = userData.office,
			state.accounting = userData.accounting

		},
		storeUser (state, user) {
			state.user = user
		},
		clearAuthData (state) {
			state.idToken = null
			state.userId = null
			state.companyId = null
			state.logo = null
			state.userEmail = null
			state.domain = null
			state.role = null
			state.private = null
			state.office = null
			state.accounting = null

		}
	},
	actions: {
		setLogoutTimer ({ commit }, expirationTime) {
			setTimeout(() => {
				// alert("expiro " + expirationTime)
				commit('clearAuthData')
			}, expirationTime * 1000)
		},
		signup ({ commit, dispatch }, authData) {
			HTTP.post('user', authData)
				.then(res => {
					// console.log(res)
					commit('authUser', {
						token: res.data.idToken,
						userId: res.data.localId,
						companyId: res.data.companyId,
						domain: authData.domain,
						role: res.data.role,
						private: res.data.private,
						office: res.data.office,

					})

					const now = new Date()
					const expirationDate = new Date(res.data.expiresIn * 1000)
					localStorage.setItem('token', res.data.idToken)
					localStorage.setItem('role', res.data.role)
					localStorage.setItem('userId', res.data.localId)
					localStorage.setItem('expirationDate', expirationDate)
					localStorage.setItem('companyId', res.data.companyId)
					localStorage.setItem('logo', res.data.logo)
					localStorage.setItem('userEmail', res.data.userEmail)
					localStorage.setItem('domain', authData.domain)
					localStorage.setItem('private', authData.private)
					localStorage.setItem('office', JSON.stringify(authData.office))
					localStorage.setItem('accounting', JSON.stringify(authData.accounting))
					localStorage.setItem('seleccionado_lugar_desde', '')
					localStorage.setItem('seleccionado_lugar_hasta', '')

					Vue.prototype.$http.defaults.headers.common['Authorization'] = 'Bearer ' + res.data.idToken

					// dispatch('storeUser', authData)
					// dispatch('setLogoutTimer', res.data.expiresIn)
					// console.log("-------[" + authData.domain);
					router.go('/' + authData.domain + '/dashboard')
				})
				.catch(error => console.log(error))
		},
		login ({ commit, dispatch }, authData) {
			return new Promise((resolve, reject) => {
				HTTP.get('user/auth/' + authData.email + '/' + authData.password)
					.then(res => {
						// console.log("si encuentra al usuario")
						// console.log(res)
						const now = new Date()
						const expirationDate = new Date(res.data.expiresIn * 1000)
						localStorage.setItem('token', res.data.idToken)
						localStorage.setItem('userId', res.data.localId)
						localStorage.setItem('role', res.data.role)
						localStorage.setItem('expirationDate', expirationDate)
						localStorage.setItem('companyId', res.data.companyId)
						localStorage.setItem('logo', res.data.logo)
						localStorage.setItem('userEmail', res.data.userEmail)
						localStorage.setItem('domain', res.data.domain)
						localStorage.setItem('private', authData.private)
						localStorage.setItem('office', JSON.stringify(authData.office))
						localStorage.setItem('accounting', JSON.stringify(authData.accounting))
						localStorage.setItem('seleccionado_lugar_desde', '')
						localStorage.setItem('seleccionado_lugar_hasta', '')
						Vue.prototype.$http.defaults.headers.common['Authorization'] = 'Bearer ' + res.data.idToken
						commit('authUser', {
							token: res.data.idToken,
							userId: res.data.localId,
							companyId: res.data.companyId,
							domain: res.data.domain,
							private: res.data.private
						})
						dispatch('setLogoutTimer', res.data.expiresIn)
						router.go('/' + res.data.domain + '/dashboard')
						resolve()
					}).catch(error => {
						console.log(error)
						reject()
					})
			})
		},
		emitError ({ commit, dispatch }, error) {
			if (error.response.status == 401) { alert('Acción no permitida para este usuario') }
		},
		tryAutoLogin ({ commit }) {
			const token = localStorage.getItem('token')
			if (!token) {
				return
			}
			const expirationDate = localStorage.getItem('expirationDate')
			const now = new Date()
			if (now >= expirationDate) {
				return
			}

			const userId = localStorage.getItem('userId')
			const role = localStorage.getItem('role')
			const companyId = localStorage.getItem('companyId')
			const logo = localStorage.getItem('logo')
			const userEmail = localStorage.getItem('userEmail')
			const domain = localStorage.getItem('domain')
			Vue.prototype.$http.defaults.headers.common['Authorization'] = 'Bearer ' + token
			// console.log(router.history.current)
			HTTP.get('user/token/' + token)
				.then(response => {
					let res = response.data.data
					// console.log(res)
					if (res) {
						localStorage.setItem('token', res.idToken)
						localStorage.setItem('role', res.role)
						localStorage.setItem('userId', res.localId)
						localStorage.setItem('expirationDate', expirationDate)
						localStorage.setItem('companyId', res.companyId)
						localStorage.setItem('logo', res.logo)
						localStorage.setItem('userEmail', res.userEmail)
						localStorage.setItem('domain', res.domain)
						localStorage.setItem('private', res.private)
						localStorage.setItem('office', JSON.stringify(res.office))
						localStorage.setItem('accounting', JSON.stringify(res.accounting))
						commit('authUser', {
							token: res.idToken,
							userId: res.localId,
							companyId: res.companyId,
							domain: res.domain,
							role: res.role,
							logo: res.logo,
							private: res.private
						})
						// alert( router.history.current)
						// console.log("es publico" + router.history.current.name+ " " + router.history.current.meta == 'public')
						if (router.history.current.meta == 'public') { router.replace('/' + res.domain + '/dashboard') }
					} else {
						commit('clearAuthData')
						localStorage.removeItem('expirationDate')
						localStorage.removeItem('token')
						localStorage.removeItem('role')
						localStorage.removeItem('userId')
						localStorage.removeItem('companyId')
						localStorage.removeItem('logo')
						localStorage.removeItem('userEmail')
						localStorage.removeItem('domain')
						localStorage.removeItem('private')
						localStorage.removeItem('office')
						localStorage.removeItem('accounting')
						localStorage.removeItem('seleccionado_lugar_desde', '')
						localStorage.removeItem('seleccionado_lugar_hasta', '')
						delete Vue.prototype.$http.defaults.headers.common['Authorization']
					}
				})
				.catch(e => {
					console.log(e.message)
					commit('clearAuthData')
					localStorage.removeItem('expirationDate')
					localStorage.removeItem('token')
					localStorage.removeItem('role')
					localStorage.removeItem('userId')
					localStorage.removeItem('companyId')
					localStorage.removeItem('logo')
					localStorage.removeItem('userEmail')
					localStorage.removeItem('domain')
					localStorage.removeItem('private')
					localStorage.removeItem('office')
					localStorage.removeItem('accounting')
					localStorage.removeItem('seleccionado_lugar_desde', '')
					localStorage.removeItem('seleccionado_lugar_hasta', '')
					delete Vue.prototype.$http.defaults.headers.common['Authorization']
				})
		},
		fillData ({ commit }) {
			const token = localStorage.getItem('token')
			if (!token) {
				return
			}
			const expirationDate = localStorage.getItem('expirationDate')
			const now = new Date()
			if (now >= expirationDate) {
				return
			}

			const userId = localStorage.getItem('userId')
			const role = localStorage.getItem('role')
			const companyId = localStorage.getItem('companyId')
			const logo = localStorage.getItem('logo')
			const userEmail = localStorage.getItem('userEmail')
			const domain = localStorage.getItem('domain')
			Vue.prototype.$http.defaults.headers.common['Authorization'] = 'Bearer ' + token
			// alert("stop")
			// console.log(router.history.current)
			HTTP.get('user/token/' + token)
				.then(response => {
					let res = response.data.data
					//console.log(res)
					if (res) {
						localStorage.setItem('token', res.idToken)
						localStorage.setItem('role', res.role)
						localStorage.setItem('userId', res.localId)
						localStorage.setItem('expirationDate', expirationDate)
						localStorage.setItem('companyId', res.companyId)
						localStorage.setItem('logo', res.logo)
						localStorage.setItem('userEmail', res.userEmail)
						localStorage.setItem('domain', res.domain)
						localStorage.setItem('private', res.private)
						localStorage.setItem('office', JSON.stringify(res.office))
						localStorage.setItem('accounting', JSON.stringify(res.accounting))
						commit('authUser', {
							token: res.idToken,
							userId: res.localId,
							companyId: res.companyId,
							domain: res.domain,
							private: res.private,
							role: res.role,
							logo: res.logo
						})
					} else {
						commit('clearAuthData')
						localStorage.removeItem('expirationDate')
						localStorage.removeItem('token')
						localStorage.removeItem('role')
						localStorage.removeItem('userId')
						localStorage.removeItem('companyId')
						localStorage.removeItem('logo')
						localStorage.removeItem('userEmail')
						localStorage.removeItem('domain')
						localStorage.removeItem('private')
						localStorage.removeItem('office')
						localStorage.removeItem('accounting')
						localStorage.removeItem('seleccionado_lugar_desde', '')
						localStorage.removeItem('seleccionado_lugar_hasta', '')
						delete Vue.prototype.$http.defaults.headers.common['Authorization']
					}
				})
				.catch(e => {
					console.log(e.message)
					commit('clearAuthData')
					localStorage.removeItem('expirationDate')
					localStorage.removeItem('token')
					localStorage.removeItem('role')
					localStorage.removeItem('userId')
					localStorage.removeItem('companyId')
					localStorage.removeItem('logo')
					localStorage.removeItem('userEmail')
					localStorage.removeItem('domain')
					localStorage.removeItem('private')
					localStorage.removeItem('office')
					localStorage.removeItem('accounting')
					localStorage.removeItem('seleccionado_lugar_desde', '')
					localStorage.removeItem('seleccionado_lugar_hasta', '')
					delete Vue.prototype.$http.defaults.headers.common['Authorization']
					// router.replace('/account/login')
				})

			// router.replace('/admin')
		},
		logout ({ commit }) {
			// console.log('Vamos a salir')
			commit('clearAuthData')
			localStorage.removeItem('expirationDate')
			localStorage.removeItem('token')
			localStorage.removeItem('role')
			localStorage.removeItem('userId')
			localStorage.removeItem('companyId')
			localStorage.removeItem('logo')
			localStorage.removeItem('userEmail')
			localStorage.removeItem('domain')
			localStorage.removeItem('private')
			localStorage.removeItem('office')
			localStorage.removeItem('accounting')
			localStorage.removeItem('seleccionado_lugar_desde', '')
			localStorage.removeItem('seleccionado_lugar_hasta', '')
			delete Vue.prototype.$http.defaults.headers.common['Authorization']
			router.replace('/account/login')
		},
		storeUser ({ commit, state }, userData) {
			if (!state.idToken) {
				return
			}
			HTTP.post('/users.json' + '?auth=' + state.idToken, userData)
				.then(res => console.log(res))
				.catch(error => console.log(error))
		},
		fetchUser ({ commit, state }) {
			if (!state.idToken) {
				return
			}
			HTTP.get('/users.json' + '?auth=' + state.idToken)
				.then(res => {
					//console.log(res)
					const data = res.data
					const users = []
					for (let key in data) {
						const user = data[key]
						user.id = key
						users.push(user)
					}
					console.log(users)
					commit('storeUser', users[0])
				})
				.catch(error => console.log(error))
		}
	},
	getters: {
		user (state) {
			return state.user
		},
		isAuthenticated (state) {
			return state.idToken !== null
		},
		domain (state) {
			return state.domain
		}
	}
})
