import Vue from 'vue'
import Router from 'vue-router'
import store from '../store'

Vue.use(Router)

const routerOptions = [
	{
  		path: '/',
  		meta: 'public',
		component: 'InfoCompanies'

	},
	{
  		path: '/features',
  		meta: 'public',
		component: 'Features'

	},
	{
	  	path: '/about',
	  	meta: 'public',
	  	component: 'we/About'
	},
	{
		path: '/infocom',
		meta: 'public',
		component: 'InfoCompanies'
	},
	{
		path: '/companies',
		meta: 'public',
		component: 'Companies'
	},
	// {
	// 	path: '/docs',
	// 	meta: 'both',
	// 	component: 'Docs'
	// }

	{
		path: '/faq',
		meta: 'both',
		component: 'Faq'
	},
	{
		path: '/:company/admin/booking/tour/:idTour/track/:idTrack',
		component: 'admin/booking/Booking',
		name: "booking"
	},
	{
		path: '/about-us',
		meta: 'both',
		component: 'we/AboutUs'
	},
	{
		path: '/terms',
		meta: 'both',
		component: 'we/Terms'
	},
	{
		path: '/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/' +
    'isvuelta/:isvuelta/fvuelta/:fecha_vuelta/adultos/:adultos/manana/:ismanana/tarde/:istarde/noche/:isnoche',
		component: 'ResultadoBusqueda'
	},
	{
		path: '/:company/dashboard',
		component: 'admin/Dashboard'
	},
	{
		path: '/:company/admin',
		component: 'admin/dashboard/Dashboard'
	},
	{
		path: '/:company/admin/routes/new',
		component: 'admin/CreateRoute'
	},
	{
		path: '/:company/admin/schedule/search',
		component: 'admin/schedule/SearchSchedule'

	},
	{
		path: '/:company/admin/places/new',
		component: 'admin/places/NewPlace'

	},
	{
		path: '/:company/admin/places',
		component: 'admin/places/ListPlaces'

	},
	{
		path: '/:company/admin/office/new',
		component: 'admin/office/NewOffice'
	},
	{
		path: '/:company/admin/routes/list-routes',
		component: 'admin/route/ListRoutesCompany'
	},
	{
		path: '/:company/admin/units/list-unit',
		component: 'admin/units/ListUnits'
	},
	{
		path: '/:company/admin/drivers/list-driver',
		component: 'admin/drivers/ListDrivers'
	},	
	{
		path: '/:company/admin/offices/list-office',
		component: 'admin/office/ListOffices'
	},		
	{
		path: '/:company/admin/template/list-templates',
		component: 'admin/template/ListTemplates'
	},
	{
		path: '/:company/admin/template/new-template',
		component: 'admin/template/NewTemplate'
	},

	{
		path: '/:company/admin/price/list-prices',
		component: 'admin/price/ListPrices'
	},
	{
		path: '/:company/admin/price/new-price',
		component: 'admin/price/NewPrice'
	},
	{
		path: '/:company/admin/route/:route',
		component: 'admin/route/tabs/RouteTab'
	},
	{
		path: '/:company/admin/route/:route/prices',
		component: 'admin/route/tabs/PriceTab'
	},
	{
		path: '/:company/admin/route/:route/price/:id',
		component: 'admin/route/tabs/ViewPriceTab'
	},
	{
		path: '/:company/admin/route/:route/prices/new',
		component: 'admin/route/tabs/NewPriceTab'
	},
	{
		path: '/:company/admin/timetable/list-timetable',
		component: 'admin/timetable/ListTimeTables'
	},
	{
		path: '/:company/admin/timetable/:id/edit',
		component: 'admin/timetable/TimeTable'
	},
	{
		path: '/:company/admin/timetable/:id/day/:date',
		component: 'admin/timetable/DayTimeTable'
	},
	{
		path: '/:company/admin/tickets',
		component: 'admin/ticket/ListTickets'
	},
	{
		path: '/:company/admin/tour/:idTour/ticket/:idTicket/edit',
		component: 'admin/ticket/EditTicket'
	},
	{
		path: '/:company/admin/settings/profile',
		component: 'admin/settings/ProfileSettings'
	},
	{
		path: '/:company/admin/settings/company',
		component: 'admin/settings/CompanySettings'
	},
	{
		path: '/:company/admin/settings/content',
		component: 'admin/settings/ContentSettings'
	},
	{
		path: '/:company/admin/settings/payout',
		component: 'admin/settings/PayoutSettings'
	},
	{
		path: '/:company/admin/settings/accounting',
		component: 'admin/settings/AccountingSettings'
	},	
	{
		path: '/:company/admin/users',
		component: 'admin/users/ListUsers'
	},

	{
		path: '/timeout',
		component: 'Timeout'
	},
	{
		path: '/account/signup',
		meta: 'public',
		component: 'account/Signup'

	},
	{
		path: '/account/login',
		meta: 'public',
		component: 'account/Login'
	},
	{
		path: '/account/reset-password',
		meta: 'public',
		component: 'account/ResetPassword'
	},
	{
		path: '/account/reset',
		meta: 'public',
		component: 'account/ConfirmReset'
	},
	{
		path: '/account/invite',
		meta: 'public',
		component: 'account/ChangePasswordGuest'
	},
	{
		path: '/:company/admin/shipment/:idTour/:idTrack',
		component: 'admin/shipment/NewShipment'
	},
	{
		path: '/:company/admin/shipments',
		component: 'admin/shipment/ListShipment'
	},			
	{
  	path: '*',
  	meta: 'both',
  	name: '404',
  	component: 'NotFound'
	},
//////////////////////DOCS/////////////////////
	{
		path: '/doc/',
		meta: 'both',
		component: 'doc/MainDoc'
	},	

	{
		path: '/doc/places',
		meta: 'both',
		component: 'doc/PlaceDoc'
	},	
	{
		path: '/doc/routes',
		meta: 'both',
		component: 'doc/RouteDoc'
	},		
	{
		path: '/doc/prices',
		meta: 'both',
		component: 'doc/PriceDoc'
	},		
	{
		path: '/doc/transport',
		meta: 'both',
		component: 'doc/TransportDoc'
	},		
	{
		path: '/doc/templates',
		meta: 'both',
		component: 'doc/TemplateDoc'
	},		
	{
		path: '/doc/timetables',
		meta: 'both',
		component: 'doc/TimeTableDoc'
	},	
	{
		path: '/doc/users',
		meta: 'both',
		component: 'doc/UserDoc'
	},
		{
		path: '/doc/ticketshop',
		meta: 'both',
		component: 'doc/TicketShopDoc'
	},										
		{
		path: '/doc/ticket',
		meta: 'both',
		component: 'doc/TicketDoc'
	},										
		{
		path: '/doc/tablero',
		meta: 'both',
		component: 'doc/DashboardDoc'
	},	
		{
		path: '/doc/profile',
		meta: 'both',
		component: 'doc/ProfileDoc'
	},
		{
		path: '/doc/company',
		meta: 'both',
		component: 'doc/CompanyDoc'
	},
		{
		path: '/doc/payout',
		meta: 'both',
		component: 'doc/PayoutDoc'
	},
		{
		path: '/doc/terms',
		meta: 'both',
		component: 'doc/TermsDoc'
	},																			
//////////////////////////////////////////////





]

const routes = routerOptions.map(route => {
	return {
		...route,
		component: () => import(`@/components/${route.component}.vue`)
	}
})

// let domain = localStorage.getItem('domain') !=null ? ('/' + localStorage.getItem('domain')): 'nada';

export default new Router({
	routes,
	base: '/',
	mode: 'history'
})
