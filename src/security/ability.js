import { AbilityBuilder } from '@casl/ability'

/**
 * Defines how to detect object's type: https://stalniy.github.io/casl/abilities/2017/07/20/define-abilities.html
 */
function subjectName (item) {
	// console.log("---"+item)
	if (!item || typeof item === 'string') {
		return item
	}

	return item.__type
}

export default AbilityBuilder.define({ subjectName }, can => {
	let role = localStorage.getItem('role')
	// console.log("este esl el rol"+role);
	if (role == 'administrator') {
  	can(['read', 'create', 'delete', 'update'], 'places')
  	can(['read', 'create', 'delete', 'update'], 'routes')
  	can(['read', 'create', 'delete', 'update'], 'prices')
  	can(['read', 'create', 'delete', 'update'], 'drivers')
  	can(['read', 'create', 'delete', 'update'], 'offices')
  	can(['read', 'create', 'delete', 'update'], 'transports')
  	can(['read', 'create', 'delete', 'update'], 'templates')
  	can(['read', 'create', 'delete', 'update'], 'timetables')
		can(['read', 'create', 'delete', 'update'], 'settings')
  	can(['read', 'create', 'delete', 'update'], 'users')
  	can(['read', 'create', 'delete', 'update', 'cancel'], 'tickets')
	} else if (role == 'agent') {
  	can(['read'], 'transports')
  	can(['read', 'create', 'delete', 'update'], 'drivers')
  	can(['read'], 'timetables')
  	can(['read'], 'offices')
  	can(['read', 'cancel'], 'tickets')
	} else {
		console.log('No hay rol')
	}
	// can(['update', 'delete'], 'Todo', { assignee: 'me' })
})
