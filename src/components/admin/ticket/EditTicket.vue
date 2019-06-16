<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-layout row wrap>
            <v-flex mb-1>
              <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <router-link :to="COMPANY_DOMAIN+'/admin/tickets'" class="headline link">
                Boletos ·
              </router-link>
              <span class="headline">Editar Boleto</span><br />
            </v-flex>
            <v-spacer></v-spacer>
            <v-flex text-xs-right>
              <v-layout class="justify-end align-end fill-height">
                <!--  <v-btn  flat color="gris" small>Imprimir boleto</v-btn> -->
              </v-layout>
            </v-flex>
          </v-layout>
          <v-flex xs12 mb-4>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 text-xs-left>
            <v-layout row wrap justify-ceter align-left>
              <v-flex xs12 md6>
                <v-layout row wrap>
                  <v-flex xs12 mb-2>
                    <span class="body-2">
                      <v-icon small color="git">timeline</v-icon> Datos del viaje
                    </span>
                    <v-divider></v-divider>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">Boleto</span><br />
                    <el-input disabled class="text-uppercase" v-model="ticket.ticket_code"></el-input>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">Fecha</span><br />
                    <el-input disabled class="text-uppercase" v-model="ticket.shortdate"></el-input>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">Hora</span><br />
                    <el-input disabled class="text-uppercase" v-model="ticket.departure"></el-input>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">Trayecto</span><br />
                    <el-input disabled v-model="ticket.track"></el-input>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">Asiento</span><br />
                    <el-input disabled v-model="ticket.passanger.number"></el-input>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">N° Unidad</span><br />
                    <el-input single-line disabled v-model="ticket.unity.number"></el-input>
                  </v-flex>
                  <v-flex xs12 md6>
                    <span class="body-1 gris--text">Propietario</span><br />
                    <el-input disabled v-model="ticket.unity.owner"></el-input>
                  </v-flex>
                  <v-flex xs12 md3>
                    <span class="body-1 gris--text">Valor</span><br />
                    <el-input disabled v-model="ticket.passanger.value"></el-input>
                  </v-flex>
                  <v-flex xs12 v-if="isCancelTicket">
                    <v-layout wrap row>
                      <v-flex xs12 mt-2>
                        <span class="font-weight-thin">¿Monto a favor del pasajero? La diferencia del monto es para el transporte <strong>{{ticket.unity.number}}</strong></span>
                      </v-flex>
                      <v-flex>
                        <span class="body-1 gris--text">Monto a favor del pasajero</span><br />
                        <el-form :model="dataCancel" :rules="rulesCancel" ref="cancelForm">
                          <el-form-item label-width="0" prop="valueForClient">
                            <el-input v-money="money" v-model.lazy="dataCancel.valueForClient"></el-input>
                          </el-form-item>
                        </el-form>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <v-flex text-xs-right xs12>
                    <v-btn v-if="isCancelTicket" class="button-secondary" @click="closeCancel">Cerrar</v-btn>
                    <v-btn v-if="!isCancelTicket" class="button-destruction" @click="isCancelTicket = !isCancelTicket">Cancelar boleto</v-btn>
                    <v-btn v-else class="button-destruction" @click="cancelTicket">Cancelar boleto</v-btn>
                    <!-- <v-btn v-if="!isCancelTicket" class="button-destruction">Anular</v-btn> -->
                    <v-btn v-if="!isCancelTicket" @click="moveToOtherTour" class="button-secondary">Mover a otro recorrido</v-btn>
                  </v-flex>
                  <v-flex xs12 mb-2 mt-3>
                    <span class="body-1 gris--text">
                      <v-icon small color="git">person</v-icon> Pasajero
                    </span>
                    <v-divider></v-divider>
                  </v-flex>
                  <el-form :model="ticket" :rules="rules" ref="ruleForm" label-width="120px">
                    <v-layout row wrap>
                      <v-flex xs12 md6>
                        <span class="body-1 gris--text">Nombre</span><br />
                        <el-form-item label-width="0" prop="passanger.name">
                          <el-input v-model="ticket.passanger.name"></el-input>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12 md6>
                        <span class="body-1 gris--text">Apellido</span><br />
                        <el-form-item label-width="0" prop="passanger.last_name">
                          <el-input v-model="ticket.passanger.last_name"></el-input>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12 md6>
                        <span class="body-1 gris--text">Tipo identificación</span><br />
                        <el-form-item label-width="0" prop="passanger.identity_type">
                          <el-select v-model="ticket.passanger.identity_type" style="width:100%;">
                            <el-option v-for="item in options" :label="item.label" :value="item.value">
                            </el-option>
                          </el-select>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12 md6>
                        <span class="body-1 gris--text">Número identificación</span><br />
                        <el-form-item label-width="0" prop="passanger.identity_number">
                          <el-input v-model="ticket.passanger.identity_number" clearable>
                          </el-input>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12 md6>
                        <span class="body-1 gris--text">Email</span><br />
                        <el-form-item label-width="0" prop="passanger.email">
                          <el-input v-model="ticket.passanger.email"></el-input>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12 md6>
                        <span class="body-1 gris--text">Tipo pasajero</span><br />
                        <el-form-item label-width="0" prop="passanger.type_passanger">
                          <el-select disabled v-model="ticket.passanger.type_passanger" placeholder="" style="width:100%; margin-top:2px">
                            <el-option v-for="item in types_passenger" :label="item.label" :value="item.value">
                            </el-option>
                          </el-select>
                        </el-form-item>
                      </v-flex>
                      <v-flex text-xs-right>
                        <!--  <v-btn class="button-completion">Actualizar datos pasajero</v-btn> -->
                      </v-flex>
                    </v-layout>
                  </el-form>
                </v-layout>
              </v-flex>
              <v-flex md6 px-5 v-if="isMove">
                <v-card>
                  <v-toolbar color="white">
                    <v-toolbar-title> <span class="negro--text title font-weight-bold">Mover a otro recorrido</span></v-toolbar-title>
                    <v-spacer></v-spacer>
                    <v-btn icon dark @click="close">
                      <v-icon color="negro">close</v-icon>
                    </v-btn>
                  </v-toolbar>
                  <v-card-text class="px-4 pt-2">
                    <v-layout row wrap>
                      <v-flex xs12 pt-4>
                        <span class="title font-weight-thin">{{converDate}}</span>
                        <el-button @click="handlerChangeDate" type="text">Cambiar fecha</el-button>
                      </v-flex>
                      <v-flex xs12 text-xs-center mt-2 v-if="!isSelectedDay">
                        <v-date-picker class="elevation-0" full-width v-model="dateToMove" :min="minDate" locale="es" @input="handlerDate" color="colorlogo" header-color="primary"></v-date-picker>
                      </v-flex>
                      <v-flex xs12 v-if="isSetDate">
                        <v-autocomplete  single-line outline :items="tours" @change="handlerTour(tourSelected)" return-object v-model="tourSelected" item-text="departure" item-value="idTour" label="Horario ...">
                          <template slot="no-data">
                            <v-list-tile>
                              <v-list-tile-title>
                                Sin resultados
                              </v-list-tile-title>
                            </v-list-tile>
                          </template>
                          <template slot="item" slot-scope="{ item, tile }">
                            <v-list-tile-avatar :color="item.unity.color" class="headline font-weight-light white--text">
                              {{ item.unity ? item.unity.number : "" }}
                            </v-list-tile-avatar>
                            <v-list-tile-content>
                              <v-list-tile-title v-text="item.departure"></v-list-tile-title>
                              <v-list-tile-title class="caption">Precio para 1 {{ticket.passanger.type_passanger}} : {{getPrice(item.prices.types[0].types)}}</v-list-tile-title>
                              <v-list-tile-sub-title class="caption" v-text="item.tramo"></v-list-tile-sub-title>
                            </v-list-tile-content>
                            <v-list-tile-action>
                              <v-icon>mdi-coin</v-icon>
                            </v-list-tile-action>
                          </template>
                        </v-autocomplete>
                      </v-flex>
                      <!-- {{tourSelected}} -->
                      <v-flex xs12 v-if="isTourSelected">
                        <v-slide-y-transition>
                          <ChangeBooking v-if="isTourSelected" :key="idChangeBooking" :idTour="tourSelected.idTour" :idTrack="tourSelected.id" :oldBkt="oldBkt"></ChangeBooking>
                        </v-slide-y-transition>
                      </v-flex>
                    </v-layout>
                  </v-card-text>
                </v-card>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 pa-2>
            <v-layout v-if="!isCompleted" my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs12 text-xs-center>
                <v-progress-circular indeterminate color="gris"></v-progress-circular>
                <v-flex xs12 text-xs-center mt-1>
                  <span class="gris--text">Cargando datos...</span>
                </v-flex>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import { VMoney } from 'v-money'
import print from 'print-js'
import moment from 'moment'
import Menu from '../Menu';
import TicketViewCard from './TicketViewCard';
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'


const ChangeBooking = () => import(
  /* webpackChunkName: "PassBoard" */
  '../booking/ChangeBooking'
);



require('../../../../static/css/style.css')
var _ = require('lodash')
moment.locale("es");
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    TicketViewCard,
    ChangeBooking
  },
  directives: { money: VMoney },
  data() {
    var valdateDevolution = (rule, value, callback) => {
      //console.log(value)
      value = value.split(' ')[1];
      if (value === '') {
        callback(new Error('Requerido'));
      } else {
        if (parseFloat(value) > (this.ticket.passanger.value) || parseFloat(value) < 0)
          callback(new Error('Monto mayor al permitido'))
        else
          callback();
      }
    };
    return {
      idChangeBooking: 0,
      money: {
        decimal: '.',
        thousands: '',
        prefix: '$ ',
        suffix: '',
        precision: 2,
        masked: false /* doesn't work with directive */
      },
      oldBkt: {},
      isMove: false,
      tourSelected: '',
      isSetDate: false,
      isTourSelected: false,
      dateToMove: '',
      isSelectedDay: false,
      minDate: '2018-02-20',
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      isCompleted: true,
      isCancelTicket: false,
      idTour: '',
      idTicket: '',
      tours: [],
      dataCancel: {
        valueForClient: '',
      },
      ticket: {
        ticket_code: '',
        passanger: {
          name: '',
          last_name: '',
          email: '',
          identity_type: '',
          identity_number: ''
        },
        track: '',
        unity: {
          number: '',
          owner: ''
        },
        departure: '',
        shortdate: '',
      },
      rulesCancel: {
        valueForClient: [
          // { required: true, message: 'Requerido' },
          { validator: valdateDevolution }
        ]
      },
      rules: {
        passanger: {
          name: [{ required: true, message: 'Requerido' }],
          last_name: [{ required: true, message: 'Requerido' }],
          email: [{ type: "email", message: 'Correo inválido' }],
        }
      },
      options: [{
        value: 'CI',
        label: 'CI'
      }, {
        value: 'Pasaporte',
        label: 'Pasaporte'
      }, {
        value: 'Otros',
        label: 'Otros'
      }],
      types_passenger: [{
        value: 'adult',
        label: 'Adulto'
      }, {
        value: 'child',
        label: 'Niño'
      }, {
        value: 'senior',
        label: 'Tercera edad'
      }, {
        value: 'special',
        label: 'Discapacitado'
      }, {
        value: 'student',
        label: 'Estudiante'
      }],



    }
  },
  filters: {

  },
  computed: {
    converDate: function(val) {
      return moment(this.dateToMove).format("ddd D MMM YYYY");
    }
  },
  watch: {

  },
  methods: {
    close() {
      this.isMove = !this.isMove;
      this.tourSelected = {};
      this.tours = [];
      this.isSelectedDay = false;
      this.isSetDate = false;
      this.isTourSelected = false;
    },
    handlerChangeDate() {
      this.isSelectedDay = false;
      this.isSetDate = false;
      this.isTourSelected = false;
      this.tourSelected = {};
      this.tours = [];
    },
    handlerTour(tour) {
      // console.log(tour)
      this.isTourSelected = true;
      this.idChangeBooking++;
    },
    getPrice(price) {
      console.log(price)
      return price[this.ticket.passanger.type_passanger]

    },
    getTours() {
      let companyId = localStorage.getItem('companyId')
      let dateToSend = moment(this.dateToMove, "YYYY-MM-DD").format("DD-MM-YYYY")

      let data = {
        salida: this.ticket.fulltrack.lugar_origen,
        destino: this.ticket.fulltrack.lugar_destino,
        companyId: companyId,
        date_salida: dateToSend
      }

      console.log(data);
      HTTP.post('schedule/find/', data)
        .then(response => {
          this.tours = response.data
          this.tours = _.filter(this.tours, tour => {
            return tour.idTour != this.ticket.idTour && tour.tramo_extendido == this.ticket.fulltrack.tramo_extendido;
          })
          console.log(this.tours)
          // this.isLoading = false;
        })
        .catch(e => {
          console.log(e)
          // this.isLoading = false;
        })
    },
    handlerDate() {
      this.isSelectedDay = true;
      this.getTours();
      this.isSetDate = true;
    },
    moveToOtherTour() {
      this.close();
      console.log(this.ticket)
      this.dateToMove = moment(this.ticket.shortdate, "YYYY-MM-DD").format('YYYY-MM-DD');
      this.minDate = moment().format('YYYY-MM-DD');
      this.isSelectedDay = false;
      this.isMove = true;

    },
    closeCancel() {
      this.$refs["cancelForm"].resetFields();
      this.isCancelTicket = !this.isCancelTicket;
    },
    showInfo() {
      this.$notify({
        title: "Exitoso",
        message: "Boleto cancelado",
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    cancelTicket() {

      this.$refs["cancelForm"].validate((valid) => {
        if (valid) {
          let moneyForClient = this.dataCancel.valueForClient.split(' ')[1];
          this.$Progress.start();
          let data = {
            idTour: this.idTour,
            idTicket: this.idTicket,
            number: this.ticket.passanger.number,
            value: parseFloat(this.ticket.passanger.value - moneyForClient)
          }
          HTTP.post('admin/tickets/cancel', data)
            .then(response => {
              let result = response.data;
              //console.log(result)
              this.showInfo();
              this.$Progress.finish();
              this.$router.go(-1);
              //console.log(response)

            })
            .catch(e => {
              console.log(e)
              this.$Progress.fail();
              this.showInfoDelete(tour);
            })
        } else {
          return false;
        }
      })
    },
    getData() {
      this.$Progress.start();
      this.isCompleted = false;
      let data = {
        idTour: this.idTour,
        idTicket: this.idTicket
      }
      HTTP.post('admin/tickets/getTicket', data)
        .then(response => {
          this.isCompleted = true;
          let result = response.data;
          this.ticket = result.data[0];
          this.oldBkt = {
            bkt: this.ticket.bkt,
            tourId: this.idTour
          }
          this.money.prefix = this.ticket.currency.symbol + ' ';
          //console.log(this.ticket)
          this.$Progress.finish();

          //console.log(response)

        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
          this.isCompleted = true;
        })

    }
  },
  created() {
    this.idTicket = this.$route.params.idTicket;
    this.idTour = this.$route.params.idTour;
    //console.log(this.idTour)
    this.getData();

  },
  mouted() {

  }
};

</script>
<style scoped>
</style>
