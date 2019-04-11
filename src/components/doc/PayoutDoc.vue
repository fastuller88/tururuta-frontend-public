<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="13"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section>
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Métodos de pago</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left mt-3>
                   <p>
                     En la página de métodos de pago puedes poner toda la información relativa a tu cuenta bancaria que es necesaria para empezar la venta en línea. 
                   </p>
                   <p> 
                      Las informaciones sobre la cuenta bancaría de tu companía se enseña en la página <code> Menu > Configuración > Métodos de pago</code>.
                   </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/payout/tururuta_payout.png'" max-height="450" contain></v-img>
                      <figcaption>Métodos de pago</figcaption>
                      <span id="bubbleListPayout1" class="ind" style="top:28%; left:30%;">1</span>
                      <span id="bubbleListPayout2" class="ind" style="top:42%; left:30%;">2</span>
                      <span id="bubbleListPayout3" class="ind" style="top:55%; left:30%;">3</span>
                      <span id="bubbleListPayout4" class="ind" style="top:69%; left:30%;">4</span>                     
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesPayout"></ListBubbles>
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
      bubblesPayout: [
        { text: '<strong>Institución financiera</strong>', idBubble: 'bubbleListPayout1' },
        { text: '<strong>Tipo de cuentas</strong>', idBubble: 'bubbleListPayout2' },
        { text: '<strong>Beneficiario</strong>', idBubble: 'bubbleListPayout3' },
        { text: '<strong>Número de la cuenta</strong>', idBubble: 'bubbleListPayout4' }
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
