<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md >
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="1"></MenuVertical>
          </v-flex>
          <v-flex md9 xs12>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Lugares</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <p>
                      Un lugar puede ser tus oficinas o lugares donde suben y bajan pasajeros como los terminales terrestres, las paradas etc. .
                    </p>
                    <p> 
                      Los lugares se enseñan en la página <code>Menu > Administración > Lugares</code>.
                     </p>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="newPlace">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nuevo lugar</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Se recomienda crear todos los lugares donde suben y bajan pasajeros, paradas fijas en terminales o en la calle, y lugares de importancia turística; por ejemplo, si tu ruta es Cuenca-Guayaquil pasando por el parque Nacional Cajas sería interesante que pongas una parada en el parque Nacional Cajas.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/lugar/tururuta_pantallaprincadmin.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de la administración</figcaption>
                    </figure>
                    <p class="mt-3">
                      Se tiene que hacer click en Nuevo en <code>Menu > Administración > Lugares</code>.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/lugar/tururuta_lugar_nuevo1.png'" max-height="350" contain></v-img>
                      <figcaption>Primer paso de creación de lugar</figcaption>
                    </figure>
                    <p class="font-pha">
                      Tienes que escribir el lugar que quieres añadir. Si es un terminal terrestre o un aeropuerto, empezar la busqueda con estos términos; si no se encuentra el lugar, buscar solamente la ciudad donde se encuentra la parada. Una vez el mapa ubicado en el lugar correcto (si no es el caso, deslizar el mapa hasta el lugar deseado), hacer click sobre el mapa en el lugar exacto.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/lugar/tururuta_lugar_nuevo2.png'" max-height="350" contain></v-img>
                      <figcaption>Segundo paso de creación de lugar</figcaption>
                    </figure>
                    <p class="font-pha">
                      Una vez que hiciste click en el mapa, aparece este icono naranja. Se puede hacer click en en otro lado si no estás en el lugar correcto. Luego, tienes que llenar la información de la dirección. Primero, eliges el tipo de lugar, es decir si es un terminal terrestre, aeropuerto, parada, oficina, o estación de tren. Segundo, nombres el lugar que se añadió. Y finalmente, pones una descripción corta del lugar de tu salida, como la calle, o el piso y el andén o rango de andenes de tu parada.
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myPlaces">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mis lugares</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Para acceder a la pantalla siguiente tienes que hacer click en Mis Lugares en <code>Menu > Administración > Lugares</code>.
                    </p>
                    <figure class="screenshot">
                      <v-img :src="url+'static/img/doc/lugar/tururuta_lugar_mislugares.png'" max-height="450" contain></v-img>
                      <figcaption>Lista de planificaciones</figcaption>
                      <span id="bubblePlace1" class="ind" style="top:25%; left:45%;">1</span>
                      <span id="bubblePlace2" class="ind" style="top:30%; left:45%;">2</span>
                      <span id="bubblePlace3" class="ind" style="top:12%; left:20%;">3</span>
                      <span id="bubblePlace4" class="ind" style="top:12%; left:80%;">4</span>
                    </figure>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <ListBubbles title="En esta pantalla" :list="bubblesPlace"></ListBubbles>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="mt-3">
                      <span class="headline font-weight-bold">Editar o eliminar lugares</span>
                    </p>
                    <p id="editPlace">
                      <h3>Editar</h3>
                    </p>
                    <p class="font-pha">
                      Editar un lugar es necesario cuando tus paradas se mueven o cuando cambias de lugar tu oficina, o cuando, simplemente, te equivocaste de lugar cuando lo creaste. Cuando el lugar que quieres modificar ya está ingresado en rutas que utilizas, la dirección del lugar se modificará automáticamente en tus rutas.
                    </p>
                    <p>
                      En la pantalla de Mis lugares hacer click en Editar.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/lugar/tururuta_lugar_editar.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla de edición de lugares</figcaption>
                    </figure>
                    <p class="mt-3">
                      En esta pantalla puedes cambiar la dirección haciendo click en el mapa, cambiar el tipo de lugar, el nombre o la descripción. Una vez que terminaste tienes que hacer click en el botón Actualizar.
                    </p>
                    <p></p>
                    <p id="deletePlace">
                      <h3>Eliminar</h3>
                    </p>
                    <p>
                      En Mis Lugares hacer click en Eliminar. Te aparecerá un mensaje de aviso de eliminación de tu lugar, tendrás que hacer click en el botón Aceptar.
                    </p>
                    <p class="font-pha">
                      No se recomienda eliminar un lugar que se utiliza todavía porque, provocará varios problemas a la hora de la reservación de boletos. Primero tendrías que editar las rutas que contienen el lugar que quieres eliminar, luego, cambiar la planificación de recorridos y por fin eliminar el lugar deseado.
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
      bubblesPlace: [
        { text: '<strong>Editar</strong>', idBubble: 'bubblePlace1' },
        { text: '<strong>Eliminar</strong>', idBubble: 'bubblePlace2' },
        { text: '<strong>Buscar lugar</strong>', idBubble: 'bubblePlace3' },
        { text: '<strong>Nuevo lugar</strong>', idBubble: 'bubblePlace4' },

      ],
      list:[
        {name: 'Nuevo lugar', href:'newPlace'},
        {name: 'Mis lugares', href:'myPlaces'},
        {name: 'Editar', href:'editPlace'},
        {name: 'Eliminar', href:'deletePlace'},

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
