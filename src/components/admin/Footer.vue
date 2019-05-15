<template>
  <div :key="footer" id="footer" class="transparent" v-if="show">
    <v-layout row wrap class="container-lg">
      <v-flex xs12 mt-5>
        <v-divider></v-divider>
      </v-flex>
      <v-flex xs12>
        <v-card flat class="transparent my-4 pb-3">
          <v-layout row wrap>
            <v-flex md1 order-md1 order-xs1></v-flex>
            <v-flex xs12 md2 py-2 text-xs-center order-xs3 order-md1>
              <router-link to="/doc/" class="link-blue">
                <span class="caption font-weight-thin">Documentación</span>
              </router-link>
            </v-flex>
            <v-flex xs12 md2 py-2 text-xs-center order-xs4 order-md2>
              <router-link to="/terms" class="link-blue">
                <span class="caption font-weight-thin">Términos</span>
              </router-link>
            </v-flex>
            <v-flex xs12 md2 py-2 text-xs-center order-md3 order-xs2>
              <!--            <span class="logonegativo">{{APP_NAME}}</span><br/> -->
              <Logo size="14px" fillColor="#c6cbd1"></Logo>
              <!-- <div class="color-texto">Hecho con <v-icon color='buscar'>favorite</v-icon> en Cuenca</div> -->
            </v-flex>
            <v-flex xs12 md2 py-2 text-xs-center order-sm4 order-xs5>
              <a href="mailto:smtp-user@example.invalid" class="link-blue">
                <span class=" caption font-weight-thin">Contactar {{APP_NAME}}</span>
              </a>
            </v-flex>
            <v-flex xs12 md2 py-2 text-xs-center order-sm5 order-xs6>
              <router-link to="/about-us" class="link-blue">
                <span class=" caption font-weight-thin">Acerca de</span>
              </router-link>
            </v-flex>
            <v-flex md1 order-md6 order-xs6></v-flex>
          </v-layout>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import facebookIco from 'vue-material-design-icons/facebook-box.vue'
import instagramIco from 'vue-material-design-icons/instagram.vue'
import twitterIco from 'vue-material-design-icons/twitter.vue'
import Logo from "../../../static/img/icons/tururuta.vue"
require('../../../static/css/style.css')
import { APP_NAME } from "../../app.config"
export default {
  components: {
    APP_NAME: APP_NAME,
    facebookIco,
    instagramIco,
    twitterIco,
    Logo
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      show: false,
      footer: 1,
    }
  },
  mounted() {
    setTimeout(() => {
      this.show = true;
    }, 1000);
  }
};

</script>
<style>
.logonegativo {
  font-family: 'Montserrat', sans-serif;
  font-size: 18px;
  letter-spacing: -.07em;
  font-weight: bold;
  font-style: italic;
  color: #c6cbd1
}

</style>
