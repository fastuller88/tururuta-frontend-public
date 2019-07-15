<template>
  <div>
    <div id="dashboard" class="greygit">
      <Menu></Menu>
    </div>
    <div :class="getClass()" v-if="isCompleteLoad">
      <v-layout row wrap align-content-center align-content-space-between justify-center>
        <v-flex md3 class="white" v-if="data.status!='initial'">
          <v-card flat class="white">
            <v-layout pa-4 row wrap fluid fill-height>
              <v-flex>
                <v-flex xs12 mb-3>
                  <v-layout row wrap>
                    <v-flex xs12 text-xs-left>
                      <span class="subheading font-weight-bold">Boletería</span>
                    </v-flex>
                    <v-flex xs12 text-xs-left>
                      <v-layout row wrap>
                        <v-flex xs6 px-2>
                          <v-btn block class="button-primary" dark to="admin/schedule/search">
                            Recorridos <v-icon class="ml-2">search</v-icon>
                          </v-btn>
                        </v-flex>
                        <v-flex xs6 px-2>
                          
                        </v-flex>
                        <v-flex xs6 px-2>
                          <v-btn block class="button-secondary" dark to="admin/tickets">
                            Boletos<v-icon class="ml-2">fas fa-ticket-alt</v-icon>
                          </v-btn>
                        </v-flex>
                        <v-flex xs6 px-2>
                          <v-btn block class="button-secondary" dark to="admin/shipments">
                            Encomiendas <v-icon small class="ml-2">fas fa-box</v-icon>
                          </v-btn>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 my-1>
                  <v-divider></v-divider>
                </v-flex my-1>
                <v-flex xs12 my-1 mt-3>
                  <PanelTimeTables></PanelTimeTables>
                </v-flex>
                <v-flex xs12 my-1>
                  <v-divider></v-divider>
                </v-flex>
                <v-flex xs12 my-1 v-if="$can('read', 'routes')">
                  <PanelRoutes></PanelRoutes>
                </v-flex>
              </v-flex>
            </v-layout>
          </v-card>
        </v-flex>
        <v-flex md6 v-if="data.status!='initial'" class="text-xs-left panel-tours" px-2 order-xs2 order-md1>
          <PanelTours :date="date"></PanelTours>
        </v-flex>
        <v-flex md3 class="" pr-3 mt-4 v-if="data.status!='initial'" order-xs1 order-md2>
          <v-layout row wrap>
            <!-- 
                <v-menu
                  lazy
                  :close-on-content-click="true"
                  v-model="menuDate"
                  transition="scale-transition"
                  offset-y
                  full-width
                  :nudge-right="40"
                  max-width="290px"
                  min-width="290px"
                >
                  <v-text-field
                    readonly
                    
                    slot="activator"
                    label="Fecha"
                    :value="convertDate"
                    append-icon="event"
                  ></v-text-field>
                  <v-date-picker
                    v-model="date"
                    locale="es"
                    scrollable
                    actions
                  >
                  </v-date-picker>
                </v-menu>  -->
            <v-flex xs12 mb-3 text-xs-center px-2>
              <v-date-picker @change="changeDate" color="colorlogo" header-color="primary" class="card-st" full-width v-model="date" locale="es"></v-date-picker>
            </v-flex>
            <v-flex xs12 text-xs-center>
              <PanelStatistics :date="date"></PanelStatistics>
            </v-flex>
            <!--           <v-card class="mx-auto card-resultado my-3" max-width="400" flat>
              <v-card-title>
                <span class="subheading font-weight-bold">Actividad reciente</span>
              </v-card-title>
              <v-card-text>
              <span class="body-1 font-weight-bold">Ruta creada Cuenaca-Gualaquiza</span><br/>
              <small class="gris--text">Alguna información extra -</small> <small class="gris--text"> Otra mierda</small>
              </v-card-text>
            </v-card> -->
          </v-layout>
        </v-flex>
        <v-flex md9 v-else class="text-xs-left" px-2>
          <PanelSteps></PanelSteps>
        </v-flex>
      </v-layout>
    </div>
  </div>
</template>
<script>
require('../../../static/css/style.css')
// import PanelRoutes from './panelDashboard/PanelRoutes';
// import PanelTimeTables from './panelDashboard/PanelTimeTables';
import PanelTours from './panelDashboard/PanelTours';
// import PanelStatistics from './panelDashboard/PanelStatistics';
// import PanelSteps from './panelDashboard/PanelSteps';
const PanelRoutes = () => import(
  /* webpackChunkName: "PanelRoutes" */
  './panelDashboard/PanelRoutes'
);

const PanelTimeTables = () => import(
  /* webpackChunkName: "PanelTimeTables" */
  './panelDashboard/PanelTimeTables'
);

const PanelStatistics = () => import(
  /* webpackChunkName: "PanelTimeTables" */
  './panelDashboard/PanelStatistics'
);

const PanelSteps = () => import(
  /* webpackChunkName: "PanelTimeTables" */
  './panelDashboard/PanelSteps'
);


import store from '../../store'
import { APIENDPOINT, URLWEB, HTTP } from '../../app.config';
import Menu from './MainMenu'
import moment from 'moment'
export default {
  name: 'dashboard',
  components: {
    Menu,
    PanelRoutes,
    PanelTimeTables,
    PanelTours,
    PanelStatistics,
    PanelSteps
  },
  data() {
    return {
      isLogo: true,
      data: {},
      isUpdateCompany: false,
      logoDefault: "company_default.svg",
      nameFile: "",
      companyId: "",
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "./upload/",
      showUpload: false,
      imageUrl: '',
      isCompleteLoad: false,
      date: null,
    }
  },
  watch: {
    '$route'(to, from) {
      let date = to.query.date;
      if (date)
        this.date = date;
      else
        this.date = moment().format("YYYY-MM-DD");
    }
  },
  methods: {
    changeDate() {
      //console.log(this.date)
      this.$router.push("?date=" + this.date)
    },
    getClass() {
      return this.data.status == "initial" ? "white" : "greygit";
    },
    goToSettigns() {
      this.$router.push('/admin/settings/profile')
    },
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
    }
  },
  mounted() {
    //console.log(this.$ability)
    this.logo = URLWEB + "/upload/" + localStorage.getItem('logo');
    //this.$Progress.start();
    this.companyId = localStorage.getItem('companyId')

    let dateQuery = this.$route.query.date;
    if (dateQuery)
      this.date = dateQuery
    else
      this.date = moment().format("YYYY-MM-DD");

    //console.log(moment().format("YYYY-MM-DD"))

    //this.$router.push("?date="+this.date)

    HTTP.get('admin/company/' + this.companyId)
      .then(response => {
        let infoCompany = response.data.company
        this.data = infoCompany;
        this.isCompleteLoad = true;
        this.$Progress.finish();
      }).catch(e => {
        console.log(e)
        this.$Progress.fail();
      });
  }
};

</script>
<style scoped>
.v-sheet--offset {
  top: -24px;
  position: relative;
}

.panel-tours {
  min-height: 800px;
}

.bg-st {
  background-image: linear-gradient(180deg, #fff, #f5f5fa);
}

.card-st {
  border-radius: 4px;
  box-shadow: 0 4px 11px 0 rgba(37, 44, 97, .15), 0 1px 3px 0 rgba(93, 100, 148, .2) ! important;
}

</style>
