<template>
  <div id="serachSchedule">
    <Menu class="mb-3"></Menu>
    <!-- <v-container grid-list-md v-bind:style='[styleContainerSearch]'>    -->
    <div class="container-xl mx-auto">
      <v-container grid-list-md>
        <div class="subhead">
          <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
            Administración ·
          </router-link>
          <span class="headline">Boletería</span><br />
          <!-- <span class="gris--text subheading">Rellena los campos, busca, selecciona y vende fácilmente</span><br/> -->
        </div><br />
        <!--    <v-layout row wrap v-resize="onResize" class="card-busqueda mb-2">    -->
        <!--    <el-form :model="datosBusqueda" :rules="rules" ref="ruleForm"> -->
        <v-layout row wrap class="card-busqueda mb-2">
          <v-flex xs12>
            <v-card flat style='background-color:#fafbfc' class='pa-1 elevation-0'>
              <v-layout row wrap>
                <v-flex xs12 sm4 md4 lg4>
                  <!--                   <el-autocomplete clearable popper-class="my-autocomplete" placeholder="Desde: Ciudad O Lugar" v-model="seleccionado_lugar_desde" :fetch-suggestions="querySearch" :trigger-on-focus="false" @select="handleSelectOrigin" size='large' style="width:100%"></el-autocomplete> -->
                  <el-select size='large' filterable style="width:100%" @change="handleSelectOrigin" v-model="seleccionado_lugar_desde" placeholder="Desde: Ciudad O Lugar">
                    <el-option v-for="item in resultado_lugares" :key="item._id" :label="item.name" :value="item">
                      <span style="float: left">{{ item.name }}</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.country }}</span>
                    </el-option>
                  </el-select>
                </v-flex>
                <v-icon class="hidden-xs-only" @click="invertPlaces" color="primary">compare_arrows
                </v-icon>
                <v-flex xs12 sm4 md4 lg4>
                  <!--                   <el-autocomplete clearable v-model="seleccionado_lugar_hasta" placeholder="Hasta: Ciudad O Lugar" :fetch-suggestions="querySearch" :trigger-on-focus="false" @select="handleSelectFinish" style="width:100%"></el-autocomplete>
                 -->
                  <el-select size='large' filterable @change="handleSelectFinish" style="width:100%" v-model="seleccionado_lugar_hasta" placeholder="Hasta: Ciudad O Lugar">
                    <el-option v-for="item in resultado_lugares" :key="item._id" :label="item.name" :value="item">
                      <span style="float: left">{{ item.name }}</span>
                      <span style="float: right; color: #8492a6; font-size: 13px">{{ item.country }}</span>
                    </el-option>
                  </el-select>
                </v-flex>
                <v-flex xs12 sm2 md2 lg2>
                  <el-date-picker v-model="dateSalida" type="date" style='width:100%' placeholder="Ida" format="dddd dd MMM" value-format="dd-MM-yyyy" :picker-options="pickerOptionsSalida">
                  </el-date-picker>
                </v-flex>
                <!--                 <v-flex xs12 sm2 md2 lg2>
                  <el-date-picker v-model="dateVuelta" type="date" style='width:100%' placeholder="Vuelta" format="dddd dd MMM" value-format="dd-MM-yyyy" :picker-options="pickerOptionsVuelta" @focus="fechaSalidaFocus">
                  </el-date-picker>
                </v-flex> -->
                <!--                 <v-flex>
                  <v-menu offset-y :close-on-content-click="false" :nudge-width="200" style="width:100%">
                    <v-btn block slot="activator" dark class="mt-0 mb-0 elevation-0" style="height:40px; border:1px solid #dcdfe6; background-color:#fff">
                      <v-icon color='gris'>person</v-icon><span class='ml-2 gris--text body-2'>{{numeroPasajeros}}</span>
                    </v-btn>
                    <v-card>
                      <v-card-title primary-title class="subheading highlighted layout justify-center">
                        Pasajeros
                      </v-card-title>
                      <v-divider></v-divider>
                      <v-list>
                        <v-list-tile>
                          <v-list-tile-title>Adultos</v-list-tile-title>
                          <v-list-tile-action>
                            <el-input-number v-model="numeroPasajeros" controls-position="right" :min="1" :max="4"></el-input-number>
                          </v-list-tile-action>
                        </v-list-tile>
                      </v-list>
                    </v-card>
                  </v-menu>
                </v-flex> -->
                <v-flex>
                  <v-layout align-start justify-center row fill-height px-2>
                    <v-btn block @click="buscarToGo" class="button-primary" color="white--text">Buscar</v-btn>
                  </v-layout>
                  <!-- <el-button @click="buscarToGo" style='width:100%; height:38px' type="danger" class='body-2 pa-2'>Buscar</el-button> -->
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
        </v-layout>
        <!--         <v-flex my-4>
          <v-divider></v-divider>
        </v-flex> -->
        <!--    </el-form>   -->
        <v-layout row wrap>
          <v-flex xs4 hidden-sm-and-down>
            <v-card flat class='section-gray-dark '>
              <div id='map_search' class='map_search'> </div>
              <v-container>
                <v-layout row wrap>
                  <v-flex>
                    <v-divider class='mt-2 mb-2'></v-divider>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2">TERMINALES</span>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2 text-capitalize">{{placeOriginSelected !=null ? placeOriginSelected.county : ''}}</span>
                  </v-flex>
                  <v-flex xs12 mb-1 py-0>
                    <div v-for="item in salidas" style="max-width: 300px;" class="pr-2">
                      <el-checkbox v-model="salidas.length == 1 ? true: item.checked" @change="filtrarTodo" :disabled="salidas.length == 1 ? true : false"></el-checkbox><span class="caption gris--text text-capitalize"> {{item.lugar_origen.name}}</span>
                    </div>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2 text-capitalize">{{placeFinishSelected!=null ? placeFinishSelected.county : ''}}</span>
                  </v-flex>
                  <v-flex xs12 mb-1 py-0>
                    <div v-for="item in llegadas" style="max-width: 300px;" class="pr-2">
                      <el-checkbox v-model="llegadas.length == 1 ? true: item.checked" @change="filtrarTodo" :disabled="llegadas.length == 1 ? true : false"></el-checkbox><span class="caption gris--text text-capitalize"> {{item.lugar_destino.name}}</span>
                    </div>
                  </v-flex>
                  <v-flex>
                    <v-divider class='mt-2 mb-2'></v-divider>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2">TIEMPOS</span>
                  </v-flex>
                  <v-flex xs12>
                    <span class="texto-titulos-filtros body-2">Hora de Salida</span>
                  </v-flex>
                  <v-flex xs6 my-0 py-0>
                    <span class="caption">{{tiempoInicioSalida}}</span>
                  </v-flex>
                  <v-flex xs6 my-0 py-0 text-xs-right>
                    <span class="caption">{{tiempoFinSalida == "24:00" ? "23:59" : tiempoFinSalida}}</span>
                  </v-flex>
                  <v-flex xs12 my-0 py-0>
                    <el-slider v-model="timeDeparture" range @change="changeTimeDeparture" :show-tooltip="true" :max="24" :format-tooltip="formatTooltipTime">
                    </el-slider>
                  </v-flex>
                  <v-flex>
                    <v-divider class='mt-2 mb-2'></v-divider>
                  </v-flex>
                </v-layout>
              </v-container>
            </v-card>
          </v-flex>
          <v-flex xs12 sm12 md8>
            <ScheduleGroup :adultos="numeroPasajeros" :horarios="horarios" :fechaSalida="$route.params.fecha_salida">
            </ScheduleGroup>
            <v-layout v-if="horarios.length==0 && isBuscar && !isLoading" my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs12 text-xs-center>
                <!-- <img src="../../../../static/img/ilustraciones/undraw_outer_space_3v6n.svg" height="150px"></img> -->
                <v-icon size='40'> sentiment_very_dissatisfied</v-icon>
              </v-flex>
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Lo sentimos, no se han encontrado horarios para los datos ingresados</span>
              </v-flex>
            </v-layout>
            <v-layout v-if="isLoading" my-3 justify-center align-center row wrap class="box-no-result">
              <v-flex xs12 text-xs-center>
                <!-- <img src="../../../../static/img/ilustraciones/undraw_outer_space_3v6n.svg" height="150px"></img> -->
                <v-progress-circular indeterminate color="grey"></v-progress-circular>
              </v-flex>
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Cargando...</span>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
        <v-layout row justify-center>
          <v-dialog v-model="dialog" persistent max-width="600">
            <v-card flat class="pa-2">
              <v-layout row wrap align-center justify-center>
                <v-flex xs12 sm3 d-flex align-content-center>
                  <v-icon color="gray" size="140px">access_time</v-icon>
                </v-flex>
                <v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
                  <span class="title-dialog">Tiempo de espera agotado</span><br /><br />
                  <span class="subheading negrita grey--text">Lo sentimos, el tiempo de espera ha terminado. Es posible que algunos horarios de los resultados ya no estén disponibles.</span>
                </v-flex>
                <v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
                </v-flex>
                <v-flex xs12 sm4 text-xs-center mt-2>
                  <a href="/admin" class="body-2">Ir al inicio</a>
                </v-flex>
                <v-flex xs12 sm5 text-xs-center px-5>
                  <v-btn block @click="$router.go()" color="buscar white--text mt-3">Volver a buscar</v-btn>
                </v-flex>
              </v-layout>
            </v-card>
          </v-dialog>
        </v-layout>
        <v-layout row justify-center>
          <v-dialog v-model="dialogFechas" persistent max-width="600">
            <v-card flat class="pa-2">
              <v-layout row wrap align-center justify-center>
                <v-flex xs12 sm3 d-flex align-content-center>
                  <v-icon color="gray" size="140px">access_time</v-icon>
                </v-flex>
                <v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
                  <span class="title-dialog">Búsqueda caducada</span><br /><br />
                  <span class="subheading negrita grey--text">Lo sentimos, esta búsqueda ha caducado. A click en Volver al inicio y realice una nueva búsqueda.</span>
                </v-flex>
                <v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
                </v-flex>
                <v-flex xs12 sm5 text-xs-center px-5>
                  <v-btn block @click="$router.replace('/')" color="buscar white--text mt-3">Volver al inicio</v-btn>
                </v-flex>
              </v-layout>
            </v-card>
          </v-dialog>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
require('../../../../static/css/style.css')
import store from '../../../store'
import axios from 'axios';
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
import ScheduleGroup from './ScheduleGroup'
import ScheduleCard from './ScheduleCard'
import Menu from '../Menu'
import BusIcon from "vue-material-design-icons/bus-school.vue"
import AmanecerIcon from "../../../../static/img/icons/weather-sunset-up.vue"
import SunIcon from "../../../../static/img/icons/weather-sunny.vue"
import NocheIcon from "../../../../static/img/icons/weather-night.vue"
import moment from 'moment'
import Vue from 'vue'
import VueTimers from 'vue-timers/mixin'
var _ = require('lodash');
var mapSimple
var myLayer
export default {
  components: {
    // 'horarios': Horarios,
    ScheduleGroup,
    BusIcon,
    AmanecerIcon,
    SunIcon,
    NocheIcon,
    ScheduleCard,
    mixins: [VueTimers],
    Menu

  },
  props: ["lugar_salida", "lugar_llegada"],
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      copiaHoraiosFiltrados: null,
      salidas: [],
      llegadas: [],
      placesOriginForFilter: null,
      tiempoInicioSalida: "00:00",
      tiempoFinSalida: "23:59",
      placeOriginSelected: null,
      placeFinishSelected: null,
      horarioOriginal: [],
      timeDeparture: [0, 24],
      isBuscar: false,
      valorWidth: "80%",
      contadorMin: 0,
      dialog: false,
      dialogFechas: false,
      horarios: [],
      horariosMicroBus: [],
      horariosBus: [],
      resultado_lugares: [],
      latlon_lug_destino: null,
      latlon_lug_salida: null,
      tabPosition: 'hora',
      value8: null,
      origen: null,
      destino: null,
      dateSalida: null,
      dateVuelta: null,
      styleIcon: {
        "color": '#007D83',
        "height": '40px',
        "width": '40px'
      },
      styleSelectMomentoActivo: {
        "color": '#6666',
        "height": '24px',
        "width": '24px'
      },
      styleSelectMomentoInactivo: {
        "color": '#fff',
        "height": '24px',
        "width": '24px'
      },
      isManana: true,
      isTarde: true,
      isNoche: true,
      isLoading: false,
      seleccionado_lugar_desde: "",
      seleccionado_lugar_hasta: "",
      seleccionado_lugar_desde_enviar: null,
      seleccionado_pais_desde_enviar: null,
      seleccionado_lugar_hasta_enviar: null,
      seleccionado_pais_hasta_enviar: null,
      lugares_desde: [],
      lugares_hasta: [],
      search_desde: null,
      search_hasta: null,
      numeroPasajeros: 1,
      styleContainerSearch: { 'max-width': '1012px' },
      pickerOptionsSalida: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 3600 * 1000 * 24;
        }
      },
      pickerOptionsVuelta: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 3600 * 1000 * 24;
        }
      },
      rules: {
        salida: [
          { required: true, message: 'Requerido', trigger: 'blur' },
        ],
      },
    }
  },
  watch: {
    $route(to, from) {
      if (to.query.ocity)
        this.buscar();
      else
        this.clear();
    },
    search_desde(val) {
      val && this.querySelectionsDesde(val)
    },
    search_hasta(val) {
      val && this.querySelectionsHasta(val)
    },
    valorWidth(val) {
      //console.log("val")
      this.styleContainerSearch = { "max-width": val }
    }
  },
  methods: {
    invertPlaces() {
      let aux = this.placeOriginSelected;
      this.placeOriginSelected = this.placeFinishSelected;
      this.placeFinishSelected = aux;
      this.seleccionado_lugar_desde = this.placeOriginSelected.name;
      this.seleccionado_lugar_hasta = this.placeFinishSelected.name;

    },
    clear() {
      this.horarios = [];
      this.isBuscar = false;
    },
    filtrarTodo() {
      this.horarios = []
      //console.log(this.horarioOriginal)
      this.filtrarOrigen()
      //this.filtrarDestino()
      //console.log(this.horarios)
    },
    filtrarOrigen() {
      let filtroSalidas = _.filter(this.salidas, function(o) { return o.checked; });
      if (filtroSalidas.length == 0)
        filtroSalidas = _.filter(this.salidas, function(o) { return !o.checked; });

      let filtroLlegadas = _.filter(this.llegadas, function(o) { return o.checked; });
      if (filtroLlegadas.length == 0)
        filtroLlegadas = _.filter(this.llegadas, function(o) { return !o.checked; });

      let horario;
      let vm = this;
      _.each(filtroSalidas, function(s) {
        _.each(filtroLlegadas, function(l) {
          horario = _.filter(vm.horarioOriginal, function(h) {
            //console.log(s.lugar_origen)
            return (s.lugar_origen.name == h.lugar_origen.name) && (l.lugar_destino.name == h.lugar_destino.name);
          });
          _.each(horario, function(horario) {
            vm.horarios.push(horario)
          });
        });
      });
    },
    //   filtrarDestino() {
    //    let filtroLlegadas = _.filter(this.llegadas, function(o) { return o.checked; });
    //    if (filtroLlegadas.length == 0)
    //      filtroLlegadas = _.filter(this.llegadas, function(o) { return !o.checked; });

    // let horario;
    // let vm = this
    // _.each(filtroLlegadas, function(l){
    //  horario = _.filter(vm.copiaHoraiosFiltrados, function(h)
    //    {

    //      return l.lugar_destino == h.lugar_destino
    //    })
    //  vm.horarios.push(horario[0])

    // });
    //   },
    getPlacesForFilter() {
      //console.log(this.horarioOriginal)
      let placesOriginForFilter = _.uniqBy(this.horarioOriginal, function(h) {
        return h.lugar_origen.name
      });
      placesOriginForFilter = _.map(placesOriginForFilter, function(o) {
        return { lugar_origen: o.lugar_origen, checked: false };
      });

      this.salidas = placesOriginForFilter

      let placesFinishForFilter = _.uniqBy(this.horarioOriginal, function(h) {
        return h.lugar_destino.name
      });

      placesFinishForFilter = _.map(placesFinishForFilter, function(o) {
        return { lugar_destino: o.lugar_destino, checked: false };
      });

      this.llegadas = placesFinishForFilter

    },
    changeTimeDeparture(val) {

      //console.log(this.horariosBus)
      let format = "HH:mm"
      let inicio = this.tiempoInicioSalida = moment(val[0], "HH").format(format)
      let fin = this.tiempoFinSalida = val[1] == "24" ? moment("23:59", "HH:mm").format(format) : moment(val[1] + ":59", "HH:mm").format(format)
      this.horarios = _.filter(this.horarioOriginal, function(h) {
        return h.departure >= inicio && h.departure <= fin;
      })
    },
    formatTooltipTime(val) {
      return val == "24" ? "23:59" : (val + ":00")
    },
    onResize() {
      var widthWindows = window.innerWidth;
      if (widthWindows > 1196) this.valorWidth = "1012px"
      else if (widthWindows <= 1196 && widthWindows > 780) this.valorWidth = "95%"
      else if (widthWindows <= 780 && widthWindows > 400) this.valorWidth = "98%"
      else if (widthWindows <= 400) this.valorWidth = "100%"
    },
    buscarToGo() {
      //if(this.seleccionado_lugar_desde!= "" && this.seleccionado_lugar_hasta!="")
      this.isLoading = true;
      if (this.placeOriginSelected && this.placeFinishSelected) {
        this.$router.push(`?ocity=${this.placeOriginSelected.name}&ocountry=${this.placeOriginSelected.country}&dcity=${this.placeFinishSelected.name}&dcountry=${this.placeFinishSelected.country}&date=${moment(this.dateSalida, "DD-MM-YYYY").format("DD-MM-YYYY")}`)

        this.buscar();
      } else {
        this.isLoading = false;
        this.horarios = [];
      }
    },
    buscar() {


      clearInterval(this.$options.interval)

      this.$options.interval = setInterval(this.log, 60000)
      this.isLoading = true;
      this.timeDeparture = [0, 24]
      this.seleccionado_lugar_desde = _.filter(this.resultado_lugares, lugar => {
        return lugar.name == this.$route.query.ocity && lugar.country == this.$route.query.ocountry
      });





      this.placeOriginSelected = this.seleccionado_lugar_desde[0];
      this.seleccionado_lugar_desde = this.placeOriginSelected.name;

      this.seleccionado_lugar_hasta = _.filter(this.resultado_lugares, lugar => {
        return lugar.name == this.$route.query.dcity && lugar.country == this.$route.query.dcountry
      });
      this.placeFinishSelected = this.seleccionado_lugar_hasta[0];
      this.seleccionado_lugar_hasta = this.placeFinishSelected.name

      localStorage.setItem('seleccionado_lugar_desde', JSON.stringify(this.placeOriginSelected));
      localStorage.setItem('seleccionado_lugar_hasta', JSON.stringify(this.placeFinishSelected));

      try {
        this.dateSalida = this.$route.query.date
        let companyId = localStorage.getItem('companyId')

        let fechaEnviar = moment(this.$route.query.date, "DD-MM-YYYY").format("DD-MM-YYYY")


        let data = {
          salida: this.placeOriginSelected,
          destino: this.placeFinishSelected,
          companyId: companyId,
          date_salida: fechaEnviar
        }

        // console.log(data)

        HTTP.post('schedule/find/', data)
          .then(response => {
            this.horarios = response.data
            //console.log(this.horarios)
            this.horarioOriginal = this.horarios
            this.agregarGeoemtriasMapa()
            //this.getPlacesForFilter()
            this.isLoading = false;
          })
          .catch(e => {
            console.log(e)
            this.isLoading = false;
          })

      } catch (err) {
        this.horarios = []
      }

      this.isBuscar = true




    },
    mapInitialized(map) {

    },
    querySearch(queryString, cb) {
      var lugares = this.resultado_lugares;
      var results = queryString ? lugares.filter(this.createFilter(queryString)) : lugares;
      cb(results);
    },
    querySelectionsHasta(v) {
      this.lugares_hasta = this.resultado_lugares.filter(e => {
        return (e || '').toLowerCase().indexOf((v || '').toLowerCase()) > -1
      })

    },
    handleSelectOrigin(item) {
      //console.log(item)
      this.placeOriginSelected = item
    },
    handleSelectFinish(item) {
      this.placeFinishSelected = item
    },
    createFilter(queryString) {
      return (lugar) => {
        return (lugar.name.toLowerCase().indexOf(queryString.toLowerCase()) > -1);
      };
    },
    fechaSalidaFocus(date) {

    },
    agregarGeoemtriasMapa() {
      var geojson = [{
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [this.placeOriginSelected.latlng.lng, this.placeOriginSelected.latlng.lat],
              [this.placeFinishSelected.latlng.lng, this.placeFinishSelected.latlng.lat]
            ]
          },
          "properties": {
            "stroke": "#fd9426",
            "stroke-opacity": 0,
            "stroke-width": 3
          }


        },

        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [this.placeOriginSelected.latlng.lng, this.placeOriginSelected.latlng.lat]
          },
          properties: {
            'marker-color': '#5151c9',
            'marker-size': 'small',
            'marker-symbol': 'bus'
          }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [this.placeFinishSelected.latlng.lng, this.placeFinishSelected.latlng.lat]
          },
          properties: {
            'marker-color': '#5151c9',
            'marker-size': 'small',
            'marker-symbol': 'marker'
          }
        }
      ];


      if (myLayer)
        myLayer.clearLayers()
      myLayer = L.mapbox.featureLayer().setGeoJSON(geojson).addTo(mapSimple);
      var coordinates = geojson[0].geometry.coordinates;
      // Pass the first coordinates in the LineString to `lngLatBounds` &
      // wrap each coordinate pair in `extend` to include them in the bounds
      // result. A variation of this technique could be applied to zooming
      // to the bounds of multiple Points or Polygon geomteries - it just
      // requires wrapping all the coordinates with the extend method.
      var bounds = coordinates.reduce(function(bounds, coord) {
        return bounds.extend(coord);
      }, new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]));

      mapSimple.fitBounds([
        [bounds._ne],
        [bounds._sw]
      ]);

      mapSimple.setZoom(mapSimple.getZoom());


    },
    log() {

      this.contadorMin += 1
      let tiempoMinutos = 10;
      //console.log(this.contadorMin)
      if (this.contadorMin == tiempoMinutos) {
        this.dialog = true
      }
    },
    loadSearch() {
      if (localStorage.getItem('seleccionado_lugar_desde')) {
        let origenValue = this.placeOriginSelected = JSON.parse(localStorage.getItem('seleccionado_lugar_desde'));
        this.seleccionado_lugar_desde = origenValue.name || ''
      }
      if (localStorage.getItem('seleccionado_lugar_hasta')) {
        let destinoValue = this.placeFinishSelected = JSON.parse(localStorage.getItem('seleccionado_lugar_hasta'));
        this.seleccionado_lugar_hasta = destinoValue.name || ''
      }
      if (this.$route.query.ocity && this.$route.query.dcity) {
        this.buscar();
      }
    },
    loadData() {
      HTTP.get('company/places_add_city/' + localStorage.getItem('companyId'))
        .then(response => {
          this.resultado_lugares = response.data
          this.loadSearch();
        })
        .catch(e => {
          console.log(e)
        })

    }
  },
  mounted() {
    mapSimple = L.mapbox.map('map_search', 'mapbox.streets').setView([0, 0], 1);
    mapSimple.scrollWheelZoom.disable();
    this.loadData();



  },
  created() {
    this.$options.interval = setInterval(this.log, 60000)
    L.mapbox.accessToken = MBOX_ACC_TOKEN;
    //window.scrollTo(0, 0);

    const ahora = moment().format("YYYY-MM-DD")
    this.dateSalida = new Date()

    //console.log("cargar"+ localStorage.getItem('companyId'))




  },
  beforeDestroy() {
    clearInterval(this.$options.interval)
  }
};

</script>
<style scoped>
.section-gray-dark {
  background-color: #f8f8f8;
  background-image: linear-gradient(#fff, #f7f7f7);
  border: 1px solid #d3d3d3;
  box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.025);
}

.section-gray-dark-schedule {
  background-color: transparent;
  /*    background-image : linear-gradient(#fff, #f7f7f7);*/
}

.texto-subtitulos-filtros {
  display: block;
  color: #596981;
  line-height: 1.4;
  text-align: left;
  margin-top: 10px;
}

.texto-titulos-filtros {
  color: #333;
  margin-top: 10px;
}

.texto-opciones-filtros {
  color: #9B9FA2;
  margin-top: 10px;
}

#map_search {
  width: 100%;
  height: 260px;
}

.icono-transporte {
  height: 40px;
  width: 40px;
}

.mat-icon svg {
  height: 30px ! important;
  width: 30px;
}

.subhead {
  padding-bottom: 16px;
  border-bottom: 1px #e1e4e8 solid;
}

.texto-opaco {
  color: rgba(0, 0, 0, 0.6) ! important
}

.card-resultado {
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 5px;
}

.slider__thumb--label {}

</style>
