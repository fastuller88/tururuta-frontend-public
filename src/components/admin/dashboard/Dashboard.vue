<template>
  <div id="dashboardAdmin" class="">
    <Menu></Menu>
    <v-layout row wrap class="container-lg" align-content-center align-content-space-between justify-center>
    <v-flex xs12 mt-5 mb-2 px-3>

        <span class="headline">Administración</span><br/>
        <!-- <span class="gris--text subheading">Administra fácilmente tu flota de tranporte</span><br/> -->

    </v-flex>
    <v-flex xs12 mb-3 >
      <v-divider></v-divider>
    </v-flex>
  <!--     <v-flex xs12 sm12 md5 lg4 mt-3 hidden-xs-only>
        <v-card class="white pa-4" max-width="370">
          <v-flex xs12 text-xs-center layout align-center justify-center mb-3 v-if="!showUpload">
            <img style="max-width:100%; max-height:80px" :src="urlLogos+company.data.logo" >
		      </v-flex>
            <v-flex text-xs-center mb-4 v-if="!showUpload">
              <el-button type="text" @click="showUpload=true; nameFile=''; imageUrl=''">Cambiar imagen</el-button>
            </v-flex>
            <v-flex xs12 text-xs-center layout align-center justify-center mb-3 v-if="showUpload">
              <el-upload class="avatar-uploader" name="foo" :action="urlEndPoint" :show-file-list="false" accept="image/*" :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
                <img v-if="imageUrl" :src="imageUrl" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </v-flex>
            <v-flex text-xs-center mb-5 v-if="showUpload">
              <v-btn small color="fly" dark @click="updateLogoCompany" flat>Guardar</v-btn>
              <v-btn small color="gris" dark @click="showUpload=false; imageUrl=''" flat>Cancelar</v-btn>
            </v-flex>
            <div v-show="!isUpdateCompany">
              <v-flex>
                <span class="headline">{{company.data.cooperativa}}</span><br />
                <span class="subheading gris--text mt-5">{{company.data.email}}</span><br />
                <span class="subheading gris--text">{{company.data.direccion}}</span><br />
                <span class="subheading gris--text">{{company.data.telefono}}</span>
              </v-flex>
              <v-flex text-xs-center>
                <v-btn class="button-secondary"  block @click.stop="isUpdateCompany=true">Editar</v-btn>
              </v-flex>
            </div>
            <div v-show="isUpdateCompany">
              <v-flex>
                <v-text-field label="Nombre Empresa" v-model="company.data.cooperativa"></v-text-field>
              </v-flex>
              <v-flex>
                <v-text-field label="Email" v-model="company.data.email" disabled></v-text-field>
              </v-flex>
              <v-flex>
                <v-text-field label="Dirección" v-model="company.data.direccion"></v-text-field>
              </v-flex>
              <v-flex>
                <v-text-field label="Teléfono" v-model="company.data.telefono"></v-text-field>
              </v-flex>
              <v-flex text-xs-center>
                <v-btn small color="fly" dark @click="updateInfoCompany" flat>Guardar</v-btn>
                <v-btn small color="gris" dark @click="isUpdateCompany=false" flat>Cancelar</v-btn>
              </v-flex>
            </div>
        </v-card>
      </v-flex> -->
      <v-flex xs12 sm12 md12 lg12>
        <v-card flat color="">
          <v-container fluid grid-list-md>
            <v-layout wrap>
              <v-flex xs12 v-if="$can('read', 'offices')">
                  <v-layout row wrap py-2 px-4 class="transparent">
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_best_place_r685.svg" height="70px" />
                      </v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Oficinas o locales de ventas</span><br/>
                            <div class="pl-2 ">
                            <span class="gris--text font-weight-thin">Oficinas de tu empresa: Matriz y sucursales</span><br/>
                          </div>
                            <v-btn v-if="$can('create', 'places')"  class="button-primary"  dark to="admin/places/new?type=shops">
                              Nuevo<v-icon class="pl-2">add</v-icon>
                            </v-btn>                          
                            <v-btn v-if="$can('read', 'offices')" class="button-secondary"  dark to="admin/places?type=shops">
                              Mis Oficinas<v-icon class="pl-2">list</v-icon>
                            </v-btn>                            
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex v-if="$can('read', 'places')">
                <v-divider></v-divider>
              </v-flex>              
              <v-flex xs12 v-if="$can('read', 'places')">
                  <v-layout row wrap py-2 px-4 class="transparent">
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_Lighthouse_frb8.svg" height="70px" />
                      </v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Lugares</span><br/>
                            <div class="pl-2 ">
                            <span class="gris--text font-weight-thin">Terminales, aeropuertos, estaciones o paradas de subida y bajada de pasajeros</span><br/>
                          </div>

                            <v-btn v-if="$can('create', 'places')"  class="button-primary"  dark to="admin/places/new">
                              Nuevo<v-icon class="pl-2">add</v-icon>
                            </v-btn>
                            <v-btn v-if="$can('read', 'places')" class="button-secondary"  dark to="admin/places">
                              Mis Lugares<v-icon class="pl-2">list</v-icon>
                            </v-btn>                         
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex v-if="$can('read', 'places')">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 v-if="$can('read', 'routes')">
                  <v-layout row wrap py-2 px-4 class="transparent">
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_map_light_6ttm.svg" height="70px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Rutas</span><br/>
                            <span class="gris--text pl-2 font-weight-thin">Conexión entre lugares</span><br/>
                            <v-btn v-if="$can('create', 'routes')"  class="button-primary"  dark to="admin/routes/new">
                              Nueva<v-icon class="pl-2">add</v-icon>
                            </v-btn>
                            <v-btn v-if="$can('read', 'routes')" class="button-secondary"  dark to="admin/routes/list-routes">
                              Mis Rutas<v-icon class="pl-2">list</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>

              </v-flex>
              <v-flex  v-if="$can('read', 'routes')">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 v-if="$can('read', 'prices')">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_wallet_aym55.svg" height="70px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Precios</span><br />
                            <span class="gris--text pl-2 font-weight-thin">Precios diferenciales por tramos de la ruta</span><br/>
                            <v-btn v-if="$can('create', 'prices')" class="button-primary" dark to="admin/price/new-price">
                              Nuevo<v-icon class="pl-2">add</v-icon>
                            </v-btn>
                            <v-btn v-if="$can('read', 'prices')"  class="button-secondary"  dark to="admin/price/list-prices">
                              Mis Precios<v-icon class="pl-2">list</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex v-if="$can('read', 'prices')">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12>
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_maker_launch_crhe.svg" height="70px" />
                      </v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Unidades de transporte y conductores</span><br />
                            <span class="gris--text pl-2 font-weight-thin">Buses, busetas, aviones o trenes</span><br/>
                            <v-btn v-if="$can('read', 'transports')"  class="button-secondary"  dark to="admin/units/list-unit">
                              Mis Unidades<v-icon class="pl-2">list</v-icon>                          
                            </v-btn>
                            <v-btn v-if="$can('read', 'transports')"  class="button-secondary"  dark to="admin/drivers/list-driver">
                              Conductores<v-icon class="pl-2">list</v-icon>
                            </v-btn>                                
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex v-if="$can('read', 'transports')">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 v-if="$can('read', 'templates')" >
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_schedule_pnbk.svg" height="70px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Plantillas</span><br />
                              <div class="pl-2">
                             <span class="gris--text font-weight-thin">Una plantilla es un conjunto de "prototipos" de recorrido que representan un día típico. Se pueden aplicar a un número mayor de días en el calendario de planificación de recorridos</span><br/>
                              </div>
                            <v-btn v-if="$can('read', 'templates')"  class="button-secondary"  dark to="admin/template/list-templates">
                              Plantillas<v-icon class="pl-2">calendar_view_day</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex  v-if="$can('read', 'templates')">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 v-if="$can('read', 'timetables')">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_calendar_dutt.svg" height="70px" />
                      </v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Recorridos</span><br />
                            <div class="pl-2">
                             <span class="gris--text font-weight-thin">Planifición flexible de tus recorridos. Simplemente crea cada recorrido en el momento de su salida real, sin preocuparte por las reglas y los patrones del calendario. Si tus recorridos son recurrentes y siguen un patrón puedes aplicar una plantilla fácilmente</span><br/>
                           </div>
                            <v-btn v-if="$can('read', 'timetables')"  class="button-secondary"  dark to="admin/timetable/list-timetable">
                              Planificaciones<v-icon class="pl-2">calendar_today</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex v-if="$can('read', 'timetables')">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 v-if="$can('read', 'users')">
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_team_ih79.svg" height="70px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Usuarios</span><br />
<!--                             <v-btn v-if="$can('create', 'users')"  class="button-primary"  dark to="admin/users/new">
                              Nuevo<v-icon class="pl-2">add</v-icon>
                            </v-btn> -->
                            <v-btn v-if="$can('read', 'users')" class="button-secondary" dark to="admin/users">
                              Mis Usuarios<v-icon class="pl-2">list</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex>
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12>
                  <v-layout row wrap py-2 px-4>
                    <v-flex xs2 text-xs-left>
                      <img src="/static/img/ilustraciones/undraw_printing_invoices_5r4r.svg" height="70px" />
											</v-flex>
                      <v-flex xs10 text-xs-left class="white--text" pl-5>
                        <v-layout row wrap>
                          <v-flex xs12 text-xs-left>
                            <span class="title negro--text pl-2 font-weight-medium">Boletería</span><br />
                            <v-btn class="button-secondary"  dark to="admin/schedule/search">
                              Recorridos<v-icon class="pl-2">search</v-icon>
                            </v-btn>
                            <v-btn class="button-secondary"  dark to="admin/tickets">
                              Boletos<v-icon class="pl-2">fas fa-ticket-alt</v-icon>
                            </v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                  </v-layout>
              </v-flex>
              <v-flex>
                <v-divider></v-divider>
              </v-flex>
            </v-layout>
          </v-container>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
require('../../../../static/css/style.css')
import store from '../../../store'
import { APIENDPOINT, URLWEB, HTTP } from '../../../app.config';
import Menu from '../MainMenu'
export default {
  name: 'dashboardAdmin',
  components: {
    Menu,
  },
  data() {
    return {
      isUpdateCompany: false,
      logoDefault: "company_default.svg",
      nameFile: "",
      companyId: "",
      urlEndPoint: APIENDPOINT + 'upload',
      urlLogos: "./upload/",
      showUpload: false,
      imageUrl: '',
      company: {
        id: "",
        data: {
          logo: "",
          email: ""
        }
      }
    }
  },
  methods: {
    updateInfoCompany() {
      HTTP.post('admin/company', this.company)
        .then(response => {
          console.log(response)
          this.isUpdateCompany = false
        })
    },
    updateLogoCompany() {
      let data = { id: this.companyId, data: { logo: this.nameFile } }
      HTTP.post('admin/company', data)
        .then(response => {
          this.showUpload = false
          this.company.data.logo = this.nameFile
          localStorage.setItem('logo', this.nameFile)
          console.log(this.nameFile)
          if (this.nameFile == "") {
            this.company.data.logo = this.logoDefault
            localStorage.setItem('logo', this.logoDefault)
          }
        })
    },
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.nameFile = res.nameFile
    },
    beforeAvatarUpload(file) {},
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
    }
  },
  mounted() {
    //const companyId = store.state.companyId
    //this.$Progress.start();
    this.companyId = localStorage.getItem('companyId')
    HTTP.get('admin/company/' + this.companyId)
      .then(response => {
        let infoCompany = response.data.company
        this.company.id = this.companyId
        this.company.data = infoCompany

        if (response.data.company.logo == "") {
          this.company.data.logo = this.logoDefault
          localStorage.setItem('logo', this.logoDefault)
        }
        this.$Progress.finish();
      }).catch(e => {
        console.log(e)
        this.$Progress.fail();
      });
  }
};

</script>
<style scoped>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px ! important;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.logo {
  font-family: 'Montserrat', sans-serif;
  font-size: 32px;
  letter-spacing: -.07em;
  font-weight: bold;
  font-style: italic;
  color: white;
  padding: 5px
}


</style>
