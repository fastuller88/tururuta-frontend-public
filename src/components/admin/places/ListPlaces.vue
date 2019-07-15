<template>
  <div id="newPlace">
    <Menu class="mb-4"></Menu>
    <div class="container-xl container-cero">
      <v-container grid-list-md>
        <v-layout row wrap justify-left>
          <v-flex xs12 mb-3 v-if="isShop">
            <div class="subhead">
              <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <span class="headline">Oficinas</span><br />
              <span class="gris--text subheading">Listado de oficinas de tu empresa</span><br />
            </div>
          </v-flex>
          <v-flex xs12 mb-3 v-else>
            <div class="subhead">
              <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <span class="headline">Lugares</span><br />
              <span class="gris--text subheading">Listado de lugares agregados</span><br />
            </div>
          </v-flex>
          <v-flex xs7>
            <el-input placeholder="Buscar lugar..." v-model="searchInput" size='medium' style="width:100%" clearable>ƒ</el-input>
          </v-flex>
          <v-flex xs2 text-xs-left pl-5 hidden-overflow>
            <span class="negro--text subheading highlighted">{{isShop ? 'Oficinas' : 'Lugares'}}</span><span class="ml-1 counter">{{placesList.length}}</span>
          </v-flex>
          <v-flex xs12 sm3 ma-0 pa-0 text-xs-right>
            <v-btn v-if="$can('create', 'places')" medium @click="goto" class="button-primary justify-end" dark>{{isShop ? 'Nueva Oficina' : 'Nuevo lugar'}}</v-btn>
          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 md6>
            <v-layout row wrap>
              <v-flex xs12 v-show="placesList.length == 0">
                <v-layout justify-center align-center row wrap class="box-no-result">
                  <v-flex xs12 text-xs-center>
                    <span class="title gris--text" v-if="isShop">Ninguna oficina encontrada</span>
                    <span class="title gris--text" v-else>Ningún lugar encontrado</span>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 v-for="place in placesList" mb-1>
                <v-card hover class="pa-3 corner" @click="zoomToPlace(place)">
                  <v-layout row wrap>
                    <v-flex xs9>
                      <v-layout row wrap>
                        <v-flex xs12>
                          <v-icon color="primary">{{getIcon(place.type)}}</v-icon>
                          <span class="subheading ml-2 highlighted">{{getTypePlace(place.type)}}</span>
                        </v-flex>
                        <v-flex xs12 v-if="!isShop">
                          <span>{{place.label}}</span>
                        </v-flex>
                        <v-flex xs12 v-else>
                          <span>{{place.label}}</span>
                        </v-flex>
                        <v-flex xs12 v-if="place.address">
                          <strong class="gris--text">Dirección: </strong><span class="gris--text">{{place.address}}</span>
                        </v-flex>
                        <v-flex xs12 v-if="!isShop">
                          <strong class="gris--text">Decripción: </strong><span class="gris--text">{{place.description}}</span>
                        </v-flex>
                        <v-flex xs12 v-if="!isShop">
                          <strong class="gris--text">Zona horaria: </strong><span class="gris--text">{{place.timezone ? place.timezone.zoneName : ''}}</span>
                        </v-flex>
                        <v-flex xs12 v-if="isShop">
                          <small class="error--text" v-if="!place.accounting.description">No asociado a la contabilidad</small>
                          <small v-else class="greengit--text">Asociando a la contabilidad: {{place.accounting.description}}</small>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                    <v-flex xs3 text-xs-right v-if="isShop">
                      <v-btn v-if="$can('update', 'places')" block @click="$router.push(COMPANY_DOMAIN+'/admin/places/new?place='+place._id+'&type=shops')" class="button-secondary">Editar</v-btn>
                      <v-btn v-if="$can('delete', 'places')" block outline class="text-capitalize" color="error" @click="askDelete(place)">Eliminar</v-btn>
                    </v-flex>
                    <v-flex xs3 text-xs-right v-else>
                      <v-btn v-if="$can('update', 'places')" block @click="$router.push(COMPANY_DOMAIN+'/admin/places/new?place='+place._id)" class="button-secondary">Editar</v-btn>
                      <v-btn v-if="$can('delete', 'places')" block outline class="text-capitalize" color="error" @click="askDelete(place)">Eliminar</v-btn>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs6 class="align-top" hidden-sm-and-down>
            <v-card>
              <div id="mapNewPlace"></div>
            </v-card>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="300" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="error" class="mr-2">info</v-icon>Aviso
        </v-card-title>
        <v-card-text><span>¿Estas seguro de eliminar este lugar?</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="error" flat="flat" @click.native="confirmDelete">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
require("../../../../static/css/style.css");
import Menu from '../Menu'
import {
  HTTP,
  MBOX_ACC_TOKEN,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID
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
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      toDelete: '',
      isShop: false,
      searchInput: '',
      alert: false,
      placesList: [],
      placesListOriginal: [],
      data: null,
      dialog: false,
      isEdit: false,
      place: {},
      geojson: [],
      markers: [],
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
      itemsTipoParadas: ["Terminal Terrestre", "Oficina", "Aeropuerto", 'Parada'],
      isVisible: false,
      isValid: false,
      totalName: "",
      rules: {
        required: value => !!value || "Requerido",
        max40: v => (v ? v.length <= 40 || "Máximo 40 caracteres" : true)
      }
    };
  },
  watch: {
    searchInput(val) {
      let result = _.filter(this.placesListOriginal,
        function(o) {
          return o.label.toLowerCase().indexOf(val.toLowerCase()) > -1
        }
      )
      this.placesList = result;

      this.geojson = [];
      _.each(this.placesList, place => {
        let point = this.generatePoint(place);
        this.geojson.push(point);
      });
      this.updateLocationToMap(this.geojson);

      if (this.placesList.length > 0) {
        this.findBestZoom()
      } else {
        this.clearMap();
      }
    }
  },
  computed: {
    formIsValid() {
      return (
        this.place.type && this.place.nameStation && this.place.description
      );
    }
  },
  mounted() {
    this.$Progress.start();
    this.mboxMapNewPlace = L.mapbox
      .map("mapNewPlace", "mapbox.streets")
      .setView([0, 0], 1);

    this.mboxMapNewPlace.on('click', function(e) {
      try {
        var coordinates = e.features[0].geometry.coordinates.slice();
        var description = e.features[0].properties.description;
        // Ensure that if the map is zoomed out such that multiple
        // copies of the feature are visible, the popup appears
        // over the copy being pointed to.
        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
          coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        new L.mapboxs.Popup()
          .setLngLat(coordinates)
          .setHTML(description)
          .addTo(map);
      } catch (e) {
        console.log(e)
      }

    });

    this.loadData();
    // this.mboxMapNewPlace.on('mouseover', function(e) {
    //     e.layer.openPopup();
    // });
    // this.mboxMapNewPlace.on('mouseout', function(e) {
    //     e.layer.closePopup();
    // });


  },
  created() {
    L.mapbox.accessToken = MBOX_ACC_TOKEN;
    this.isShop = this.$route.query.type == 'shops' || false;
  },
  methods: {
    getTypePlace(type) {
      return type == 'Estacion' ? 'Estación' : type == 'shop' ? 'Oficina' : type;
    },
    showError() {
      this.$notify({
        title: "Error",
        message: "No se pueden eliminar lugares que ya se han vinculado a rutas.",
        type: "error"
        // offset: 50,
        // position: 'top-left'
      });
    },
    loadData() {
      HTTP.get('company/places/' + localStorage.getItem('companyId'))
        .then(response => {
          console.log(response)
          this.placesList = response.data;
          if (this.isShop) {
            this.placesList = _.filter(this.placesList, place => {
              return place.type == 'shop'
            });
          }
          this.placesListOriginal = this.placesList;
          _.each(this.placesList, place => {
            let point = this.generatePoint(place);
            this.geojson.push(point);
          });
          if (this.placesList.length > 0) {
            this.updateLocationToMap(this.geojson);
            this.findBestZoom();
          }
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
        })
    },
    askDelete(place) {
      this.toDelete = place;
      this.dialog = true;
    },
    confirmDelete() {
      this.$Progress.start();
      HTTP.post("places/delete", {
          companyId: localStorage.getItem('companyId'),
          place: this.toDelete
        })
        .then(res => {
          this.loadData();
          this.$Progress.finish();
          this.dialog = false;
        })
        .catch(err => {
          console.log(err);
          this.$Progress.fail();
          this.dialog = false;
          this.showError();
          this.$store.dispatch('emitError', err);
        });
    },
    zoomToPlace(place) {
      console.log(place.latlng)
      let locationPlace = [L.marker(place.latlng, { opacity: .4 })]
      let featureGroup = L.featureGroup(locationPlace);
      this.mboxMapNewPlace.fitBounds(featureGroup.getBounds().pad(0.5), { animate: true });
    },
    clearMap() {
      this.mboxMapNewPlace.setView(new L.LatLng(0, 0), 1);
      this.markers.forEach(this.removeMarker);
      this.estacion.clearLayers();
    },
    removeMarker(marker) {
      console.log("removiendo");
      this.mboxMapNewPlace.removeLayer(marker);
    },
    findBestZoom() {
      this.markers = _.map(this.placesList, place => { return L.marker(place.latlng, { opacity: .4 }); });
      let featureGroup = L.featureGroup(this.markers);
      this.mboxMapNewPlace.fitBounds(featureGroup.getBounds().pad(0.5), { animate: true });
      //this.mboxMapNewPlace.fitBounds([[bounds._ne], [bounds._sw]]);
    },
    getIcon(type) {
      console.log(type)
      return type == "Aeropuerto" ? 'local_airport' : type == 'Terminal Terrestre' ? 'directions_bus' : type == 'Oficina' ? 'domain' : type == 'Estacion' ? 'train' : type == 'shop' ? 'fas fa-store-alt' : 'place'

    },
    goto() {
      if (!this.isShop)
        this.$router.push(this.COMPANY_DOMAIN + '/admin/places/new')
      else
        this.$router.push(this.COMPANY_DOMAIN + '/admin/places/new?type=shops')
    },
    generatePoint(stop) {
      let type = stop.type;

      let icon = type == "Aeropuerto" ? 'airport' : type == 'Terminal Terrestre' ? 'bus' : type == 'Oficina' ? 'place-of-worship' : type == 'Estacion' ? 'rail' : 'marker'

      let point = {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [stop.latlng.lng, stop.latlng.lat]
        },
        properties: {
          title: stop.city,
          "marker-color": "#5151c9",
          // "marker-size": "small",
          "marker-symbol": icon,
          "description": stop.name,
          html: stop.city,
        }
      };
      return point;
    },

    updateLocationToMap(points) {
      if (this.estacion) this.estacion.clearLayers();
      if (this.geojson.length > 0) {
        this.estacion = L.mapbox
          .featureLayer()
          .setGeoJSON(points)
          .addTo(this.mboxMapNewPlace);
      } else {
        this.clearMap();
      }
    },
  }
};

</script>
<style>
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

/* The sidebar menu */
.sidenav {
  display: block;
  position: relative;
  overflow: hidden;
  max-width: 480px;
}

/* The navigation menu links */
.sidenav a {
  padding: 6px 8px 6px 16px;
  text-decoration: none;
  font-size: 25px;
  color: #818181;
  display: block;
}

/* When you mouse over the navigation links, change their color */
.sidenav a:hover {
  color: #f1f1f1;
}

/* Style page content */
.main {
  margin-left: 160px;
  /* Same as the width of the sidebar */
  padding: 0px 10px;
}

/* On smaller screens, where height is less than 450px, change the style of the sidebar (less padding and a smaller font size) */
@media screen and (max-height: 450px) {
  .sidenav {
    padding-top: 15px;
  }

  .sidenav a {
    font-size: 18px;
  }
}

.corner {
  border-radius: 6px !important;
}

</style>
