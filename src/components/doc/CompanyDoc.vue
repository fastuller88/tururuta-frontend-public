<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="12"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Empresa</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left mt-3>
                    <p>
                      En la página empresa podrás llenar toda la información legal ligada a tu companía, por ejemplo el nombre legal o el RUC que son informaciones necesarias para poder activar la cuenta. También poidrás añadir el correo electrónico de soporte a los pasajeros o tu número de teléfono para que te puedan contactar.
                    </p>
                    <p> 
                      Las informaciones legales de tu companía se enseña en la página <code>Menu > Configuración > Empresa</code>.
                    </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/company/tururuta_company.png'" max-height="700" contain></v-img>
                      <figcaption>Empresa</figcaption>
                      <span id="bubbleCompany1" class="ind" style="top:11%; left:40%;">1</span>
                      <span id="bubbleCompany2" class="ind" style="top:20%; left:40%;">2</span>
                      <span id="bubbleCompany3" class="ind" style="top:30%; left:40%;">3</span>
                      <span id="bubbleCompany4" class="ind" style="top:40%; left:40%;">4</span>
                      <span id="bubbleCompany5" class="ind" style="top:49%; left:40%;">5</span>
                      <span id="bubbleCompany6" class="ind" style="top:59%; left:40%;">6</span>
                      <span id="bubbleCompany7" class="ind" style="top:71%; left:40%;">7</span>
                      <span id="bubbleCompany8" class="ind" style="top:80%; left:40%;">8</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesCompany"></ListBubbles>
                  </v-flex>
                </v-layout>
              </section>
              <!-- /-------------------- AQUI TERMINA EL CONTENIDO ------------------------- -->
            </v-layout>
            <app_footer></app_footer>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
import app_menu from '../Menu'
import app_footer from './Footer'
import MenuVertical from './Menu'
import List from './List'
import ListBubbles from './ListBubbles'
import { APP_NAME, URLWEB } from '../../app.config'
require('../../../static/css/style_doc.css')
export default {
  name: 'list-place-doc',
  components: {
    app_menu,
    app_footer,
    MenuVertical,
    List,
    ListBubbles
  },
  data() {
    return {
      keyMenu: '1',
      url: URLWEB,
      bubblesCompany: [
        { text: '<strong>Nombre legal</strong>', idBubble: 'bubbleCompany1' },
        { text: '<strong>Ruc de la empresa</strong>', idBubble: 'bubbleCompany2' },
        { text: '<strong>Dirección</strong>', idBubble: 'bubbleCompany3' },
        { text: '<strong>País</strong>', idBubble: 'bubbleCompany4' },
        { text: '<strong>Número de teléfono</strong>', idBubble: 'bubbleCompany5' },
        { text: '<strong>Correo Electrónico de soporte</strong>', idBubble: 'bubbleCompany6' },
        { text: '<strong>Página web</strong>', idBubble: 'bubbleCompany7' },
        { text: '<strong>Correo para notificaciones</strong>', idBubble: 'bubbleCompany8' },
      ]
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {},
  methods: {

  },
  created() {

  },
  mouted() {

  }
};

</script>
<style>
.doc-style: {}

</style>
