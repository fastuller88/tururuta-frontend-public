<template>
  <div id="footer">
    <v-container  grid-list-lg fluid fill-height class="footer">
      <v-layout
        row
        wrap
        mx-auto
        class="container-footer"
      >
        <v-flex md1></v-flex>
        <v-flex xs12 sm12 md2 mb-5 pr-3>
          <router-link to="/" class="link-blue">
         <Logo size="18px" fillColor="#5468ff"></Logo>
          <br />
         </router-link>
           © 2017 <br/>

           <!-- <div class="subheading highlighted color-texto">Hecho con <v-icon color='buscar'>favorite</v-icon> en Cuenca</div> -->
        </v-flex>
        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted textpres2--text">Empresa</span>
          <ul class="mt-4">
              <li><router-link to="/about-us">Acerca de {{APP_NAME}}</router-link></li>
              <li><router-link to="/terms">Términos del servicio</router-link></li>
              <!-- <li><router-link to="/infocom">Empresas Asociadas</router-link></li>    -->
              <!-- <li><a href="/terms">Políticas y privacidad</a></li> -->
          </ul>
        </v-flex>

        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted textpres2--text ">Saber más</span>
          <ul class="mt-4">
              <li><router-link to="/features">Características</router-link></li>
              <li><router-link to="/doc/">Documentación</router-link></li>
          </ul>
        </v-flex>

        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted textpres2--text ">Transportistas</span>
          <ul class="mt-4">
              <li><router-link to="/faq">Preguntas frecuentes</router-link></li>
              <li><a href="https://www.buscarfly.com">Venta de boletos con Buscarfly</a></li>
              <!-- <li><router-link to="/infocom">Preguntas frecuentes</router-link></li>     -->
          </ul>
        </v-flex>


        <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted textpres2--text ">Contacto</span>
          <ul class="mt-4">
              <li>
              <a href="mailto:smtp-user@example.invalid">
                <span class="colorlogo--text highlighted">Contactar {{APP_NAME}}</span>
              </a><br/>                
              <span>+593983802060</span><br/>
              <span>Cuenca, Ecuador</span>
              </li>
              <li>
                <facebookIco class="icon"/>
                <instagramIco class="icon"/>
                <twitterIco class="icon"/>
              </li>

          </ul>
        </v-flex>

        <v-flex md1></v-flex>
      </v-layout>
    </v-container>
  </div>
</template>


<style scoped>
  .footer{
/*    box-shadow: 0 -85px 50px rgba(0,0,0,0.025);*/
    padding-top:80px;
    padding-bottom: 40px;
    margin: auto;
    max-height:100%;
  }


  .logonegativo{
    font-family: 'Montserrat', sans-serif;
    font-size: 25px;
    letter-spacing: -.07em;
    font-weight: bold;
    font-style: italic;
    color: #5468FF
  }
  a:hover{
    color:#5151c9 !important;
    text-decoration: none;
  }
  a{
    color: #586069 !important;
    text-decoration: none;
  }

  ul, ol{
    padding-left: 0;
    margin-top: 0px;
    margin-bottom: 7px;
  }
  li {
      display: list-item;
      text-align: -webkit-match-parent;
      padding-left: 0;
      margin-bottom: 4px;
      margin-top: 10px;
      list-style: none;
  }
  .highlighted {
    font-weight: bold;
    font-size: 100;
  }
  .container-footer{
    max-width: 1215px
  }
</style>

<script>
  import {APP_NAME } from "../app.config"
  import facebookIco from 'vue-material-design-icons/facebook-box.vue'
  import instagramIco from 'vue-material-design-icons/instagram.vue'
  import twitterIco from 'vue-material-design-icons/twitter.vue'
  import Logo from "../../static/img/icons/tururuta.vue"
  require('../../static/css/style.css')
  export default {
    components: {
      facebookIco,
      instagramIco,
      twitterIco,
      Logo
    },
    data(){
      return{
        APP_NAME: APP_NAME
      }
    }
  }
</script>