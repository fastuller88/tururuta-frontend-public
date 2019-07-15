<template>
  <v-card class="elevation-0 card-resumen-summary" v-if="horario.lugar_origen">
    <v-card-title primary-title>
      <div>
        <div class="subheading">Detalles del Viaje</div>
        <span class="headline">{{horario.lugar_origen ? horario.lugar_origen.county : ''}}</span>
        <v-icon color="grey">trending_flat</v-icon><span class="ml-2 headline">{{horario.lugar_destino ? horario.lugar_destino.county : ''}}</span><br />
        <small>{{horario.tramo_corto ? horario.tramo_corto : ''}}</small><br />
        <span class="title mt-1"> {{passangers.length}} </span>
        <v-icon color="secondary">person</v-icon>
      </div>
    </v-card-title>
    <div class="card-resumen-summary-inside">
      <v-layout row wrap>
        <v-flex d-felx xs6 text-xs-left>
          <img v-show="horario.company? horario.company.logo : ''" height="22px" :src="horario.company? horario.company.logo : ''"></img><br />
        </v-flex>
        <v-flex d-felx xs6 text-xs-right>
          <span class="subheading">{{horario.company? horario.company.name : ''}}</span>
        </v-flex>
        <v-flex d-felx xs12 text-xs-right>
          <span v-if="horario.unity ? horario.unity.number : false" class="headline">N° {{horario.unity ? horario.unity.number : ''}}</span>
          <el-alert :closable="false" v-else title="Transporte no asignado" type="error">
          </el-alert>
        </v-flex>
        <v-flex xs12 mt-2>
          <span class="subheading">{{fechaSalidaConvert}}</span>
        </v-flex>
        <v-flex xs12 mt-3>
          <span class="title">{{horario.departure ? horario.departure : ''}} - </span><span class="title">{{arrivalTime}}</span>
        </v-flex>
      </v-layout>
    </div>
    <div class="card-resumen-summary-inside" v-if="!isShipment">
      <v-layout row wrap>
        <!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Pasajes ({{passangers.length}})</span><br /><br />
        </v-flex> -->
        <!--         <v-flex xs3 class="text-xs-right caja-valores">
          <span class="caption">{{$n(valorTotal, 'currency') }}</span><br /><br />
        </v-flex> -->
        <!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Servicio</span><br /><br />
        </v-flex>
        <v-flex xs3 class="text-xs-right caja-valores">
          <span class="caption">{{$n(horario.valor_servicio, 'currency') }}</span><br /><br />
        </v-flex>
 -->
        <v-flex xs8>
          <span class="subheading negrita">Boletos: {{textTypesPassanger}}
            <!-- <span class="caption">(incluido impuestos)</span> -->
          </span>
        </v-flex>
        <v-flex xs4 class="text-xs-right caja-valores" >
          <span class="title negrita">{{currency}} {{valorTotal}}</span>
        </v-flex>
      </v-layout>
    </div>
  </v-card>
</template>
<script>
import moment from 'moment'
import { URLWEB } from '../../../app.config';
import { _ } from 'underscore';


export default {
  components: {

  },
  props: ['horario', 'passangers', 'currency', 'isShipment'],
  data() {
    return {
      lenguaje: 'es',
      url: URLWEB + 'upload/',
      valorTotal: 0,
      listPrices: [],
      textTypesPassanger: '',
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
    }
  },
  watch: {
    passangers: function() {
      this.reviewPrices();
    }
  },
  computed: {
    arrivalTime() {
      return this.horario.arrival_time.substring(0, 5);
    },
    valorPagar: function() {
      // `this` points to the vm instance
      let valor = this.valorTotal + this.horario.valor_servicio;
      return valor;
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
    reviewPrices() {
      this.textTypesPassanger = '',
        this.listPrices = [];
      //console.log("calculando")
      //console.log(this.passangers)
      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(i => typesPrices[i]);


      _.each(types, (type, index) => {
        let passangerType = _.filter(this.passangers, passanger => {
          return passanger.tipo_pasajero == types[index];
        });
        let numberPassangerType = passangerType.length
        let valuePrice = typesValuePrices[index].value;
        if (numberPassangerType > 0)
          this.listPrices.push({ "type": types[index], amount: numberPassangerType, price: valuePrice })
      })

      this.valorTotal = _.reduce(this.listPrices, (memo, item, idx) => {
        return memo + (item.price * item.amount)
      }, 0);

      this.$emit("updateTotalToPay", this.valorTotal);

      this.textTypesPassanger = _.reduce(this.listPrices, (memo, item, idx) => {

        let typo = _.find(this.typesPassenger, types => { return types.value == item.type });

        //console.log(typo)


        return memo + (item.amount + ' ' + (item.amount == 1 ? typo.label : typo.labelp) + (this.listPrices.length - 1 > idx ? ', ' : ''));
      }, '');

      //console.log(this.textTypesPassanger)

    },
  },
  created: function() {
    moment.locale(this.lenguaje);
  },
  mounted: function() {
    if(!this.isShipment){
      this.reviewPrices()
    }
    
  }
};

</script>
<style scoped>
.card-resumen-summary {
  background-color: #f2f2f2 ! important;
  border-radius: 6px ! important;
  padding-bottom: 10px ! important;
}

.card-resumen-summary-inside {
  background-color: #fff ! important;
  border-radius: 6px ! important;
  margin-left: 20px ! important;
  margin-right: 20px ! important;
  padding: 10px ! important;
  margin-bottom: 20px ! important;
}

.negrita {
  font-weight: bold ! important;
  ;
}

</style>
