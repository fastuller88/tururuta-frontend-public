<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap justify-center align-center>
          <v-flex xs12 mb-2>
            <div>
              <router-link :to="COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <router-link :to="COMPANY_DOMAIN+'/admin/template/list-templates'" class="headline link">
                Plantillas de un día ·
              </router-link>
              <span v-if="!isEdit" class="headline">Nueva plantilla</span>
              <span v-else class="headline">Editar plantilla de un día</span>
              <br />
              <span class="gris--text subheading">Una plantilla contiene los horarios y rutas de tus salidas de un día típico. Las
                plantillas ayudan a configurar más rápidamente tu
                calendario.</span><br />
            </div>
          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12>
            <v-card flat class="card-resultado greygit pa-2">
              <v-form v-model="validTemplate" ref="formTemplate" lazy-validation class="pa-3">
                <v-layout row wrap>
                  <v-flex xs12 md12 text-xs-left selected="false" mt-2>
                    <span class="gris--text">Escribe un nombre con el que identificaras a tu
                      plantilla, por ejemplo: Día regular, etc.</span>
                  </v-flex>
                  <v-flex xs12 md4 text-xs-left mt-2>
                    <v-text-field single-line label="Nombre" v-model="template.name" :rules="[rules.required, rules.max]" outline></v-text-field>
                  </v-flex>
                  <v-flex xs12 mb-3>
                    <v-divider></v-divider>
                  </v-flex>
                  <v-flex xs12 md12 text-xs-left selected="false" mt-1 mb-2>
                    <span class="gris--text">Agrega todos los horarios que pertenecen a este día en particular</span><br /><br />
                  </v-flex>
                  <v-flex xs12 sm12 md2>
                    <span class="highlighted">
                      <v-icon small color="primary">timer</v-icon> Hora
                      salida
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md3>
                    <span class="highlighted">
                      <v-icon small color="primary">timeline</v-icon>
                      Ruta
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md3>
                    <span class="highlighted">
                      <v-icon small color="primary">attach_money</v-icon>
                      Precio
                    </span>
                  </v-flex>
                  <v-flex xs12 sm12 md2>
                    <v-tooltip bottom max-width="200" color="primaryold">
                      <span slot="activator" class="highlighted">
                        <v-icon small color="primary">timelapse</v-icon>
                        Anticipación
                      </span>
                      <span>
                        Son los
                        minutos con anticipación que se puede comprar boletos por
                        internet.</span>
                    </v-tooltip>
                  </v-flex>
                  <v-flex xs12 sm12 md1>
                    <!--                     <v-tooltip bottom max-width="200" color="primary">
                      <span slot="activator" class="highlighted"
                      >
                      Ov.</span>
                      <span>En los horarios de alta demanda puedes activar
                      overbooking para vernder más boeltos de los
                      disponibles.</span>
                    </v-tooltip> -->
                  </v-flex>
                  <v-flex xs12 sm12 md1> </v-flex>
                  <v-flex xs12 mt-2>
                    <v-layout row wrap v-for="(tour, index) in template.tours" :key="tour._id">
                      <v-flex xs12 sm12 md2>
                        <v-text-field single-line outline label="Hora Salida" type="time" suffix="24h" v-model="tour.departure" :rules="[rules.required]"></v-text-field>
                      </v-flex>
                      <v-flex md3>
                        <v-autocomplete single-line @input="handleChangeRoute(tour)" outline :rules="[rules.listRequired]" :items="listRoutes" return-object v-model="tour.route" item-value="_id" item-text="name" label="Ruta ...">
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
                              <!-- 															<v-list-tile-sub-title
																v-text="item.trayecto"
															></v-list-tile-sub-title> -->
                              <v-list-tile-sub-title class="caption" v-text="item.trayecto_corto"></v-list-tile-sub-title>
                            </v-list-tile-content>
                            <v-list-tile-action>
                              <v-icon>mdi-coin</v-icon>
                            </v-list-tile-action>
                          </template>
                        </v-autocomplete>
                      </v-flex>
                      <v-flex md3>
                        <v-autocomplete single-line outline return-object :rules="[rules.listRequired]" :items="getPrices(tour)" v-model="tour.prices" :disabled="tour.name == ''" item-text="name" item-value="_id" label="Precio ...">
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
                      <v-flex xs12 md2>
                        <v-text-field single-line outline label="Anticipación" mask="###" suffix="min" v-model="tour.lead" :rules="[rules.required]"></v-text-field>
                      </v-flex>
                      <v-flex xs1>
                        <!-- 												<v-switch
													v-model="tour.overbooking"
													color="primary"
													label="Ov."
													class="ml-2"
												></v-switch> -->
                      </v-flex>
                      <v-flex xs12 sm12 md1 lg1 style="padding: 10px 10px" text-xs-right>
                        <v-btn icon v-if="template.tours.length > 1" class="mx-0" @click="deleteTour(tour)">
                          <v-icon color="pink">delete</v-icon>
                        </v-btn>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
                <v-btn fab small @click.native="putNewTour()" color="primary" class="white--text mt-3">
                  <v-icon color="white">add</v-icon>
                </v-btn>
              </v-form>
              <v-flex xs12 my-3>
                <v-divider></v-divider>
              </v-flex>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn large v-if="!isEdit" class="button-completion" @click="submit">
                  Crear Plantilla
                </v-btn>
                <v-btn large v-else class="button-completion" @click="submitUpdate">
                  Actualizar Plantilla
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="320" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="verde" class="mr-2">info</v-icon><span class="title">Plantilla guardada</span>
        </v-card-title>
        <v-card-text>Tu plantilla esta lista para ser usada en la planificación de recorridos</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="
							dialog = false;
							$router.push(COMPANY_DOMAIN+'/admin/template/list-templates');
						">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script scoped>
// import ViewCardRoute from './ViewCardRoute'
import Menu from "../Menu";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN } from "../../../app.config";
import store from "../../../store";
require("../../../../static/css/style.css");
var _ = require("lodash");
export default {
  name: "list-unity-company",
  components: {
    Menu
    // ViewCardRoute
  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      rules: {
        required: value => !!value || "Requerido",
        numero_unico: v => this.existeNumero(v) || "Ya existe este número",
        listRequired: value => {
          return value.name ? true : "Requerido";
        },
        max: v => (v ? v.length <= 32 || "Máximo 32 caracteres" : true)
      },
      dialog: false,
      companyId: null,
      template: { name: "", active: true, tours: [] },
      validTemplate: false,
      depFilter: [],
      route: "",
      listRoutes: [],
      routeFilter: [],
      searchRoute: "",
      routeActual: "",
      routeSelected: "",
      priceSelected: "",
      listPrices: [],
      isEdit: false,
      data: []
    };
  },
  filters: {},
  computed: {
    isValid() {
      return true;
    }
  },
  watch: {
    searchRoute(val) {
      val && this.filterRoute(val);
    }
  },
  methods: {
    handleChangeRoute(tour) {
      this.listPrices = [];
      tour.prices = [];
      // this.getPrices(tour)
    },
    handleChangePrice(tour) {
      // this.template.tours[tour._id].prices = this.priceSelected;
    },
    getPrices(tour) {
      // this.listPrices = this.template.tours[tour._id].routes.tracks[0].prices;
      //console.log(tour);
      if (tour && !this.isEdit) {
        return tour.route.prices;
      } else if (tour && this.isEdit) {
        let result = _.filter(this.listRoutes, (route) => {
          //console.log(tour)
          return route._id === tour.route._id
        });
        //console.log(result)
        if (tour.route._id)
          return result[0].prices;
        else return [];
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
    deleteTour(tour) {
      let tourList = _.filter(this.template.tours, item => {
        return item._id != tour._id;
      });
      let recofTourList = _.map(tourList, (item, index) => {
        item._id = index;
        return item;
      });
      this.template.tours = recofTourList;
    },
    submit() {
      if (this.$refs.formTemplate.validate()) {
        this.$Progress.start();
        this.template.name = this.template.name.toUpperCase();

        let re = _.map(this.template.tours, tour => {
          return _.omit(tour, "route.prices");
        });

        this.template.tours = re;
        let data = {
          companyId: this.companyId,
          templates: this.template
        };
        this.isVisbleNew = false;

        //console.log(this.template);

        HTTP.post("admin/template/new", data)
          .then(res => {
            if (res.status == 200) {
              this.$Progress.finish();
              this.dialog = true;
            }
          })
          .catch(err => {
            console.log(err);
            this.$Progress.fail();
            this.$store.dispatch('emitError', err);
          });
      }
    },
    submitUpdate() {
      if (this.$refs.formTemplate.validate()) {
        this.$Progress.start();
        this.template.name = this.template.name.toUpperCase();

        let re = _.map(this.template.tours, tour => {
          return _.omit(tour, "route.prices");
        });

        this.template.tours = re;
        let data = {
          companyId: this.companyId,
          templates: this.template
        };
        this.isVisbleNew = false;

        //console.log(this.template);

        HTTP.post("admin/template/update", data)
          .then(res => {
            if (res.status == 200) {
              this.dialog = true;
              this.$Progress.finish();
            }
          })
          .catch(err => {
            console.log(err);
            this.$Progress.fail();
            this.$store.dispatch('emitError', err);
          });
      }
    },
    putNewTour() {
      let newTour = {
        _id: this.template.tours.length,
        departure: "",
        overbooking: false,
        lead: 60,
        route: [],
        prices: []
      };

      this.template.tours.push(newTour);
    },
    cargarCompany() {
      this.$Progress.start();
      HTTP.get(`company/find/${this.companyId}`)
        .then(response => {
          let company = response.data;
          this.data = company.templates;
          this.listRoutes = _.map(company.routes, route => {
            let prices = _.map(route.tracks[0].prices, price => {
              let priceCos = {
                _id: price._id,
                name: price.name
              };
              return priceCos;
            });

            _.each(this.data, templ => {
              templ.tours = _.sortBy(templ.tours, 'departure');
            });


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
          if (this.isEdit)
            this.loadData();
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e);
          this.$Progress.fail();
        });
    },
    loadData() {
      let result = _.filter(this.data, (data) => {
        return data._id === this.idTemplate
      });
      this.template = result[0];
      if (!this.template) {
        this.$Progress.fail();
        this.$router.replace("/admin/template/new-template/NotFound/404");

      }

      //console.log(this.template)
    }
  },
  created() {
    this.companyId = localStorage.getItem("companyId");
    this.idTemplate = this.$route.query.template;
    this.cargarCompany();
    if (this.idTemplate) {
      this.isEdit = true;
    } else {
      this.putNewTour();
    }


  },
  mouted() {}
};

</script>
<style scoped></style>
