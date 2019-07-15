<template>
  <div id="panelTours">
    <v-card flat class="transparent">
      <v-card-title>
        <v-layout row wrap>
          <v-flex xs12 md12 my-3>
            <span class="headline font-weight-thin">Recorridos <strong>{{convertDate}}</strong></span>
          </v-flex>
          <v-flex xs2 pr-1>
            <el-input placeholder="Hora..." v-model="searchInput" size="small" style="width:100%" clearable></el-input>
          </v-flex>
          <v-flex xs3 pr-1>
            <el-select v-model="searchInputDeparture" size="small" filterable placeholder="Origen..." clearable>
              <el-option v-for="item in placesDeparture" :key="item" :label="item" :value="item">
              </el-option>
            </el-select>
            <!-- <el-input placeholder="Origen..." v-model="searchInputDeparture" size="small" style="width:100%" clearable></el-input> -->
          </v-flex>
          <v-flex xs3>
            <!-- <el-input placeholder="Destino..." v-model="searchInputArrival" size="small" style="width:100%" clearable></el-input> -->
            <el-select v-model="searchInputArrival" size="small" filterable placeholder="Destino..." clearable>
              <el-option v-for="item in placesArrival" :key="item" :label="item" :value="item">
              </el-option>
            </el-select>
          </v-flex>
          <v-flex xs4 mb-1 text-xs-right>
            <v-btn-toggle v-model="onTime" mandatory>
              <v-btn flat value="all">
                Todos
              </v-btn>
              <v-btn flat value="ontime">
                A tiempo
              </v-btn>
            </v-btn-toggle>
          </v-flex>
        </v-layout>
      </v-card-title>
      <v-card-text class="py-0">
        <v-timeline align-top dense>
          <v-timeline-item v-if="tour.status == 'ontime' || onTime == 'all'" :color="tour.status == 'let' ? 'grey' : tour.color" small :icon="tour.status == 'let' ? 'close' : ''" v-for="tour in tours">
            <v-layout row pt-3>
              <v-flex xs3>
                <v-layout row wrap  align-center>
                  <strong class="negro--text">{{tour.departure}} - {{getArrivalTime(tour.arrival_time)}}</strong>
                  <v-tooltip bottom max-width="200" color="primary">
                    <v-icon slot="activator" small class="ml-2"  color="primary" :color="tour.prices.types[1].active ? 'greengit' : 'gris'">fas fa-globe-americas</v-icon>
                    </v-icon>
                    <span v-if="tour.prices.types[1].active">SI se vende por internet</span>
                    <span v-else>NO se vende por internet</span>
                  </v-tooltip>
                </v-layout>
                <div>
                  <v-icon small :color="tour.unity ? tour.unity.color : ''">fas fa-rocket</v-icon>
                  <span class="negro--text caption font-weight-black">{{tour.unity ? tour.unity.number : ''}}</span>
                  <small v-if="tour.unity" :class="tour.unity ? 'negro--text' : 'buscar--text'">{{tour.unity ? tour.unity.owner : ''}}</small>
                  <router-link :to="link(tour)" v-else class="link-blue">
                    <small :class="tour.unity ? 'negro--text' : 'buscar--text'">{{'Transporte no asignado'}}</small>
                  </router-link>
                </div>
                <div>
                  <v-icon small :color="tour.driver ? 'primary' : 'gris'">person</v-icon>
                  <small :class="tour.driver ? 'negro--text' : 'buscar--text'" v-if="tour.driver">{{tour.driver ? tour.driver.name : ''}}</small>
                  <router-link :to="link(tour)" v-else class="link-blue">
                    <small :class="tour.driver ? 'negro--text' : 'buscar--text'">{{'Conductor no asignado'}}</small>
                  </router-link>
                </div>
                <div>
                  <small class="gris--text">[{{tour.time_start}} {{tour.stops[0].county}} - {{tour.stops[tour.stops.length - 1].county}}]</small>
                </div>
              </v-flex>
              <v-flex xs5>
                <router-link :to="link(tour)" class="link-blue" v-if="tour.status == 'ontime'">
                  <strong>{{tour.tramo}}</strong>
                </router-link>
                <div v-else>
                  <strong class="gris--text">{{tour.tramo}}</strong>
                </div>
                <div class="caption">{{tour.tramo_extendido}}</div>
                <div>
                  <v-icon :color="utilisation(tour)" small>event_seat</v-icon>
                  <span :class="utilisation(tour)">{{tour.amount_seats_booking}}/{{tour.amount_seats_unity}}</span>
                  <v-icon class="ml-2" size="13">fas fa-box</v-icon>
                  <router-link :to="linkShipment(tour)" class="link-blue">
                    <span class="caption">Agregar encomienda</span>
                  </router-link>                  
                </div>
                <div>
                  <v-icon small>people</v-icon>
                  <router-link :to="'admin/tickets?tour='+tour.idTour" class="link-blue">
                    <span class="caption">Lista de pasajeros y liquidación</span>
                  </router-link>
                </div>
                <div>

                </div>   
                <div>
                  <v-icon small>list</v-icon>
                  <!-- <router-link :to="linkShipment(tour)" class="link-blue"> -->
                  <router-link :to="'admin/shipments?tour='+tour.idTour" class="link-blue">
                    <span class="caption">Lista de encomiendas y liquidación</span>
                  </router-link>
                </div>                              
              </v-flex>
              <v-flex xs4 pl-4>
                <v-card color="white" elevation="0">
                  <v-layout row wrap pa-2>
                    <v-flex xs6>
                      <router-link to="#" class="link">
                        <span class="font-weight-thin">Ventanilla</span>
                      </router-link>
                    </v-flex>
                    <v-flex xs6 text-xs-right>
                      <span class="subheading font-weight-thin">{{currency}} {{getSales(tour, 'ventanilla')}}</span>
                    </v-flex>
                    <v-flex xs6 v-show="tour.sales.internet > 0">
                      <router-link to="#" class="link">
                        <span class="font-weight-thin">Internet</span>
                      </router-link>
                    </v-flex>
                    <v-flex xs6 text-xs-right xs6 v-show="tour.sales.internet > 0">
                      <span class="subheading font-weight-thin">$ {{getSales(tour, 'internet')}}</span>
                    </v-flex>
                    <v-flex xs12>
                      <v-divider></v-divider>
                    </v-flex>
                    <v-flex xs6>
                      <router-link to="#" class="link">
                        <span class="font-weight-thin">Total</span>
                      </router-link>
                    </v-flex>
                    <v-flex xs6 text-xs-right>
                      <span class="subheading font-weight-thin">{{currency}} {{sumTotal(tour)}}</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
            </v-layout>
          </v-timeline-item>
        </v-timeline>
      </v-card-text>
    </v-card>
    <v-container>
      <v-layout>
        <v-flex xs12 pa-2>
          <v-layout v-if="!isCompleted" my-3 justify-center align-center row wrap>
            <v-flex xs12 text-xs-center>
              <v-progress-circular :size="20" :width="2" indeterminate color="gris"></v-progress-circular>
              <v-flex xs12 text-xs-center mt-1>
                <small class="gris--text">Cargando datos...</small>
              </v-flex>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-container>
  </div>
</template>
<script>
require('../../../../static/css/style.css');
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
import store from '../../../store'
import moment from 'moment'
moment.locale("es");

var _ = require('lodash');
export default {
  props: ['date'],
  isCompleted: true,
  name: 'panel-tours',
  components: {

  },
  data() {
    return {
      tours: '',
      dialog: false,
      searchInput: "",
      tourOriginal: '',
      placesDeparture: [],
      placesArrival: [],
      isCompletedSales: true,
      menuDate: false,
      currency: '',
      onTime: "ontime",
      searchInputDeparture: '',
      searchInputArrival: ''
    }
  },
  watch: {
    date(val) {
      this.getTours();
    },
    searchInput(val) {
      this.searchInput = val = val + (val.length == 2 ? ':' : '')
      this.applyFilters(val, this.searchInputDeparture, this.searchInputArrival)
    },
    searchInputDeparture(val) {
      this.applyFilters(this.searchInput, val, this.searchInputArrival)
    },
    searchInputArrival(val) {
      this.applyFilters(this.searchInput, this.searchInputDeparture, val)

    }
  },
  computed: {
    convertDate() {
      return this.date ? moment(this.date).format('dddd, DD MMMM YYYY') : ''
    },
  },
  methods: {
    applyFilters(dep, ori, arri) {
      // console.log(dep, ori, arri)
      this.tours = _.filter(this.tourOriginal, function(o) {
        // console.log(o.lugar_origen.county.toLowerCase().indexOf(ori.toLowerCase()) > -1)



        return (
          (dep != '' ? o.departure.toLowerCase().indexOf(dep.toLowerCase()) > -1 : true) &&
          (ori != '' ? o.lugar_origen.county.toLowerCase().indexOf(ori.toLowerCase()) > -1 : true) &&
          (arri != '' ? o.lugar_destino.county.toLowerCase().indexOf(arri.toLowerCase()) > -1 : true))
      });

    },
    getIcon() {
      return this.onTime != 'true' ? 'visibility' : 'visibility_off';
    },
    getColor() {
      return this.onTime != 'true' ? 'greengit' : 'gris3';
    },
    getSales(tour, channel) {
      var total = parseFloat(0.0);
      _.each(tour.seats, seat => {
        total = _.reduce(seat.booking_tracks, function(memo, bkt) {
          if (bkt.name == tour.tramo_extendido) {
            let payment = _.filter(bkt.payments, payment => { return (payment.status == 'successful' || payment.status == 'changed') && payment.channel == channel });
            payment = payment[0]
            if (payment) {
              let sum = parseFloat(memo) + parseFloat(payment.total);
              return sum
            } else return parseFloat(memo) + parseFloat(0.00);
          } else return parseFloat(memo) + parseFloat(0.00);
        }, total)
      })
      if (channel == 'ventanilla')
        tour.sales.local = total;
      else tour.sales.internet = total;
      return total;
    },
    sumTotal(tour) {
      return tour.sales.local + tour.sales.internet;
    },
    // getLocalSales() {
    //   var total = 0.00;
    //   let listParseTours = [];
    //   _.each(this.tours, tour => {
    //     HTTP.get(`admin/payment/company/tour/${tour.id_company}/${tour.idTour}`)
    //       .then(response => {
    //         let payments = response.data;
    //         console.log(payments)
    //         if (payments.length > 0) {
    //           _.each(payments, payment => {
    //             total = _.reduce(payment.detail, function(memo, detail) {
    //               if (detail.track_detail_name == tour.tramo_corto)
    //                 return parseFloat(memo) + (detail.total ? parseFloat(detail.total) : 0.00)
    //               else
    //                 return parseFloat(memo) + 0.00;
    //             }, total);
    //             if (payments.indexOf(payment) + 1 == payments.length) {
    //               tour.sales.local = total;
    //               listParseTours.push(tour);
    //             }
    //           });
    //         } else {
    //           tour.sales.local = 0.00;
    //           listParseTours.push(tour);

    //         }
    //       })
    //       .catch(e => {
    //         console.log(e)
    //       })
    //     if (this.tours.indexOf(tour) + 1 == this.tours.length) {
    //       this.tours = listParseTours;
    //     }
    //   });
    // },
    utilisation(tour) {
      let porcertUtilisation = tour.amount_seats_booking / tour.amount_seats_unity
      return porcertUtilisation < 0.4 ? 'gris--text caption' : porcertUtilisation < 0.8 ? 'green--text caption' :
        porcertUtilisation <= 1 ? 'fly--text caption' : 'red--text caption';
    },
    getArrivalTime(val) {
      return val.substring(0, 5)
    },
    setDeparture() {
      let office = localStorage.getItem('office') == 'undefined' ? '' : localStorage.getItem('office');
      office = JSON.parse(office);
      office = office.county;
      this.searchInputDeparture = office;
    },
    linkShipment(tour){
      return 'admin/shipment/' + tour.idTour + '/' + tour.id;
    },
    link: function(tour) {
      return 'admin/booking/tour/' + tour.idTour + '/track/' + tour.id
    },
    getTours() {
      this.isCompleted = false;
      let companyId = localStorage.getItem('companyId');
      let fechaEnviar = moment(this.date, "YYYY-MM-DD").format("DD-MM-YYYY");
      let data = {
        companyId: companyId,
        date_salida: fechaEnviar
      }

      HTTP.post('schedule/find/oneday', data)
        .then(response => {
          this.tours = response.data
          this.placesDeparture = _.map(this.tours, tour => {
            return tour.lugar_origen.county
          })
          this.placesArrival = _.map(this.tours, tour => {
            return tour.lugar_destino.county
          })

          this.placesDeparture = _.uniq(this.placesDeparture)
          this.placesArrival = _.uniq(this.placesArrival)


          this.tourOriginal = this.tours;
          this.currency = this.tours[0] ? this.tours[0].prices.currency.symbol : '';
          this.setDeparture();
          console.log(this.tours)
          this.isCompleted = true;

        })
        .catch(e => {
          console.log(e)
          this.isCompleted = true;

        })

    }
  },

  created() {
    this.getTours();

  }
};

</script>
<style scoped>
</style>
