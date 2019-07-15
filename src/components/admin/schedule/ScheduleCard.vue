<template>
  <div id="horarios" style="width:100%">
    <v-layout column>
      <v-flex xs12>
        <v-card @click="goToBooking" flat hover class="white card-resultado px-2 pb-2">
          <v-card-title>
            <v-layout justify-center align-center row wrap>
              <!-- ********************** version web ******************** -->
              <v-flex xs12 class="text-xs-left mt-1" style="margin-bottom:-20px;" hidden-xs-only>
                <v-layout row wrap>
                  <v-flex xs2>
                    <span class="headline gris--text  font-weight-black caja-nombres-ciudad">{{ horario.departure }}</span><br />
                    <span class="title font-weight-thin">{{horario.lugar_origen.county }}</span>
                  </v-flex>
                  <v-flex xs1 text-xs-center>
                    <v-icon color="grey">trending_flat</v-icon><br />
                    <span class="body-2 texto-opaco">{{horario.duracion_horas}}h{{horario.duracion_minutos}}</span>
                  </v-flex>
                  <v-flex xs3 text-xs-left pl-4>
                    <span class="headline gris--text font-weight-black ">{{ getTimeArrived(horario.arrival_time) }}</span><br />
                    <span class="title font-weight-thin">{{horario.lugar_destino.county }}</span><br />
                  </v-flex>
                  <v-flex xs6 class="text-xs-right">
                    <span class="caption mr-1">Precio por {{adultos}} adulto</span>
                    <v-icon size="20px">person</v-icon>
                    <!-- <span class="body-1 ml-2 mr-1">$</span> -->
                    <span class="headline font-weight-black negro--text">{{currency}} {{horario.prices.types[0].types.adult.value * adultos}}</span>
                  </v-flex>
                </v-layout>
              </v-flex>
              <!-- ********************** version phone ******************** -->
              <v-flex xs12 class="text-xs-left" style="margin-bottom:-20px;" hidden-sm-and-up>
                <v-layout row wrap>
                  <v-flex xs3 text-xs-left>
                    <span class="title caja-nombres-ciudad font-weight-thin">{{ horario.departure }}</span>
                  </v-flex>
                  <v-flex xs2 text-xs-left>
                    <v-icon small color="grey">directions_bus</v-icon>
                  </v-flex>
                  <v-flex xs3 text-xs-left>
                    <span class="title">{{ getTimeArrived(horario.arrival_time) }}</span>
                  </v-flex>
                  <v-flex xs1 class="text-xs-right">
                  </v-flex>
                  <v-flex xs3 class="text-xs-right">
                    <span class="title verde--text">{{ $n(horario.prices.types[0].types.adult.value * adultos, 'currency') }}</span>
                  </v-flex>
                </v-layout>
              </v-flex>
              <!-- ********************** version web ******************** -->
              <v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;" hidden-xs-only>
                <v-layout row wrap>
                  <v-flex xs6 mt-2>
                    <span class="caption gris--text text-capitalize">Ruta: {{horario.tramo_corto}}</span>
                  </v-flex>
                  <v-flex xs6 mt-2 text-xs-right>
                    <span class="subheading gris--text"><span class="strong font-weight-black">{{horario. amount_seats_unity - horario.amount_seats_booking}}</span> asientos <br />disponibles</span>
                  </v-flex>
                  <v-flex xs3>
                    <div>
                      <v-icon small :color="horario.unity ? horario.unity.color : ''">fas fa-rocket</v-icon>
                      <span class="negro--text caption font-weight-black">{{horario.unity ? horario.unity.number : ''}}</span>
                      <small v-if="horario.unity" :class="horario.unity ? 'negro--text' : 'buscar--text'">{{horario.unity ? horario.unity.owner : ''}}</small>
                      <router-link :to="link(horario)" v-else class="link-blue">
                        <small :class="horario.unity ? 'negro--text' : 'buscar--text'">{{'Transporte no asignado'}}</small>
                      </router-link>
                    </div>
                    <div>
                      <v-icon small :color="horario.driver ? 'primary' : 'gris'">person</v-icon>
                      <small :class="horario.driver ? 'negro--text' : 'buscar--text'" v-if="horario.driver">{{horario.driver ? horario.driver.name : ''}}</small>
                      <router-link :to="link(horario)" v-else class="link-blue">
                        <small :class="horario.driver ? 'negro--text' : 'buscar--text'">{{'Conductor no asignado'}}</small>
                      </router-link>
                    </div>
                    <div>
                      <small class="gris--text">[{{horario.time_start}} {{horario.stops[0].county}} - {{horario.stops[horario.stops.length - 1].county}}]</small>
                    </div>
                  </v-flex>
                  <v-flex>
                    <div>
                      <v-icon :color="utilisation(horario)" small>event_seat</v-icon>
                      <span :class="utilisation(horario)">{{horario.amount_seats_booking}}/{{horario.amount_seats_unity}}</span>
                    </div>
                    <div>
                      <v-icon small>people</v-icon>
                      <router-link :to="COMPANY_DOMAIN+'/admin/tickets?tour='+horario.idTour" class="link-blue">
                        <span class="caption">Lista de pasajeros y liquidación</span>
                      </router-link>
                    </div>
                    <div>
                      <v-icon small>fas fa-box</v-icon>
                      <router-link :to="linkShipment(horario)" class="link-blue">
                        <span class="caption">Agregar encomienda</span>
                      </router-link>
                    </div>
                  </v-flex>
                </v-layout>
              </v-flex>
              <!-- ********************** version phone ******************** -->
              <v-flex xs12 class="text-xs-left mt-3" style="margin-bottom:-10px;" hidden-sm-and-up>
                <v-layout row wrap>
                  <v-flex xs3>
                    <span class="body-1">{{ horario.lugar_origen.county === 'Ciudad' ? horario.ciudad_origen.county : horario.lugar_origen.county }}</span>
                  </v-flex>
                  <v-flex xs2>
                  </v-flex>
                  <v-flex xs2>
                    <span class="body-1">{{ horario.lugar_destino.county === 'Ciudad' ? horario.ciudad_destino.county : horario.lugar_destino.county }}</span>
                  </v-flex>
                  <v-flex xs2>
                  </v-flex>
                  <v-flex xs2>
                  </v-flex>
                  <v-flex xs5 text-xs-left>
                    <img v-show="horario.logo" height="22px" style="max-width:80px" :src="url+horario.logo"></img>
                    <span v-show="!horario.logo" class="negrita caption gris--text mb-0">{{ horario.cooperativa }}</span>
                  </v-flex>
                  <v-flex xs7 text-xs-left>
                    <span class="body-2">{{horario.duracion_horas}}h{{horario.duracion_minutos}}</span>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-card-title>
          <v-card-actions class="hidden-xs-only">
            <v-flex xs12 class="ml-2 mr-2">
              <v-layout justify-center align-center row>
                <v-flex xs12 class="grey lighten-3 text-xs-center mr-1">
                  <span class="caption">{{ horario.departure }}</span>
                  <v-icon class="ml-3 mr-3" size="15px" color="primaryold">directions_bus</v-icon>
                  <span class="caption">{{ getTimeArrived(horario.arrival_time) }}</span>
                </v-flex>
              </v-layout>
            </v-flex>
            <v-spacer></v-spacer>
            <!--  <v-btn outline small color="primaryold" @click="goToBooking">Vender</v-btn> -->
          </v-card-actions>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import Vue from 'vue'
import axios from 'axios';
import { HTTP, URLWEB, VALOR_SERVICIO } from '../../../app.config';

export default {
  components: {

  },
  props: ['adultos', 'horario', 'fechaSalida'],
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      isVisibleDetalles: false,
      url: "../../upload/",
      companyId: '',
      currency: '',
    }
  },
  methods: {
    linkShipment(tour){
      return this.COMPANY_DOMAIN + '/admin/shipment/' + tour.idTour + '/' + tour.id;
    },    
    utilisation(tour) {
      let porcertUtilisation = tour.amount_seats_booking / tour.amount_seats_unity
      return porcertUtilisation < 0.4 ? 'gris--text caption' : porcertUtilisation < 0.8 ? 'green--text caption' :
        porcertUtilisation <= 1 ? 'fly--text caption' : 'red--text caption';
    },
    link: function(tour) {
      return this.COMPANY_DOMAIN + '/admin/booking/tour/' + tour.idTour + '/track/' + tour.id
    },
    getTimeArrived(val) {
      return val.substring(0, 5)
    },
    goToBooking() {
      const idTour = this.horario.idTour;
      const idTrack = this.horario.id;
      this.$router.push(this.COMPANY_DOMAIN + `/admin/booking/tour/${idTour}/track/${idTrack}`);

    }
  },
  mounted() {
    console.log(this.horario)
    this.currency = this.horario.prices.currency.symbol;
    this.companyId = localStorage.getItem('companyId');
  },

};

</script>
<style scoped>
.texto-opaco {
  color: rgba(0, 0, 0, .54) ! important
}

.card-resultado {
  border-style: solid ! important;
  border-width: 1px ! important;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 5px ! important;
  margin-top: 12px ! important;
}

.caja-hora {
  width: 200px;
}

.caja-nombres-ciudad {
  width: 188px;
}

.negrita {
  font-weight: bold;
}

a {
  text-decoration: none
}

</style>
