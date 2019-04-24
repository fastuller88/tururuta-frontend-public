<template>
  <div class="page">
    <app_menu></app_menu>
    <div>
      <section class="header mb-5">
        <v-layout row wrap class="space-top-info">
          <v-flex xs12 justify-center text-xs-center>
            <v-layout row wrap justify-center>
              <div style="max-width:850px;">
                <span class="display-3 spa textpres2--text font-weight-bold text-uppercase">LLEVA UN MEJOR CONTROL DE TU FLOTA DE TRANSPORTE</span><br />
                <p class="headline spa textpres3--text">Sin importar el tamaño de tu empresa con {{APP_NAME}} tendrás funcionando en pocos minutos un sistema completo de reservas y pagos en línea</p><br />
              </div>
            </v-layout>
          </v-flex>
          <v-flex xs12 text-xs-center mt-3>
<!--             <v-btn large round @click="$router.push('/account/signup')" dark style="height:50px; width:200px" class="button-secondary">
              <v-icon color="textpres3">play_arrow</v-icon><span class="textpres3--text text-uppercase">VER VIDEO</span>
            </v-btn> -->
            <v-btn large round @click="$router.push('/account/signup')" dark style="height:50px; width:200px" class="btn-pri">Empezar</v-btn>
          </v-flex>
        </v-layout>
      </section>
      <section class="mt-5">
        <div class="container-xl mx-auto">
          <v-layout row wrap justify-center align-center>
            <v-flex xs12 text-xs-center class="mb-5">
              <p class="title-why textpres2--text text-xs-center">De inicio a fin {{APP_NAME}} te brinda importantes caraterísticas</p><br />
            </v-flex>
            <!-- INCIO BLOQUE FEATURES -->
            <v-layout row wrap>
              <v-flex xs12 md6 my-auto py-4 order-xs4 order-md3>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3 text-align-left>
                      <v-icon color="violetalg">fas fa-bullseye</v-icon>
                      <span class="ml-2 subheading violetalg--text font-weight-bold"> DIRECTO AL BLANCO</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">Ventas en línea y ventanilla en un solo lugar</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">No necesitas adaptaciones especiales para vender también en línea. Con {{APP_NAME}} mantienes la integridad de tus reservas, así que tanto tus clientes en línea como tus vendedores conocerán exactamente  los asientos que están disponibles, ocupados o que están siendo observados.</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs3 order-md4 text-xs-center>
                <img width="70%" src="static/img/ilustraciones/undraw_target_kriv.svg"></img>
              </v-flex>
            </v-layout>
            <!-- FIN BLOQUE FEATURES -->         
           <!-- INCIO BLOQUE FEATURES -->
            <v-layout row wrap>
              <v-flex xs12 text-xs-center my-auto md6 py-2 order-xs1 order-md1>
                <img width="45%" src="static/img/ilustraciones/undraw_map_light_6ttm_green.svg"></img>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs2 order-md2>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3>
                      <v-icon color="greealg">
                      timeline</v-icon><span class="ml-2 subheading greealg--text font-weight-bold"> TRAMOS</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">Generación automática de reservas por tramos</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">Cuando creas una ruta con varias paradas, la plataforma automáticamente calcula los tiempos de llegada y salida de la combinación entre paradas. {{APP_NAME}} genera reservas independientes para cada tramo manteniendo siempre la integridad de las reservas, <strong> de esta forma evitarás vender boletos en tramos de tu ruta que ya hayan sido reservados.</strong></span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
            </v-layout>
            <v-layout row wrap>
              <v-flex xs12 md6 my-auto py-4 order-xs4 order-md3>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3 text-align-left>
                      <v-icon color="orangealg">fas fa-bolt</v-icon>
                      <span class="ml-2 subheading orangealg--text font-weight-bold"> INSTANTÁNEO</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">Creación de plantillas de rutinas</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">Si tus recorridos siguen un patrón establecido, con la creación de plantillas puedes configurar tus recorridos y aplicarlos a los días del calendario de tu planificación. De esta forma es muy rápido y fácil realizar cambios en tu programación.</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs3 order-md4 text-xs-center>
                <img width="63%" src="static/img/ilustraciones/undraw_schedule_pnbk_p.svg"></img>
              </v-flex>
            </v-layout>
            <!-- FIN BLOQUE FEATURES -->               
            <!-- INCIO BLOQUE FEATURES -->
            <v-layout row wrap>
              <v-flex xs12 text-xs-center my-auto md6 py-2 order-xs1 order-md1>
                <img width="70%" src="static/img/ilustraciones/undraw_sav.svg"></img>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs2 order-md2>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3>
                      <v-icon color="greealg">
                        fas fa-coins
                      </v-icon><span class="ml-2 subheading greealg--text font-weight-bold"> AHORRO</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">No gastes dinero en soluciones costosas y complejas</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">Todas las caraterísticas de {{APP_NAME}} son totalmente gratis.</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
            </v-layout>
            <v-layout row wrap>
              <v-flex xs12 md6 my-auto py-4 order-xs4 order-md3>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3 text-align-left>
                      <v-icon color="violetalg">sync</v-icon>
                      <span class="ml-2 subheading violetalg--text font-weight-bold"> SINCRONIZACION</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">Reservas en tiempo real</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">No importa si tus reservas son en ventanilla o en línea, con {{APP_NAME}} sabrás en cada instante exactamente el estado de las reservas de tus recorridos.</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs3 order-md4 text-xs-center>
                <img width="70%" src="static/img/ilustraciones/undraw_book.svg"></img>
              </v-flex>
            </v-layout>
            <!-- FIN BLOQUE FEATURES -->
            <!-- INCIO BLOQUE FEATURES -->
            <v-layout row wrap>
              <v-flex xs12 text-xs-center my-auto md6 py-2 order-xs1 order-md1>
                <img width="65%" src="static/img/ilustraciones/undraw_Outer_space_drqu.svg"></img>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs2 order-md2>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3>
                      <v-icon color="yellowalg">fas fa-rocket</v-icon>
                      <span class="ml-2 subheading yellowalg--text font-weight-bold"> VIAJES</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">Cualquier tipo de transporte de pasajeros</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">No importa si es por tierra, cielo o mar, {{APP_NAME}} se ajusta a tu empresa para ayudarte a una correcta administración y venta de boletos.</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
            </v-layout>
            <v-layout row wrap>
              <v-flex xs12 md6 my-auto py-4 order-xs4 order-md3>
                <v-card class="radius transparent" flat>
                  <v-layout row wrap full-width justify-center class="">
                    <v-flex xs12 mt-3>
                      <v-icon color="orangealg">
                        supervised_user_circle</v-icon><span class="ml-2 subheading orangealg--text font-weight-bold"> MULTI USUARIO</span>
                      <br />
                      <br />
                      <span class=" textpres2--text  headline font-weight-bold">Sencilla administración de usuarios</span>
                    </v-flex>
                    <v-flex xs12 mt-2>
                      <span class="text-idea textpres3--text">Podrás crear distintos tipos de usuarios, por ejemplo: administradores, vendedores, o agentes de reservas post-pago.</span>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex xs12 md6 my-auto py-4 order-xs3 order-md4 text-xs-center>
                <img width="60%" src="static/img/ilustraciones/undraw_connecting_teams3_1pgn.svg"></img>
              </v-flex>
            </v-layout>
            <!-- FIN BLOQUE FEATURES -->
          </v-layout>
        </div>
      </section>
      <section class="options mt-5">
        <div class="container-xl">
          <v-layout align-center justify-space-between row wrap fill-height class="pb-5">
            <v-flex xs12 text-xs-center mb-5>
              <span class="title-why-h2 display-2 textpres2--text">Olvídate de</span>
            </v-flex>
            <v-flex xs12 md4>
              <v-card class="radius transparent" height=420 max-width=310 flat>
                <v-layout row wrap full-width justify-center >
                  <v-flex xs12 mt-3>
                    <span class="title greealg--text">Instalaciones</span>
                  </v-flex>
                  <v-flex xs12 md6 my-auto py-4 text-xs-center>
                    <img width="90%" src="static/img/ilustraciones/undraw_app_installation_mbdv.svg"></img>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <span class="textpres3--text font-weight-regular subheading">Cero instalaciones. Con pocos pasos {{APP_NAME}} estará funcionando al instante.</span>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
            <v-flex xs12 md4>
              <v-card class="radius transparent" height=420 max-width=310 flat>
                <v-layout row wrap full-width justify-center >
                  <v-flex xs12 mt-3>
                    <span class="title violetalg--text">Mantenimiento</span>
                  </v-flex>
                  <v-flex xs12 md6 my-auto py-4 text-xs-center>
                    <img width="93%" src="static/img/ilustraciones/undraw_server_status_5pbv.svg"></img>
                  </v-flex>
                  <v-flex xs12 mt-3>
                    <span class="textpres3--text font-weight-regular subheading">Nos encargamos de las seguiridades de los equipos y hacemos el mantenimiento de los servidores.</span>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
            <v-flex xs12 md4>
              <v-card class="radius transparent" height=420 max-width=310 flat>
                <v-layout row wrap full-width justify-center >
                  <v-flex xs12 mt-3>
                    <span class="title yellowalg--text">Actualizaciones</span>
                  </v-flex>
                  <v-flex xs12 md6 my-auto py-4 text-xs-center>
                    <img width="90%" src="static/img/ilustraciones/undraw_developer_activity_bv83.svg"></img>
                  </v-flex>                  
                  <v-flex xs12 mt-3>
                    <span class="textpres3--text font-weight-regular subheading">{{APP_NAME}} se encuentra en constante mejora. Recibe automáticamente todos los beneficios de las nuevas funcionalidades desarrolladas para facilitar tu trabajo y llegar a más clientes.</span>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
          </v-layout>
        </div>
      </section>
    </div>
    <app_footer></app_footer>
  </div>
</template>
<script>
require('../../static/css/style.css')
import app_menu from './Menu'
import app_footer from './Footer'
import { APP_NAME } from '../app.config';

export default {
  components: { app_menu, app_footer },
  data() {
    return {
      APP_NAME: APP_NAME,
      isVisibleDetalles: false,
    }
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  }
};

</script>
<style scoped>
.options {
  /*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
  background-image: url(/static/img/ilustraciones/hero-e5374f0e.svg);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.steps {
  background-image: url(/static/img/ilustraciones/hero-4dce6e5e.svg);
}

.page {
  background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;
  background-size: 100%;
  background-repeat: no-repeat;
  min-height: 750px;
  background-position: center;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image: url(/static/img/ilustraciones/hero-bc63908f.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.text-idea {
  font-size: 17px;
  line-height: 24px;
  color: #484848;
  font-weight: 500 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why {
  font-size: 30px;
  line-height: 24px;
  color: #484848;
  font-weight: 700 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-head {
  font-size: 50px;
  line-height: 24px;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why-h2 {
  font-size: 40px;
  line-height: 24px;
  font-weight: ;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

a {
  text-decoration-line: none;
}


.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}

.btn-pri {
  background: linear-gradient(#aeb7ff, #5468ff);
  box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;
  text-shadow: 0 1px 0 #4b5ef0;
  /*  border-radius:9999px;*/
}

.titulo {
  display: block;
  font-size: 2em;
  margin-block-start: 0.67em;
  margin-block-end: 0.67em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
}

.spa {
  letter-spacing: -0.04em !important;
  line-height: 32px !important;
  font-family: 'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}

.radius {
  border-radius: 5px;
}


.display-4 {
  font-size: calc(14px + 4vw) ! important;
}

.display-3 {
  font-size: calc(14px + 3vw) ! important;
}

.display-2 {
  font-size: calc(14px + 2vw) ! important;
}

.display-1 {
  font-size: calc(14px + 1vw) ! important;
}

</style>
