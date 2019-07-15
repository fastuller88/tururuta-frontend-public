<template>
  <div id="booking">
    <Menu></Menu>
    <v-container grid-list-xs style="max-width:85%;">
      <v-layout row wrap>
        <v-flex xs12 mb-2>
          <div>
            <span class="headline">Venta de boletos en ventanilla</span><br />
            <span class="counter-tramos">{{totalSeats}}</span><span class="mr-3 highlighted gris--text"> Asientos disponibles</span>
            <!--      <span class="gris--text subheading">Mira todos los precios asignados a una ruta</span><br/> -->
          </div>
        </v-flex>
        <v-flex xs12 mb-3>
          <v-divider></v-divider>
        </v-flex>
        <v-flex d-flex xs12 sm12 md12 lg8 xl8 order-sm2 order-md2 order-lg1 order-xs3 mt-1>
          <v-layout row wrap>
            <v-flex xs12 md7 v-show="paso == 1">
              <v-slide-y-transition>
                <v-card flat class="transparent " v-show="paso == 1">
                  <v-form ref="formPassanger" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs12 mb-4>
                        <span class="subheading negrita">1. ASIENTOS Y PASAJEROS</span>
                      </v-flex>
                      <v-flex xs12 v-if="!transporteAsigado" text-xs-center>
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
                          <!--                           <v-flex xs12 mt-3>
                            <span class="gris--text">Si aún no has decidido que unidad de transporte es la que se asignará a este viaje, es buena idea seleccionar <router-link :to="COMPANY_DOMAIN+'/admin/units/list-unit'">(o crear si aún no lo has hecho)</router-link> un transporte temporal con un número de asientos discreto para evitar la sobre venta.</span>
                          </v-flex> -->
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 v-if="!conductorAsigado" text-xs-center mb-3>
                        <v-layout wrap>
                          <v-flex xs12>
                            <el-collapse v-model="activeNames">
                              <el-collapse-item title="Coductor no asignado" name="1">
                                <v-flex xs12 text-xs-left>
                                  <!-- <span class="title gris--text">Asientos no generados. Selecciona una de las siguientes unidades que has ingresado</span> -->
                                  <el-alert :closable="false" title="Coductor no asignado" description="Elige un conductor de la lista." type="error">
                                  </el-alert>
                                </v-flex>
                                <v-flex xs12 mt-3>
                                  <v-autocomplete single-line outline :items="listDrivers" return-object v-model="driverSelected" item-text="name" label="">
                                    <template slot="no-data">
                                      <v-list-tile>
                                        <v-list-tile-title>
                                          Sin resultados
                                        </v-list-tile-title>
                                      </v-list-tile>
                                    </template>
                                    <template slot="item" slot-scope="{ item, tile }">
                                      <v-list-tile-avatar color="primary" class="subheading font-weight-light white--text">
                                        <!-- {{ item.number }} -->
                                        <v-icon dark>person</v-icon>
                                      </v-list-tile-avatar>
                                      <v-list-tile-content>
                                        <v-list-tile-title v-text="item.name"></v-list-tile-title>
                                      </v-list-tile-content>
                                      <v-list-tile-action>
                                        <v-icon>mdi-coin</v-icon>
                                      </v-list-tile-action>
                                    </template>
                                  </v-autocomplete>
                                </v-flex>
                                <v-flex xs12>
                                  <v-btn class="button-completion" dark @click.native="putDriverInTour">ASIGNAR CONDUCTOR</v-btn>
                                </v-flex>
                              </el-collapse-item>
                            </el-collapse>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12>
                        <!-- <h2 class="violetalg--text">Seleccione al menos un asiento</h2> -->
                        <el-alert v-if=" pasajeros.length==0 && transporteAsigado" title="Seleccione al menos un asiento" type="warning">
                        </el-alert>
                        <!--  <LoadingCard> </LoadingCard> -->
                      </v-flex>
                      <v-flex xs12 v-if="pasajeros.length > 0" v-for="passanger, index in pasajeros">
                        <Passang :ref="'p'+index" :isMain="index == 0" :data="passanger" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      </v-flex>
                      <v-flex xs6 mt-3 pb-5 hidden-sm-and-down>
                        <!-- <v-btn large block color="fly white--text" @click.native="siguiente">Continuar</v-btn> -->
                      </v-flex>
                    </v-layout>
                  </v-form>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
            <v-flex xs12 md5 text-xs-center v-show="paso == 1 && transporteAsigado">
              <v-slide-y-transition>
                <div v-cloak>
                  <BusType1 :key="idBusType" :selecteds="seatsSelected" @editTicket="editTicket($event)" @addOrRemoveSeat="updatePassangers($event)" @error="handlerReload($event)" :horario="horario" :code="codeView" ref="bus" v-if="isVisbleBus" v-show="paso == 1" :seats="asientos" :maxSeatSelected="100" :tramo="tramo" :fechaSalida="horario.fecha_salida" :cities="tramoCities">
                  </BusType1>
                </div>
              </v-slide-y-transition>
            </v-flex>
            <v-flex xs12 mt-3 pb-5 hidden-md-and-up>
              <v-btn large block v-show="paso == 1" class="button-primary" color="white--text" @click.native="siguiente">Continuar</v-btn>
            </v-flex>
            <v-flex d-flex xs12>
              <!-- ++++++++++++++++++++++++++++ PASO 2 +++++++++++++++++++++++++++++++++ -->
              <v-slide-y-transition>
                <v-card flat v-show="paso == 2" class="transparent" v-if="pasajeros.length>0">
                  <v-layout row wrap>
                    <v-flex 12>
                      <v-card flat v-show="paso == 2" class="transparent">
                        <v-layout row wrap>
                          <v-flex xs10>
                            <span class="subheading negrita">1. ASIENTOS Y PASAJEROS</span>
                          </v-flex>
                          <v-flex xs2 text-xs-center>
                            <!--                             <v-btn block flat color="transparent" style="padding:0px; margin:0" @click.stop="$router.go(-1)">
                              <span
                              style="text-transform: lowercase;"
                              class="blue--text body-1"
                              >Editar</span>
                            </v-btn> -->
                          </v-flex>
                          <v-flex xs12>
                            <v-layout row wrap>
                              <v-flex xs12 sm8 md8 lg8 xl8>
                                <v-layout row wrap>
                                  <v-flex xs12 sm12 md12 lg6 mt-2 v-for="pasajero, index in pasajeros" class="mb-2">
                                    <v-icon small color="secondary">person</v-icon>
                                    <span class="body-1">Pasajero {{ index + 1 }}</span><br />
                                    <span style="margin-left:20px" class="body-2">{{ pasajero.nombre }}
                                      {{ pasajero.apellido }}</span>
                                  </v-flex>
                                  <!--                                   <v-flex xs12 mt-2 class="mb-1">
                                    <v-icon small color="secondary">email</v-icon>
                                    <span class="body-1">Los boletos serán enviados a:</span><br />
                                    <span style="margin-left:20px" class="body-2">{{ pasajeros[0].email }}</span>
                                  </v-flex> -->
                                </v-layout>
                              </v-flex>
                              <v-flex xs12 sm4 md4 lg4 xl4 mt-2>
                                <span class="body-1">Asientos seleccionados:</span>
                                <div class="mt-2">
                                  <div v-for="pasajero in pasajeros" class="mb-1">
                                    <v-icon color="secondary">event_seat</v-icon>
                                    <span class="body-2"> asiento {{ pasajero.seat }}</span>
                                  </div>
                                </div>
                              </v-flex>
                            </v-layout>
                          </v-flex>
                        </v-layout>
                      </v-card>
                    </v-flex>
                    <!--                     <v-flex xs12 mt-4 mb-3>
                      <span class="subheading negrita"
                      >2. SELECCIONE LA FORMA DE PAGO</span>
                    </v-flex>
                    <v-flex xs11 mb-3>
                      <Payment :valorTotal="valorTotal"></Payment>
                    </v-flex> -->
                    <v-flex xs1></v-flex>
                  </v-layout>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-flex>
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs1 class="mt-4 pt-3">
          <SummaryTrip :currency="currency" :key="idSummaryTrip" @updateTotalToPay="updateTotalToPay($event)" v-if="showSummary" :horario="horario" :passangers="pasajeros"></SummaryTrip>
          <v-btn v-if="paso == 1" :disabled="!transporteAsigado" large block @click.native="next" class="white--text button-primary hidden-md-and-down">CONTINUAR</v-btn>
          <v-btn :loading="isCompleted" v-if="paso != 1" large block color="white--text" @click.native="submit" class="button-completion hidden-md-and-down">GUARDAR</v-btn>
        </v-flex>
      </v-layout>
    </v-container>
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
    <v-dialog v-model="dialogEditTicket" max-width="380">
      <v-card flat class="pa-4">
        <v-layout row wrap align-center justify-center>
          <v-flex xs12 text-xs-center mb-4>
            <v-icon color="gray" size="50px">fas fa-ticket-alt</v-icon>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <span class="title grey--tex">¿Deseas editar este boleto?</span>
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-left" mt-3>
            <v-icon   color="secondary">person</v-icon>
            <span  class="body-2">{{ seatToEdit.passanger ? seatToEdit.passanger.name : '' }} {{ seatToEdit.passanger ? seatToEdit.passanger.last_name : '' }}</span>
            <v-icon style="margin-left:20px" color="secondary">event_seat</v-icon>
            <span class="body-2"> asiento {{ seatToEdit ? seatToEdit.numero : '' }}</span>
            <br />
            <!-- <v-btn large @click="afterPayment(false)" block color="buscar white--text mt-3">Refrescar</v-btn> -->
          </v-flex>
          <v-flex xs12 text-xs-center mt-2>
            <v-btn mt-2 large @click="dialogEditTicket=false" class="button-secondary" color="mt-3">Cerrar</v-btn>
            <v-btn mt-2 large @click="goToEditTicket" class="button-completion" color="mt-3">Editar</v-btn>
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
//import PassBoard from "../ticket/PassBoard";
// import Passang from "./Passang";
// import SummaryTrip from "./SummaryTrip";
// import LoadingCard from "../../cards/Loading";
// import Payment from "../payment/Payment";

const SummaryTrip = () => import(
  /* webpackChunkName: "SummaryTrip" */
  './SummaryTrip'
);



const Passang = () => import(
  /* webpackChunkName: "Passang" */
  './Passang'
);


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
    // Payment,
    SummaryTrip,
    Passang,
    mixins: [VueTimers],
    Menu,
    // LoadingCard,
    PassBoard
  },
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
      idTrack: '',
      idTour: '',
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
    '$route'(to, from) {
      let step = to.query.step;
      if (step == "2") {
        this.siguiente()
      } else {
        this.paso = 1;
      }
    }
  },
  computed: {
    valorTotal: function() {
      // `this` points to the vm instance
      return (
        this.horario.numero_personas * this.horario.precio +
        this.horario.valor_servicio
      );
    }
  },
  methods: {
    goToEditTicket() {
      this.$router.push(this.COMPANY_DOMAIN+`/admin/tour/${this.idTour}/ticket/${this.seatToEdit.passanger.id_ticket}/edit`);
    },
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
      //this.afterPayment(isBack = false);
      // let datePrint = moment().format("LLLL");
      // let dataToPrint = "";
      // let titleToPrint = "";
      // let title = "";
      // let propertiesToPrint = "";

      // dataToPrint = this.makeTicket();
      // titleToPrint = "Reporte boletos";
      // title = "Reporte boletos";
      // propertiesToPrint = ['n', 'fecha_venta', 'fecha_salida', 'boleto', 'tramo', 'transporte', 'estado', 'agente', ];

      // printJS({
      //   printable: dataToPrint,
      //   properties: propertiesToPrint,
      //   type: 'json',
      //   //documentTitle: datePrint,
      //   documentTitle: title,
      //   header: titleToPrint,
      // })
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
      console.log("total a pagar ++++ " + value);
      this.totalToPay = value;

    },
    next() {


      let countOkPass = 0;

      let indetitys = _.filter(this.pasajeros, pasajero => {
        return pasajero.tipo_identificacion != 'Desconocido' && pasajero.tipo_identificacion != 'Otros'
      });

      // console.log(indetitys)

      let uniqIndetitys = _.uniq(indetitys, "identifiacion");

      if (uniqIndetitys.length == indetitys.length) {
        _.each(this.pasajeros, (pasajero, index) => {
          let res = pasajero.valid;
          //console.log(res)
          if (res == true)
            countOkPass++;
          if (this.pasajeros.indexOf(pasajero) + 1 == this.pasajeros.length) {
            if (this.pasajeros.length > 0 && countOkPass == this.pasajeros.length) this.$router.push('?step=2')
            else {
              this.$notify({
                title: "Oops",
                message: "Selecciona los asientos y completa la información de los pasajeros.",
                type: "warning"
              });
            }

          }

        });
      } else {
        this.$notify({
          title: "Oops",
          message: "Identificaciones repetidas.",
          type: "warning"
        });

      }







      // if (this.pasajeros.length > 0 && this.pasajeros[0].valid) this.$router.push('?step=2');
      // else {
      //   this.$notify({
      //     title: "Oops",
      //     message: "Selecciona los asientos y completa la información de los pasajeros",
      //     type: "warning"
      //   });
      // }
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
    putDriverInTour() {
      this.$Progress.start();
      const formData = {
        tourId: this.idTour,
        attr: "driver",
        value: this.driverSelected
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
    updateTypePassaanger() {
      this.idSummaryTrip++;

    },
    isTrackPartOfPath(track, bookingTracks) {
      //console.log(track)
      //console.log(bookingTracks)
      const trackSplit = track.split(" - ");
      // Para saber si hay dos tramos coincidentes en una reserva, el tramo no esta disponible
      // Recorrer cada elemento del tramo buscado y tramos reservados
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
      //console.log("inicio real time")
      this.totalSeats = 0;
      let idTour = this.$route.params.idTour


      // on reconnection, reset the transports option, as the Websocket
      // connection may have failed (caused by proxy, firewall, browser, ...)
      // socket.on('reconnect_attempt', () => {
      //   console.log("reconectado")
      //   socket.io.opts.transports = ['polling', 'websocket'];
      // });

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
      this.$Progress.start();


      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(i => typesPrices[i]);


      // console.log("vamos a sacar los valores por cada tipo -------------")
      // console.log(typesPrices);
      // console.log(typesValuePrices);

      this.pasajeros = _.map(this.pasajeros, pasajero => {
        let valor = 0;
        _.each(types, (type, index) => {
          if (type == pasajero.tipo_pasajero) valor = typesValuePrices[index].value;
        })
        pasajero.value = valor;
        return pasajero;
      });

      let passangers = _.map(this.pasajeros, pasajero => {
        let pass = {
          name: pasajero.nombre,
          last_name: pasajero.apellido,
          email: pasajero.email,
          type: pasajero.tipo,
          number: pasajero.seat,
          country: pasajero.pais,
          identity_type: pasajero.tipo_identificacion,
          identity_number: pasajero.identifiacion,
          type_passanger: pasajero.tipo_pasajero,
          id_ticket: pasajero.id_ticket,
          value: pasajero.value,
          isNew: pasajero.isNew
        }
        return pass;
      });
      let mainPassanger = passangers[0];
      passangers = _.map(passangers, passanger => {
        passanger.name = passanger.name == "" ? mainPassanger.name : passanger.name;
        passanger.last_name = passanger.last_name == "" ? mainPassanger.last_name : passanger.last_name;
        return passanger;
      });


      const payer = passangers[0];
      const payment = {
        total: this.totalToPay,
        payer: payer,
        agent: localStorage.getItem('userId'),
        channel: 'ventanilla'
      };


      const formData = {
        tourId: this.idTour,
        track: this.tramo,
        idTrack: this.idTrack,
        code: this.codeView,
        companyId: localStorage.getItem('companyId'),
        trackCities: this.tramoCities,
        passangers: passangers,
        payment: payment,
      };


      HTTP.post('admin/seat/booking/pay', formData)
        .then(response => {
          this.$Progress.finish();
          this.isCompleted = false;
          this.passangersAfterPaid = response.data.data;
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
    siguiente() {
      let firstPassanger = this.pasajeros[0];
      this.pasajeros[0].valid = firstPassanger.nombre != "" && firstPassanger.apellido != "";
      //console.log("primer pasajero" + this.pasajeros[0].valid)
      let isValidPajsaros = false;
      var isAllSeats = this.$refs.bus.isValid();
      if (!isAllSeats) {

        this.$notify({
          title: "Oops",
          message: "Parece que has olvidado seleccionar los asientos",
          type: "warning"
          // offset: 50,
          // position: 'top-left'
        });
      } else {
        isValidPajsaros = true;
        isValidPajsaros = isValidPajsaros && this.pasajeros[0].valid;


      }

      if (isValidPajsaros)
        this.paso++;
      else {
        this.$notify({
          title: "Oops",
          message: "Completa la información requerida para los pasajeros",
          type: "warning"
          // offset: 50,
          // position: 'top-left'
        });
      }

    },
    load() {

      // this.$options.interval = setInterval(this.log, 60000);
      this.totalSeats = 0;
      //window.addEventListener('unload', this.beforeLoadPage());
      this.startRealTime();
      this.$Progress.start();
      this.codeView = localStorage.getItem('token');
      //console.log(this.codeView);
      this.idTour = this.$route.params.idTour;
      this.idTrack = this.$route.params.idTrack;
      this.idUser = localStorage.getItem('userId');
      const idTour = this.$route.params.idTour;
      const idTrack = this.$route.params.idTrack;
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
    },
    log() {
      //console.log(this.contadorMin);
      let minutosEspera = 1;
      this.contadorMin += 1;
      if (this.contadorMin == minutosEspera) {
        const idTour = this.$route.params.idTour;
        const idTrack = this.$route.params.idTrack;
        const idUser = localStorage.getItem('userId');
        let session = {
          idTour: this.idTour,
          idTrack: this.idTrack,
          idUser: this.idUser,
          code: this.codeView
        };
        //console.log("beferodestroy")
        this.beforeLoadPage(session);
        //this.$router.replace("/timeout");
        this.dialogTimeout = true;
      }
    },
  },
  mounted() {
    this.load();
  },
  created() {
    // It looks OK for the first look
    // But imagine that you have more than one timer

    // Ok? What about check if timer works?
    // And it's not reactive so you should create data option
    //console.log(this.$options.interval !== null);
    // Still ok? So what about reusable timers?
    // New method for that? Rly?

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
    //console.log("beferodesroy")
    this.beforeLoadPage(session);
    // borrar asientos reservados no comprados
    //alert(this.codeView);

  },
  // beforeRouteLeave (to, from, next) {
  //   const answer = window.confirm('Do you really want to leave? you have unsaved changes!')
  //   if (answer) {
  //     next()
  //   } else {
  //     next(false)
  //   }
  // }
  // beforeRouteLeave (to, from, next) {
  //   console.log(to)
  //   //next();
  // }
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
