<template>
  <div id="menu">
    <div class="head">
      <v-navigation-drawer fixed v-model="drawer" app disable-resize-watcher class="color-fondo">
        <v-layout wrap justify-space-between align-center pa-3>
          <v-flex class="caja-logo-navigation" text-xs-center my-auto>
            <!-- <Logo size="32px" fillColor="#fff" ></Logo> -->
            <span class="logo-app white--text">{{APP_NAME}}</span>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/')">
              <v-list-tile-content class="text-xs-center">
                <v-list-tile-title class="title white--text text-xs-center">INICIO</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/features')">
              <v-list-tile-content>
                <v-list-tile-title class="title white--text text-xs-center">SABER MÁS</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/account/signup')">
              <v-list-tile-content>
                <v-list-tile-title class="title white--text text-xs-center">REGISTRARME</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
          <v-flex xs12 text-xs-center>
            <v-list-tile @click="$router.push('/account/login')">
              <v-list-tile-content>
                <v-list-tile-title class="title white--text text-xs-center">INICIAR SESIÓN</v-list-tile-title>
              </v-list-tile-content>
            </v-list-tile>
          </v-flex>
        </v-layout>
      </v-navigation-drawer>
      <v-toolbar height="75px" style="margin:auto; background-color:transparent" class="elevation-0 pr-2" v-if="$route.path != '/account/login' && $route.path != '/account/reset-password'
      && $route.path != '/account/reset'
      ">
        <v-toolbar-title>
          <v-layout wrap justify-space-between align-center>
            <!-- Para dispositivos moviles          -->
            <!--             <v-flex ma-0 pa-0 hidden-sm-and-up><a v-if="$route.path == '/' || $route.path == '/about-us'" class="caja-logo-pequeno" href="/">
              <span class="logo-small">{{APP_NAME}}</span></a>
            </v-flex> -->
            <v-flex style="margin:auto" pr-3>
              <router-link to="/" class="pr-3">
                <v-layout row wrap>
         
                    <Logo size="28px" fillColor="#5468ff"></Logo>
                    <!-- <span class="logo-app display-1 font-weight-black">{{APP_NAME}}</span> -->

                </v-layout>
              </router-link>
            </v-flex>
            <!--             <a v-if="!($route.path == '/' || $route.path == '/about-us')" class="caja-logo2" href="/">
              <span class="logonegativo">{{APP_NAME}}</span>
            </a> -->
          </v-layout>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-flex hidden-sm-and-up class="text-xs-right">
          <v-toolbar-side-icon color="white" @click.stop="drawer = !drawer"></v-toolbar-side-icon>
        </v-flex>
        <v-flex hidden-xs-only class="text-xs-right" v-if="$route.path != '/account/login'
        && $route.path != '/account/reset-password'
        && $route.path != '/account/reset'
        ">
          <v-toolbar color="transparent" flat>
            <v-spacer></v-spacer>
            <v-toolbar-items>
              <v-btn @click="$router.push('/features')" class="textpres--text" flat>Saber más</v-btn>
              <!--               <v-btn @click="$router.push('/doc')" class="textpres--text" flat>Documentación</v-btn> -->
              <v-btn @click="$router.push('/account/signup')" class="textpres--text" flat>CREAR UNA CUENTA</v-btn>
              <v-btn @click="$router.push('/account/login')" class="textpres--text" flat>Iniciar sesión</v-btn>
            </v-toolbar-items>
          </v-toolbar>
          <!--            <el-dropdown class="ml-3">
              <a href="/account/login">
                <span class="el-dropdown-link">Iniciar sesión
                </span>
              </a>  -->
          <!--               <el-dropdown-menu slot="dropdown" class="my-4">
                <el-dropdown-item class="py-3">
                  <v-layout row wrap>
                    <a href="/infocom">
                       <v-flex xs10 style="line-height: normal !important">
                          <span class="body-2 highlighted">Vende boletos</span> <br/>
                          <br/><span class="caption">Administra tu flota de transporte <br/> y empieza a vender boletos por internet</span>
                       </v-flex>
                     </a>
                    <v-flex xs2 class="text-xs-center"> <a href="/infocom">
                         <img height="70px" :src="url+'static/img/ilustraciones/undraw_make_it_rain.svg'"></img></a>
                    </v-flex>
                  </v-layout>
                </el-dropdown-item>
                <a href="/account/login">
                <el-dropdown-item>
                  <span class="body-2 highlighted">Iniciar sesión como transportista</span>
                 </el-dropdown-item>
               </a>
              </el-dropdown-menu> -->
          <!--             </el-dropdown>
            <el-dropdown class="ml-3 mr-3" @command="cambiarIdioma" v-if="$route.path != '/admin'
                && $route.path != '/admin/routes/new'
                && $route.path != '/admin/schedule/search'
              ">
              <span class="el-dropdown-link">{{idiomaSeleccionado}}
              </span>
              <el-dropdown-menu slot="dropdown" class="my-4">
                <el-dropdown-item :command="idioma[0].nombre">{{idioma[0].nombre}}</el-dropdown-item>
                <el-dropdown-item :command="idioma[1].nombre">{{idioma[1].nombre}}</el-dropdown-item>
                <el-dropdown-item :command="idioma[2].nombre">{{idioma[2].nombre}}</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown> -->
        </v-flex>
      </v-toolbar>
    </div>
  </div v-if="$route.path == '/admin'">
</template>
<style scoped>
.color-fondo {
  background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;
}

a {
  text-decoration-line: none;
  color: #606266;

}

.highlighted {
  font-weight: bold;
  font-size: 100;
}


.menu {
  border-radius: 4px 4px 4px 4px ! important;
  margin: 0 auto ! important;
  line-height: 1 ! important;
  font-weight: 500 ! important;
  text-align: right ! important;
  font-size: 14px ! important;
  background-color: #fff !important;
  height: 40px;
  padding-top: 14px;
  padding-bottom: 14px;

}

.el-dropdown-link {
  cursor: pointer;
  color: #24292e;
  font-size: 14.3px
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
}

.caja-logo-navigation {
  height: 100px;
}

</style>
<script>
require('../../static/css/style.css')
import Logo from "../../static/img/icons/tururuta.vue"
import { URLWEB, APP_NAME } from '../app.config';
import store from '../store'

export default {
  components: {
    Logo,
  },
  data() {
    return {
      url: URLWEB,
      APP_NAME: APP_NAME,
      drawer: false,
      idiomaSeleccionado: "Español",
      session: false,
      idioma: [
        { nombre: "Español", valor: "es" },
        { nombre: "Inglés", valor: "en" },
        { nombre: "Francés", valoro: "fr" },
      ]
    }
  },
  methods: {
    cambiarIdioma(command) {
      this.idiomaSeleccionado = command
    },
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
      console.log("Salir")
    }
  },

  created() {
    console.log(this.$store.getters.isAuthenticated)
    this.session = this.$store.getters.isAuthenticated

  }
}

</script>
