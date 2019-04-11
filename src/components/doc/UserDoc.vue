<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="7"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 d->
                    <span class="display-1 font-weight-black">Usuarios</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left mt-3>
                    <p> 
                      Tus usuarios se enseñan en la página <code> Menu > Administración > Usuarios > Mis Usuarios</code>.
                    </p>
                   <p>
                      Un usuario es cada persona que interactúa con la tienda. Existen diferentes tipos de usuarios:
                   </p>
                   <p></p>
                   <ul class="mb-3">
                      <li><strong>Administrador</strong>: los administradores tienen permitido de realizar cualquier tarea, incluzo cambiar la cuenta bancaria. Asigna este rol a alguien en quien confias.</li>
                      <li><strong>Agente</strong>: asigna est rol a un agente de oficina. Puede vender, cancelar un boleto y dar un vale; también puede asignar y cambiar un bus.</li>
                      <li><strong>Externo</strong>: practica ventas de post-pago, puede vender y cancelar boletos. </li>
                    </ul>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/usuarios/tururuta_usuario1.png'" max-height="450" contain></v-img>
                      <figcaption>Pantalla general de usuarios</figcaption>
                      <span id="bubbleUser1" class="ind" style="top:20%; left:85%;">1</span>
                      <span id="bubbleUser2" class="ind" style="top:55%; left:87%;">2</span>
                      <span id="bubbleUser3" class="ind" style="top:55%; left:78%;">3</span>
                      <span id="bubbleUser4" class="ind" style="top:48%; left:15%;">4</span>
                      <span id="bubbleUser5" class="ind" style="top:48%; left:30%;">5</span>
                      <span id="bubbleUser6" class="ind" style="top:48%; left:40%;">6</span>
                      <span id="bubbleUser7" class="ind" style="top:48%; left:5%;">7</span>
                      <span id="bubbleUser8" class="ind" style="top:20%; left:12%;">8</span>                      
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesUser"></ListBubbles>
                  </v-flex>
                  <p></p>
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Crear nuevo usuario</span>
                  </v-flex>
                  <v-flex xs12>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/usuarios/tururuta_usuario.png'" max-height="450" contain></v-img>
                      <figcaption>Pantalla de nuevo usuario</figcaption>
                      <span id="bubbleUsernew1" class="ind" style="top:25%; left:25%;">1</span>
                      <span id="bubbleUsernew2" class="ind" style="top:35%; left:25%;">2</span>
                      <span id="bubbleUsernew3" class="ind" style="top:35%; left:50%;">3</span>
                      <span id="bubbleUsernew4" class="ind" style="top:35%; left:80%;">4</span>
                      <span id="bubbleUsernew5" class="ind" style="top:45%; left:25%;">5</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesUserNew"></ListBubbles>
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
      bubblesUser: [
        { text: '<strong>Nuevo usuario</strong>', idBubble: 'bubbleUser1' },
        { text: '<strong>Eliminar usuario</strong>', idBubble: 'bubbleUser2' },
        { text: '<strong>Editar usuario</strong>', idBubble: 'bubbleUser3' },
        { text: '<strong>Tipo de usuario</strong>: administrador, agente, exterior.', idBubble: 'bubbleUser4' },
        { text: '<strong>Nombre del agente</strong>', idBubble: 'bubbleUser5' },
        { text: '<strong>Correo electrónico</strong>', idBubble: 'bubbleUser6' },
        { text: '<strong>Estado</strong>: activo si el usuario ya activo su cuenta, o pendiente si todavía no lo hizo', idBubble: 'bubbleUser7' },
        { text: '<strong>Buscar un usuario</strong>', idBubble: 'bubbleUser8' }
      ],
      bubblesUserNew: [
        { text: '<strong>Tipo de usuario</strong>: administrador, agente, exterior.', idBubble: 'bubbleUsernew1' },
        { text: '<strong>Nombre del agente</strong>', idBubble: 'bubbleUsernew2' },
        { text: '<strong>Correo electrónico</strong>: un mensaje de confirmación será mandado a su agente para que configure su cuenta. ', idBubble: 'bubbleUsernew3' },
        { text: '<strong>Teléfono</strong>: para poder llamar a tus agentes.', idBubble: 'bubbleUsernew4' },
        { text: '<strong>Oficina</strong>: cada oficina tiene un tablero diferente que permite tener salidas que les corresponden.', idBubble: 'bubbleUsernew5' }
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
