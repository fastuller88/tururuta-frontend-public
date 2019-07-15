<template>
	<div>
		<v-card flat class="font-weight-thin">
			<v-layout row wrap px-2>
				<v-flex xs1>
					<el-button  type="text" @click="$emit('hanlderTicketSelected', data)">
						<span class="blue--text font-weight-thin text-uppercase" >{{data.ticket_code}}</span>
					</el-button>
				</v-flex>
				<v-flex xs2 text-xs-center>
					<span>{{convertDate(data.date_created)}}</span>
				</v-flex>
				<v-flex xs2>
					<span>{{data.track.cities}}</span><br/>
					<!-- <small class="gris--text">{{data.name}}</small><br/> -->
					<small class="gris--text">{{data.route.name}}</small><br/>
					<small class="gris--text">Partida: {{convertFormatDate(data.shortdate)}}</small><br/>
					<small class="gris--text">Hora: {{data.departure}}</small><br/>
					<v-icon size=11 :color="data.unity ? data.unity.color : ''">fas fa-rocket</v-icon>
					<small class="gris--text">{{data.unity.number}}</small><br/>

				</v-flex>
				<v-flex xs1>
					<v-layout wrap row>
						<v-flex xs12 text-xs-center>
							<span class="subheading green--text">{{data.currency.symbol}} {{data.payments && data.payments.length > 0 ? data.payments[0].total : ''}}</span>
						</v-flex>
						<v-flex x12 text-xs-center>
							<span :class="getColorStatus(data.status)">{{getStatus(data.status)}}</span>
						</v-flex>
						</v-layout>
				</v-flex>
				<v-flex xs2>
					<span class="gris--text">{{data.whosend.identity_number}}</span><br/>
					<span>{{getName(data.whosend)}}</span>
				</v-flex>
				<v-flex xs2>
					<span class="gris--text">{{data.whoreceive.identity_number}}</span><br/>
					<span>{{getName(data.whoreceive)}}</span>
				</v-flex>				
				<v-flex xs1>
					<span>{{data.seller ? data.seller.name : ''}}</span>
				</v-flex>
				<v-flex xs1>
					 <!-- :disabled="data.status=='cancelled'" -->
	        <v-btn color="transparent" flat small @click="gotoEdit">
	          <v-icon small class="px-2" color="gris2">edit</v-icon><span class="gris2--text caption">editar</span>
	        </v-btn>
				</v-flex>
<!-- 				<v-flex xs1>
					<span>{{getType()}}</span>
				</v-flex> -->
<!-- 				<v-flex xs1>
					<span>{{getValue()}}</span>
				</v-flex> -->
        <v-slide-y-transition>
          <v-card-text v-show="showDetail">
          	<v-layout row wrap class="mb-5">
          		<v-flex xs12 mt-2>
								<span>Recorrido</span>
          		</v-flex>
          		<v-flex mt-2 xs12 text-xs-right>
          			<v-btn class="button-secondary" @click="showDetail=!showDetail">Cancelar</v-btn>
          			<v-btn class="button-completion">Guardar Cambios</v-btn>
          		</v-flex>
          	</v-layout>

          </v-card-text>
        </v-slide-y-transition>
				<v-flex xs12>
					<v-divider></v-divider>
				</v-flex>
			</v-layout>
		</v-card>
	</div>
</template>
<script>
	import moment from 'moment';
  export default {
		props: ['data'],
		data () {
			return {
				COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
				showDetail: false,
			}
		},
		methods: {
			convertFormatDate(date){
				return moment(date, "YYYY-MM-DD").format("DD-MM-YYYY");
			},
			gotoEdit(){
				// console.log(this.data)
				this.$router.push(this.COMPANY_DOMAIN+`/admin/tour/${this.data.id_tour}/ticket/${this.data.id_ticket}/edit`);
			},
			getName(data){
				// console.log(data)
				return data ? (data.name + ' ' + data.last_name) : '';
			},
			getColorStatus(status){
				let color = status == 'out' ? 'green' : status=='cancelled' ? 'red' : status =='in' ? 'bluego' : 'gris';
				return color+'--text';
			},
			getStatus(status){
				return status == 'out' ? 'entregado' : status=='cancelled' ? 'cancelado' : status =='in' ? 'recibido' : 'sin estado';
			},
      convertDate(date){
      	// console.log(date)
      	return moment(date).format("DD-MM-YYYY");
      }
    }
	};
</script>
<style>

</style>