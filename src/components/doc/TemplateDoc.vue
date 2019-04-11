<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md >
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="5"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Plantillas</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <p>
                     Una plantilla es un grupo de recorridos, es decir un grupo de rutas, a fechas y horas dadas.
                    </p>
                    <p> 
                      Las plantillas se enseñan en la página <code>Menu > Administración > Plantillas</code>.
                    </p>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="newTemplate">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nueva plantilla</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Una plantilla es útil cuando tus horarios se repiten en el tiempo. Por ejemplo, si cada día un bus Cuenca Quito sale cuatro veces siempre a la misma hora, es recomendable crear una plantilla de día. Se recomienda crear plantillas por ciudad de salida.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/plantilla/tururuta_plantilla_nuevo1.png'" max-height="350" contain></v-img>
                      <figcaption>Primer paso de creación de plantillas</figcaption>
                    </figure>
                    <p class="font-pha">
                      Hacer click en nueva plantilla.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/plantilla/tururuta_plantilla_nuevo2.png'" max-height="350" contain></v-img>
                      <figcaption>Segundo paso de creación de rutas</figcaption>
                    </figure>
                    <p class="font-pha">
                      Escribir el nombre para identificar la plantilla. Llenar las horas de salida, las rutas correspondientes, el grupo de precio que se quiere aplicar. Si quieres añadir otras horas, haz click en el botón plus.
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myTemplate">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mis plantillas</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure>
                      <v-img :src="url+'static/img/doc/plantilla/tururuta_plantilla.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de Mis plantillas</figcaption>
                    </figure>
                    <p class="mt-3">
                      En esta página puedes:
                    </p>
                    <ul class="mb-3">
                      <li>Editar una plantilla</li>
                      <li>Eliminar una plantilla</li>
                      <li>Buscar una plantilla en la lista</li>
                      <li>Crear una nueva plantilla</li>
                      <li>Ver la cantidad de plantillas que tienes registrado</li>
                    </ul>
                    <p>
                      <span class="headline font-weight-bold">Editar o eliminar plantillas</span>
                    </p>
                    <p id="editRoute">
                      <h3>Editar</h3>
                    </p>
                    <p class="font-pha">
                      En edición de rutas puedes:                     
                    </p>
                    <ul>
                      <li>Cambiar el nombre de tu plantilla</li>
                      <li>Agregar un recorrido</li>
                      <li>Eliminar un recorrido</li>
                    </ul>
                    <p>
                      Haciendo click sobre tu plantilla, se abre un menu, haz click sobre EDITAR. Cada modificación con los recorridos tienen que ser guardados haciendo click en el diskette verde. Cuando se cambia el nombre se guarda automáticamente.
                    </p>
                    <p></p>
                    <p id="deleteTemplate">
                      <h3>Eliminar</h3>
                    </p>
                    <p>
                      Eliminar una plantilla puede ser útil cuando ya no se utiliza. Si todavía esta en una planificación, no pasará nada si se elimina, los horarios que están en la planificación seguirán ahí. Si se elimina una plantilla ya no se podrá recuperar.
                    </p>
                    <p class="font-pha">
                      Hacer click en la plantilla que deseas eliminar, aparece el menú, y hacer click en el botón rojo Eliminar. 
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
import { APP_NAME, URLWEB } from '../../app.config'
require('../../../static/css/style_doc.css')
export default {
  name: 'list-place-doc',
  components: {
    app_menu,
    app_footer,
    MenuVertical,
    List
  },
  data() {
    return {
      keyMenu: '1',
      url: URLWEB,
      list:[
        {name: 'Nueva plantilla', href:'newTemplate'},
        {name: 'Mis plantillas', href:'myTemplate'},
        {name: 'Editar', href:'editTemplate'},
        {name: 'Eliminar', href:'deleteTemplate'},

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
