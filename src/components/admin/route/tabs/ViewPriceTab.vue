<template>
  <div id="ViewPriceTab">
    <Menu></Menu>
    <MenuTabs class="mb-0" :data="data" :active="1"></MenuTabs>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-flex v-if="data.tracks">
            <h1>{{data.tracks[0].prices[idPrice].name}}</h1>
          </v-flex>
          <v-spacer></v-spacer>
          <v-btn v-if="$can('update', 'prices')" :to="COMPANY_DOMAIN+'/admin/route/'+route+'/prices/new?price='+idPriceRecivided" class="justify-end" color="primaryold white--text" small>Editar</v-btn>
          <v-flex xs12 mt-0 v-if="data.tracks">
            <span v-if="data.tracks[0].prices" class="counter-horarios">{{cantidadTrayectos}}</span>
            <span v-if="data.tracks[0].prices" class="mr-3 highlighted gris--text">{{cantidadTrayectos === 1 ? 'Trayecto reservable' : 'Trayectos reservables'}}</span>
          </v-flex>
        </v-layout>
        <v-flex xs12 mt-3>
          <v-card flat class="card-resultado px-5 py-5">
            <v-layout row wrap align-center justify-center>
              <v-layout row wrap v-for="(track, index) in data.tracks" :key="track._id" align-center justify-center>
                <v-flex xs12 mb-4>
                  <v-layout row align-center justify-center wrap>
                    <v-flex xs3>
                      <span class="title">{{track.lugar_origen.city}}</span><br />
                      <span class="caption">{{track.lugar_origen.name}}</span>
                    </v-flex>
                    <v-flex xs1>
                      <v-icon color="primary">keyboard_arrow_right</v-icon>
                    </v-flex>
                    <v-flex xs3 ml-4>
                      <span class="title">{{track.lugar_destino.city}}</span><br />
                      <span class="caption">{{track.lugar_destino.name}}</span>
                    </v-flex>
                    <v-flex text-xs-center xs4 pl-3>
                      <v-switch readonly solo v-model="track.prices[idPrice].isbooking" color="greengit" label="Vendes boleto en este tramo"></v-switch>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12>
                  <v-layout row wrap align-center justify-center v-if="track.prices[idPrice].isbooking">
                    <v-flex md2></v-flex>
                    <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                      <span class="highlighted">
                        <v-icon small color="primary">accessibility</v-icon> Adulto
                      </span>
                    </v-flex>
                    <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center"><span class="highlighted">
                        <v-icon small color="primary">child_care</v-icon> Niño
                      </span>
                    </v-flex>
                    <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                      <span class="highlighted">
                        <v-icon small color="primary">person</v-icon> Tercera edad
                      </span>
                    </v-flex>
                    <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                      <span class="highlighted">
                        <v-icon small color="primary">accessible</v-icon> Discapacitado
                      </span>
                    </v-flex>
                    <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                      <span class="highlighted">
                        <v-icon small color="primary">fas fa-user-graduate</v-icon>
                        Estudiante
                      </span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <v-layout align-center v-for="(type, indexm) in track.prices[idPrice].types">
                        <v-flex md1 d-inline-flex my-auto class="align-center justify-center">
                          <span class="highlighted">{{type.description}}</span>
                        </v-flex>
                        <v-flex md1 text-xs-rigth d-inline-flex my-auto class="align-center justify-center">
                          <v-checkbox disabled @change="handleActiveChanel(type)" :readonly="type.name == 'default'" v-model="type.active"></v-checkbox>
                        </v-flex>
                        <v-flex md2>
                          <v-text-field v-if="type.active" readonly single-line label="Precio" v-model="type.types.adult.value" disabled outline></v-text-field>
                        </v-flex>
                        <v-flex md2>
                          <v-text-field single-line v-if="type.active" disabled label="Precio" v-model="type.types.child.value" outline></v-text-field>
                        </v-flex>
                        <v-flex md2>
                          <v-text-field single-line v-if="type.active" disabled label="Precio" v-model="type.types.senior.value" outline></v-text-field>
                        </v-flex>
                        <v-flex md2>
                          <v-text-field v-if="type.active" single-line disabled label="Precio" v-model="type.types.special.value" outline></v-text-field>
                        </v-flex>
                        <v-flex md2>
                          <v-text-field v-if="type.active" single-line disabled label="Precio" v-model="type.types.student.value" outline></v-text-field>
                        </v-flex>                        
                      </v-layout>
                    </v-flex>
                  </v-layout>
                  <v-flex xs12 mb-5 mt-4>
                    <v-divider></v-divider>
                  </v-flex>
                </v-flex>
              </v-layout>
            </v-layout>
          </v-card>
          </v-layout>
          </v-layout>
          </v-card>
        </v-flex>
      </v-container>
    </div>
  </div>
</template>
<script scoped>
require('../../../../../static/css/style.css')
import { _ } from 'underscore';
import Menu from '../../Menu'
import MenuTabs from './MenuTabs'
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config';
import store from '../../../../store'
export default {
  name: 'view-price-tab-company',
  components: {
    MenuTabs,
    Menu

  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      data: [],
      route: '',
      idPrice: '',
      idPriceRecivided: '',
      cantidadTrayectos: 0,
      rules: {
        required: (value) => !!value || 'Requerido',
        existe_codigo: (v) => this.existeCodigo(v) || 'Ya existe este código',
        cantidad: (v, active) => {
          if (active)
            if (v > 0) return true
          else return 'Valor cero'
          else return true
        }
      },
    }
  },
  filters: {

  },
  computed: {},
  watch: {},
  methods: {
    cargarCompany() {
      this.$Progress.start();
      HTTP.get(`admin/find/route/${this.companyId}/${this.route}`)
        .then(response => {

          console.log(response.data)
          let result = response.data
          this.data = result.data[0];

          _.each(this.data.tracks[0].prices, (price, index) => {
            if (price._id == this.idPriceRecivided) this.idPrice = index
          });

          //this.idPrice = priceIndex;

          let pricesBookeabled = _.filter(this.data.tracks, (track) => {
            if (track.prices[this.idPrice].isbooking) return track
          });
          this.cantidadTrayectos = pricesBookeabled.length
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
          this.$router.replace("/admin/route/prices/NotFound/404");
        })

    },
    formatDollars(price) {
      if (price) {
        var num = price;

        num = Number(num);

        var countDecimals = function(value) {
          if (Math.floor(value) === value) return 0;
          return value.toString().split(".")[1].length || 0;
        }

        var decimal = countDecimals(num);

        if (decimal < 2) {
          num = num.toFixed(2)
        }

        if (decimal > 2) {
          num = num.toFixed(decimal)
        }

        if (parseInt(num) < 1) {
          num = "." + String(num).split(".")[1];
        }
        if (num == ".00")
          num = "0.00";
        return num;
      }
    },
    stripTheGarbage(e) {
      if (e.keyCode < 48 && e.keyCode !== 46 || e.keyCode > 59) {
        e.preventDefault()
      }
    },
  },
  created() {
    this.route = this.$route.params.route;
    this.idPriceRecivided = this.$route.params.id
    this.companyId = localStorage.getItem('companyId')
    this.cargarCompany()
  },
  mouted() {}
};

</script>
