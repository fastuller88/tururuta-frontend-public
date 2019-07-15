<template>
  <div id="listUnityCompany" class="printing">
    <Menu class="mb-4"></Menu>
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-layout row wrap>
            <v-flex mb-1>
              <div>
                <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                  Administración ·
                </router-link>
                <span class="headline">Encomiendas</span><br />
                <span class="gris--text subheading">Listado de encomiendas</span><br />
                <span class="negro--text subheading highlighted">Encomiendas</span><span class="ml-1 counter">{{listShipments.length}}</span>
                <span class="ml-5 negro--text subheading highlighted">Monto total</span><span class="ml-2 subheading highlighted green--text">{{listShipments.length > 0 ? listShipments[0].currency.symbol : '' }} {{listShipments.length > 0 ? getTotal() : '0.00'}}</span>
              </div>
            </v-flex>
            <v-spacer></v-spacer>
            <v-flex text-xs-right>
              <v-layout class="justify-end align-end fill-height">
                <!-- <v-btn   class="button-primary" color="white--text"small @click="linkShipment">NUEVA ENCOMIENDA</v-btn> -->
                <v-btn flat color="gris" small @click="print('liquitation')">Imprimir Liquidación</v-btn>
                <v-btn flat color="gris" small @click="print">Imprimir Lista</v-btn>
                <!--                   <v-btn  small flat  color="gris">Exportar</v-btn> -->
              </v-layout>
            </v-flex>
          </v-layout>
          <v-flex xs12 mb-4>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 hidden-xs-only>
            <v-card flat>
              <v-layout row wrap px-2>
                <v-flex xs12 v-if="isQueryListaShipments" mb-5 text-xs-center>
                  <span class="title font-weight-black">LISTA DE ENCOMIENDAS</span> <br />
                  <span>FECHA: {{ infoTour ? getDepartureDate(infoTour.shortdate) : ''}}</span> <br />
                  <span> UNIDAD: {{infoTour.unity ? infoTour.unity.number : ''}}</span><br />
                  <span> Ruta: {{infoTour.route ? infoTour.route.name : ''}}</span>
                </v-flex>
                <v-flex xs12 v-else mb-5 text-xs-center>
                  <span class="title font-weight-black">LISTA GLOBAL DE ENCOMIENDAS</span>
                </v-flex>
                <v-flex xs1><span class="font-weight-medium">No. Guía</span></v-flex>
                <v-flex xs2 text-xs-left><span class="font-weight-medium">Fecha de Ingreso</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Desde - Hasta</span></v-flex>
                <v-flex xs1><span class="font-weight-medium">Estado</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Emisor</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Remitente</span></v-flex>
                <v-flex xs2><span class="font-weight-medium">Agente</span></v-flex>
                <!--                 <v-flex xs1><span class="font-weight-medium">Tipo</span></v-flex> -->
                <v-flex xs12>
                  <v-divider></v-divider>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12>
            <v-card flat color="gris3" class="card-resultado">
              <v-layout row wrap pa-2>
                <v-flex xs12 md1>
                  <el-input v-model="code" size='small' style="width:100%" clearable></el-input>
                </v-flex>
                <v-flex xs12 md2>
                  <v-layout row wrap v-if="!isQueryListaShipments">
                    <v-flex xs12>
                      <el-date-picker style="width:100%" size='small' v-model="desde" type="date" placeholder="Desde" format="dd-MM-yyyy" value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                    <v-flex xs12>
                      <el-date-picker style="width:100%" size='small' v-model="hasta" type="date" placeholder="Hasta" format="dd-MM-yyyy" value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 md2>
                  <v-layout row wrap>
                    <v-flex xs12>
                      <el-select clearable v-model="trackSeleted" filterable size='small' placeholder="Trayecto" style="width:100%">
                        <el-option v-for="item, index in listTracks" :key="index" :label="item" :value="item">
                        </el-option>
                      </el-select>
                    </v-flex>
                    <v-flex xs12 v-if="!isQueryListaShipments">
                      <el-date-picker style="width:100%" size='small' @change="handlerChangeDeparture" v-model="dateDeparture" type="date" placeholder="Inicio Rango Partida" format="dd-MM-yyyy" value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                    <v-flex xs12 v-if="!isQueryListaShipments">
                      <el-date-picker style="width:100%" size='small' @change="handlerChangeDeparture" v-model="dateDepartureF" type="date" placeholder="Fin Rango Partida" format="dd-MM-yyyy" value-format="dd-MM-yyyy">
                      </el-date-picker>
                    </v-flex>
                    <v-flex xs12 v-if="!isQueryListaShipments">
                      <el-input v-model="numTransport" placeholder="N° Transporte" size='small' clearable></el-input>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 md1>
                </v-flex>
                <v-flex xs12 md2>
                  <v-layout row wrap>
                    <v-flex xs12>
                      <el-input v-model="whoSendId" placeholder="Indentificación" size='small' style="width:100%" clearable></el-input>
                    </v-flex>
                    <v-flex xs12>
                      <el-input v-model="whoSend" placeholder="Nombre" size='small' style="width:100%" clearable></el-input>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 md2>
                  <v-layout row wrap>
                    <v-flex xs12>
                      <el-input v-model="whoReceiveId" placeholder="Indentificación" size='small' style="width:100%" clearable></el-input>
                    </v-flex>
                    <v-flex xs12>
                      <el-input v-model="whoReceive" size='small' placeholder="Nombre" style="width:100%" clearable></el-input>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 md1>
                  <!-- <el-input v-model="agent" size='small' style="width:100%" clearable></el-input> -->
                  <el-select v-model="agent" size="small" style="width:100%" filterable placeholder="Agente..." clearable>
                    <el-option v-for="item in listAgents" :key="item" :label="item" :value="item">
                    </el-option>
                  </el-select>
                </v-flex>
                <v-flex xs12 md1 text-xs-right ma-0>
                  <v-layout align-start justify-center row fill-height>
                    <v-btn small block @click="getData" class="button-primary" color="white--text">Buscar</v-btn>
                  </v-layout>
                  <!-- <el-button @click="getData()" style='height:38px, width:100%' class='button-primary body-2 pa-2 white--text'>Buscar</el-button> -->
                </v-flex>
                <!--                 <v-flex xs1></v-flex> -->
                <!--                 <v-flex xs1></v-flex> -->
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 v-for="ticket, index in listShipments">
            <!-- <small class="gris--text">{{index+1}}</small>  -->
            <ShipmentViewCard :data="ticket" @hanlderTicketSelected="hanlderTicketSelected($event)"></ShipmentViewCard>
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
          <v-flex xs12 pa-2>
            <v-layout v-if="listShipments.length == 0 && isCompleted" my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Ninguna encomienda encontrada para los filtros aplicados</span>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog full-width v-model="dialog" max-width="360" persistent @keydown.esc="dialog=!dialog" @keydown.enter="$refs.shipdoc.print()">
      <v-card class="pa-3">
        <ShipmentDocument v-if="dialog" ref="shipdoc" :horario="tour" :clients="clientShipDoc" @updateNumberShipDoc="updateNumberShipDoc($event)"></ShipmentDocument>
        <v-card-actions class="pt-3">
          <v-layout row wrap>
            <v-flex xs12 text-xs-center mt-3>
              <v-btn color="button-secondary" @click.native="dialog=!dialog">Cerrar</v-btn>
              <v-btn class="button-completion" @click.native="$refs.passboard.print()">
                <v-icon class="mr-1">print</v-icon>Reimprimir
              </v-btn>
            </v-flex>
          </v-layout>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import print from 'print-js'
import moment from 'moment'
import alasql from 'alasql'
import Menu from '../Menu';
import ShipmentDocument from "../shipment/ShipmentDocument";
import ShipmentViewCard from './ShipmentViewCard';
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
moment.locale("es");
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    ShipmentViewCard,
    ShipmentDocument
  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      isCompleted: false,
      numTransport: '',
      dateDeparture: null,
      dateDepartureF: null,
      whoSendId: '',
      whoSend: '',
      whoReceiveId: '',
      whoReceive: '',
      agent: '',
      trackSeleted: '',
      desde: null,
      hasta: null,
      dialog: false,
      searchInput: '',
      isCompleted: true,
      companyId: '',
      listShipments: '',
      listShipmentsOriginal: '',
      listTracks: [],
      code: '',
      isQueryListaShipments: false,
      tour: {},
      clientShipDoc: [],
      listAgents: null,
      infoTour: {}

    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
    searchInput(val) {
      let result = _.filter(this.listShipments,
        function(o) {
          return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1
        }
      )
      this.listShipments = result
    }
  },
  methods: {
    linkShipment(tour){
      console.log(tour)
      return 'admin/shipment/' + tour.idTour + '/' + tour.id;
    },    
    getDepartureDate(date) {
      return moment(date, "YYYY-MM-DD").format("dddd D MMM YYYY");
    },
    hanlderTicketSelected(val) {
      console.log(val);
      this.tour = {
        company: val.company,
        unity: val.unity,
        departure: val.departure,
        shortdate: val.shortdate,
        lugar_origen: val.route.tracks[0].lugar_origen,
        lugar_destino: val.route.tracks[0].lugar_destino,
        tramo_corto: val.route.trayecto_corto,
        route: val.route
      }
      val.passanger.ticket_code = val.ticket_code;
      val.passanger.date_sale = val.date_sale;
      val.passanger.agent = val.seller;
      this.clientShipDoc = [val.passanger];
      //console.log(val)
      this.dialog = true;
    },
    updateNumberShipDoc(val) {
      this.dialog = false;
    },
    handlerChangeDeparture() {
      this.desde = "";
      this.hasta = "";
    },
    getTotal() {
      return _.reduce(this.listShipments, function(memo, shipment) {
        return memo + parseFloat(shipment.payments && shipment.payments.length > 0 ? shipment.payments[0].total : 0.00);
      }, 0.00);
    },
    makeLiquidation() {
      let shipmentPaid = _.filter(this.listShipments, shipment => {
        return shipment.status != 'cancelled'
      });

      let shipmentsGForPrice = _.groupBy(shipmentPaid, 'seller.name');

      console.log(shipmentsGForPrice)      

      let r = _.map(shipmentsGForPrice, (t, index) => {
        return _.map(t, ti => {
          let parseT = {
            price: parseFloat(ti.payments[0] ? ti.payments[0].total : 0.00),
            seller: ti.seller ? ti.seller.name : '',
            currency: ti.currency.symbol,
          }
          return parseT;
        })
      });
      let flatTick = _.flatten(r);
      let res = alasql('SELECT seller, price, COUNT(*) as amount, SUM(price) as total, currency FROM ? GROUP BY seller, price, currency', [flatTick]);
      let totals = _.reduce(res, function(memo, s) {
        return memo + s.total;
      }, 0);
      let amounts = _.reduce(res, function(memo, s) {
        return memo + s.amount;
      }, 0);
      let summary = { seller: 'TOTALES', price: '', amount: amounts, total: totals, currency: res[0].currency };
      res.push(summary);

      res = _.map(res, r => {
        r.price = r.currency + r.price;
        r.total = r.currency + r.total;
        return r
      });

      return res;
      //console.log(res)
      //let result = _.groupBy(ticketsPaid, "");

    },
    makeListShipments() {
      let contador = 1;
      let result = _.map(this.listShipments, shipment => {
        if (shipment.status != 'cancelled') {
          return {
            tipo: "otro",
            emisor: shipment.whosend ? shipment.whosend.name + ' ' + shipment.whosend.last_name : '',            
            remitente: shipment.whoreceive ? shipment.whoreceive.name + ' ' + shipment.whoreceive.last_name : '',            
            tramo: shipment.track.cities,
            agente: shipment.seller ? shipment.seller.name : ''
          }
        }
      });
      result = _.filter(result, shipment => {
        return shipment ? true : false;
      })

      result = _.sortBy(result, 'asi');
      return _.map(result, shipment => {
        shipment.n = contador++;
        return shipment;
      })
    },
    makeListReport() {
      let contador = 1;
      return _.map(this.listShipments, shipment => {
        return {
          n: contador++,
          codigo: shipment.ticket_code,
          fecha_venta: moment(shipment.date_created).format("DD-MM-YYYY"),
          fecha_salida: moment(shipment.shortdate).format("DD-MM-YYYY"),
          emisor: shipment.whosend ? shipment.whosend.name + ' ' + shipment.whosend.last_name : '',
          remitente: shipment.whoreceive ? shipment.whoreceive.name + ' ' + shipment.whoreceive.last_name : '',
          tipo: 'otro',
          tramo: shipment.track.cities,
          agente: shipment.seller ? shipment.seller.name : '',
          estado: shipment.status == 'in' ? 'ingresado' : shipment.status == 'cancelled' ? 'cancelado' : shipment.status == 'out' ? 'entregado' : 'nosep',
          transporte: shipment.unity.number,
        }
      });
    },
    print(val = 'report') {
      if (this.listShipments.length >= 0) {
        let datePrint = moment().format("LLLL");
        let dataToPrint = "";
        let titleToPrint = "";
        let title = "";
        let propertiesToPrint = "";
        let styleToPrint = `
          font-family: 'VT323', monospace ! important;
          font-size: 16px;
          font-weight: 100 ! important;
          color: #000;  
          text-align: left;
          white-space: nowrap;
          width: 1px;
      `;
        // border: 0px solid #3971A5;
        let styleToPrinTitle = `
          font-family: 'VT323', monospace ! important;
          font-size: 17px;
          font-weight: 100 ! important;
          color: #000;  

          text-align: left;
      `;
        //co      
        //console.log(this.listShipments[0])
        if (val == 'liquitation') {
          console.log("imprimir Liquidación")
          dataToPrint = this.listShipments.length > 0 ? this.makeLiquidation() : [{ seller: 'TOTALES', price: 0, amount: 0, total: 0, currency: 0 }];
          title = "Liquidación de encomiendas " + this.infoTour.departure + " " + moment(this.infoTour.shortdate).format("DD-MM-YYYY") + " ** Transporte: [" + this.infoTour.unity.number + "] " + this.infoTour.unity.owner + " ** Ruta: " + this.infoTour.route.name + " ** Placa: " + (this.infoTour.unity.plate || '') + " ** Conductor: " + (this.infoTour.driver ? this.infoTour.driver.name : '') + ' **';
          titleToPrint = this.isQueryListaShipments ? title : 'Liquidación global desde: ' + this.dateDeparture + ' Hasta: ' + this.dateDepartureF;
          propertiesToPrint = ['seller', 'price', 'amount', 'total'];

        } else if (this.isQueryListaShipments) {
          dataToPrint = this.makeListShipments();
          //console.log(dataToPrint)
          // titleToPrint = "Lista de pasajeros " + this.infoTour.departure + " " + moment(this.infoTour.shortdate).format("DD-MM-YYYY");
          title = "Lista de encomiendas " + this.infoTour.departure + " " + moment(this.infoTour.shortdate).format("DD-MM-YYYY") + " ** Transporte: [" + this.infoTour.unity.number + "] " + this.infoTour.unity.owner + " ** Ruta: " + this.infoTour.route.name + " ** Placa: " + (this.infoTour.unity.plate || '') + " ** Conductor: " + (this.infoTour.driver ? this.infoTour.driver.name : '') + ' **';
          titleToPrint = title;
          // propertiesToPrint = ['asiento', 'pasajero', 'tramo', 'agente'];
          propertiesToPrint = ['tipo', 'emisor', 'remitente', 'tramo'];
        } else {
          dataToPrint = this.makeListReport();
          titleToPrint = "Reporte encomiendas";
          title = "Reporte encomiendas";
          propertiesToPrint = ['n', 'fecha_venta', 'fecha_salida', 'codigo', 'tramo', 'transporte', 'estado', 'agente', ];
        }

        printJS({
          printable: dataToPrint,
          properties: propertiesToPrint,
          type: 'json',
          maxWidth: 272,
          gridHeaderStyle: styleToPrint,
          gridStyle: styleToPrint,
          headerStyle: styleToPrinTitle,
          //documentTitle: datePrint,
          documentTitle: title,
          header: titleToPrint,
        })
      }
    },
    filtrarPassanger() {
      let result = _.filter(this.listShipments,
        function(o) {
          return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1
        }
      )
      this.listShipments = result
    },
    getData() {
      this.listShipments = [];
      this.isCompleted = false;
      //console.log(moment(this.dateDeparture).isValid())
      //console.log(moment());
      let shortdate = moment(this.dateDeparture, "DD-MM-YYYY").isValid() ? moment(this.dateDeparture, "DD-MM-YYYY").format("DD-MM-YYYY") : '';
      let shortdateF = this.dateDepartureF = moment(this.dateDepartureF, "DD-MM-YYYY").isValid() ? moment(this.dateDepartureF, "DD-MM-YYYY").format("DD-MM-YYYY") : shortdate;
      let tourId = this.$route.query.tour ? this.$route.query.tour : '';
      this.isQueryListaShipments = tourId != '';
      let traksNames = [];
      this.$Progress.start();
      this.companyId = localStorage.getItem('companyId')

      //console.log(shortdate);

      if (!shortdate || !shortdateF) {
        if (!this.desde) {
          this.desde = new Date();
        }
        if (!this.hasta) {
          this.hasta = new Date();
        }
      } else {
        this.desde = "";
        this.hasta = "";
      }

      //alert( moment(this.hasta, "DD-MM-YYYY").format("DD-MM-YYYY"));

      let filters = {
        companyId: this.companyId,
        since: moment(this.desde, "DD-MM-YYYY").isValid() ? moment(this.desde, "DD-MM-YYYY").format("DD-MM-YYYY") : '',
        until: moment(this.hasta, "DD-MM-YYYY").isValid() ? moment(this.hasta, "DD-MM-YYYY").format("DD-MM-YYYY") : '',
        track: this.trackSeleted,
        code: this.code,
        whoSendName: this.whoSend,
        whoSendId: this.whoSendId,
        whoReceiveName: this.whoReceive,
        whoReceiveId: this.whoReceiveId,
        agent: this.agent,
        shortdate: shortdate,
        shortdateF: shortdateF,
        unity: this.numTransport,
        tour: tourId,
      }

      console.log(filters)

      HTTP.post('admin/shipment/find', filters)
        .then(response => {

          this.isCompleted = true;
          let result = response.data.data;
          this.infoTour = response.data.tour;
          // console.log(this.infoTour)
          this.listShipments = result;
          //console.log(response);
          if (this.listTracks.length == 0) {
            _.each(this.listShipments.track, track => {
              traksNames.push(track.name)
            });
            this.listTracks = _.uniq(traksNames);
          }

          this.listAgents = _.map(this.listShipments, shipment => {
            return shipment.seller.name

          });


          // console.log(this.listAgents)

          this.listAgents = _.uniq(this.listAgents);

          // console.log("skere")
          // console.log(this.listAgents)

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
    this.desde = new Date();
    this.hasta = new Date();
    this.dateDeparture = null;
    this.getData()


  },
  mouted() {

  }
};

</script>
<style scoped>
.printing {}

</style>
