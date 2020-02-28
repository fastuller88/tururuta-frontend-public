<template>
	<div id="timeTable">
		<Menu></Menu>
		<div id="menuTabs" class="header">
			<div class="container-lg">
				<v-container py-3 pl-4>
					<v-layout row wrap>
						<v-flex xs12>
            <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
              Administración ·
            </router-link>  							
							<router-link :to="COMPANY_DOMAIN+'/admin/timetable/list-timetable'"  class="headline link">
								Mis Planificaciones ·
							</router-link>
							<router-link to="#"  class="headline link">
							{{ data.name }}<br />
							</router-link>
						</v-flex>
					</v-layout>
				</v-container>
			</div>
		</div>
		<div class="container-lg">
			<v-container grid-list-md>
				<v-layout row wrap justify-center align-center>
					<v-flex text-xs-left xs2 sm1>
						<v-btn
							round
							outline
							color="primaryold"
							class="white--text"
							@click.native="today"
							>Hoy</v-btn
						>
					</v-flex>
					<v-flex ml-4 xs4 sm2>
						<v-btn
							fab
							outline
							dark
							small
							color="primaryold"
							@click.native="prevMonth"
						>
							<v-icon dark>chevron_left</v-icon>
						</v-btn>
						<v-btn
							fab
							outline
							dark
							small
							color="primaryold"
							@click.native="nextMonth"
						>
							<v-icon dark>chevron_right</v-icon>
						</v-btn>
					</v-flex>
					<v-flex xs12 sm6>
						<span class="headline">{{ date }}</span>
					</v-flex>
					<v-flex text-xs-right xs12 sm2>
						<v-select
							outline
							color="primaryold"
							hide-details
							light
							dense
						
							:items="items"
							item-text="text"
							item-value="value"
							return-objet
							v-model="vistaSelected"
							single-line
						></v-select>
					</v-flex>
					<v-flex xs12 mt-2>
						<small class="gris--text">Haz click sobre un día para ver las opciones. Puedes seleccionar un rango de día para aplicar una plantilla (grupo de recorridos) o eliminar los recorridos de estas fechas.<br/>Haz oble click sobre un día para configurar los recorridos de este día.</small>
					</v-flex>
					<v-flex xs12 pa-3>
						<calendar
							style="height: 600px;"
							ref="tuiCalendar"
							:daynames="daynamesList"
							:schedules="scheduleList"
							:view="view"
							:taskView="taskView"
							:scheduleView="scheduleView"
							:theme="theme"
							:week="week"
							:month="month"
							:disableDblClick="disableDblClick"
							:isReadOnly="isReadOnly"
							:template="templateCal"
							:useCreationPopup="useCreationPopup"
							:useDetailPopup="useDetailPopup"
							@beforeCreateSchedule="onBeforeCreateSchedule"
							@beforeUpdateSchedule="onBeforeUpdateSchedule"
							@clickDayname="onClickDayname"
						/>
					</v-flex>
				</v-layout>
			</v-container>
		</div>

		<v-dialog v-model="dialog" max-width="700" persistent>
			<v-card>
				<v-card-title class="headline"
					>Configurar días seleccionados</v-card-title
				>
				<v-card-text>
					<v-layout row wrap justify-center align-center>
						<v-flex xs12 v-if="$can('update', 'timetables')">
							<span class="body-1 highlighted">Plantillas disponibles</span>
						</v-flex>
						<v-flex xs12 v-if="$can('update', 'timetables')">
							<v-autocomplete
								single-line
								@input="handleChange"
								outline
								:items="listTemplates"
								return-object
								v-model="template"
								item-text="name"
								item-value="_id"
								label="Plantilla ..."
								clearable
								return-object
							>
								<template slot="no-data">
									<v-list-tile>
										<v-list-tile-title> Sin resultados </v-list-tile-title>
									</v-list-tile>
								</template>
								<template slot="item" slot-scope="{ item, tile }">
									<v-list-tile-avatar
										color="indigo"
										class="headline font-weight-light white--text"
									>
										{{ item.name ? item.name.charAt(0) : "" }}
									</v-list-tile-avatar>
									<v-list-tile-content>
										<v-list-tile-title v-text="item.name"></v-list-tile-title>
										<v-list-tile-sub-title
											v-text="item.tours.length + ' horarios'"
										></v-list-tile-sub-title>
										<v-list-tile-sub-title
											class="caption"
											v-text="item.trayecto_corto"
										></v-list-tile-sub-title>
									</v-list-tile-content>
									<v-list-tile-action>
										<v-icon>mdi-coin</v-icon>
									</v-list-tile-action>
								</template>
							</v-autocomplete>
						</v-flex>
					</v-layout>
				</v-card-text>
				<v-card-actions>
					<v-layout row wrap>
					<v-btn class="button-secondary" @click.native="cancelCreateSchedule"
						>Cancelar</v-btn
					>
					<v-spacer></v-spacer>
					<v-btn
						v-if="$can('delete', 'timetables')"
						class="button-destruction"
						@click.native="
							dialogDelete = true;
							dialog = false;
						"
						:disabled="template !== null"
						>Eliminar</v-btn
					>
					<v-btn
						v-if="$can('update', 'timetables')"
						class="button-completion"
						@click.native="acceptCreateSchedule"
						:disabled="template == null"
						>Aplicar Plantilla</v-btn>
					<v-btn
						:disabled="template !== null"
						v-if="justOneDay"
						class="button-completion"
						flat="flat"
						@click.native="linkToDay">
              <v-tooltip bottom max-width="200" color="primaryold">
                <span slot="activator" class="highlighted"
                >Planificar</span>
                <span>Configurar este día. También puedes hacer doble click sobre el día en calendario.</span>
							</v-tooltip>


						</v-btn>
				</v-layout>
           </v-card-actions>

				</v-card-actions>
			</v-card>
		</v-dialog>
		<v-dialog v-model="dialogDelete" max-width="500" persistent>
			<v-card>
				<v-card-title class="headline"><v-icon x-large color="info2" class="mr-2">info</v-icon>Aviso</v-card-title>
				<v-card-text
					><span>
					¿Esta seguro de eliminar los horarios de estos días?</span><br/><br/>
					<strong>Importante:</strong><span> Si hay boletos reservados en algúnos horarios, el sistema rechazará la eliminación de estos horarios. En este caso primero tendrás que reasignar las reservas a un horario diferente</span>
					</v-card-text
				>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="btndialog" flat="flat" @click.native="cancelDelete"
						>Cancelar</v-btn
					>
					<v-btn color="btndialog" flat="flat" @click.native="deleteDay"
						>Aceptar</v-btn
					>
				</v-card-actions>
			</v-card>
		</v-dialog>

		<v-dialog v-model="isCompleted" max-width="500" persistent>
			<v-layout justify-center align-center row wrap class="box-no-result">
				<v-flex xs12 text-xs-center>
					<v-progress-circular indeterminate color="gris"></v-progress-circular>
					<v-flex xs12 text-xs-center mt-1>
						<span class="gris--text">Actualizando datos...</span>
					</v-flex>
				</v-flex>
			</v-layout>
		</v-dialog>
	</div>
</template>

<script scoped>
require("../../../../static/css/style.css");
var _ = require("lodash");

import "tui-calendar/dist/tui-calendar.css";
import { Calendar } from "@toast-ui/vue-calendar";
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN, OPEN_CALENDAR} from "../../../app.config";
import store from "../../../store";
import MenuTabs from "./MenuTimeTableTabs";
const moment = require("moment");
moment.locale("es");
export default {
	name: "time-table",
	components: {
		Menu,
		MenuTabs,
		calendar: Calendar
		//ViewCardRoute
	},
	data() {
		return {
			COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
			dayClk: '',
			justOneDay: false,
			isCompleted: true,
			dialogDelete: false,
			vistaSelected: { text: "Mensual", value: "month" },
			items: [
				{ text: "Diario", value: "day" },
				{ text: "Semanal", value: "week" },
				{ text: "Mensual", value: "month" }
			],
			listShed: [],
			template: null,
			rules: {
				required: value => !!value || "Requerido",
			},
			listTemplates: [],
			listTours: [],
			lisToursChanged: [],
			data: [],
			timeTableId: "",
			eventLauchend: null,
			shed: "",
			dialog: false,
			date: "",
			daynamesList: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
			calendarList: [
				{
					id: "0",
					name: "Template",
					bgColor: "#000"
				},
				{
					id: "1",
					name: "Template 2",
					bgColor: "#000"
				}
			],
			scheduleList: [],
			view: "month",
			taskView: false,
			scheduleView: ["time"],
			theme: {
				"month.dayname.height": "30px",
				"month.dayname.borderLeft": "1px transparent #ff0000",
				"month.dayname.textAlign": "center",
				"week.today.color": "#333",
				"week.daygridLeft.width": "100px",
				"week.timegridLeft.width": "100px"
			},
			week: {
				showTimezoneCollapseButton: true,
				timezonesCollapsed: false,
				daynames: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
				startDayOfWeek: 1
			},
			month: {
				daynames: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
				startDayOfWeek: 1,
				isAlways6Week: false,
				moreLayerSize: {
					height: "auto"
				}
			},
			timezones: [],
			disableDblClick: false,
			isReadOnly: false,
			templateCal: {
				// milestone: function(schedule) {
				//     return '<span style="color:red;"><i class="fa fa-flag"></i> ' + schedule.title + '</span>';
				// },
				// milestoneTitle: function() {
				//     return 'Milestone';
				// },
				// task: function(schedule) {
				//     return '&nbsp;&nbsp;#' + schedule.title;
				// },
				// taskTitle: function() {
				//     return '<label><input type="checkbox" />Task</label>';
				// },
				// allday: function(schedule) {
				//     return schedule.title + ' <i class="fa fa-refresh"></i>';
				// },
				// alldayTitle: function() {
				//     return 'All Day';
				// },
				time: function(schedule) {
					//return schedule.title + ' <span></span>' + schedule.start;
					//return schedule.title + ' <i class="fa fa-refresh"></i>';
					return `<span style="background-color:${
						schedule.color
					}; border-radius:2px" class="tui-full-calendar-weekday-schedule-title white--text">${
						schedule.title
					}</span>`;
				},

				// monthMoreClose: function() {
				//     return '<i class="fa fa-close"></i>';
				// },

				monthGridHeaderExceed: function(hiddenSchedules) {
					return (
						'<span class="tui-full-calendar-weekday-grid-more-schedules"> ver ' +
						hiddenSchedules +
						" más</span>"
					);
				}

				// monthGridFooter: function() {
				//     return '<div class="calendar-new-schedule-button">New Schedule</div>';
				// },

				// monthGridFooterExceed: function(hiddenSchedules) {
				//     return '<span class="calendar-footer-more-schedules">+ See ' + hiddenSchedules + ' more events</span>';
				// },
				// weekDayname: function(dayname) {
				//     return '<span class="calendar-week-dayname-name">' + dayname.dayName + '</span><br><span class="calendar-week-dayname-date">' + dayname.date + '</span>';
				// },
				// monthDayname: function(dayname) {
				//     return '<span class="calendar-week-dayname-name">' + dayname.label + '</span>';
				// },
				// timegridDisplayPrimayTime: function(time) {
				//     var meridiem = time.hour < 12 ? 'am' : 'pm';

				//     return time.hour + ' ' + meridiem;
				// },
				// timegridDisplayTime: function(time) {
				//     return time.hour + ':' + time.minutes;
				// },
				// goingDuration: function(model) {
				//     var goingDuration = model.goingDuration;
				//     var hour = parseInt(goingDuration / SIXTY_MINUTES, 10);
				//     var minutes = goingDuration % SIXTY_MINUTES;

				//     return 'GoingTime ' + hour + ':' + minutes;
				// },
				// comingDuration: function(model) {
				//     var goingDuration = model.goingDuration;
				//     var hour = parseInt(goingDuration / SIXTY_MINUTES, 10);
				//     var minutes = goingDuration % SIXTY_MINUTES;

				//     return 'ComingTime ' + hour + ':' + minutes;
				// },
				// popupDetailRepeat: function(model) {
				//     return model.recurrenceRule;
				// },
				// popupDetailBody: function(model) {
				//     return model.body;
				// }
			},
			useCreationPopup: false,
			useDetailPopup: false
		};
	},
	filters: {},
	computed: {},
	watch: {
		vistaSelected: function(val){
			this.view = val;
		}
	},
	methods: {
		linkToDay(){
			console.log(`/admin/timetable/${this.timeTableId}/day/${this.dayClk}`)
			this.$router.push(this.COMPANY_DOMAIN+`/admin/timetable/${this.timeTableId}/day/${this.dayClk}`);
		},
		cancelDelete() {
			this.dialogDelete = false;
			this.eventLauchend.guide.clearGuideElement();
		},
		deleteDay() {
			this.$Progress.start();
			this.dialogDelete = false;
			this.isCompleted = true;
			this.eventLauchend.guide.clearGuideElement();
			let listDays = [];
			let start = moment(this.eventLauchend.start._date);
			let end = moment(this.eventLauchend.end._date);
			let numberDays = end.diff(start, "days") + 1;
			for (let i = 0; i < numberDays; i++) {
				let day = moment(start).add(i, "days");
				if(day.format("DD-MM-YYYY") == moment().format("DD-MM-YYYY") || day.isAfter(moment()))
						listDays.push(day.format("DD-MM-YYYY"));
			}

			//console.log(listDays);

			let data = {
				companyId: this.companyId,
				timetableId: this.timeTableId,
				dates: listDays
			};
			if(listDays.length > 0){
				HTTP.post("admin/timetable/delete", data)
					.then(res => {
						if (res.status == 200) {
							this.scheduleList = [];
							this.$Progress.finish();
							this.cargarCompany();
						}
					})
					.catch(err => {
						this.isCompleted = false;
						console.log(err);
						this.$Progress.fail();
						this.$store.dispatch('emitError', err);
					});
				} else{
					this.isCompleted = false;
					this.$Progress.finish();
				}
		},
		handleChangeVista() {
			//console.log(this.vistaSelected.value)
			//this.view = this.vistaSelected.value;
		},
		handleChange() {},
		getDate() {
			const fecha = this.$refs.tuiCalendar.invoke("getDate");
			this.date = "";
			this.date = moment(fecha._date)
				.format("MMMM YYYY")
				.toUpperCase();
		},
		today() {
			this.$refs.tuiCalendar.invoke("today");
			this.getDate();
		},
		nextMonth() {
			this.$refs.tuiCalendar.invoke("next");
			let date = this.$refs.tuiCalendar.invoke("getDate");
			this.getDate();
		},
		prevMonth() {
			this.$refs.tuiCalendar.invoke("prev");
			this.getDate();
		},
		cancelCreateSchedule() {
			//this.$refs.tuiCalendar.invoke('clear');
			//this.$refs.tuiCalendar.invoke('clearGuideElement');
			this.eventLauchend.guide.clearGuideElement();
			this.dialog = false;
			this.template = null;
		},
		toursToShedule(list) {
			// 	start: "2018-12-18T22:30:00+09:00",
			//console.log(list);
			_.each(list, tour => {
				this.shed = {
					id: this.scheduleList.length,
					calendarId: "1",
					title: tour.departure + " " + tour.route.name,
					//isAllDay : true,
					category: "time",
					dueDateClass: "",
					start: tour.date,
					end: tour.date,
					bgColor: tour.route.color,
					color: tour.route.color,
					borderColor: tour.route.color
				};
				this.scheduleList.push(this.shed);
			});
		},
		generateToursInday(start, end) {
			this.listTours = this.template.tours;
			let numberDays = end.diff(start, "days") + 1;
			var listaS = [];
			for (let i = 0; i < numberDays; i++) {
				_.each(this.listTours, tour => {
					let day = moment(start).add(i, "days");
					let horas = tour.departure.split(":")[0];
					let minutos = tour.departure.split(":")[1];
					let dateTi = day.add(horas, "h").add(minutos, "m");
					let newTour = {
						date: dateTi.format(),
						shortdate: dateTi.format("YYYY-MM-DD"),
						departure: tour.departure,
						lead: tour.lead,
						overbooking: tour.overbooking,
						prices: tour.prices, //este es el precio del tour y no de la ruta
						route: tour.route,
						_id: tour._id
					};
					if(OPEN_CALENDAR) console.log("permitido aplciar en el pasado")
					if(newTour.shortdate >= moment().format("YYYY-MM-DD") || OPEN_CALENDAR)
							listaS.push(newTour);
				});
			}
			this.listShed = listaS;
		},
		acceptCreateSchedule() {
			let start = this.eventLauchend.start._date;
			let end = this.eventLauchend.end._date;
			//console.log(start);
			let startIn = moment(start);
			startIn = startIn.format("MM-DD-YY");
			//console.log(startIn);
			const endIn = moment(end);
			this.generateToursInday(startIn, endIn);
			this.submit();
		},
		onBeforeUpdateSchedule: function(e) {
			//console.log("beforeUpdateSchedule", e);
			e.schedule.start = e.start;
			e.schedule.end = e.end;
			//cal.updateSchedule(e.schedule.id, e.schedule.calendarId, e.schedule);
		},
		onBeforeCreateSchedule(event) {
			this.eventLauchend = event;
			let start = this.dayClk = moment(this.eventLauchend.start._date).format("DD-MM-YYYY");
			let end = moment(this.eventLauchend.end._date).format("DD-MM-YYYY");
			this.justOneDay = start == end;

			var triggerEventName = event.triggerEventName;
			//console.log(triggerEventName);
			if (triggerEventName !== "dblclick") this.dialog = true;
			else if (triggerEventName === "dblclick") {
				let dayClicked = moment(event.start._date).format("DD-MM-YYYY");
				//console.log(dayClicked);
				event.guide.clearGuideElement();

				if(moment(event.start._date).format("DD-MM-YYYY") == moment().format("DD-MM-YYYY")
					|| moment(event.start._date).isAfter(moment())){
					this.$router.push(
						this.COMPANY_DOMAIN+`/admin/timetable/${this.timeTableId}/day/${dayClicked}`
					);
				}
			}
			/*
			var startTime = event.start;
			var endTime = event.end;
			var isAllDay = event.isAllDay;
			var guide = event.guide;


*/

			//var schedule;

			//console.log(startTime);

			//this.$refs.tuiCalendar.invoke('createSchedules('+[schedule]+')');
		},
		onClickDayname(e) {
			//console.log("dat", e);
		},
		submit() {
			this.dialog = false;
			this.isCompleted = true;
			//console.log(this.listShed);
			let data = {
				companyId: this.companyId,
				timetableId: this.timeTableId,
				data: this.listShed
			};
			//console.log(this.listShed);
			//this.toursToShedule();
			this.eventLauchend.guide.clearGuideElement();

			HTTP.post("admin/tours/new", data)
				.then(res => {
					if (res.status == 200) {
						this.template = null;
						//console.log(res.data);
						//this.scheduleList = [];
						this.toursToShedule(this.listShed);
						this.isCompleted = false;
						//this.cargarCompany();
					}
				})
				.catch(err => {
					console.log(err);
					this.isCompleted = false;
					this.$store.dispatch('emitError', err);
				});
		},
		cargarTemplates() {
			HTTP.get(`company/find/${this.companyId}`)
				.then(response => {
					let data = response.data;
					this.listTemplates = data.templates;
					//console.log(this.listTemplates)
				})
				.catch(e => {
					console.log(e);
				});
		},
		cargarCompany() {
			//console.log(this.timeTableId);
			this.$Progress.start();
			HTTP.get(`admin/find/tours/${this.companyId}/${this.timeTableId}`)
				.then(response => {
					let result = response.data;
					this.data = [];
					this.data = result.data;
					//this.scheduleList = this.data.tours;
					//console.log(this.data);
					this.toursToShedule(this.data.tours);
					this.cargarTemplates();
					this.isCompleted = false;
					this.$Progress.finish();
				})
				.catch(e => {
					console.log(e);
					this.$Progress.fail();
					this.$router.replace("/admin/timetable/edit/NotFound/404");
				});
		}
	},
	created() {
		this.timeTableId = this.$route.params.id;
		this.companyId = localStorage.getItem("companyId");
		this.cargarCompany();
		this.template = null;
	},
	mounted() {
		this.getDate();
	}
};
</script>

<style>
.tui-full-calendar-weekday-grid-line
	.tui-full-calendar-weekday-grid-more-schedules {
	color: #2c1def !important;
}
.tui-full-calendar-weekday-schedule-bullet {
	width: 0 !important;
}
.tui-full-calendar-month-week-item .tui-full-calendar-weekday-schedule {
	margin: 0 0 10 10px;
}
.tui-full-calendar-month-more {
	min-height: 250px !important;
}
.header{
	background-color: #fafbfc ! important;
	border-bottom: 1px solid #e1e4e8 ! important;
}
</style>
