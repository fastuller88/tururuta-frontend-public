<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="6"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Planificaciones</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                      <p>
                        Una planificación es un grupo de recorridos durante un tiempo dado. Tener una planificación es indispensable para poder vender boletos. 
                      </p>
                      <p> 
                        Las planificaciones se enseñan en la página <code> Menu > Administración > Recorridos > Planificaciones</code>.
                    </p>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="newTimeTable">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nueva planificación</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Si tus salidas son recurrentes, se recomienda crear plantillas y aplicarlas; si solo son recorridos que no aplican patrones, se pueden crear recorridos específicos. Se recomienda crear planificaciones mensuales, bimensuales, trimestrales etc... Las planificaciones con muchos recorridos podrían ser complicadas de mantener.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo1.png'" max-height="350" contain></v-img>
                      <figcaption>Primer paso de creación de planificación</figcaption>
                    </figure>
                    <p class="font-pha">
                      Hacer click en Nueva Planificación, escribir el nombre de la planificación, y luego hacer click en el botón guardar.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo.png'" max-height="350" contain></v-img>
                      <figcaption>Segundo paso de creación de planificación</figcaption>
                    </figure>
                    <p class="font-pha">
                      Esta es la página del Calendario. Arrastra sobre los días del calendario en los que quieras aplicar una plantilla.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo2.png'" max-height="350" contain></v-img>
                      <figcaption>Tercer paso de creación de planificación</figcaption>
                    </figure>
                    <p class="font-pha">
                      Se abrirá esta pantalla. Hacer click en plantilla y elegir la que quieres aplicar. Si quieres aplicar varias plantillas a la vez, tendrás que repetir la operación todas las veces que necesites.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo4.png'" max-height="350" contain></v-img>
                      <figcaption>Cuarto paso de creación de planificación</figcaption>
                    </figure>
                    <p class="font-pha">
                      Para aplicar solamente un recorrido, hacer click en el día y hacer click en planificar en la ventanilla que se abre; también se puede abrir haciendo doble click sobre este mismo día.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo5.png'" max-height="350" contain></v-img>
                      <figcaption>Quinto paso de creación de planificación</figcaption>
                    </figure>
                    <p class="font-pha">
                      Hacer click sobre el plus para añadir un recorrido. Llenar todos los campos y haz click sobre el diskette para guardar el nuevo turno. Si todavía no sabes que unidad va a salir, podrás añadirlo más tarde.
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <section id="mylistTimeTable">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mi lista de planificaciones</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos.png'" max-height="350" contain></v-img>
                      <figcaption>Lista de planificaciones</figcaption>
                      <span id="bubbleListTimeTable1" class="ind" style="top:80%; left:68%;">1</span>
                      <span id="bubbleListTimeTable2" class="ind" style="top:80%; left:73%;">2</span>
                      <span id="bubbleListTimeTable3" class="ind" style="top:80%; left:77%;">3</span>
                      <span id="bubbleListTimeTable4" class="ind" style="top:20%; left:25%;">4</span>
                      <span id="bubbleListTimeTable5" class="ind" style="top:12%; left:73%;">5</span>
                      <span id="bubbleListTimeTable6" class="ind" style="top:12%; left:20%;">6</span>
                      <span id="bubbleListTimeTable7" class="ind" style="top:10%; left:60%;">7</span>
                    </figure>
                    <v-flex xs12 mt-3>
                      <ListBubbles title="En esta pantalla" :list="bubblesListTimeTable"></ListBubbles>
                    </v-flex>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myCalendar">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mi calendario</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo2.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal del calendario</figcaption>
                    </figure>
                    <p class="mt-3">
                      En esta página puedes:
                    </p>
                    <ul>
                      <li>Aplicar una plantilla</li>
                      <li>Eliminar los horarios de un día</li>
                      <li>Eliminar los horarios de varios días</li>
                    </ul>
                    <p id="aplicateTemplate">
                      <h3>Aplicar una plantilla</h3>
                    </p>
                    <p class="font-pha">
                      Para aplicar una plantilla puedes hacer click un día en la plantilla o hacer un click y arrastrar para poder aplicarla a varios días.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo3.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal del calendario</figcaption>
                    </figure>
                    <p>
                      Una vez que se aplicó, este pop-up aparece. Se tiene que elegir una plantilla y luego hacer click Aplicar plantilla.
                    </p>
                    <p></p>
                    <p id="deleteTimeTables">
                      <h3>Eliminar varios días</h3>
                    </p>
                    <p>
                      Solo se puede eliminar los recorridos que están por venir y los que no tienen reservaciones. Arrastrar varios días y hacer click en eliminar.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_eliminardia.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal del calendario</figcaption>
                    </figure>
                    <p id="deleteTimetable">
                      <h3>Eliminar los recorridos de un día</h3>
                    </p>
                    <p>
                      Solo se puede eliminar los recorridos que están por venir y los que no tienen reservaciones. Hacer click sobre un día y hacer click en eliminar.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_nuevo4.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal del calendario</figcaption>
                    </figure>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myTimeTable">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mi planificación</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p>
                      Para ir a esta pantalla se tiene que hacer click en un día en el calendario.
                    </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/recorridos/tururuta_recorridos_editar.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de la planificación de un día</figcaption>
                      <span id="bubblemyTimeTable1" class="ind" style="top:75%; left:5%;">1</span>
                      <span id="bubblemyTimeTable2" class="ind" style="top:58%; left:85%;">2</span>
                      <span id="bubblemyTimeTable3" class="ind" style="top:40%; left:50%;">3</span>
                      <span id="bubblemyTimeTable4" class="ind" style="top:40%; left:55%;">4</span>
                      <span id="bubblemyTimeTable5" class="ind" style="top:40%; left:90%;">5</span>
                      <span id="bubblemyTimeTable6" class="ind" style="top:40%; left:74%;">6</span>
                      <span id="bubblemyTimeTable7" class="ind" style="top:40%; left:10%;">7</span>
                      <span id="bubblemyTimeTable8" class="ind" style="top:40%; left:30%;">8</span>
                      <span id="bubblemyTimeTable9" class="ind" style="top:40%; left:45%;">9</span>
                    </figure>
                    <v-flex xs12 mt-3>
                      <ListBubbles title="En esta pantalla" :list="bubblesmyTimeTable"></ListBubbles>
                    </v-flex>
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
        { name: 'Nueva planificación', href: 'newTimeTable' },
        { name: 'Lista de planificaciones', href: 'mylistTimeTable' },
        { name: 'Calendario', href: 'myCalendar' },
        { name: 'Aplicar plantilla', href: 'aplicateTemplate' },
        { name: 'Eliminar varios recorridos', href: 'deleteTimeTables' },
        { name: 'Eliminar un recorrido de un dia', href: 'deleteTimetable' },
        { name: 'Planificación de un día', href: 'myTimeTable' }

      ],
      bubblesListTimeTable: [
        { text: '<strong>Editar:</strong> editar haciendo click en el lapiz', idBubble: 'bubbleListTimeTable1' },
        { text: '<strong>Archivar</strong>: permite guardar las planificaciones cuando ya no se utilizan. Solo se pueden archivar cuando ya no hay tours pendientes.', idBubble: 'bubbleListTimeTable2' },
        { text: '<strong>Eliminar</strong>: la función Eliminar solo se puede utilizar cuando las planificaciones están vacías. Se visualiza en ves de la función archivar', idBubble: 'bubbleListTimeTable3' },
        { text: '<strong>Archivados</strong>: liste de planificaciones ya archivadas', idBubble: 'bubbleListTimeTable4' },
        { text: '<strong>Nueva Planificación</strong>: crear un nueva planificación haciendo clic', idBubble: 'bubbleListTimeTable5' },
        { text: '<strong>Buscar planificación</strong> ', idBubble: 'bubbleListTimeTable6' },
        { text: '<strong>Número de planificaciones</strong>: total de planificaciones creadas', idBubble: 'bubbleListTimeTable7' }
      ],
      bubblesmyTimeTable: [
        { text: '<strong>Añadir un recorrido</strong> haz click en el plus, y luego añadir toda la información que se necesita. Cuando llenaste los campos, tienes que hacer click en el diskette para guardar tu recorrido.', idBubble: 'bubblemyTimeTable1' },
        { text: '<strong>Eliminar un recorrido</strong>', idBubble: 'bubblemyTimeTable2' },
        { text: '<strong>Asignar una unidad de transporte</strong>: elige la unidad que sale a este horario. Hacer click el dikette para guardar el cambio.', idBubble: 'bubblemyTimeTable3' },
        { text: '<strong>Cambiar una unidad de transporte</strong>: De la misma manera que asignar una unidad, hacer click en el cuadro de la unidad y elegir la nueva unidad. Hacer click en el diskette. Un correo electrónico se mandará automáticamente a sus clientes que ya tienen comprado sus boletos.', idBubble: 'bubblemyTimeTable4' },
        { text: '<strong>Ver la lista de pasajeros de un recorrido</strong>: Haz click para ver la lista de pasajeros. En la pantalla que se abre puedes imprimir la lista, ver el monto total de las ventas y cancelar un boleto. De igual manera puede ver esta lista en el tablero principal.', idBubble: 'bubblemyTimeTable5' },
        { text: '<strong>Overbooking</strong>: activa el overbooking cuando son horarios de alta demanda para vender más boletos de los que existen.', idBubble: 'bubblemyTimeTable6' },
        { text: '<strong>Horario</strong>: escribe el horario de salida de tu unidad de transporte.', idBubble: 'bubblemyTimeTable7' },
        { text: '<strong>Ruta</strong>: elige una ruta que ya ingresaste. ', idBubble: 'bubblemyTimeTable8' },
        { text: '<strong>Precio</strong>: elige un grupo de precio en la lista.', idBubble: 'bubblemyTimeTable9' }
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
