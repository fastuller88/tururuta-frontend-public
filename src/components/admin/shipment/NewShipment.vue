<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-top>
          <v-layout row wrap>
            <v-flex mb-1>
              <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <router-link :to="COMPANY_DOMAIN+'/admin/shipment'" class="headline link">
                Encomiendas ·
              </router-link>
              <span class="headline">Nueva Encomienda</span><br />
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
          <v-flex xs12 md6>
            <v-layout row wrap>
              <v-flex xs12>
                <span class="title">Envia</span>
              </v-flex>
              <v-flex xs12>
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12>
                <v-layout row wrap>
                  <v-flex xs12>
                    <Passang class="mt-2" ref="whoSend" :isPassanger="false" :isMain="true" :data="whoSend"></Passang>
                  </v-flex>
                  <v-flex xs12>
                    <v-card flat class="card-resumen-summary" :key="ruleForm">
                      <v-card-title primary-title>
                        <span class="font-weight-bold">Información del paquete</span>
                      </v-card-title>
                      <v-card-text>
                        <el-form :model="infoShipment" :rules="rules" ref="infoShipment">
                          <v-layout row wrap>
                            <v-flex xs6 v-if="useAccounting">
                              <span class="body-1">Producto</span>
                              <el-form-item prop="accounting">
                                <el-select @change="handlerChangeAccounting" v-model="infoShipment.accounting" filterable placeholder="Producto...">
                                  <el-option v-for="item in listArticles" :key="item.code" :label="item.description" :value="item">
                                  </el-option>
                                </el-select>
                              </el-form-item>
                            </v-flex>
                            <v-flex xs6>
                              <span class="body-1">Precio</span>
                              <el-form-item prop="value">
                                <el-input v-money="money" v-model="infoShipment.value" clearable>
                                </el-input>
                              </el-form-item>
                            </v-flex>
                            <v-flex xs12>
                              <span class="body-1">Detalles del envío</span>
                              <el-form-item prop="details">
                                <el-input type="textarea" v-model="infoShipment.details" clearable>
                                </el-input>
                              </el-form-item>
                            </v-flex>
                          </v-layout>
                        </el-form>
                      </v-card-text>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 mt-3>
                <span class="title">Recibe</span>
              </v-flex>
              <v-flex xs12>
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12>
                <Passang class="mt-2" :isPassanger="false" :isMain="true" :data="whoReceive" ref="whoReceive"></Passang>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 md2>
          </v-flex>
          <v-flex xs12 md4>
            <v-layout row wrap>
              <v-flex xs12>
                <SummaryTrip :currency="currency" :horario="track" :passangers="whoSend" :isShipment="true"></SummaryTrip>
              </v-flex>
              <v-flex xs12>
                <v-btn large block class="button-completion" color="white--text" @click.native="submit">Guardar</v-btn>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
        </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog full-width v-model="dialog" max-width="360" persistent @keydown.esc="afterPayment" @keydown.enter="print">
      <v-card class="pa-3">
        <ShipmentDocument v-if="dialog" :currency="currency" ref="shipDoc" :horario="track" :client="client" @updateNumberShipDoc="updateNumberShipDoc($event)"></ShipmentDocument>
        <v-card-actions class="pt-3">
          <v-layout row wrap>
            <v-flex xs12 mt-1>
              <v-icon color="greengit">fas fa-check-circle</v-icon>
              <span class="title">Venta realizada</span>
            </v-flex>
            <v-flex xs12 class="text-align-right" mt-3>
              <v-btn color="button-secondary" @click.native="afterPayment">Cerrar</v-btn>
              <v-btn class="button-completion" @click.native="print">
                <v-icon class="mr-1">print</v-icon>Imprimir {{numberShipDoc}}/{{client.length}}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-card-actions>
      </v-card>
    </v-dialog>    
  </div>
</template>
<script>
import { VMoney } from 'v-money'
import print from 'print-js'
import moment from 'moment'
import Menu from '../Menu';
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
var unirest = require('unirest');
moment.locale("es");
const ShipmentDocument = () => import(
  /* webpackChunkName: "PassBoard" */
  './ShipmentDocument'
);




import Passang from '../booking/Passang';
import SummaryTrip from '../booking/SummaryTrip';

export default {
  name: 'list-unity-company',
  components: {
    Menu,
    Passang,
    SummaryTrip,
    ShipmentDocument
  },
  directives: { money: VMoney },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      useAccounting: false,
      idTour: null,
      numberShipDoc: 1,
      idTrack: null,
      idUser: null,
      client: [],
      currency: {},
      ruleForm: 0,
      data: null,
      dialog: false,
      track: {},
      listArticles: [],
      money: {
        decimal: '.',
        thousands: '',
        prefix: '$ ',
        suffix: '',
        precision: 2,
        masked: false /* doesn't work with directive */
      },
      infoShipment: {
        value: '',
        accounting: null,
        details: "",
      },
      whoSend: {
        nombre: "",
        apellido: "",
        email: "",
        pais: "",
        phone: '',
        valid: false,
        tipo_identificacion: "CI",
        identifiacion: "",
        value: 0,
        isNew: true,
      },
      whoReceive: {
        nombre: "",
        apellido: "",
        email: "",
        pais: "",
        valid: false,
        phone: '',
        tipo_identificacion: "CI",
        identifiacion: "",
        value: 0,
        isNew: true,
      },
      rules: {
        accounting: [
          { required: true, message: 'Requerido', trigger: 'change' }
        ],
        value: [
          { required: true, message: 'Requerido', trigger: 'change' }
        ],
        details: [
          { required: true, message: 'Requerido', trigger: 'change' }
        ],
      },
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {

  },
  methods: {
    print() {
      this.$refs.shipDoc.print();
    },    
    afterPayment(isBack = true) {
      this.dialog = false;
      if (isBack)
        this.$router.go(-1)
    },    
    updateNumberShipDoc(val) {
      this.numberShipDoc++;
      if (this.numberShipDoc > this.client.length)
        this.afterPayment();
    },    
    handlerChangeAccounting(item) {
      this.infoShipment.value = item.value;
      this.ruleForm++;
    },
    async configArticlesFromAccounting() {
      let conf = await this.getConfiguration(localStorage.getItem('companyId'));
      this.listArticles = await this.loadAccountings(conf, "articles");
    },
    getConfiguration(companyId) {
      return new Promise(function(resolve, reject) {
        HTTP.get('admin/company/' + companyId)
          .then(response => {
            let company = response.data.company
            resolve(company);
          }).catch(e => {
            console.log(e)
            reject(e)
          });
      });
    },
    loadAccountings(data, type) {
      return new Promise(function(resolve, reject) {
        let direction = _.filter(data.accounting.method.backward, backward => {
          return backward.name == type
        })
        if (direction.length > 0) {
          direction = direction[0]
          let query = direction.url
          let request = unirest.get(query)
            .end(function(res) {
              if (res.status == 200) {
                let result = res.body;
                let data = result[direction.results.data];
                data = _.filter(data, art => {
                  return art.tipo == 'Encomienda'
                });
                let dataResult = _.map(data, acc => {
                  let parse = {
                    code: acc.idarticulo,
                    description: acc.nombre,
                    value: String(acc.precioVenta)
                  }
                  return parse;
                })
                resolve(dataResult)
              } else {
                resolve([])
              }

            });
        } else {
          resolve([]);
        }
      });
    },
    loadInfoTack() {
      this.$Progress.start();
      this.idTour = this.$route.params.idTour;
      this.idTrack = this.$route.params.idTrack;
      this.idUser = localStorage.getItem('userId');
      HTTP.get(`admin/tour/infotrack/${this.idTour}/${this.idTrack}/false`)
        .then(res => {
          console.log(res)
          this.data = {};
          this.track = res.data.track;
          let company = this.track.company;
          this.currency = res.data.track.prices.currency.symbol;
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e);
          this.$Progress.fail();
          this.$router.replace("/");
          // this.dialogTimeout = true;
        });
    },
    async submit() {
      try {
        let validWhoSend = await this.$refs.whoSend.validatePerson();
        let validInfoShipment = await this.$refs.infoShipment.validate();
        let validWhoReceive = await this.$refs.whoReceive.validatePerson();
        if (validInfoShipment && validWhoSend && validWhoReceive) {
          this.save();
        }
      } catch (e) {
        console.log(e)
      }
    },
    save() {
      this.$Progress.start();

      let whoSendParse = {
        name: this.whoSend.nombre,
        last_name: this.whoSend.apellido,
        email: this.whoSend.email,
        phone: this.whoSend.phone,
        identity_type: this.whoSend.tipo_identificacion,
        identity_number: this.whoSend.identifiacion,
        isNew: this.whoSend.isNew
      }

      let whoReceiveParse = {
        name: this.whoReceive.nombre,
        last_name: this.whoReceive.apellido,
        email: this.whoReceive.email,
        phone: this.whoReceive.phone,
        identity_type: this.whoReceive.tipo_identificacion,
        identity_number: this.whoReceive.identifiacion,
        isNew: this.whoReceive.isNew
      }




      let infoShipmentParse = _.clone(this.infoShipment)
      let val = infoShipmentParse.value
      infoShipmentParse.value = val.split(' ')[1];



      const payer = this.whoSendParse;
      const payment = {
        total: infoShipmentParse.value,
        payer: payer,
        agent: localStorage.getItem('userId'),
        channel: 'ventanilla'
      };

      console.log(this.track)

      const formData = {
        tourId: this.idTour,
        idTrack: this.idTrack,
        track: this.track,
        companyId: localStorage.getItem('companyId'),
        payment: payment,
        whoSend: whoSendParse,
        whoReceive: whoReceiveParse,
        infoShipment: infoShipmentParse
      };


      console.log(formData)


      HTTP.post('admin/shipment/add', formData)
        .then(response => {
          this.$Progress.finish();
          // this.isCompleted = false;
          this.client = response.data.data;
          this.dialog = true;
          console.log(this.client)

        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
          // this.isCompleted = false;
          // this.dialogError = true;
        })

    }
  },
  created() {
    this.useAccounting = localStorage.getItem('accounting') == 'true' ? true : false;
    this.loadInfoTack();
    if (this.useAccounting) {
      this.configArticlesFromAccounting();
    }

  },
  mouted() {


  }
};

</script>
<style scoped>
.card-resumen-summary {
  background-color: #f2f2f2 ! important;
  border-radius: 10px ! important;
  padding-bottom: 10px ! important;
}

</style>
