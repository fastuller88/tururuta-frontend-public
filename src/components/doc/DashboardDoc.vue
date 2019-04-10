<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="10"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Tablero</span>
                      <p class="mt-3">
                        En la página del tablero se puede hacer reservaciones de boletos, ver el monto ganado por el chofer, acceder a la lista de boletos de una unidad, ver las proximas salidas y ver el reporte de la venta. 
                      </p>
                      <p> 
                        Este tablero se puede acceder haciendo click en tururuta.
                      </p>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="dashboardAdminCentral">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 d->
                    <span class="headline font-weight-black">Tablero del administrador: recorridos</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/dashboard/tururuta_dashboard.png'" max-height="450" contain></v-img>
                      <figcaption>Tablero del administrador</figcaption>
                      <span id="bubbleListDashboardCentral1" class="ind" style="top:20%; left:45%;">1</span>
                      <span id="bubbleListDashboardCentral2" class="ind" style="top:23%; left:30%;">2</span>
                      <span id="bubbleListDashboardCentral3" class="ind" style="top:23%; left:65%;">3</span>
                      <span id="bubbleListDashboardCentral4" class="ind" style="top:25%; left:40%;">4</span>
                      <span id="bubbleListDashboardCentral5" class="ind" style="top:37%; left:30%;">5</span>
                      <span id="bubbleListDashboardCentral6" class="ind" style="top:10%; left:40%;">6</span>
                      <span id="bubbleListDashboardCentral7" class="ind" style="top:10%; left:80%;">7</span>
                      <span id="bubbleListDashboardCentral8" class="ind" style="top:45%; left:40%;">8</span>
                      <span id="bubbleListDashboardCentral9" class="ind" style="top:70%; left:80%;">9</span>                      
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesDashboardCentral"></ListBubbles>
                  </v-flex>
                </v-layout>
              </section>
              <section id="DashboardAdminLeft">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Tablero del administrador: boletería, planificación y rutas</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/dashboard/tururuta_dashboard.png'" max-height="350" contain></v-img>
                      <figcaption>Tablero administrador</figcaption>
                      <span id="bubbleListDashboardLeft1" class="ind" style="top:6%; left:6%;">1</span>
                      <span id="bubbleListDashboardLeft2" class="ind" style="top:6%; left:15%;">2</span>
                      <span id="bubbleListDashboardLeft3" class="ind" style="top:20%; left:6%;">3</span>
                      <span id="bubbleListDashboardLeft4" class="ind" style="top:27%; left:2%;">4</span>
                      <span id="bubbleListDashboardLeft5" class="ind" style="top:38%; left:18%;">5</span>
                      <span id="bubbleListDashboardLeft6" class="ind" style="top:44%; left:6%;">6</span>
                      <span id="bubbleListDashboardLeft7" class="ind" style="top:51%; left:2%;">7</span>
                    </figure>
                    <v-flex xs12 mt-3>
                      <ListBubbles title="En esta pantalla" :list="bubblesDashboardLeft"></ListBubbles>
                    </v-flex>
                  </v-flex>
                </v-layout>
              </section>
              <section id="DashboardAg">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Tablero del agente</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/dashboard/tururuta_dashboardag.png'" max-height="350" contain></v-img>
                      <figcaption>Tablero del agente</figcaption>
                    </figure>
                        <p class="mt-3">
                        El tablero del agente es muy similar al del administrador, el minimo cambio es que no puede acceder a las rutas y crear planificaciones. 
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
      list: [
        { name: 'Tablero Administrador: recorridos', href: 'dashboardAdminCentral' },
        { name: 'Tablero Administrador: boletería, planificación y rutas', href: 'DashboardAdminLeft' },
        { name: 'Tablero Agente', href: 'DashboardAg' }

      ],
      bubblesDashboardCentral: [
        { text: '<strong>Nombre de la ruta</strong>', idBubble: 'bubbleListDashboardCentral1' },
        { text: '<strong>Número de la unidad</strong>', idBubble: 'bubbleListDashboardCentral2' },
        { text: '<strong>Ganancias</strong>', idBubble: 'bubbleListDashboardCentral3' },
        { text: '<strong>Número de pasajeros</strong>', idBubble: 'bubbleListDashboardCentral4' },
        { text: '<strong>Hora de salida de la unidad </strong>', idBubble: 'bubbleListDashboardCentral5' },
        { text: '<strong>Buscar un horario</strong>', idBubble: 'bubbleListDashboardCentral6' },
        { text: '<strong>Calendario</strong>: haciendo click puedes cambiar el día que se enseña en el tablero', idBubble: 'bubbleListDashboardCentral7' },
        { text: '<strong>Lista de pasajeros</strong>: haciendo click te permite ver la lista de pasajeros para este recorrido y imprimirla.', idBubble: 'bubbleListDashboardCentral8' },
          { text: '<strong>Reporte de las ventas del día</strong>', idBubble: 'bubbleListDashboardCentral9' }
      ],
      bubblesDashboardLeft: [
        { text: '<strong>Recorrido:</strong> Haz click para buscar un tour para la compra', idBubble: 'bubbleListDashboardLeft1' },
        { text: '<strong>Boletos</strong>: en esta sección se consulta los boletos, se reimprime un boleto, se cancela uno o se da un vale.', idBubble: 'bubbleListDashboardLeft2' },
        { text: '<strong>Buscar una planificación</strong>', idBubble: 'bubbleListDashboardLeft3' },
        { text: '<strong>Planificación</strong>: Haz click para poder editar tu planificación. Este rol es dedicado al administrador.', idBubble: 'bubbleListDashboardLeft4' },
        { text: '<strong>Crear nueva ruta</strong>', idBubble: 'bubbleListDashboardLeft5' },
        { text: '<strong>Buscar ruta</strong>', idBubble: 'bubbleListDashboardLeft6' },
        { text: '<strong>Ruta</strong>: haz click para modificar datos de tu ruta', idBubble: 'bubbleListDashboardLeft7' }
      ],
      bubblesDashboardAg: [
        { text: '<strong>Recorrido:</strong> Haz click para buscar a cualquier tour para la compra', idBubble: 'bubbleListDashboardAg1' },
        { text: '<strong>Boletos</strong>: en esta sección se consulta los boletos, se reimprime un boleto, se cancela uno o se da un vale.', idBubble: 'bubbleListDashboardAg2' },
        { text: '<strong>Nombre de la ruta</strong>', idBubble: 'bubbleListDashboardAg3' },
        { text: '<strong>Número de la unidad</strong>', idBubble: 'bubbleListDashboardAg4' },
        { text: '<strong>Ganancias</strong>', idBubble: 'bubbleListDashboardAg5' },
        { text: '<strong>Número de pasajeros</strong>', idBubble: 'bubbleListDashboardAg6' },
        { text: '<strong>Buscar un horario</strong>', idBubble: 'bubbleListDashboardAg7' },
        { text: '<strong>Lista de pasajeros</strong>: haciendo click te permite ver la lista de pasajeros para este recorrido y imprimirla.', idBubble: 'bubbleListDashboardAg8' }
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
