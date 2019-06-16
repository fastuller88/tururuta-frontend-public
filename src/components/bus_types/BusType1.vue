<template>
  <div id="bustype1">
    <div v-cloak>
      <v-container grid-list-lg style="max-width:300px">
        <v-layout row wrap :class="classBus" pa-3>
          <!-- <v-progress-linear color="primaryold" v-if="loading" :indeterminate="true"></v-progress-linear> -->
          <v-flex xs12 v-for="fila in numeroFilas">
            <v-layout row wrap>
              <v-flex xs2 text-xs-center ma-0 pa-0 v-for="seat, index in takeGroupSeats(fila, 'left')">
                <!-- @loading="updateViewTransport($event)" -->
                <Seat key="seat.number" @reload="hanlderReload($event)" @editTicket="editTicket($event)" @loading="updateViewTransport($event)" :data="seat" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
              </v-flex>
              <v-flex xs4></v-flex>
              <v-flex xs2 text-xs-center ma-0 pa-0 v-for="seat, index in takeGroupSeats(fila, 'rigth')">
                <Seat key="seat.number" @reload="hanlderReload($event)" @editTicket="editTicket($event)"  @loading="updateViewTransport($event)" :data="seat" :isCompleto="isCompleto" @updateCounterSeat="sumarSeat($event)"></Seat>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs2 mt-4 text-xs-left><span class="body-2 grey--text">Entrada</span></v-flex>
          <v-spacer></v-spacer>
          <v-icon large class="mr-3">perm_identity</v-icon>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
import Seat from './Seat'
import { _ } from 'underscore';
const math = require('mathjs')


export default {
  components: {
    Seat,
  },
  props: [
    'maxSeatSelected',
    'seats',
    'tramo',
    'fechaSalida',
    'horario',
    'code',
    'selecteds',
    'cities'
  ],
  data() {
    return {
      classBus: ["bus"],
      transporteAsigado: true,
      listSeats: [],
      countSeatSelected: 0,
      isCompleto: false,
      numeroFilas: 0,
      loading: false,
    }
  },
  watch: {
    loading: function(val) {
      if (val)
        this.classBus = ["bus", "disabled"]
      else
        this.classBus = ["bus"]
    }

    // seats: function(){
    //   console.log("existe cambios en los asientos")
    //   //this.configSeats();
    //   //this.distribuirAsientos();
    // }
  },
  methods: {
    editTicket(val){
      this.$emit("editTicket", val);
    },
    hanlderReload(val) {
      this.$emit("error");
    },
    updateViewTransport(value) {
      this.loading = value;
    },
    takeGroupSeats(fila, hand) {
      //console.log("datos de la fila " + fila)
      //console.log(this.listSeats.slice(fila, fila + 4))
      let position = fila * 4 - 4;
      if (hand == 'left') {
        let pair = this.listSeats.slice(position, position + 2)
        return pair.reverse();
      } else {
        return this.listSeats.slice(position + 2, position + 4)
      }
    },
    distribuirAsientos() {
      let asientosFormatted = [];
      let totalAsiento = this.listSeats.length;
      let isPar = totalAsiento % 2 == 0
      //console.log("es par +++" + isPar);
      if (!isPar)
        this.listSeats.push({
          nombre: "seat" + totalAsiento + 1,
          isOcupado: true,
          numero: totalAsiento + 1,
          horario: "",
          tramo: "",
          visible: false,
          cities: ""
        });
      this.listSeats.reverse();
      this.numeroFilas = this.listSeats.length / 4;
      this.numeroFilas = math.floor(this.numeroFilas) + 1;
    },
    sumarSeat(seat) {

      if (seat.isAdd) {
        this.countSeatSelected++;
        this.$emit("addOrRemoveSeat", seat);
      } else {
        this.countSeatSelected--;
        this.$emit("addOrRemoveSeat", seat);
      }

      if (this.countSeatSelected < this.maxSeatSelected)
        this.isCompleto = false
      else
        this.isCompleto = true
    },
    isValid() {
      return this.countSeatSelected > 0;
    },
    configSeats() {
      //console.log("=+++++++++++++= reconfigurar asientos")
      let numberSeats = [];
      let totalSeats = 0;
      //console.log(this.horario)


      _.each(this.horario.unity.seats, seat => {
        totalSeats = +seat.number
        numberSeats.push(seat)
      });

      //console.log("total de asientos en este tour " + totalSeats)

      for (var i = 0; i < totalSeats; i++) {
        let seat = { nombre: "seat" + (i + 1), isOcupado: false, seleccionado: false, numero: i + 1, horario: "", tramo: "", visible: true, is_payment: false, updated: false, passanger: {} }
        this.listSeats.push(seat);
      }
      let totalSeatsInBd = this.seats ? this.seats.length : 0;
      for (var i = 0; i < totalSeatsInBd; i++) {
        var numSeat = this.seats[i].number - 1;
        if (!this.listSeats[numSeat].updated) {
          this.listSeats[numSeat].updated = true;
          this.listSeats[numSeat].isOcupado = true;
          if (this.seats[i].booking_tracks.length > 1) {
            let amountBougth = _.filter(this.seats[i].booking_tracks, bkt => {
              //console.log(this.tramo)
              return bkt.is_payment == true;
            });
            if (amountBougth.length > 0){
              this.listSeats[numSeat].is_payment = true;
              let bktTramo = _.filter(this.seats[i].booking_tracks, bkt=>{
                return bkt.name == this.tramo;
              })
              // console.log(this.tramo)
              this.listSeats[numSeat].passanger = bktTramo[0].passanger;
            }
            else{
              this.listSeats[numSeat].is_payment = false;
            }

          } else {
            this.listSeats[numSeat].is_payment = this.seats[i].booking_tracks[0].is_payment;
            // console.log(this.seats[i].booking_tracks[0])
            this.listSeats[numSeat].passanger = this.seats[i].booking_tracks[0].passanger;
            // console.log()
          }
        }
      }

      for (var i = 0; i < this.selecteds.length; i++) {
        //console.log(this.selecteds[i].number)
        var numSeat = this.selecteds[i].number - 1;
        this.listSeats[numSeat].seleccionado = true;
        this.listSeats[numSeat].isOcupado = true;
        this.listSeats[numSeat].is_payment = false;
        this.countSeatSelected++;
        // console.log("reconstruccion" + this.countSeatSelected)
        //this.listSeats[numSeat].booking_tracks[0].isOcupado = false

      }

      if (this.countSeatSelected < this.maxSeatSelected)
        this.isCompleto = false
      else
        this.isCompleto = true      

      for (var i = 0; i < totalSeats; i++) {
        this.listSeats[i].horario = this.horario.tourId;
        this.listSeats[i].tramo = this.tramo;
        this.listSeats[i].cities = this.cities;
        this.listSeats[i].code = this.code;
      }
    }
  },
  mounted() {

    this.configSeats();
    this.distribuirAsientos();

  }
};

</script>
<style scoped>
[v-cloak] {
  display: none;
}

.asiento {
  background-color: blue;

}

.bus {
  padding-top: 15px;
  padding-bottom: 15px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 35px;

}

.disabled {
  pointer-events: none;
  /* for "disabled" effect */
  opacity: 0.1;
  background: #CCC;
}

</style>
