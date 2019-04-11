<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="8"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Boletería</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                      <p class="font-pha">
                        La boletería es el lugar donde vas a poder vender todos tu boletos, proceder al pago y imprimir los boletos.
                      </p>
                      <p> 
                        La boletería se ingresa por <code> Menu > Administración > Boletería > Recorridos</code>
                      </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/ticketshop/tururuta_ticketshop1.png'" max-height="450" contain></v-img>
                      <figcaption>Paso 1</figcaption>
                      <span id="bubbleTicketShop1" class="ind" style="top:12%; left:10%;">1</span>
                      <span id="bubbleTicketShop2" class="ind" style="top:12%; left:40%;">2</span>
                      <span id="bubbleTicketShop3" class="ind" style="top:12%; left:35%;">3</span>
                      <span id="bubbleTicketShop4" class="ind" style="top:12%; left:70%;">4</span>
                      <span id="bubbleTicketShop5" class="ind" style="top:52%; left:10%;">5</span> 
                      <span id="bubbleTicketShop5" class="ind" style="top:70%; left:10%;">6</span>                 
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesTicketShop"></ListBubbles>
                  </v-flex>
                  <p></p>
                  <v-flex xs12 text-xs-left mt-3>
                    <span class="headline font-weight-bold">Paso 2</span>
                  </v-flex>
                  <v-flex xs12>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/ticketshop/tururuta_ticketshop2.png'" max-height="450" contain></v-img>
                      <figcaption>Paso 2</figcaption>
                      <span id="bubbleTicketsShop1" class="ind" style="top:42%; left:50%;">1</span>
                      <span id="bubbleTicketsShop2" class="ind" style="top:20%; left:24%;">2</span>
                      <span id="bubbleTicketsShop3" class="ind" style="top:42%; left:10%;">3</span>
                      <span id="bubbleTicketsShop4" class="ind" style="top:31%; left:10%;">4</span>
                      <span id="bubbleTicketsShop5" class="ind" style="top:42%; left:30%;">5</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesTicketsShop"></ListBubbles>
                  </v-flex>
                  <p></p>
                  <v-flex xs12 text-xs-left mt-3>
                    <span class="headline font-weight-bold mt-3">Paso 3</span>
                  </v-flex>
                  <v-flex xs12>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/ticketshop/tururuta_ticketshop3.png'" max-height="450" contain></v-img>
                      <figcaption>Paso 3</figcaption>
                    </figure>
                    <p class="font-pha">
                     Este ultimo paso sirve de resumen para verificar si toda la información ingresada es correcta. Haciendo click en pagar, se abre una pantalla para imprimir los boletos. Hacer click en Enter en el teclado hasta terminar de imprimir todos los boletos. 
                    </p>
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
      bubblesTicketShop: [
        { text: '<strong>Lugar de partida</strong>', idBubble: 'bubbleTicketShop1' },
        { text: '<strong>Lugar de llegada</strong>', idBubble: 'bubbleTicketShop2' },
        { text: '<strong>Intercambio de lugares</strong>', idBubble: 'bubbleTicketShop3' },
        { text: '<strong>Fecha de salida</strong>', idBubble: 'bubbleTicketShop4' },
        { text: '<strong>Filtro por terminal</strong>', idBubble: 'bubbleTicketShop5' },
        { text: '<strong>Filtro por hora</strong>', idBubble: 'bubbleTicketShop6' },
      ],
      bubblesTicketsShop: [
        { text: '<strong>Elegir los asientos</strong>', idBubble: 'bubbleTicketsShop1' },
        { text: '<strong>Nombre completo del primer pasajero</strong>: solamente el nombre y el apellido del primer pasajero es obligatorio.', idBubble: 'bubbleTicketsShop2' },
        { text: '<strong>Correo electrónico del pasajero</strong>: permite mandar el boleto y la factura electrónica', idBubble: 'bubbleTicketsShop3' },
        { text: '<strong>Identificación</strong>', idBubble: 'bubbleTicketsShop4' },       
        { text: '<strong>Tipo de pasajero</strong>: adulto, niño, discapacitado, tercer edad', idBubble: 'bubbleTicketsShop5' },
      ],
      bubblesTicketShopPaso3: [
        { text: '<strong>Nombre y Apellido de la pasajero que quiere su factura</strong>', idBubble: 'bubbleTicketShopPaso1' },
        { text: '<strong>Cedula</strong>', idBubble: 'bubbleTicketShopPaso2' },
        { text: '<strong>Direción</strong>', idBubble: 'bubbleTicketShopPaso3' },
        { text: '<strong>Telefóno</strong>: administrador, agente, exterior.', idBubble: 'bubbleTicketShopPaso4' },
        { text: '<strong>Vale</strong>: ingresa tu codigo de vale para aplicar el descuento', idBubble: 'bubbleTicketShopPaso5' },
        { text: '<strong>Correo electrónico</strong>: permite generar una factura electrónica que será mandada a su correo', idBubble: 'bubbleTicketShopPaso6' },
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
