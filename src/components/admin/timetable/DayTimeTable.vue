<template>
  <div id="timeTable">
    <Menu></Menu>
    <div id="menuTabs" class="greygit">
      <div>
        <v-container py-3>
          <v-layout row wrap>
            <v-flex xs12>
              <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <router-link :to="COMPANY_DOMAIN+'/admin/timetable/list-timetable'" class="headline link">
                Mis Planificaciones ·
              </router-link>
              <router-link :to="COMPANY_DOMAIN+link" class="headline link">
                {{ data.name }} ·
              </router-link>
              <router-link to="#" class="headline link">
                {{ day }}
              </router-link>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
    <div>
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-flex xs12 v-show="isCompleted">
            <!-- <v-card flat class="card-resultado greygit pa-2"> -->
            <v-card flat class="pa-1">
              <v-form ref="formTimeTable" lazy-validation class="pa-0">
                <v-layout row wrap>
                  <!--        <v-flex xs12 mb-3> <v-divider></v-divider> </v-flex> -->
                  <v-flex xs12 text-align-left>
                    <span class="title gris--text">Planificación de horarios para este día</span>
                  </v-flex>
                  <v-flex xs12 mb-4>
                    <v-divider></v-divider>
                  </v-flex>
                  <v-flex xs12 sm12 md1>
                    <span class="highlighted">
                      <v-icon small color="primary">timer</v-icon>Salida (24h)
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md2>
                    <span class="highlighted">
                      <v-icon small color="primary">timeline</v-icon>
                      Ruta
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md2>
                    <span class="highlighted">
                      <v-icon small color="primary">attach_money</v-icon>
                      Precio
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md1>
                    <span class="highlighted">
                      <v-icon small color="primary">directions_bus</v-icon>
                      Unidad
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md2>
                    <span class="highlighted">
                      <v-icon small color="primary">person</v-icon>
                      Conductor
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md1>
                    <v-tooltip bottom max-width="200" color="primaryold">
                      <span slot="activator" class="highlighted">
                        <v-icon small color="primary">timelapse</v-icon>
                        Anticip.
                      </span>
                      <span>
                        Son los
                        minutos con anticipación que se puede comprar boletos por
                        internet.
                        <!--  En los horarios de alta demanda puedes activar
                                    overbooking para vernder más boeltos de los
                                    disponibles. --></span>
                    </v-tooltip>
                  </v-flex>
                  <v-flex xs12 sm12 md1>
                    <!--                     <v-tooltip bottom max-width="200" color="primaryold">
                      <span slot="activator" class="highlighted"
                      >
                      Ov.</span>
                      <span>En los horarios de alta demanda puedes activar
                      overbooking para vender más boletos de los
                      disponibles.</span>
                    </v-tooltip> -->
                  </v-flex>
                  <v-flex xs12 sm12 md1> </v-flex>
                  <v-flex xs12 mt-2>
                    <v-layout row wrap v-for="(tour, index) in listTours" :key="tour._id" :class="tour.isEdit ? 'editing' : ''">
                      <v-flex xs12 sm12 md1>
                        <v-text-field @keypress="handlerSelectElementTour(tour)" :disabled="!$can('update', 'timetables')" single-line outline label="Hora Salida" type="time" v-model="tour.departure" :rules="[rules.required]"></v-text-field>
                      </v-flex>
                      <v-flex md2>
                        <v-autocomplete @change="handlerSelectElementTour(tour)" :disabled="getTicketsBooked(tour) > 0 || !$can('update', 'timetables')" single-line @input="handleChangeRoute(tour)" outline :rules="[rules.listRequired]" :items="listRoutes" return-object v-model="tour.route" item-text="name" item-value="_id" label="Ruta ...">
                          <template slot="no-data">
                            <v-list-tile>
                              <v-list-tile-title>
                                Sin resultados
                              </v-list-tile-title>
                            </v-list-tile>
                          </template>
                          <template slot="item" slot-scope="{ item, tile }">
                            <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                              {{ item.name ? item.name.charAt(0) : "" }}
                            </v-list-tile-avatar>
                            <v-list-tile-content>
                              <v-list-tile-title v-text="item.trayecto"></v-list-tile-title>
                              <v-list-tile-sub-title class="caption" v-text="item.trayecto_corto"></v-list-tile-sub-title>
                            </v-list-tile-content>
                            <v-list-tile-action>
                              <v-icon>mdi-coin</v-icon>
                            </v-list-tile-action>
                          </template>
                        </v-autocomplete>
                      </v-flex>
                      <v-flex md2>
                        <v-autocomplete @change="handlerSelectElementTour(tour)" single-line outline return-object :rules="[rules.listRequired]" :items="getPrices(tour)" v-model="tour.prices" :disabled="(tour.name == '') || !$can('update', 'timetables')" item-value="_id" item-text="name" label="Precio ...">
 <!--                        <v-autocomplete @change="handlerSelectElementTour(tour)" single-line outline return-object :rules="[rules.listRequired]" :items="getPrices(tour)" v-model="tour.prices" :disabled="(tour.name == '' || getTicketsBooked(tour) > 0) || !$can('update', 'timetables')" item-value="_id" item-text="name" label="Precio ..."> -->                          
                          <template slot="no-data">
                            <v-list-tile>
                              <v-list-tile-title>
                                Sin resultados
                              </v-list-tile-title>
                            </v-list-tile>
                          </template>
                          <template slot="item" slot-scope="{ item, tile }">
                            <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                              {{ item.name ? item.name.charAt(0) : "" }}
                            </v-list-tile-avatar>
                            <v-list-tile-content>
                              <v-list-tile-title v-text="item.name"></v-list-tile-title>
                              <v-list-tile-sub-title v-text="item.trayecto"></v-list-tile-sub-title>
                              <v-list-tile-sub-title class="caption" v-text="item.trayecto_corto"></v-list-tile-sub-title>
                            </v-list-tile-content>
                            <v-list-tile-action>
                              <v-icon>mdi-coin</v-icon>
                            </v-list-tile-action>
                          </template>
                        </v-autocomplete>
                      </v-flex>
                      <v-flex md1>
                        <v-autocomplete @change="handlerSelectElementTour(tour)" single-line outline :items="listUnitys" return-object v-model="tour.unity" item-text="number" label="">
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
                      <v-flex md2>
                        <v-autocomplete @change="handlerSelectElementTour(tour)" single-line outline :items="listDrivers" return-object v-model="tour.driver" item-text="name" label="">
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
                      <v-flex xs12 md1>
                        <v-text-field @keypress="handlerSelectElementTour(tour)" single-line :disabled="!$can('update', 'timetables')" outline label="" mask="###" suffix="min" v-model="tour.lead" :rules="[rules.required]"></v-text-field>
                      </v-flex>
                      <v-flex xs1>
                        <!--                         <v-switch :disabled="!$can('update', 'timetables')" v-model="tour.overbooking" color="primary" label="Ov." class="ml-2"></v-switch> -->
                      </v-flex>
                      <v-flex xs1 mt-2 text-xs-center>
                        <v-btn icon :loading="isProccesing(tour)" class="mx-0" @click="saveOneTour(tour)">
                          <v-icon color="green">save</v-icon>
                        </v-btn>
                        <v-btn icon v-if="getTicketsBooked(tour) == 0" :disabled="getTicketsBooked(tour) > 0 || !$can('update', 'timetables')" class="mx-0" @click="goDelete(tour)">
                          <v-icon color="pink">delete</v-icon>
                        </v-btn>
                        <v-btn icon v-else class="mx-0">
                          <v-tooltip bottom max-width="200" color="primaryold">
                            <span slot="activator" class="highlighted">
                              <v-icon color="gris">delete</v-icon>
                            </span>
                            <span>Primero tienes que reasignar las reservas de boletos</span>
                          </v-tooltip>
                        </v-btn>
                      </v-flex>
                      <v-flex xs1 text-xs-center mt-4>
                        <router-link :to="COMPANY_DOMAIN+'/admin/tickets?tour='+tour._id" class="link primary--text">
                          Boletos ({{getTicketsBooked(tour)}})
                        </router-link>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
                <v-btn v-show="!isTour && $can('update', 'timetables')" fab small @click.native="putNewTour()" color="primary" class="white--text mt-3">
                  <v-icon color="white">add</v-icon>
                </v-btn>
              </v-form>
              <v-flex xs12 my-3>
                <v-divider></v-divider>
              </v-flex>
              <v-card-actions>
                <v-spacer></v-spacer>
                <!-- <v-btn :loading="isSaved" class="white--text" color="buscar" @click="submit" :disabled="listTours.length < 1">Guardar</v-btn> -->
              </v-card-actions>
            </v-card>
          </v-flex>
          <v-flex xs12 pa-2 v-if="!isCompleted">
            <v-layout my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs12 text-xs-center>
                <v-progress-circular indeterminate color="gris"></v-progress-circular>
                <v-flex xs12 text-xs-center mt-1>
                  <span class="gris--text">Cargado datos...</span>
                </v-flex>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="320" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="verde" class="mr-2">info</v-icon>Aviso
        </v-card-title>
        <v-card-text><span>Horarios actualizados correctamente</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="goBack">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogDelete" max-width="360" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="fly" class="mr-2">warning</v-icon>Aviso
        </v-card-title>
        <v-card-text><span>¿Esta seguro de deliminar este horario?</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialogDelete=!dialogDelete">Cancelar</v-btn>
          <v-btn color="btndialog" flat="flat" @click.native="confirmDeleteTour(tourToDelete)">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogRepeat" max-width="360" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="fly" class="mr-2">warning</v-icon>Aviso
        </v-card-title>
        <v-card-text><span>Ya tienes un horario con esta hora y ruta. ¿Deseas agreagarlo de todas maneras?</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialogRepeat=!dialogRepeat">Cancelar</v-btn>
          <v-btn color="btndialog" flat="flat" @click.native="sendSaveOneTour(tourToSave)">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogTexArea" max-width="800" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="fly" class="mr-2">warning</v-icon>Aviso
        </v-card-title>
        <v-card-text><strong>Este horario ya tiene reservas.</strong><br /> Escribe un comentario por la razones que este horario ha sido modificado. Este mensaje junto los cambios serán automáticamente notificados al correo electrónico de los pasajeros.</span>
          <br /> <br />
          <v-textarea :rules="[rules.required]" outline label="Comentario para tus pasajeros" v-model="messageReasonChange"></v-textarea>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialogTexArea=!dialogTexArea">Cancelar</v-btn>
          <v-btn color="btndialog" flat="flat" @click.native="confirmUpdateOneTour(tourToSave)">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="isSaved" max-width="200" persistent hide-overlay>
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
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
const moment = require("moment");
moment.locale("es");
export default {
  name: "time-table",
  components: {
    Menu
  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      rules: {
        required: value => !!value || "Requerido",
        listRequired: value => {
          return value.name ? true : "Requerido";
        }
      },
      isSaved: false,
      isCompleted: false,
      listTemplates: [],
      listTours: [],
      listToursOriginal: [],
      data: [],
      dialog: false,
      date: "",
      isValidForm: false,
      depFilter: [],
      route: "",
      listRoutes: [],
      routeFilter: [],
      listUnitys: [],
      listDrivers: [],
      searchRoute: "",
      routeActual: "",
      routeSelected: "",
      priceSelected: "",
      listPrices: [],
      listShed: [],
      loadings: [],
      dialogDelete: false,
      tourToDelete: {},
      dialogRepeat: false,
      tourToSave: {},
      dialogTexArea: false,
      messageReasonChange: '',
      isTour: false,
    };
  },
  filters: {},
  computed: {
    day: function() {
      return moment(this.date, "DD-MM-YYYY").format("LL");
    },
    link: function() {
      return "/admin/timetable/" + this.timeTableId + "/edit";
    }
  },
  watch: {

  },
  methods: {
    handlerSelectElementTour(tour) {
      tour.isEdit = true;

    },
    goDelete(tour) {
      this.tourToDelete = tour;
      if (!tour.isNew)
        this.dialogDelete = true;
      else
        this.confirmDeleteTour(tour);

    },
    showInfoDelete(tour) {
      this.$notify({
        title: "Eliminado",
        message: "Horario eliminado",
        type: "info"
        // offset: 50,
        // position: 'top-left'
      });
    },
    showInfo(tour) {
      this.$notify({
        title: "Exitoso",
        message: "Horario " + tour.departure + " con ruta " + tour.route.name + " registrado con éxito",
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateLoadings(tour, flag) {
      this.loadings = [];
      _.each(this.listTours, data => {
        let loading = { id: data._id, value: false }
        this.loadings.push(loading);
      })
      //console.log(this.loadings)
      this.loadings = _.map(this.loadings, load => {
        if (load.id == tour._id) {
          load.value = flag;
          return load;
        } else {
          return load;
        }
      });
      //console.log(result)
    },
    isProccesing(tour) {
      let isP = _.filter(this.loadings, loading => { return loading.id == tour._id })
      return isP[0] ? isP[0].value : false;
    },
    validIsNotRepeat(tour) {
      //console.log("+++++++++")
      let tourForComapre = _.filter(this.listTours, sched => {
        return sched.route._id == tour.route._id && sched.departure == tour.departure && sched.prices._id == tour.prices._id
      });
      return tourForComapre.length > 1;


    },
    sendSaveOneTour(tour) {
      tour.isEdit = false;
      let tourGenerated = this.generateOneTours(this.date, tour);

      let listTour = [];
      listTour.push(tourGenerated);
      this.dialogRepeat = false;
      console.log("Es nuevo " + tour.isNew);
      console.log(tourGenerated);
      if (tour.isNew) {
        if (this.$refs.formTimeTable.validate()) {
          this.updateLoadings(tour, true);
          tour.isNew = false;
          // this.isSaved = true;
          let data = {
            companyId: this.companyId,
            timetableId: this.timeTableId,
            date: this.date,
            data: listTour,
            dataO: this.listToursOriginal
          };
          //console.log(data)
          HTTP.post("admin/timetable/tour/one/insert", data)
            .then(res => {
              if (res.status == 200) {
                let tourSaved = res.data.data[0];
                tour._id = tourSaved._id;
                this.updateLoadings(tour, false);
                this.showInfo(tour);
                if (this.$route.query.tour == 'true')
                  this.$router.push(this.COMPANY_DOMAIN + '/dashboard');

                //this.dialog = true;
                // this.isSaved = false;
              }
            })
            .catch(err => {
              console.log(err);
              this.updateLoadings(tour, false);
              this.$store.dispatch('emitError', err);
              //this.isSaved = false;
            });
        } else this.updateLoadings(tour, false);
      } else {
        console.log("actualziar tour")
        this.updateOneTour(tour)
      }
      //console.log(tourGenerated)
    },
    confirmUpdateOneTour(tour) {
      this.sendUpdateOneTour(tour, true);
    },
    sendUpdateOneTour(tour, hasTickets = false) {
      console.log(tour)
      this.updateLoadings(tour, true);
      let date = this.date;
      let start = moment(date, "DD-MM-YYYY");
      let day = moment(start).add(0, "days");
      let horas = tour.departure.split(":")[0];
      let minutos = tour.departure.split(":")[1];
      let dateTi = day.add(horas, "h").add(minutos, "m");
      let tourChanged = tour;
      tourChanged.date = dateTi.format();
      tourChanged.shortdate = dateTi.format("YYYY-MM-DD");

      let listTour = [];
      listTour.push(tourChanged);

      let dataToUpdate = {
        tickets: hasTickets,
        tour: tourChanged,
        mensaje: this.messageReasonChange,
        timetableId: this.timeTableId,
        companyId: this.companyId,
        date: this.date,
        data: listTour,
        dataO: this.listToursOriginal
      };


      HTTP.post("admin/timetable/tour/one/update", dataToUpdate)
        .then(res => {
          if (res.status == 200) {
            this.updateLoadings(tour, false);
            this.showInfo(tour);
            if (this.$route.query.tour == 'true')
              this.$router.push(this.COMPANY_DOMAIN + '/dashboard');
          }
        })
        .catch(err => {
          console.log(err);
          this.updateLoadings(tour, false);
          this.$store.dispatch('emitError', err);
        });

      this.dialogTexArea = false;
    },
    updateOneTour(tour) {
      this.tourToSave = tour;
      let hasTickets = this.getTicketsBooked(tour);
      if (hasTickets) {
        this.dialogTexArea = true;
      } else {
        this.sendUpdateOneTour(tour, false);
      }
    },
    saveOneTour(tour) {
      if (this.validIsNotRepeat(tour)) {
        this.tourToSave = tour;
        this.dialogRepeat = true;
      } else {
        this.sendSaveOneTour(tour);
      }
    },
    getTicketsBooked(tour) {
      let seats = tour.seats;
      let counterBooking = 0;
      _.each(seats, (seat) => {
        let tracksBooked = _.filter(seat.booking_tracks, (bkt) => {
          return bkt.is_payment == true
        });
        if (tracksBooked.length > 0)
          counterBooking++;
      });
      return counterBooking;

    },
    goBack() {
      this.dialog = false;
      this.$router.push(this.COMPANY_DOMAIN + "/admin/timetable/" + this.timeTableId + "/edit");
    },
    generateOneTours(date, tour) {
      let start = moment(date, "DD-MM-YYYY");
      let day = moment(start).add(0, "days");
      let horas = tour.departure.split(":")[0];
      let minutos = tour.departure.split(":")[1];
      let dateTi = day.add(horas, "h").add(minutos, "m");
      let newTour = {
        date: dateTi.format(),
        shortdate: dateTi.format("YYYY-MM-DD"),
        departure: tour.departure,
        lead: tour.lead,
        unity: tour.unity,
        driver: tour.driver,
        overbooking: tour.overbooking,
        prices: tour.prices, //este es el precio del tour y no de la ruta
        route: tour.route,
        _id: tour._id,
      };
      return newTour;

    },
    generateToursInday(date) {
      let start = moment(date, "DD-MM-YYYY");
      var listaS = [];
      _.each(this.listTours, tour => {
        let day = moment(start).add(0, "days");
        let horas = tour.departure.split(":")[0];
        let minutos = tour.departure.split(":")[1];
        let dateTi = day.add(horas, "h").add(minutos, "m");
        let newTour = {
          date: dateTi.format(),
          shortdate: dateTi.format("YYYY-MM-DD"),
          departure: tour.departure,
          lead: tour.lead,
          unity: tour.unity,
          driver: tour.driver,
          overbooking: tour.overbooking,
          prices: tour.prices, //este es el precio del tour y no de la ruta
          route: tour.route,
          _id: tour._id
        };
        listaS.push(newTour);
        let loading = { id: newTour._id, value: false }
        this.loadings.push(loading);
      });

      this.listShed = listaS;
    },
    putNewTour() {
      let newTour = {
        date: "",
        _id: this.listTours.length,
        departure: "",
        overbooking: false,
        lead: 60,
        unity: "",
        route: [],
        driver: "",
        prices: [],
        isNew: true,
        isEdit: true,
      };

      this.listTours.push(newTour);
      let loading = { id: newTour._id, value: false }
      this.loadings.push(loading);
    },
    handleChangeRoute(tour) {
      this.listPrices = [];
      tour.prices = [];
      // this.getPrices(tour)
    },
    handleChangePrice(tour) {
      // this.template.tours[tour._id].prices = this.priceSelected;
    },
    getPrices(tour) {
      //console.log(tour.route);
      if (tour.route) {
        let route = _.filter(this.listRoutes, route => {
          return route._id == tour.route._id;
        });
        return route[0] ? route[0].prices : [];
      }
    },
    filterRoute(route) {
      // console.log(this.listRoutes)
      let routes = this.listRoutes;
      let results = route ? routes.filter(this.createFilter(route)) : routes;
      this.routeFilter = results;
    },
    createFilter(queryString) {
      return route => {
        return (
          route.trayecto.toLowerCase().indexOf(queryString.toLowerCase()) > -1
        );
      };
    },
    confirmDeleteTour(tour) {
      //console.log(tour)
      if (!tour.isNew) {
        let data = {
          tour: tour,
        };
        HTTP.post("admin/timetable/tour/one/delete", data)
          .then(res => {
            if (res.status == 200) {
              this.deleteTour(tour)
              this.showInfoDelete(tour);
            }
          })
          .catch(err => {
            console.log(err);
            this.$store.dispatch('emitError', err);
          });
      } else {
        this.deleteTour(tour);
        this.showInfoDelete(tour);
      }
    },
    deleteTour(tour) {
      let tourList = _.filter(this.listTours, item => {
        return item._id != tour._id;
      });
      let recofTourList = _.map(tourList, (item, index) => {
        if (item.isNew)
          item._id = index;
        return item;
      });
      this.listTours = recofTourList;
      //this.listTours = tourList;
      this.dialog = false;
      this.dialogDelete = false;
    },
    //este submit no esta siendo utilzado, sirve para actualizar toda la
    //lista de tours, el probelma es que borra los reservados también
    submit() {
      if (this.$refs.formTimeTable.validate()) {
        this.isSaved = true;
        this.generateToursInday(this.date);
        //console.log(this.listShed)
        let data = {
          companyId: this.companyId,
          timetableId: this.timeTableId,
          date: this.date,
          data: this.listShed,
          dataO: this.listToursOriginal
        };
        HTTP.post("admin/timetable/tour/update", data)
          .then(res => {
            if (res.status == 200) {
              this.dialog = true;
              this.isSaved = false;
            }
          })
          .catch(err => {
            console.log(err);
            this.isSaved = false;
            this.$store.dispatch('emitError', err);
          });
      }
    },
    filtrarTourInTemplate() {
      this.listTours = _.filter(this.data.tours, tour => {
        return moment(tour.date).format("DD-MM-YYYY") === this.date;
      });
      this.listToursOriginal = this.listTours;
      //console.log(this.listTours);
    },
    //esto es redundante, se tiene que arreglar si en las pruebas tarda
    cargarRutas() {
      HTTP.get(`company/find/${this.companyId}`)
        .then(response => {
          let company = response.data;
          //this.listRoutes = company.routes;
          this.listRoutes = _.map(company.routes, route => {
            let prices = _.map(route.tracks[0].prices, price => {
              let priceCos = {
                _id: price._id,
                name: price.name
              };
              return priceCos;
            });

            console.log(company);

            let routeCos = {
              _id: route._id,
              trayecto: route.trayecto,
              trayecto_corto: route.trayecto_corto,
              name: route.name,
              color: route.color,
              prices: prices
            };
            return routeCos;
          });
          this.listUnitys = company.transports;
          this.listDrivers = company.drivers;
          //console.log(this.listRoutes);
        })
        .catch(e => {
          console.log(e);
          this.$store.dispatch('emitError', e);
        });
    },
    cargarTemplates() {
      HTTP.get(
          `admin/find/timetable/${this.companyId}/${this.timeTableId}/${
          this.date
        }`
        )
        .then(response => {
          let result = response.data;
          this.data = result.data[0];
          //console.log(this.data);
        })
        .catch(e => {
          console.log(e);
          this.$store.dispatch('emitError', e);
        });
    },
    cargarCompany() {
      //console.log(this.timeTableId);
      this.$Progress.start();
      HTTP.get(`admin/find/tours/${this.companyId}/${this.timeTableId}`)
        .then(response => {
          let result = response.data;
          console.log(result)
          this.data = result.data;
          //this.listRoutes = company.routes
          this.filtrarTourInTemplate();
          //console.log(this.data);
          this.isCompleted = true;
          if (this.listTours.length === 0) this.putNewTour();

          this.$Progress.finish();
          //this.toursToShedule(this.data.tours);
          //this.cargarTemplates();
        })
        .catch(e => {
          console.log(e);
          this.$Progress.fail();
          this.$router.replace("/admin/template/new-template/day/NotFound/404");
        });
    }
  },
  beforeRouteEnter(to, from, next) {
    let date = to.params.date
    let isValid = moment(date, "DD-MM-YYYY", true).isValid();
    if (isValid) {
      next()
    } else {
      next(vm => {
        vm.$router.replace("/admin/template/new-template/day/NotFound/404");
      })
    }

    console.log(isValid);

  },
  created() {
    this.isTour = this.$route.query.tour == 'true';
    this.timeTableId = this.$route.params.id;
    this.date = this.$route.params.date;
    this.companyId = localStorage.getItem("companyId");
    this.cargarRutas();
    this.cargarCompany();
  },
  mounted() {}
};

</script>
<style>
.editing {
  background-color: #fdf6ec;
}

</style>
