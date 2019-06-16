<template>
  <div id="booking">
    <v-layout row wrap>
      <v-flex xs12 v-if="!transporteAsigado">
        <v-slide-y-transition>
          <v-card flat class="transparent">
            <v-form ref="formPassanger" lazy-validation>
              <v-layout row wrap>
                <v-flex xs12 text-xs-center>
                  <v-layout wrap>
                    <v-flex xs12 text-xs-center>
                      <img src="../../../../static/img/ilustraciones/undraw_instant_support_elxh.svg" height="150px" />
                    </v-flex>
                    <v-flex xs12 mt-3 text-xs-left>
                      <!-- <span class="title gris--text">Asientos no generados. Selecciona una de las siguientes unidades que has ingresado</span> -->
                      <el-alert :closable="false" title="Transporte no asignado" description="Elige una unidad de transporte de la lista." type="error">
                      </el-alert>
                    </v-flex>
                    <v-flex xs12 mt-3>
                      <v-autocomplete single-line outline :items="listUnitys" return-object v-model="unitySelected" item-text="number" label="">
                        <template slot="no-data">
                          <v-list-tile>
                            <v-list-tile-title>
                              Sin resultados
                            </v-list-tile-title>
                          </v-list-tile>
                        </template>
                        <template slot="item" slot-scope="{ item, tile }">
                          <v-list-tile-avatar :color="item.color" class="subheading font-weight-light white--text">
                            {{ item.number }}
                          </v-list-tile-avatar>
                          <v-list-tile-content>
                            <v-list-tile-title v-text="item.owner"></v-list-tile-title>
                          </v-list-tile-content>
                          <v-list-tile-action>
                            <v-icon>mdi-coin</v-icon>
                          </v-list-tile-action>
                        </template>
                      </v-autocomplete>
                    </v-flex>
                    <v-flex xs12>
                      <v-btn class="button-completion" dark @click.native="putUnityInTour">ASIGNAR TRANSPORTE</v-btn>
                    </v-flex>
                  </v-layout>
                </v-flex>
              </v-layout>
            </v-form>
          </v-card>
        </v-slide-y-transition>
      </v-flex>
      <v-flex xs12 text-xs-center v-else>
        <div v-cloak>
          <BusType1 :key="idBusType" :selecteds="seatsSelected" @editTicket="editTicket($event)" @addOrRemoveSeat="updatePassangers($event)" @error="handlerReload($event)" :horario="horario" :code="codeView" ref="bus" v-if="isVisbleBus" v-show="paso == 1" :seats="asientos" :maxSeatSelected="1" :tramo="tramo" :fechaSalida="horario.fecha_salida" :cities="tramoCities">
          </BusType1>
        </div>
      </v-flex>
      <v-flex xs12>
        <v-btn :loading="isCompleted" :disabled="pasajeros.length == 0" large block color="white--text" @click.native="submit" class="button-completion">Mover</v-btn>
      </v-flex>
    </v-layout>
    <v-dialog full-width v-model="dialog" max-width="360" persistent @keydown.esc="afterPayment" @keydown.enter="print">
      <v-card class="pa-3">
        <PassBoard v-if="dialog" :currency="currency" ref="passboard" :horario="horario" :passangers="passangersAfterPaid" @updateNumberPassBoard="updateNumberPassBoard($event)">
        </PassBoard>
        <v-card-actions class="pt-3">
          <v-layout row wrap>
            <v-flex xs12 mt-1>
              <v-icon color="greengit">fas fa-check-circle</v-icon>
              <span class="title">Venta realizada</span>
            </v-flex>
            <v-flex xs12 class="text-align-right" mt-3>
              <v-btn color="button-secondary" @click.native="afterPayment">Cerrar</v-btn>
              <v-btn class="button-completion" @click.native="print">
                <v-icon class="mr-1">print</v-icon>Imprimir Boleto {{numberPassBoard}}/{{passangersAfterPaid.length}}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogTimeout" max-width="380" persistent>
      <v-card flat class="pa-4">
        <v-layout row wrap align-center justify-center>
          <v-flex xs12 text-xs-center mb-4>
            <v-icon color="gray" size="130px">access_time</v-icon>
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5">
            <span class="title grey--tex">El tiempo de espera ha terminado o es posible que este horario ya no este diponible</span>
            <v-btn large @click="afterPayment(false)" block color="buscar white--text mt-3">Refrescar</v-btn>
            <v-btn mt-2 large flat @click="$router.replace('/')" block color="buscar white--text mt-3">Regresar</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogError" max-width="380" persistent>
      <v-card flat class="pa-4">
        <v-layout row wrap align-center justify-center>
          <v-flex xs12 text-xs-center mb-4>
            <v-icon color="gray" size="130px">access_time</v-icon>
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5">
            <span class="title grey--tex">Tiempo de espera terminado. Es posible que este recorrido ya no esté disponible.</span>
            <!-- <v-btn large @click="afterPayment(false)" block color="buscar white--text mt-3">Refrescar</v-btn> -->
            <v-btn mt-2 large @click="$router.replace('/')" block color="buscar white--text mt-3">Regresar al inicio</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
require('../../../../static/css/style.css');
import io from 'socket.io-client';
import { URLWEB, HTTP, SERVER } from "../../../app.config";
import axios from "axios";


const PassBoard = () => import(
  /* webpackChunkName: "PassBoard" */
  '../ticket/PassBoard'
);



import BusType1 from "../../bus_types/BusType1";



import VueTimers from "vue-timers/mixin";
import Menu from '../Menu'
const uuidv4 = require('uuid/v4');
import { _ } from 'underscore';
const socket = io(SERVER);

export default {
  components: {
    BusType1,
    mixins: [VueTimers],
    PassBoard
  },
  props: ['idTour', 'idTrack', 'oldBkt'],
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      activeNames: ['2'],
      seatToEdit: {},
      dialogEditTicket: false,
      prices: {},
      dialogError: false,
      dialogTimeout: false,
      idBusType: 1,
      listUnitys: [],
      listDrivers: [],
      unitySelected: {},
      driverSelected: {},
      transporteAsigado: true,
      conductorAsigado: true,
      isCompleted: false,
      dialog: false,
      currency: '',
      seatsSelected: [],
      showSummary: false,
      codeView: '',
      passagers: 1,
      idBookingtemp: "",
      idUser: '',
      contadorMin: 0,
      show: false,
      isVisbleBus: false,
      paso: 1,
      horario: {},
      asientos: {},
      numeroPasajeros: 1,
      tramo: "",
      idHorario: "",
      pasajeros: [],
      totalPasajeros: 0,
      totalSeats: 0,
      idSummaryTrip: 1,
      totalToPay: 0,
      globalSession: {},
      dataTicket: {},
      passangersAfterPaid: [],
      numberPassBoard: 1,
    };
  },
  watch: {

  },
  computed: {

  },
  methods: {

    editTicket(val) {
      console.log("editar")
      console.log(val)
      this.seatToEdit = val;
      this.dialogEditTicket = true;
    },
    handlerReload(val) {
      this.reloadSeats();
    },
    updateNumberPassBoard(val) {
      this.numberPassBoard++;
      if (this.numberPassBoard > this.passangersAfterPaid.length)
        this.afterPayment();
    },
    print() {
      this.$refs.passboard.print();

    },
    showError() {
      this.$notify({
        title: "Error",
        message: "Ya no se pueden reservar estos asientos",
        type: "error"
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateTotalToPay(value) {
      //console.log("total a pagar ++++ " + value);
      this.totalToPay = value;

    },
    next() {

    },
    putUnityInTour() {
      this.$Progress.start();
      const formData = {
        tourId: this.idTour,
        attr: "unity",
        value: this.unitySelected
      };

      HTTP.post('admin/tour/change_in_tour', formData)
        .then(response => {
          this.$Progress.finish();
          this.$router.go("/")
          //console.log(response)

        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();

        });
    },
    isTrackPartOfPath(track, bookingTracks) {
      const trackSplit = track.split(" - ");
      let isBooking = false;
      if (bookingTracks) {
        if (bookingTracks.length > 0) {
          _.each(bookingTracks, bkt => {
            const bktSplit = bkt.name.split(" - ");
            var contadorTramos = 0;
            _.each(bktSplit, sectionBookingTrack => {
              _.each(trackSplit, sectionTrack => {
                if (sectionTrack == sectionBookingTrack)
                  contadorTramos++;
                if (contadorTramos >= 2)
                  isBooking = true;
              });
            });

          });
        }
      }
      return isBooking;
    },
    startRealTime() {
      this.totalSeats = 0;
      let idTour = this.$route.params.idTour
      socket.on('disconnect', () => {
        console.log("Desconetado " + socket.disconnected);
        socket.close();
      });

      socket.on('connect', () => {
        console.log("Conectado a socket " + socket.connected);
        socket.emit('ROOM', idTour);
        // Connected, let's sign-up for to receive messages for this room

      });

      socket.on('USER_JOINED', (data) => {
        console.log("Se ha unido al room " + data.room)
      });


      //configuro para escuchar MESSAGE
      socket.on('MESSAGE', (data) => {
        // esto es para actualizar la
        // vista de los otros usuarios sin perder sus propios selecionados
        console.log("valor recibido " + data.number)
        if (data.number) {
          let isTrackPartOfPath = this.isTrackPartOfPath(this.tramo, data.booking_tracks);

          //alert(data.booking_tracks[0].code + "   " + this.codeView);

          //FIXME: porque tiene ser diferente el usuario?????
          //if(data.booking_tracks[0].code!=this.codeView && isTrackPartOfPath){
          if (isTrackPartOfPath) {
            this.asientos.push(data);
            this.totalSeats = this.horario.unity.seats[0].number - this.asientos.length;
            this.idBusType++;
          }
        } else {
          console.log("asientos recargados")
          this.reloadSeats();
        }
      });
    },
    // esta funcion es para recargar el estado actual de los asientos
    reloadSeats() {
      this.totalSeats = 0;
      //alert("dsjdshj")
      //this.$Progress.start();
      const idTour = this.globalSession.idTour;
      const idTrack = this.globalSession.idTrack;
      const idUser = this.globalSession.idUser;
      //console.log("----------------------")
      //console.log(`admin/tour/reload/seats/${idTour}/${idTrack}/${idUser}/${this.globalSession.code}`)
      //console.log("----------------------")
      if (idTour) {
        HTTP.get(`admin/tour/reload/seats/${idTour}/${idTrack}/${idUser}/${this.globalSession.code}`)
          .then(response => {
            //this.$Progress.finish();
            this.asientos = response.data.seats;
            this.totalSeats = this.horario.unity.seats[0].number - this.asientos.length;
            this.idBusType++;
          })
          .catch(e => {
            this.$Progress.fail();
            console.log(e);
          });
      }
    },
    sendSeat(seat) {
      //console.log("intentando mandar mensaje");
      socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour, seat: seat });
    },
    getUnitys() {
      let companyId = localStorage.getItem("companyId");
      HTTP.get(`company/find/${companyId}`)
        .then(response => {
          let company = response.data;
          this.listUnitys = company.transports;
          this.listDrivers = company.drivers;
          //console.log(this.listRoutes);
        })
    },
    afterPayment(isBack = true) {
      // console.log("escapar")
      this.dialog = false;
      this.pasajeros = [];
      this.passangersAfterPaid = [];
      this.seatsSelected = [];
      this.reloadSeats();
      if (isBack)
        this.$router.go(-1)
    },
    submit() {
      this.isCompleted = true;  
      let reconfBkt = this.oldBkt.bkt;
      reconfBkt.passanger.number = this.seatsSelected[0].number;
      const idTicket = this.seatsSelected[0].id_ticket;
      console.log(reconfBkt)

      const newBkt = {
        tourId: this.idTour,
        bkt: reconfBkt,
        idTicket: idTicket
      }

      const formData = {
        oldBkt: this.oldBkt,
        newBkt: newBkt
      }

      HTTP.post('admin/seat/rebooking', formData)
        .then(response => {
          this.isCompleted = false;
          this.passangersAfterPaid = response.data.passanger;
          this.dialog = true;
          // console.log(this.passangersAfterPaid)

        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
          this.isCompleted = false;
          this.dialogError = true;
        })


    },
    updatePassangers(seat) {
      //console.log("estes es el asiento")
      //console.log(seat)
      let seatRecived = seat;
      if (seat.isAdd) {
        this.totalPasajeros++
        this.newPassanger(seat);
        this.seatsSelected.push(seat.seat);
        this.sendSeat(seat);
        this.totalSeats--
      } else {
        this.totalPasajeros--
        this.deletePassager(seat.seat.number);
        this.seatsSelected = _.filter(this.seatsSelected, seat => { return seat.number != seatRecived.seat.number });
        this.totalSeats++
        socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour });
      }
      this.idBusType++;
      //console.log("----"+this.totalPasajeros)

    },
    newPassanger(seat) {
      let newPassanger = {
        nombre: "",
        apellido: "",
        email: "",
        pais: "",
        tipo: "",
        numero: "",
        seat: seat.seat.number,
        valid: false,
        tipo_identificacion: "CI",
        identifiacion: "",
        tipo_pasajero: "adult",
        value: 0,
        isNew: true,
        id_ticket: seat.seat.id_ticket
      };
      //console.log("nuevo pasajeros")
      //console.log(seat)
      this.pasajeros.push(newPassanger);
    },
    deletePassager(seat) {
      this.pasajeros = _.filter(this.pasajeros, pasajero => { return pasajero.seat != seat });

    },
    beforeLoadPage(data) {
      // alert("apaga y vamos")
      //console.log("--------- destruid tdo ----------------")
      console.log(this.$route)
      let isEnter = this.$route.name == 'booking' || false;
      console.log("is enter" + isEnter)
      //se recupera los aientos, borrando todo lo que no este guardado por este agente
      HTTP.get(`admin/tour/seats/${data.idTour}/${data.idTrack}/${data.idUser}/${data.code}/false`)
        .then(response => {
          //luego de que se han borrado los aientos no comprados por este agente se avisa a los otros agentes o usuario
          //avisar a los otros clientes que he abandonado la página enviando en blaco los datos
          socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour });
        })
        .catch(e => {
          console.log(e);
          if (isEnter) {
            console.log("mandar al timeout")
            this.$router.replace("/timeout");
          }
        });
    },
    load() {
      // this.$options.interval = setInterval(this.log, 60000);
      this.totalSeats = 0;
      //window.addEventListener('unload', this.beforeLoadPage());
      this.startRealTime();
      // this.$Progress.start();
      this.codeView = localStorage.getItem('token');
      this.idUser = localStorage.getItem('userId');
      const idTour = this.idTour
      const idTrack = this.idTrack;
      const idUser = localStorage.getItem('userId');
      this.getUnitys();
      //console.log("Code view booking" + this.codeView);
      HTTP.get(`admin/tour/seats/${idTour}/${idTrack}/${idUser}/${this.codeView}/false`)
        .then(response => {
          this.asientos = response.data.seats;
          this.tramo = response.data.tramo;
          //TODO: DEL LADO DEL SERVIDOR RETORNAR 
          this.horario = response.data.track;
          this.tramoCities = response.data.tramo_cities;
          this.currency = response.data.track.prices.currency.symbol;
          //this.prices = response.data.prices;
          this.horario.tourId = idTour;
          this.conductorAsigado = this.horario.driver ? true : false;
          // console.log(this.horario)
          if (this.horario.unity) {
            this.transporteAsigado = true;
            this.totalSeats = this.horario.unity.seats[0].number;
            this.totalSeats = this.totalSeats - this.asientos.length;
            //console.log("dddd" + this.totalSeats, this.horario.unity.seats[0].number, this.asientos.length)
          } else {
            this.transporteAsigado = false;
            let minimalUnity = { seats: 20 }
            this.horario.unity = minimalUnity;
          }
          this.showSummary = true;
          this.isVisbleBus = true;
          this.$Progress.finish();
          //console.log(this.horario)

        })
        .catch(e => {
          console.log(e);
          this.$Progress.fail();
          // this.dialogTimeout = true;
        });
      let session = {
        idTour: idTour,
        idTrack: idTrack,
        idUser: idUser,
        code: this.codeView
      };
      this.globalSession = session;
      document.addEventListener('beforeunload', this.beforeLoadPage(session));
      //document.addEventListener('onbeforeunload',this.beforeLoadPage(session));
      if (this.$route.query.step == 2) {
        this.$router.replace("");
        this.paso = 1;
      }
    }
  },
  mounted() {
    this.load();
  },
  created() {


  },
  beforeDestroy() {
    clearInterval(this.$options.interval);
    const idTour = this.$route.params.idTour;
    const idTrack = this.$route.params.idTrack;
    const idUser = localStorage.getItem('userId');
    let session = {
      idTour: this.idTour,
      idTrack: this.idTrack,
      idUser: this.idUser,
      code: this.codeView
    };
    this.beforeLoadPage(session);


  },

};

</script>
<style scoped>
.stepper__content {
  border-left: none !important;
}

.stepper,
.stepper__header {
  box-shadow: none !important;
}

.card-resumen {
  background-color: #f2f2f2;
  border-radius: 6px;
  padding-bottom: 10px;
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  margin-left: 20px;
  margin-right: 20px;
  padding: 10px;
  margin-bottom: 20px;
}

.negrita {
  font-weight: bold;
}

.demo-input-label {
  display: inline-block;
  width: 130px;
}

.stepper__step__step {
  background-color: red !important;
}

.bus {
  padding: 15px;
  margin-right: 30px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0.2) !important;
  border-radius: 35px;
}

</style>
