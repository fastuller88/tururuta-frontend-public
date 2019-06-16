<template>
  <v-card class="elevation-0 card-resumen text-xs-center mx-auto printing" v-if="horario">
    <v-layout row wrap justy-center align-center class="pa-3">
      <v-flex xs12>
        <div class="card-resumen-inside text-xs-center">
          <table>
            <thead>
              <tr v-if="getLogo()!='company_default.svg'">
                <!--               <th>
                <img width="100px" :src="horario.company ? getLogo() : ''"></img>
              </th> -->
                <th colspan="2">
                  <!-- <span class="subheading">{{horario.company.name}}</span> -->
                  <span class="title font-weight-thin">{{horario.company.name}}</span><br />
                  <span>RUC: {{horario.company.number_identification}}</span><br />
                  <span>Oficina: {{passanger.agent ? passanger.agent.place.nameStation : ''}}</span><br />
                  <span>Dir: {{passanger.agent ? passanger.agent.place.address : ''}}</span>
                </th>
              </tr>
              <tr v-else>
                <th colspan="2">
                  <!-- <span class="subheading">{{horario.company.name}}</span> -->
                  <span class="departure gris--text">{{horario.company.name}}</span>
                </th>
              </tr>
              <tr>
                <th colspan="2">
                  <br />
                  <span class="title font-weight-thin">Unidad N°{{horario.unity.number}}</span>
                </th>
              </tr>
              <tr>
                <th colspan="2" class="center">
                  <div class="box-important">
                    <span class="departure box-important">{{fechaSalidaConvert}} {{horario.departure}} hrs.</span>
                  </div>
                </th>
              </tr>
              <tr>
                <th colspan="2" class="center">
                  <span class="departure negrita">{{horario.lugar_origen.city}} -</span>
                  <span class="departure negrita">{{horario.lugar_destino.city}}</span>
                </th>
              </tr>
              <tr>
                <th colspan="2" class="center">
                  <!-- <span class="departure-track">{{horario.tramo_corto}}</span>   -->
                  <span>{{horario.route.name}}</span>
                </th>
              </tr>
              <tr>
                <th>
                  <span>Pasajero:</span>
                </th>
                <th>
                  <span>{{passanger.name}} {{passanger.last_name}}</span><br />
                </th>
              </tr>
              <tr>
                <th>
                  <span>Indentificación:</span>
                </th>
                <th>
                  <!-- <span>{{passanger.identity_type}} {{passanger.identity_number}}</span><br /> -->
                  <span>{{passanger.identity_number}}</span><br />
                </th>
              </tr>
              <tr>
                <th>
                  <span>Asiento N°:</span>
                </th>
                <th>
                  <span class="departure">{{passanger.number}}</span>
                </th>
              </tr>
              <tr>
                <th>
                  <span>Tipo:</span>
                </th>
                <th>
                  {{getTypePassanger(passanger.type_passanger)}}
                </th>
              </tr>
              <tr>
                <th>
                  <span>Valor:</span>
                </th>
                <th>
                  <span>{{currency}} {{passanger.value}}</span>
                </th>
              </tr>
              <tr>
                <th>
                  <span>Detalles:</span>
                </th>
                <th>
                  {{horario.lugar_origen.description}}
                </th>
              </tr>
              <tr>
                <th colspan="2">
                  <div class="center" v-html="createQrCode(passanger.ticket_code)"></div>
                </th>
              </tr>
              <tr>
                <th colspan="2">
                  <hr />
                </th>
              </tr>
              <tr>
                <th>
                  <span>F. Venta:</span>
                </th>
                <th>
                  {{convertDate(passanger.date_sale)}}
                </th>
              </tr>
              <tr>
                <th>
                  <span>Usuario:</span>
                </th>
                <th>
                  {{passanger.agent ? passanger.agent.name : ''}}
                </th>
              </tr>
              <tr>
                <th colspan="2">
                  <hr />
                </th>
              </tr>
              <tr>
                <th colspan="2">
                  <div class="left departure-track" v-html="horario.company.terms_service"></div>
                </th>
              </tr>
              <!--             <tr>
              <th colspan="2" class="center">
                <span class="gris--text app center">www.{{APP_NAME}}.com</span>
              </th>
            </tr> -->
            </thead>
          </table>
          <v-layout row wrap>
          </v-layout>
        </div>
      </v-flex>
    </v-layout>
  </v-card>
</template>
<script>
import moment from 'moment'
import { URLWEB, APP_NAME } from '../../../app.config';
import { Printd } from 'printd'
import { _ } from 'underscore';

export default {
  components: {

  },
  props: ['horario', 'passangers', 'currency'],
  data() {
    return {
      passanger: {},
      APP_NAME: APP_NAME,
      lenguaje: 'es',
      url: URLWEB + 'upload/',
      valorTotal: 0,
      listPrices: [],
      textTypesPassanger: '',
      position: 0,
      typesPassenger: [{
          value: 'adult',
          label: 'Adulto',
          labelp: 'Adultos'
        }, {
          value: 'child',
          label: 'Niño',
          labelp: 'Niños'
        }, {
          value: 'senior',
          label: 'Tercera edad',
          labelp: 'Tercera edad'
        }, {
          value: 'special',
          label: 'Discapacitado',
          labelp: 'Discapacitados'
        },
        {
          value: 'student',
          label: 'Estudiante',
          labelp: 'Estudiantes'
        }
      ],
      cssText: `

        @import url("https://fonts.googleapis.com/css?family=Roboto");
        .printing {
          font-family: 'Roboto' ! important;
          max-width: 280px ! important;
          text-align: center;
          padding: 0.1em;
          margin: 0.1em auto;
        }
        .negrita {
          font-weight: bold;
        }
        .title{
          font-size: 18px !important;
        }
        .subheading{
          font-size: 14px !important;
        }
        .text{
           font-size: 14px !important;
        }        
        th{
          text-align: left;
        }
        .center{
          text-align: center;
        }
        .departure{
          font-size: 1.4em;
        }
        .box-important{

        }
        .app{
          text-transform: lowercase;
          text-align: center;
        }
        .departure-track{
          font-size: 0.73em ! important;
          font-weight: 200;
        }
        @media print {
        body {-webkit-print-color-adjust: exact;}
        }
      `
    }
  },
  watch: {

  },
  computed: {
    arrivalTime() {
      return this.horario.arrival_time.substring(0, 5);
    },
    fechaSalidaConvert: function() {
      //console.log("fecha  "+this.horario.fecha_salida)
      // const fecha = moment(this.horario.fecha_salida).format('DD-MM-YYYY');
      //
      //console.log("fecha  "+this.horario.fecha_salida)
      return moment(this.horario.shortdate, 'YYYY-MM-DD').format('ddd D MMM');
    }
  },
  methods: {
    convertDate(date) {
      return moment(date).format("DD-MM-YYYY HH:mm")
    },
    getTypePassanger(type) {
      let t = _.filter(this.typesPassenger, types => {
        return types.value == type
      })
      return t && t.length > 0 ? t[0].label : '';
    },
    getLogo() {
      return this.horario.company.logo ? this.horario.company.logo : 'company_default.svg';
    },
    createQrCode(codigo) {
      //console.log("ticket_code" + codigo)
      codigo = codigo ? codigo : 'error'
      var qr = require('qr-image');
      var qr_svg = qr.image(codigo, { type: 'svg' });
      var svg_string = qr.imageSync(codigo, { type: 'svg', size: 3 });
      return svg_string;
    },
    print() {
      const printCallback = ({ launchPrint }) => {
        launchPrint()
        this.position++;
        this.$emit("updateNumberPassBoard", this.position);
        if (this.position < this.passangers.length)
          this.passanger = this.passangers[this.position]
      }
      // text or urls is supported
      const scripts = [`
        (() => console.log('Hello from IFrame!'))()
      `]

      this.d = new Printd()
      const { contentWindow } = this.d.getIFrame()
      this.d.print(this.$el, [this.cssText], scripts, printCallback)
    },

  },
  mounted: function() {
    moment.locale(this.lenguaje);
    //console.log("imrpirmir pasajeros")

    this.passanger = this.passangers[0];
    console.log(this.passanger)

  }
};

</script>
<style scoped>
/*@import url("https://fonts.googleapis.com/css?family=Questrial");*/
/*@import url("https://fonts.googleapis.com/css?family=Roboto");*/
/*@import url("https://fonts.googleapis.com/css?family=VT323");*/
/*@import url("https://fonts.googleapis.com/css?family=IBM+Plex+Mono");*/

/*font-family: "Questrial";*/
.card-resumen {
  background-color: #f2f2f2;
  border-radius: 6px;
  padding-bottom: 10px
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  padding: 10px;
}

.negrita {
  font-weight: bold;
}

.printing {
  /*  max-width: 600px;*/
  /*border: solid 1px #ccc;*/
  /*  text-align: center;*/
  /*  padding: 1em;
  margin: 2em auto;*/
}

.app {
  text-transform: lowercase;
  text-align: center;
}

.center {
  text-align: center;
}

th {
  text-align: left;
}

.departure {
  font-size: 1.8em;
}

.departure-track {
  font-size: 0.8em ! important;
}

.box-important {
  /*          color: #ffffff !important;
          background-color: #000000 !important;  */

}

@media print {
  body {
    -webkit-print-color-adjust: exact;
  }
}

</style>
