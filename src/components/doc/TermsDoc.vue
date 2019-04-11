<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="14"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Términos del servicio</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left mt-3>
                    <p> 
                      Los términos de servicio de tu companía se enseña en la página <code>Menu > Configuración > Términos de servicio</code>.
                    </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/terms/tururuta_terms.png'" max-height="700" contain></v-img>
                    </figure>
                  </v-flex>
                    <p>La página términos del servicio te ofrece un interfaz para poder escribir todas las obligaciones que tiene que cumplir el pasajero subiendo en una unidad tuya; por ejemplo, la prohibición de animales a bordo o la obligación de venir 10 minutos antes la hora de salida.</p>
                    <p>Este texto será visible por los pasajeros. Asímismo, tiene que ser bien redactado y con un buen diseño para que tu cliente pueda entender fácilmente los términos de tu empresa.</p>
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
      bubblesT: [
        { text: '<strong>Nombre</strong>', idBubble: 'bubbleProfile1' },
        { text: '<strong>Dominio</strong>', idBubble: 'bubbleProfile2' },
        { text: '<strong>Idioma</strong>', idBubble: 'bubbleProfile3' },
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
