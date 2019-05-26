<template>
  <div id="panelStastistics">
  <v-card  class="mx-auto card-st" max-width="350" flat>
    <v-card-title class="bg-st">
      <v-sparkline :smooth="16" stroke-linecap="round" height=100 :labels="labels" :value="values" color="#5468ff" line-width="2" padding="16"></v-sparkline>
    </v-card-title>
    <v-flex text-xs-center py-2>
      <div class="body-2 gris--text font-weight-thin">Boletos vendidos en este día</div>
      <small class="gris--text">{{convertDate}}</small>
    </v-flex>
    <v-divider></v-divider>    
    <v-card-actions class="justify-center">
        <v-btn small class="gris--text" block to="admin/tickets" flat>Ver reporte</v-btn>
      </v-card-actions>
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

var _ = require('lodash');
export default {
  isCompleted: true,
  name: 'statistics-panel',
  components: {

  },
  props:['date'],
  data() {
    return {
      tours: '',
      dialog: false,
      searchInput: "",
      tourOriginal: '',
      isCompletedSales: true,
      labels:[],
      values:[],
      sales: [
        {label: '12am', range: ['00:00', '03:00'], value: 0.00},
        {label: '3am', range: ['03:00', '06:00'], value: 0.00},
        {label: '6am', range: ['06:00', '09:00'], value: 0.00},
        {label: '9am', range: ['09:00', '12:00'], value: 0.00},
        {label: '12pm', range: ['12:00', '15:00'], value: 0.00},
        {label: '3pm', range: ['15:00', '18:00'], value: 0.00},
        {label: '6pm', range: ['18:00', '21:00'], value: 0.00},
        {label: '9pm', range: ['21:00', '23:59'], value: 0.00},
      ],
    }
  },
  watch: {
    date(val){
      this.getTours();
    },    
    searchInput(val) {
      this.tours = _.filter(this.tourOriginal, function(o) {
        //busqueda tipo like
        return o.tramo.toLowerCase().indexOf(val.toLowerCase()) > -1;
      });
    }
  },
  computed: {
     convertDate () {
        return this.date ? moment(this.date).format('ddd DD MMM YYYY') : ''
      },       

  },
  methods: {
    startConfigStatistics(){
      this.labels = [];
      this.values = [];
      _.each(this.sales, (sale, index)=>{
        let sum = this.configStatistics(sale.range)
        //console.log(sale.label+'  '+sum)
        this.labels.push(sale.label)
        this.values.push(sum)
      });


    },
    configStatistics(timeRange){
      var total = parseFloat(0.0);
      _.each(this.tours, tour=>{
        _.each(tour.seats, seat=>{
          total = _.reduce(seat.booking_tracks, function(memo, bkt){
            let departure = moment(tour.departure, "HH:mm");
            let start = moment(moment(timeRange[0], "HH:mm").subtract(1,"minutes").format("HH:mm"), "HH:mm");

            let end = moment(timeRange[1], "HH:mm");
            //console.log(departure.format("HH:mm"), start.format("HH:mm"), end.format("HH:mm"), departure.isBetween(start.format("HH:mm"), end.format("HH:mm")))
            if (departure.isBetween(start, end)){
              let payment = _.filter(bkt.payments, payment=>{ return payment.status == 'successful'});
              payment = payment[0]
              if(payment){
                let sum = parseFloat(memo) + parseFloat(payment.total);
                return sum
              }else return parseFloat(memo) + parseFloat(0.00);
            } else return parseFloat(memo) + parseFloat(0.00);
          }, total)
        })
      });
      return total;
    },
    link: function(tour) {
      return '/admin/booking/tour/' + tour.idTour + '/track/' + tour.id
    },
    getTours(){
    this.isCompleted = false;
    let companyId = localStorage.getItem('companyId');
    let fechaEnviar = moment(this.date , "YYYY-MM-DD").format("DD-MM-YYYY");
    let data = {
      companyId: companyId,
      date_salida: fechaEnviar
    }


    //FIXME: reivsar si esta tomando de todo el día o solo los que están por salir y cambiar para que sea de todo el día
    //TODO: no volver a consultar y recibir como paramatro la data
    HTTP.post('schedule/find/oneday', data)
      .then(response => {
        this.tours = response.data
        this.startConfigStatistics();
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
.bg-st{
  background-image: linear-gradient(180deg,#fff,#f5f5fa);
}
.card-st{
  border-radius: 4px;
  box-shadow: 0 4px 11px 0 rgba(37,44,97,.15), 0 1px 3px 0 rgba(93,100,148,.2) ! important;
}
</style>
