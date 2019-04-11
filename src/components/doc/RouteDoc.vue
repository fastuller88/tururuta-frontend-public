<template>
  <div>
    <!-- <app_menu></app_menu> -->
    <div class="container-xxl">
      <v-container grid-list-md >
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="2"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap mx-4 class="text-cosmos-black leading-normal">
              <!-- ---------------- AQUI EMPIEZA EL CONTENIDO ----------------------------- -->
              <section class="w-full">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12>
                    <span class="display-1 font-weight-black">Rutas</span>
                  </v-flex>
                  <v-flex xs12 mt-3>
                      <p>
                        Una ruta es una cadena de paradas y su duración entre cada una.
                      </p>
                      <p>
                         Se recomienda crear rutas donde aparecen los lugares turísticos. Si tu ruta es directa, pero quieres especificar un lugar por dónde pasa para ser más preciso, igual tendrás que poner las duraciones entre esos lugares; es más tarde, cuando vas a editar los precios, que no tendrás que activar esos tramos para la venta. Con eso tu ruta será directa.
                      </p>
                      <p> 
                        Las rutas se enseñan en la página <code>Menu > Administración > Rutas</code>.
                      </p>
                    <List title="En esta página" :list="list"></List>
                  </v-flex>
                </v-layout>
              </section>
              <section id="newRoute">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Nueva ruta</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Hacer click en el botón Nueva en <code>Menu > Administración > Rutas</code>. Se crea un ruta cuando te falta una ruta o que tienes que añadir o quitar una parada a una ruta que ya tienes.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/rutas/tururuta_ruta_nuevo1.png'" max-height="350" contain></v-img>
                      <figcaption>Primer paso de creación de rutas</figcaption>
                    </figure>
                    <p class="font-pha">
                      Se ingresa primero el lugar de partida de la ruta; puedes hacer click en en el cuadro directamente para elegir un lugar o escribir una parte del lugar para encontrarlo más rápidamente. El mapa se va a ubicar en el lugar elegido. Se repite la manipulación con los otros lugares que se encuentran en la ruta. Si te equivocas en el orden de las paradas, puedes mover los lugares haciendo clic sobre los tres puntos que se encuentran al borde del cuadro y arrastrando la caja hacia arriba o hacia abajo para reubicar tu lugar.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/rutas/tururuta_ruta_nuevo3.png'" max-height="350" contain></v-img>
                      <figcaption>Segundo paso de creación de rutas</figcaption>
                    </figure>
                    <p class="font-pha">
                      Una vez que se completó la ruta, añadiendo todos los lugares, tienes que completar todas las duraciones pedidas. Completa la duración entre cada parada y el tiempo de espera lo más preciso posible, todas las otras duraciones se calcularán automáticamente. Una vez que todo se ha completado, hacer clic en Continuar.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/rutas/tururuta_ruta_nuevo4.png'" max-height="350" contain></v-img>
                      <figcaption>Tercer paso de creación de rutas</figcaption>
                    </figure>
                    <p class="font-pha">
                      Esta pantalla es un resumen de tu ruta. Si ves que algo está mal, puedes regresar a la pantalla interior para corregir el error haciendo clic en RUTA. Si todo está correcto, hacer click en Crear Ruta… .
                    </p>
                  </v-flex>
                </v-layout>
              </section>
              <section id="myRoute">
                <v-layout row wrap class="doc-style content">
                  <v-flex xs12 text-xs-left>
                    <span class="headline font-weight-bold">Mis rutas</span>
                  </v-flex>
                  <v-flex xs12 text-xs-left>
                    <p class="font-pha">
                      Para acceder a la pantalla siguiente tienes que hacer click en Mis Rutas en el cuadro Ruta.
                    </p>
                    <figure>
                      <v-img :src="url+'static/img/doc/rutas/tururuta_ruta.png'" max-height="350" contain></v-img>
                      <figcaption>Pantalla principal de Mis Rutas</figcaption>
                    </figure>
                    <p class="mt-3">
                      En esta página se puede:
                    </p>
                    <ul>
                      <li>Editar una ruta</li>
                      <li>Eliminar una ruta</li>
                      <li>Buscar una ruta en la lista</li>
                      <li>Crear una nueva ruta</li>
                      <li>Ver la cantidad de rutas que se tiene registrado</li>
                    </ul>
                    <p class="mt-3">
                      <span class="headline font-weight-bold">Editar o eliminar rutas</span>
                    </p>
                    <p id="editRoute">
                      <h3>Editar</h3>
                    </p>
                    <p class="font-pha">
                      Editar una ruta puede servir a la hora de poner al día sus tiempos de recorrido o de pausa. No se puede añadir una parada editando una ruta. Si quieres añadir una nueva parada a tu ruta, tiene que crear una nueva.
                    </p>
                    <p>
                      En la pantalla de Mis rutas hacer click en Editar, o hacer click en sobre la ruta, ahí aparece el resumen de la ruta y hacer click en editar.
                    </p>
                    <p>
                      En la pantalla que se abre, cambia todas las duraciones que necesitas. Una vez que los cambios se han realizados, pincha Continuar para poder guardar los cambios.
                    </p>
                    <p></p>
                    <p id="deleteRoute">
                      <h3>Eliminar</h3>
                    </p>
                    <p>
                      En Mis Rutas hacer click en Eliminar. Te aparecerá un mensaje de aviso de la eliminación de tu ruta, tendrás que hacer click en el botón Aceptar.
                    </p>
                    <p class="font-pha">
                      Si ya tienes esta ruta en tu planificación y que la borras, no pasa nada, se quedará allí hasta que termines la planificación, pero se borrará de tus plantillas de un día, y ya no podrás planificarla en el futuro.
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
        {name: 'Nueva ruta', href:'newRoute'},
        {name: 'Mis rutas', href:'myRoute'},
        {name: 'Editar', href:'editRoute'},
        {name: 'Eliminar', href:'deleteRoute'},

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
