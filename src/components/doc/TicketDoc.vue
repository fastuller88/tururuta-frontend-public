<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="9"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Consulta de boletos</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                      <p>
                        La página de consulta de boletos permite imprimir listas de pasajeros, reimprimir, cancelar o buscar un boleto.
                      </p>
                      <p> 
                        La página de consulta de boletos se ingresa por <code> Menu > Admininstración > Boletería > Boletos</code>.
                      </p>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="Ticketprinc">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 d->
                    <span class="display-1 font-weight-black">Lista de boletos</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/ticket/tururuta_ticket.png'" max-height="450" contain></v-img>
                      <figcaption>Pantalla principal de boletos</figcaption>
                      <span id="bubbleTicket1" class="ind" style="top:20%; left:1%;">1</span>
                      <span id="bubbleTicket2" class="ind" style="top:8%; left:93%;">2</span>
                      <span id="bubbleTicket3" class="ind" style="top:8%; left:1%;">3</span>
                      <span id="bubbleTicket4" class="ind" style="top:8%; left:15%;">4</span>
                      <span id="bubbleTicket5" class="ind" style="top:48%; left:93%;">5</span> 
                      <span id="bubbleTicket6" class="ind" style="top:48%; left:4%;">6</span>                  
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesTicket"></ListBubbles>
                  </v-flex>
                </v-layout>
              </section>
              <section id="TicketCancel">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Cancelación o edición de boletos</span>
                  </v-flex>
                  <v-flex xs12>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/ticket/tururuta_ticket_cancel.png'" max-height="450" contain></v-img>
                      <figcaption>Pantalla de cancelación y modificación de boletos</figcaption>
                      <span id="bubbleTicketCancel1" class="ind" style="top:62%; left:25%;">1</span>
                      <span id="bubbleTicketCancel2" class="ind" style="top:85%; left:25%;">2</span>
                      <span id="bubbleTicketCancel3" class="ind" style="top:85%; left:60%;">3</span>
                      <span id="bubbleTicketCancel4" class="ind" style="top:39%; left:25%;">4</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesTicketCancel"></ListBubbles>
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
      list:[
        {name: 'Lista de boletos', href:'Ticketprinc'},
        {name: 'Cancelación o edición de boletos', href:'TicketCancel'},
      ],
      bubblesTicket: [
        { text: '<strong>Filtros</strong>: por número de boleto, fecha de reserva, trayecto, momento de partida, bus, nombre del pasajero o agente que hizo la compra', idBubble: 'bubbleTicket1' },
        { text: '<strong>Impresión de la lista</strong>', idBubble: 'bubbleTicket2' },
        { text: '<strong>Valor total de los boletos de la lista</strong>', idBubble: 'bubbleTicket3' },
        { text: '<strong>Número de boletos de la lista</strong>: administrador, agente, exterior.', idBubble: 'bubbleTicket4' },
        { text: '<strong>Cancelación o edición del boleto</strong>', idBubble: 'bubbleTicket5' },
        { text: '<strong>Reimpresión del boleto</strong>', idBubble: 'bubbleTicket6' },
      ],
      bubblesTicketCancel: [
        { text: '<strong>Nombre y Apellido del pasajero</strong>: administrador, agente, exterior.', idBubble: 'bubbleTicketCancel1' },
        { text: '<strong>Correo electrónico</strong>', idBubble: 'bubbleTicketCancel2' },
        { text: '<strong>Tipo de pasajero</strong>: el tipo de pasajero no se puede editar, se muestra aquí a titulo de información.', idBubble: 'bubbleTicketCancel3' },
        { text: '<strong>Monto del vale</strong>', idBubble: 'bubbleTicketCancel4' }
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
