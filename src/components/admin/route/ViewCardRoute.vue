<template>
	<div id="viewCardRoute">
		<v-layout justify-center align-center row wrap mt-1>
			<v-flex xs9 mb-1>
				<!-- <el-button class="headline negro--text" type="text">{{trayecto[0].name}}</el-button> -->
				<router-link :to="link" class="headline link">
						<span v-for="(stop, index) in trayecto[0].stops">
							{{ stop.county }}
							<span v-if="index < trayecto[0].stops.length - 1"> - </span></span
						>
				</router-link>
				<v-chip
					small
					:color="trayecto[0].color"
					text-color="white"
					class="ml-3"
					>{{ trayecto[0].name }}</v-chip
				><br />

				<div class="caption gris--text">
					<span v-for="(stop, index) in trayecto[0].stops">
						{{ stop.name }}
						<span v-if="index < trayecto[0].stops.length - 1"> - </span></span
					>
				</div>
			</v-flex>
			<v-flex xs3 text-xs-right>
				<!-- 	       	<v-btn class='pa-0 ma-0' small icon @click.native="isVisibleDetalles = !isVisibleDetalles">
	         		<v-icon color="negro">{{ isVisibleDetalles ?  'keyboard_arrow_up' : 'keyboard_arrow_down'  }}</v-icon>
	       	</v-btn> -->
				<v-btn v-if="$can('update', 'routes')"  small flat @click.native="editar">
					<v-icon class="px-2" small color="gris2">edit</v-icon
					><span class="gris2--text caption">Editar</span>
				</v-btn>
				<v-btn v-if="$can('delete', 'routes')"  small flat @click.native="eliminar">
					<v-icon class="px-2" small color="gris2">clear</v-icon
					><span class="gris2--text caption">ELiminar</span>
				</v-btn>
			</v-flex>
			<v-flex xs12 mt-0>
				<span class="counter-paradas">{{ trayecto[0].stops.length - 2 }}</span>
				<span class="mr-3">{{
					trayecto[0].stops.length - 2 === 1 ? "Parada" : "Paradas"
				}}</span>
				<span class="counter-tramos">{{ trayecto[0].tracks.length }}</span>
				<span class="mr-3">{{
					trayecto[0].tracks.length === 1 ? "Tramo" : "Tramos"
				}}</span>
				<span v-if="trayecto[0].tracks[0].prices" class="counter-horarios">{{
					trayecto[0].tracks[0].prices.length
				}}</span>
				<router-link :to="COMPANY_DOMAIN+'/admin/route/' + trayecto[0]._id + '/prices'" class="link">
					<span v-if="trayecto[0].tracks[0].prices" class="mr-3">{{
						trayecto[0].tracks.length === 1
							? "Modelos de precios"
							: "Modelo de precios"
					}}</span>
				</router-link>
			</v-flex>
			<!-- 				<v-layout
        justify-center
        align-center
        row
        wrap
        pa-0
        ma-0
				v-if="isVisibleDetalles">
				<v-flex xs12 mt-4>
					<v-layout row wrap>
						<v-flex xs5 class="body-2">
							<h3 class="gris--text">Tramos</h3>
						</v-flex>
						<v-flex xs2>
							<h3 class="gris--text">Tiempo (hrs)</h3>
						</v-flex>
						<v-flex xs2>
							<h3 class="gris--text">Precio</h3>
						</v-flex>
					</v-layout>
				</v-flex>
				<v-flex xs12>
					<v-layout row wrap v-for="horario in trayecto[0].tracks" :key="trayecto._id">
						<v-flex xs5 class="body-2 gris--text">
							<span>{{horario.tramo}}</span><br/>
							<small v-if="horario.tramo != horario.tramo_corto">{{horario.tramo_corto}}</small>
						</v-flex>
						<v-flex xs2 class="body-2 gris--text">
							<span>{{horario.duracion_horas}}:{{horario.duracion_minutos}}</span><br/>
						</v-flex>

						<v-flex xs2 class="body-2 gris--text">
							{{horario.isreservable  === true ? 'Es posible reservar' : 'No es posible reservar'}}
						</v-flex>
					</v-layout>
				</v-flex>

			<v-flex xs12 text-xs-right>
	       	<v-btn small  @click.native="eliminar">
	         		<v-icon small color="negro" class="mr-1">delete</v-icon><span class="negro--text">ELiminar</span>
	       	</v-btn>
			</v-flex>
			</v-layout> -->

			<v-flex xs12 mt-3 pa-0> <v-divider></v-divider> </v-flex>
		</v-layout>
	</div>
</template>

<script>
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
require("../../../../static/css/style.css");

var _ = require("lodash");
export default {
	name: "view-card-route",
	components: {},
	props: ["trayecto"],
	data() {
		return {
			COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
			dialog: false,
			isVisibleDetalles: false,
			daysOfWeek: [
				"Lunes",
				"Martes",
				"Miércoles",
				"Jueves",
				"Viernes",
				"Sábado",
				"Domingo"
			]
		};
	},
	computed: {
		link: function() {
			let l =  this.COMPANY_DOMAIN+"/admin/route/" + this.trayecto[0]._id;
			//console.log(l)
			return l;
		}
	},
	methods: {
		verificarSiExiste(dayOfWeek, ArrayDaysOfWek) {
			let respuesta = false;
			_.forEach(ArrayDaysOfWek, function(value) {
				if (value == dayOfWeek) {
					respuesta = true;
				}
			});
			return respuesta;
		},
		eliminar() {
			let data = {
				id: this.trayecto[0]._id,
				name: this.trayecto[0].name
			};
			this.$emit("delete", data);
		},
		editar() {
			this.$router.push(this.COMPANY_DOMAIN+"/admin/routes/new?route=" + this.trayecto[0]._id);
		}
	},

	created() {}
};
</script>

<style scoped>
.box-day-week-active {
	width: 14px;
	height: 14px;
	margin-right: 2px;
	background: #239a3b;
	/*background: #79589F;*/
}
.box-day-week-inactive {
	width: 14px;
	height: 14px;
	margin-right: 2px;
	background: #ebedf0;
}
.very-small {
	font-size: 10px;
	fill: #767676;
	margin-right: 13px;
}
</style>
