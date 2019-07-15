<template>
  <div id="mainMenu" class="menu">
    <!--       <v-toolbar  flat class="negro container-lg" dark>     -->
    <v-toolbar flat color="menu" dark>
      <router-link :to="COMPANY_DOMAIN+'/dashboard'" class="pr-1">
        <v-layout row wrap align-center>
          <Logo size="28px" fillColor="#fff"></Logo>
        </v-layout>
      </router-link>
      <v-toolbar-items class="hidden-sm-and-down ma-0 pa-0 text-xs-left">
      </v-toolbar-items>
      <v-spacer></v-spacer>

<!--         <el-select v-model="searchInputDeparture" size="small" filterable placeholder="Origen..." clearable>
          <el-option v-for="item in placesDeparture" :key="item" :label="item" :value="item">
          </el-option>
        </el-select> -->
      <span class="font-weight-bold subheading">{{office == '' ? 'sin oficina' : office}}</span>

      <v-tooltip bottom max-width="200" color="primary">
        <v-icon @click="gotoPublicPage()" slot="activator" class="px-3" :color="getColor()">{{getIcon()}}</v-icon>
        <span v-if="getIcon()=='visibility'">Los recorridos de tu empresa son visibles al público</span>
        <span v-else>Los recorridos de tu empresa NO son visibles al público</span>
      </v-tooltip>
      <!--       <h1 v-show="horario.logo" class="title gris--text mb-0">{{ horario.cooperativa }}</h1> -->
      <el-dropdown class="ma-0 pa-0">
        <div>
          <img id="v-step-0" v-show="isLogo" height="35px" :src="logo" class="avatar-logo"></img>
          <v-icon color="white">expand_more</v-icon>
        </div>
        <el-dropdown-menu slot="dropdown" class="my-2">
          <li class="item px-3">{{userEmail}}</li>
          <li class="item dropdown-divider"></li>
          <div @click="$router.push(COMPANY_DOMAIN+'/admin')">
            <el-dropdown-item>
              <el-button @click="$router.push(COMPANY_DOMAIN+'/admin')" type="text">Administración</el-button>
            </el-dropdown-item>
          </div>
          <div @click="goToSettigns" v-if="$can('read', 'settings')">
            <el-dropdown-item>
              <el-button @click="goToSettigns" type="text">Configuraciones</el-button>
            </el-dropdown-item>
          </div>
          <li class="item dropdown-divider"></li>
          <div @click="logout">
            <el-dropdown-item>
              <el-button @click="logout" type="text">Salir</el-button>
            </el-dropdown-item>
          </div>
        </el-dropdown-menu>
      </el-dropdown>
    </v-toolbar>
  </div>
</template>
<style scoped>
/*  @import '../../../static/css/style.css'*/

.el-dropdown-link {
  cursor: pointer;
  color: white;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

.avatar-logo {
  border-radius: 3px;
  vertical-align: middle;
  display: inline-block;
  overflow: hidden;
  line-height: 1;
  max-height: 35 ! important;
}

.item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

.dropdown-divider {
  height: 1px;
  margin: 8px 1px;
  background-color: #e1e4e8;
}

li {}

.logo {
  font-family: 'Montserrat', sans-serif;
  font-size: 32px;
  letter-spacing: -.07em;
  font-weight: bold;
  font-style: italic;
  color: white;
  padding: 5px
}

.menu {
  background-color: #21243d ! important;
  color: #fff;
}

</style>
<script>
import { URLWEB, APP_NAME } from "../../app.config"


require('../../../static/css/style.css')

import BuscarflyIcon from "../../../static/img/icons/buscarfly.vue"
import Logo from "../../../static/img/icons/tururuta.vue"
export default {
  components: {
    Logo,
  },
  data: () => ({
    office: '',
    APP_NAME: APP_NAME,
    COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
    logo: '',
    isLogo: true,
    userEmail: localStorage.getItem('userEmail')
  }),
  methods: {
    gotoPublicPage() {
      let priv = localStorage.getItem('private');
      //window.location.href = "https:/buscarfly.com/"+this.getDomain();
      this.$router.push(this.COMPANY_DOMAIN + '/admin/settings/profile');

    },

    getDomain() {
      return localStorage.getItem('domain');
    },
    getIcon() {
      let priv = localStorage.getItem('private');
      return priv != 'true' ? 'visibility' : 'visibility_off';
    },
    getColor() {
      let priv = localStorage.getItem('private');
      return priv != 'true' ? 'greengit' : 'gris3';
    },
    goToSettigns() {
      this.$router.push(this.COMPANY_DOMAIN + '/admin/settings/profile')
    },
    logout() {
      this.$store.dispatch('logout')
      this.session = this.$store.getters.isAuthenticated
    }
  },
  mounted() {
    this.logo = URLWEB + "upload/" + this.logo;
  },
  created() {
    this.logo = localStorage.getItem('logo') ? localStorage.getItem('logo') : 'company_default.svg';
    this.office = localStorage.getItem('office') == 'undefined' ? '' : localStorage.getItem('office');
    this.office = JSON.parse(this.office);
    this.office = this.office.office;
  }
};

</script>
