<template>
  <div id="newPlace">
    <Menu class="mb-4"></Menu>
    <div class="container-xl">
      <v-container grid-list-md>
        <v-layout row wrap justify-left align-center>
          <v-flex xs12 v-if="isShop">
            <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
              Administración ·
            </router-link>
            <router-link :to="COMPANY_DOMAIN+'/admin/places?type=shops'" class="headline link">
              Oficinas ·
            </router-link>
            <span class="headline">Nueva Oficina</span><br />
          </v-flex>
          <v-flex xs12 v-else>
            <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
              Administración ·
            </router-link>
            <router-link :to="COMPANY_DOMAIN+'/admin/places'" class="headline link">
              Lugares ·
            </router-link>
            <span class="headline">Nuevo Lugar</span><br />
          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12>
            <v-card flat>
              <v-flex md12>
                <places ref="lugares" id="lugares" v-model="form.label" placeholder="¿Dónde está tu estación, terminal o parada?" @change="handleChangePlace" :options="optionsPlaces" @suggestions="handleSuggestionsPlaces">
                </places>
              </v-flex>
              <v-flex md12>
                <span class="caption gris--text">Precisa la ubicación haciendo click en el mapa y luego completa los
                  datos</span>
              </v-flex>
              <v-flex xs12>
                <div id="mapNewPlace"></div>
              </v-flex>
            </v-card>
          </v-flex>
          <v-flex xs12 md6 v-show="isVisible">
            <v-form ref="formPlaces" lazy-validation>
              <v-container grid-list-xs fluid>
                <v-layout wrap row>
                  <v-flex xs12>
                    <span class="title">Dirección</span><br />
                    <span class="title grey--text">{{ place.value }}</span><br />
                    <!--                  <v-text-field
                        readonly
                        height="10px"
                        outline
                        label="Dirección"
                        v-model="place.name"
                      ></v-text-field>   -->
                  </v-flex>
                  <v-flex xs12>
                    <v-text-field outline label="Ciudad o poblado" placeholder="Ej. Quito" v-model="place.county" :rules="[rules.required, rules.max40]"></v-text-field>
                  </v-flex>
                  <v-flex xs6 v-if="!isShop">
                    <v-select :items="itemsTipoParadas" item-value="value" item-text="name" v-model="place.type" label="Tipo" outline :rules="[rules.required]"></v-select>
                  </v-flex>
                  <v-flex xs6 v-if="!isShop">
                    <v-text-field outline label="Nombre del terminal u oficina de la parada" placeholder="Ej. Quitumbe" v-model="place.nameStation" :rules="[rules.required, rules.max40]"></v-text-field>
                  </v-flex>
                  <v-flex xs12 v-else>
                    <v-text-field outline label="Nombre de la oficina" placeholder="Ej. Principal cuenca" v-model="place.nameStation" :rules="[rules.required, rules.max40]"></v-text-field>
                  </v-flex>
                  <v-flex xs12>
                    <!-- <small class="gris--text">Dirección de la oficina </small> -->
                    <v-text-field outline label="Dirección" placeholder="Ej. Av. 12 de Abril" v-model="place.address" :rules="[rules.required, rules.max120]"></v-text-field>
                  </v-flex>
                  <v-flex xs12 v-if="!isShop">
                    <small class="gris--text">Describe extactamente de donde parten tus transportes. Se tan epecífico como puedas, sin olvidar andenes o referencias que puedan facilitar la ubicación, así tus clientes sabrán en donde tienen que econtrar los transportes de tu empresa.</small>
                    <v-text-field outline label="Detalles" placeholder="Ej. Directamente en el terminal, andenes del 10 al 15" v-model="place.description" :rules="[rules.required, rules.max120]"></v-text-field>
                  </v-flex>
                  <v-flex xs12 v-if="isShop && useAccounting">
                    <small class="gris--text">Asocia una oficina a un local de tu contabilidad.</small>
                    <v-autocomplete single-line outline :items="listShopAccounting" return-object v-model="place.accounting" item-text="description" item-value="id" label="Local contabilidad" :rules="[rules.listRequiredShops]">
                      <template slot="no-data">
                        <v-list-tile>
                          <v-list-tile-title>
                            Sin resultados
                          </v-list-tile-title>
                        </v-list-tile>
                      </template>
                      <template slot="item" slot-scope="{ item, tile }">
                        <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                          {{ item.description ? item.description.charAt(0) : "" }}
                        </v-list-tile-avatar>
                        <v-list-tile-content>
                          <v-list-tile-title v-text="item.description"></v-list-tile-title>
                          <v-list-tile-sub-title class="caption" v-text="item.address"></v-list-tile-sub-title>
                        </v-list-tile-content>
                      </template>
                    </v-autocomplete>
                  </v-flex>
                  <v-flex xs12 v-if="!isShop">
                    <el-alert title="Revisa que lo campos sean correctos" type="info" :closable="false">
                      <br />
                      <p>
                        <strong>Ciudad: </strong> {{place.county}}<br />
                        <strong>Dirección: </strong> {{place.address}}<br />
                        <strong>Parte de: </strong> {{place.type}} {{place.nameStation}}<br />
                        <strong>Detalles: </strong> {{place.description}}<br />
                      </p>
                    </el-alert>
                  </v-flex>
                </v-layout>
                <v-alert :value="alert" type="error" transition="scale-transition">
                  Complete todos los campos y seleccione un lugar en el mapa
                </v-alert>
                <el-alert v-if="isLoadigTimeZone == false && errorTimeZone" title="No se pudo obtener la zona horaria. Inténtalo de nuevo" type="error">
                </el-alert>
                <v-card-actions>
                  <v-btn v-if="!isEdit" large class="button-completion" @click="submit(true)" :loading="isLoadigTimeZone">Crear Lugar</v-btn>
                  <v-btn v-if="isEdit" large class="button-completion" :loading="isLoadigTimeZone" @click="beforeUpdate">Actualizar Lugar</v-btn>
                </v-card-actions>
              </v-container>
            </v-form>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="320" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="verde" class="mr-2">info</v-icon>Aviso
        </v-card-title>
        <v-card-text>Registrado correctamente</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="$router.push(COMPANY_DOMAIN+'/admin/places')">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import axios from 'axios';
var unirest = require('unirest');
require("../../../../static/css/style.css");
import Menu from '../Menu'
import {
  HTTP,
  MBOX_ACC_TOKEN,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  KEY_TIMEZONEDB,
  URL_TIMEZINEDB
} from "../../../app.config";
import store from "../../../store";
import { _ } from "underscore";
import Places from "vue-places";
import LeafletGeocoder from "leaflet-control-geocoder";

export default {
  components: {
    Places,
    Menu
  },
  data() {
    return {
      isTour: false,
      useAccounting: false,
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      placesList: [],
      alert: false,
      data: null,
      dialog: false,
      timeZone: {
        zoneName: '',
      },
      isEdit: false,
      errorTimeZone: false,
      listShopAccounting: [
        { id: "01", code: "010101001", description: "Sin contabilidad", type: "" }
      ],
      isShop: false,
      place: {
        city: '',
        nameStation: '',
        address: '',
        administrative: '',
        country: '',
        county: '',
        postcode: '',
        street: '',
        name: '',
        latlng: '',
        description: '',
        value: '',
        accounting: {code: "", description: "", address: "" }
      },
      form: {
        label: null,
        data: {}
      },
      optionsPlaces: {
        apiKey: PLACES_ALGOLIA_TOKEN,
        aroundLatLngViaIP: true,
        language: "es",
        appId: PLACES_ALGOLIA_API_ID
      },
      mboxMapNewPlace: null,
      descripcion: null,
      estacion: null,
      itemsTipoParadas: [{ name: "Terminal Terrestre", value: "Terminal Terrestre" },
        { name: "Oficina", value: "Oficina" },
        { name: "Aeropuerto", value: "Aeropuerto" },
        { name: 'Parada', value: "Parada" },
        { name: 'Estación', value: "Estacion" }
      ],
      isVisible: false,
      isValid: false,
      totalName: "",
      isLoadigTimeZone: false,
      rules: {
        required: value => !!value || "Requerido",
        max40: v => (v ? v.length <= 40 || "Máximo 40 caracteres" : true),
        max120: v => (v ? v.length <= 120 || "Máximo 120 caracteres" : true),
        listRequired: value => {
          value ? value.id || "Requerido" : true;
        },
        listRequiredShops: value => !!value || "Requerido"
                
      }
    };
  },
  computed: {
    formIsValid() {
      return (
        this.place.type && this.place.nameStation && this.place.description && this.place.county
      );
    },
  },
  mounted() {
    this.mboxMapNewPlace = L.mapbox
      .map("mapNewPlace", "mapbox.streets")
      .setView([0, 0], 1);
    this.mboxMapNewPlace.on("click", e => this.changeMarker(e));

    this.configPlacesFromAccounting();
  },
  created() {
    this.isTour = this.$route.query.tour == 'true';
    this.isShop = this.$route.query.type == 'shops' || false;
    this.useAccounting = localStorage.getItem('accounting') == 'true' ? true : false;
    //console.log(this.isTour)
    L.mapbox.accessToken = MBOX_ACC_TOKEN;
    if (this.$route.query.place) {
      HTTP.get('company/places/' + localStorage.getItem('companyId'))
        .then(response => {
          //console.log(response)
          this.placesList = response.data;
          let idPlace = this.$route.query.place
          let filterPlace = _.filter(this.placesList, place => {
            return place._id == idPlace;
          });
          this.data = filterPlace[0];
          this.place.type = this.data.type;
          this.isVisible = true;
          this.updateLocationToMap(true, this.data, true);
          let place = this.data;
          this.place = place;
          this.isEdit = true;

        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
        })
    }
  },
  methods: {

    getTimeZone(coords) {
      return new Promise(function(resolve, reject) {
        let query = `${URL_TIMEZINEDB}/v2.1/get-time-zone?key=${KEY_TIMEZONEDB}&format=json&by=position&lat=${coords.lat}&lng=${coords.lng}`
        let request = unirest.get(query)
          .end(function(res) {
            if (res.status == 200) {
              resolve(res.body)
            } else {
              reject("No se ha podido obtener timezone")
            }

          });
      });


    },

    showInfo() {
      this.$notify({
        title: "Exitoso",
        message: "Lugar guardado",
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    beforeUpdate() {
      if (this.$refs.formPlaces.validate()) {
        this.submit(false);
      }
    },
    changeMarker(e) {
      //console.log(e);
      this.updateLocationToMap(true, e, false);
      this.obtenerDireccion(e.latlng);
      this.isVisible = true;
    },
    handleSuggestionsPlaces(e) {
      if (e.suggestions.length === 0) {
        return;
      }
    },
    updatePlace() {
      //console.log("update place")
      this.place._id = this.data._id;
      HTTP.post("places/edit", {
          companyId: store.state.companyId,
          place: this.place
        })
        .then(res => {
          this.showInfo();
          this.isLoadigTimeZone = false;
          if (this.isShop)
            this.$router.push(this.COMPANY_DOMAIN + '/admin/places?type=shops');
          else
            this.$router.push(this.COMPANY_DOMAIN + '/admin/places');



          //console.log(res.data.data);

        })
        .catch(err => {
          console.log(err);
          this.$store.dispatch('emitError', err);
        });
    },
    savePlace() {
      HTTP.post("places/new", {
          companyId: store.state.companyId,
          place: this.place
        })
        .then(res => {
          //console.log(res);
          //this.dialog = true;
          this.isLoadigTimeZone = false;
          this.showInfo();
          if (!this.isTour)
            if (this.isShop)
              this.$router.push(this.COMPANY_DOMAIN + '/admin/places?type=shops');
            else
              this.$router.push(this.COMPANY_DOMAIN + '/admin/places');
          else
            this.$router.push(this.COMPANY_DOMAIN + '/dashboard');
        })
        .catch(err => {
          console.log(err);
          this.$store.dispatch('emitError', err);
        });
    },
    submit(isNew) {
      //console.log(this.place)
      //let prefix = this.place.street == '' :
      //console.log(this.place)
      this.place.type = this.isShop ? 'shop' : this.place.type;
      if (this.$refs.formPlaces.validate() && this.place.latlng) {
        this.isLoadigTimeZone = true;
        let name = this.place.nameStation;
        // name = name
        //   .replace("Terminal", "")
        //   .replace("Terrestre", "")
        //   .replace("Aeropuerto", "")
        //   .replace("Oficina", "")
        //   .replace("Estacion", "")
        //   .replace("terminal", "")
        //   .replace("terrestre", "")
        //   .replace("parada", "")
        //   .replace("Parada", "")
        //   .replace("aeropuerto", "")
        //   .replace("oficina", "")
        //   .replace("estacion", "")
        //   .replace("estación", "")
        //   .replace("Estación", "");
        let typeRename = this.place.type == 'Estacion' ? 'Estación' : this.place.type == 'shop' ? '' : this.place.type;
        this.place.nameStation = name.trim();
        this.place.name = typeRename + " " + name.trim();
        this.place.city = this.place.county; 
        //console.log(this.place.name)
        this.place.label =
          this.place.name +
          ", " +
          this.place.county +
          ", " +
          this.place.country;
        //const valPlacae =  this.place.value;
        //this.place.value = this.place.city;
        this.place.value = this.place.label;
        this.getTimeZone(this.place.latlng).then(result => {
          let tz = {
            abbreviation: result.abbreviation,
            zoneName: result.zoneName
          }
          this.place.timezone = tz;
          if (isNew) {
            this.savePlace()
          } else {
            this.updatePlace();
          }
          //console.log(result)
        }).catch(err => {
          console.log(err)
          this.errorTimeZone = true;
          this.isLoadigTimeZone = false;
        });

      } else {
        if (!this.place.latlng) {
          this.isLoadigTimeZone = false;
          this.alert = true;
        }
      }
    },
    async configPlacesFromAccounting() {
      let conf = await this.getConfiguration(localStorage.getItem('companyId'));
      this.listShopAccounting = await this.loadPlacesFromAccountig(conf, "shops");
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
    loadPlacesFromAccountig(data, type) {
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
                let dataResult = _.map(data, d => {
                  console.log(d)
                  let parse = {
                    code: d.idlocal,
                    description: d.nombre,
                    address: d.direccion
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
    handleChangePlace(val) {
      //console.log(val)
      if (val.latlng) {
        this.form.data = val;
        //this.place = {};
        this.updateLocationToMap(true, val);
        this.obtenerDireccion(val.latlng);
        this.isVisible = true;
      }
    },
    updateLocationToMap(addPoint = true, stop, zoom = true) {
      let type = stop.type;
      //console.log(type)
      let icon = type == "Aeropuerto" ? 'airport' : type == 'Terminal Terrestre' ? 'bus' : type == 'Oficina' ? 'place-of-worship' : type == 'Estación' ? 'rail' : 'marker'
      if (this.estacion) this.estacion.clearLayers();
      let geojson = [];
      let point = {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [stop.latlng.lng, stop.latlng.lat]
        },
        properties: {
          "marker-color": "#5151c9",
          // "marker-size": "large",
          "marker-symbol": icon,
          // "description": stop.name,
        }
      };
      geojson.push(point);

      if (addPoint)
        this.estacion = L.mapbox
        .featureLayer()
        .setGeoJSON(geojson)
        .addTo(this.mboxMapNewPlace);

      let coords = [
        [stop.latlng.lng, stop.latlng.lat],
        [stop.latlng.lng, stop.latlng.lat]
      ];
      let bounds = coords.reduce(function(bounds, coord) {
        return bounds.extend(coord);
      }, new mapboxgl.LngLatBounds(coords[0], coords[1]));
      //console.log(zoom)
      if (zoom) {
        this.mboxMapNewPlace.fitBounds([
          [bounds._ne],
          [bounds._sw]
        ]);
        this.mboxMapNewPlace.setZoom(this.mboxMapNewPlace.getZoom() - 2);
      }
    },
    obtenerDireccion(latlng) {
      L.Control.Geocoder.nominatim().reverse(
        L.latLng(latlng.lat, latlng.lng),
        18,
        street => {
          var direccion = street[0].properties;
          //console.log(street);
          //var calle = direccion.road;

          let name =
            direccion.address.county +
            ", " +
            direccion.address.state +
            ", " +
            direccion.address.country;

          this.totalName = direccion.address.road ?
            direccion.address.road + ", " + name :
            name;

          //console.log(this.isEdit);

          // let datos = {
          //  city: direccion.address.city,
          //  administrative: direccion.address.state,
          //  country: direccion.address.country,
          //  county: direccion.address.county,
          //  postcode: direccion.address.postcode,
          //  street: direccion.address.road,
          //  name: this.totalName,
          //  value: "",
          //  label: "",
          //  type: "",
          //  nameStation: "",
          //  latlng: latlng,
          //  description: ""
          // };

          let oriPlace = this.place;

          let address = direccion.address;
          let nom = '';
          if (_.has(address, "city")) nom = address.city
          else if (_.has(address, "town")) nom = address.town
          else if (_.has(address, "village")) nom = address.village
          else if (_.has(address, "county")) nom = address.county


          console.log(direccion)

          this.place.city = nom;
          this.place.address = "";
          this.place.administrative = direccion.address.state;
          this.place.country = direccion.address.country;
          this.place.county = _.has(address, "county") ? direccion.address.county : direccion.address.city;
          this.place.postcode = direccion.address.postcode;
          this.place.street = direccion.address.road;
          this.place.name = this.totalName;
          this.place.latlng = latlng;
          this.place.description = oriPlace.description;
          this.place.value = "";
          this.place.accounting = oriPlace.accounting | { id: "", code: "", description: "", type: "" };
          //this.place.type = "";
          //this.place = datos;

          console.log(this.place)
          //this.form.label = datos.value;
        }
      );
    }
  }
};

</script>
<style scoped>
#mapNewPlace {
  width: 100% !important;
  /*height: 100vh;*/
  height: 350px !important;
}

.ap-dropdown-menu ap-with-places {
  z-index: 10000 !important;
}

.leaflet-bottom,
.leaflet-top {
  z-index: 20 !important;
}

</style>
