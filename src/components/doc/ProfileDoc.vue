<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="11"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">General</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left mt-3>
                    <p>
                      En las características generales podrás cambiar toda la información que se enseña al público, por ejemplo el nombre de tu companía de transporte o tu logo. También podrás activar la visibilidad de tu empresa en la web para poder empezar a vender boletos en internet.
                    </p>
                    <p> 
                      Las informaciones generales de tu companía se enseña en la página <code>Menu > Configuración > General</code>.
                    </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/profile/tururuta_profile3.png'" max-height="700" contain></v-img>
                      <figcaption>General</figcaption>
                      <span id="bubbleProfile1" class="ind" style="top:23%; left:40%;">1</span>
                      <span id="bubbleProfile2" class="ind" style="top:43%; left:40%;">2</span>
                      <span id="bubbleProfile3" class="ind" style="top:75%; left:40%;">3</span>                      
                      <span id="bubbleProfile4" class="ind" style="top:22%; left:85%;">4</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesProfile"></ListBubbles>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/profile/tururuta_profile2.png'" max-height="700" contain></v-img>
                      <figcaption>General</figcaption>
                      <span id="bubbleProfiles1" class="ind" style="top:6%; left:20%;">1</span>
                      <span id="bubbleProfiles2" class="ind" style="top:21%; left:20%;">2</span>
                      <span id="bubbleProfiles3" class="ind" style="top:68%; left:20%;">3</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesProfiles"></ListBubbles>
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
      bubblesProfile: [
        { text: '<strong>Nombre</strong>', idBubble: 'bubbleProfile1' },
        { text: '<strong>Dominio</strong>', idBubble: 'bubbleProfile2' },
        { text: '<strong>Idioma</strong>', idBubble: 'bubbleProfile3' },
        { text: '<strong>Cambiar imagen</strong>', idBubble: 'bubbleProfile4' },
      ],
       bubblesProfiles: [
        { text: '<strong>Moneda</strong>', idBubble: 'bubbleProfiles1' },
        { text: '<strong>Zona horaria</strong>', idBubble: 'bubbleProfiles2' },
        { text: '<strong>Visibilidad</strong>', idBubble: 'bubbleProfiles3' }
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
