<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md >
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="4"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 d->
                    <span class="display-1 font-weight-black">Unidad de transporte</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <p> 
                      Una unidad de transporte es un vehículo que puede ser un tren, un bus, una buseta, un carro, un avión o un bote.
                    </p>                      
                    <p> 
                      Tus unidades de transporte se enseñan en la página <code>Menu > Administración > Unidades de transporte > Mis unidades</code>.
                    </p>
                    <List title="En esta página" :list="list"></List>

                  </v-flex>
                </v-layout>
              </section>
              <section id="newTransport">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nueva unidad de transporte</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                        Las unidades son todos tus transportes. Cuando se crea una cuenta, se crea automáticamente una unidad que se llama Default, tiene 8 asientos. La puedes modificar o eliminar si quieres. Puedes también crear una unidad Temporal que se utiliza cuando todavía no sabes que unidad va a salir. Eso permite empezar a vender boletos con más anticipación. 
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/unidad/tururuta_unidad_nuevo1.png'" max-height="350" contain></v-img>
                      <figcaption>Primer paso de creación de unidad de transporte</figcaption>
                    </figure>
                    <p class="font-pha mt-3">
                      Hacer click en <code>Mis Unidades > Nuevo Vehículo </code>.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/unidad/tururuta_unidad_nuevo2.png'" max-height="350" contain></v-img>
                      <figcaption>Segundo paso de creación de unidad de transporte</figcaption>
                    </figure>
                    <p class="font-pha mt-3">
                      Llenar todos los campos y hacer click en Crear Vehículo. Puedes elegir en tipo el tipo de transporte de tu unidad: bus, buseta, tren, carro, bote, avión. Si necesitas planos de tu unidad de una forma más precisa, por favor, <a href="mailto:smtp-user@example.invalid">contáctanos</a>.
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myTransport">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mis unidades de transporte</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <figure>
                      <v-img :src="url+'static/img/doc/unidad/tururuta_unidad.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de Mis Rutas</figcaption>
                    </figure>
                    <p class="mt-3">
                      En esta página se puede:
                    </p>
                    <ul>
                      <li>Editar una unidad</li>
                      <li>Eliminar una unidad</li>
                      <li>Buscar una unidad de transporte en la lista</li>
                      <li>Crear una nueva unidad</li>
                      <li>Ver la cantidad de unidades que se tiene registrado</li>
                    </ul>
                    <p class="mt-3">
                      <span class="headline font-weight-bold">Editar o eliminar unidad</span>
                    </p>
                    <p id="editTransport">
                      <h3>Editar</h3>
                    </p>
                    <p class="font-pha">
                      Hacer click en EDITAR al lado de la unidad deseada. Modifica los campos. Una vez que terminaste de cambiarles, pincha GUARDAR CAMBIOS. Tendrás cuidado al momento de cambiar el número de asientos de tu unidad si ya hay boletos comprados con ella. Si el número de boletos vendidos supera el nuevo número de asientos, tienes que asignar otra unidad.
                    </p>
                    <p></p>
                    <p id="deleteTransport">
                      <h3>Eliminar</h3>
                    </p>
                    <p>
                      Para poder eliminar tu unidad, pincha ELIMINAR al lado de la unidad. Si ya tenías salidas previstas con esta unidad, piensa a asignar una nueva a tus recorridos planeados.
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
        {name: 'Nueva unidad de transporte', href:'newTransport'},
        {name: 'Mis unidades de transporte', href:'myTransport'},
        {name: 'Editar', href:'editTransport'},
        {name: 'Eliminar', href:'deleteTransport'},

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
