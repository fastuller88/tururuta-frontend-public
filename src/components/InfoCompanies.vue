<template>
  <div class="page">
    <app_menu></app_menu>
    <section class="header">
      <v-layout row wrap class="space-top-info">
        <v-flex xs12 justify-center text-xs-center>
          	<span class="display-3 spa textpres2--text font-weight-bold">ADMINISTRA TU FLOTA DE TRANSPORTE</span><br/>
          	<span class="display-2 spa textpres2--text font-weight-bold">Y VENDE BOLETOS POR INTERNET</span><br/>
        </v-flex>
        <v-flex xs12 text-xs-center mt-3>
		    	<v-btn large round @click="$router.push('/account/signup')"dark style="height:50px; width:300px" class="btn-pri">Únete a {{APP_NAME}}</v-btn>
        </v-flex>
        <v-flex xs12 text-xs-center mt-5>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-bus</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-plane</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-train</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-ship</v-icon>
        </v-flex>    
<!--         <v-flex xs12 sm12 md5 lg6 xl6 mt-5 order-xs1 order-md2 hidden-sm-and-down>
          <img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
        </v-flex>
        <v-flex xs12 order-md2 hidden-md-and-up mt-5 text-xs-center style="max-height:260px">
          <img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
        </v-flex> -->
      </v-layout>
    </section>
    
    <section class="mt-3">
      <div class="container-xl mx-auto">
        <v-layout row wrap full-width justify-center class="text-xs-left pt-5 ">
          <v-flex xs12 sm12 md4 lg4 xl4 pr-5 mb-5>
            <span class="title-why display-1 textpres2--text">¿Por qué {{APP_NAME}}?</span>
            <br /><br />
            <span class="text-why textpres3--text font-weight-thin">Si tu empresa ofrece un servicio de transporte de pasajeros, {{APP_NAME}} te ayuda a encontrar nuevos clientes en el mundo y a mejorar tu servicio de ventas de forma simple y segura.</span>
          </v-flex>
          <v-flex xs12 sm12 md4 lg4 xl4 pr-5 mb-5>
            <span class="title-why display-1 textpres2--text">Es flexible</span>
            <br /><br />
            <span class="text-why textpres2--text font-weight-thin">{{APP_NAME}} se ajusta a tu negocio ofreciéndote un sistema muy fácil de usar para la administración de tu flota de transporte y ventas.</span>
          </v-flex>
          <v-flex xs12 sm12 md4 lg4 xl4 mb-5>
            <span class="title-why display-1 textpres2--text">Cuenta con nosotros</span>
            <br /><br />
            <span class="text-why textpres3--text font-weight-thin">Cualquiera que sean tu requerimientos, {{APP_NAME}} te puede ayudar durante todo el proceso. Si te viene cualquier duda puedes contactarnos a través de <a href="mailto:smtp-user@example.invalid">service@{{APP_NAME}}.com</a> y estaremos encantados de ayudarte en todo lo que necesites.</span>
          </v-flex>
        </v-layout>
      </div>
    </section>

    <section class="steps mt-3">
      <div class="container-xl mx-auto ">
        <v-layout row wrap full-width justify-center class="text-xs-left ">
          <v-flex xs12 text-xs-left mt-5 mb-5>
            <span class="title-why-h2 display-2 textpres2--text">¿Cómo administrar tu flota y vender boletos?</span>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5 hidden-xs-only>
            <img height="80%" width="80%" src="static/img/ilustraciones/undraw_hello_aeia.svg"></img>
          </v-flex>
          <v-flex xs12 sm1 md1 mt-5 text-xs-center hidden-xs-only>
            <span class="display-4 primary--text font-weight-black">1</span><br /><br />
          </v-flex>
          <v-flex xs12 sm7 md7 mt-5>
            <span class="title-why display-1 textpres2--text hidden-sm-and-up">1. </span>
            <span class="title-why display-1 textpres2--text">Crea una cuenta</span><br /><br />
            <span class="text-why textpres2--text">Crear una cuenta en {{APP_NAME}} es <strong>gratis</strong> y fácil. Registra información básica como tu nombre, el nombre de tu empresa y correo electrónico.<br/><br/>
		       			</span>
          </v-flex>
          <v-flex xs12 sm1 mt-5 text-xs-center hidden-xs-only>
            <span class="display-4 primary--text font-weight-black">2</span><br /><br />
          </v-flex>
          <v-flex xs12 sm7 mt-5>
            <span class="title-why display-1 textpres2--text hidden-sm-and-up">2. </span>
            <span class="title-why display-1 textpres2--text">Configura tus recorridos</span><br /><br />
            <span class="text-why textpres2--text">Agrega paradas, las conexiones entre ellas y los horarios de servicio. {{APP_NAME}} te ayuda de forma muy flexible a llevar la planificación de tus recorridos.</span>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5 hidden-xs-only>
            <img height="80%" width="80%" src="static/img/ilustraciones/undraw_map_li.svg"></img>
          </v-flex>
          <v-flex xs4 sm4 md4 lg4 xl4text-xs-left mt-5 hidden-xs-only>
            <img height="80%" width="80%" src="static/img/ilustraciones/undraw_credit_card_pay.svg"></img>
          </v-flex>
          <v-flex xs12 sm1 mt-5 text-xs-center hidden-xs-only>
            <span class="display-4 primary--text font-weight-black">3</span><br /><br />
          </v-flex>
          <v-flex xs12 sm7 mt-5>
            <span class="title-why display-1 textpres2--text hidden-sm-and-up">3. </span>
            <span class="title-why display-1 textpres2--text">Empieza a vender por todos lados</span><br /><br />
            <span class="text-why textpres2--text">{{APP_NAME}} de ofrece la posibilidad de vender en <strong>ventanilla</strong> como en <strong>internet</strong>. Tú decides que recorridos deseas vender. Si activas la venta por internet, tus clientes, estén donde estén, podrán realizar la compra y ellos recibirán su boleto por correo electrónico.</span>
          </v-flex>
          <v-flex xs12 sm1 mt-5 text-xs-center hidden-xs-only>
            <span class="display-4 primary--text font-weight-black">4</span><br /><br />
          </v-flex>
          <v-flex xs12 sm7 mt-5>
            <span class="title-why display-1 textpres2--text hidden-sm-and-up">4. </span>
            <span class="title-why display-1 textpres2--text">Recibe el dinero</span><br /><br />
            <span class="text-why textpres2--text">{{APP_NAME}} transferirá el valor de todas la ventas en línea a una cuenta bancaria de tu empresa que hayas registrado.</span>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-left mt-5 pb-5 hidden-xs-only>
            <img height="80%" width="80%" src="static/img/ilustraciones/undraw_confirmation_2uy0.svg"></img>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section>
      <div class="container-xl mx-auto">
        <v-layout row wrap full-width justify-center class="text-xs-left pt-5">
          <v-flex xs12 text-xs-center>
            <span class="title-why-h2 display-2 textpres2--text">Seguridad de {{APP_NAME}}</span>
          </v-flex>
          <v-flex xs12 sm12 md6 lg6 xl6 pr-4 mb-5 text-xs-center pt-3>
            <span class="title-why textpres2--text">Confianza</span><br /><br />
            <img height="70%" width="70%" src="static/img/ilustraciones/undraw_Security_on_s9ym.svg"></img>
          </v-flex>
          <v-flex xs12 sm12 md6 lg6 xl6 mb-5>
            <br /><br />
            <span class="text-why textpres2--text">Para seguridad de todos los usuarios de {{APP_NAME}}, las cuentas creadas serán verificadas antes de la publicación de sus recorridos.</span>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section class="options mt-5">
      <div class="container-xl">
        <v-layout align-center justify-space-between row wrap fill-height class="pb-5" >
					<v-flex xs12 text-xs-center mb-5>
						<span class="title-why-h2 display-2 textpres2--text">Nos encargamos de todo</span>
					</v-flex>
        	<v-flex xs12 md4 mt-3>
	        	<v-card class="radius" flat height=370 max-width=320>
	        		<v-layout row wrap full-width justify-center class="pa-4">
       					<v-flex xs12 mt-3>
	        				<span class="greealg--text">Te mantemos al día</span>
	        			</v-flex>
	        			<v-flex xs12 text-xs-center mt-3>
	        				<v-icon color="greealg" x-large>fas fa-terminal</v-icon>
	        			</v-flex>
       					<v-flex xs12 mt-3>
	        				<span class="title textpres2--text">Actualizaciones</span>
	        			</v-flex>
			          <v-flex xs12 mt-3>
			            <span class="text-idea textpres3--text">Nosotros realizamos el mantenimiento del servidor y nos encargamos de las actualizaciones de seguridad y del sistema. También recibiras las últimas mejoras automáticamente.</span>
			          </v-flex>
	        		</v-layout>
	        	</v-card>

	        </v-flex>
        	<v-flex xs12 md4 mt-3>

	        	<v-card class="radius" flat height=370 max-width=320>
	        		<v-layout row wrap full-width justify-center class="pa-4">
       					<v-flex xs12 mt-3>
	        				<span class="violetalg--text">Pasamos la voz</span>
	        			</v-flex>
	        			<v-flex xs12 text-xs-center mt-3>
	        				<v-icon color="violetalg" x-large>fas fa-bullhorn</v-icon>
	        			</v-flex>
       					<v-flex xs12 mt-3>
	        				<span class="title textpres2--text">Marketing</span>
	        			</v-flex>
			          <v-flex xs12 mt-3>
			            <span class="text-idea textpres3--text">Te ayudamos a ampliar tu mercado a través de nuestros aliados de marketing y buscadores globales. Tu decides si ellos podrán acceder a tus recorridos y vender los boletos por tí.</span>
			          </v-flex>
	        		</v-layout>
	        	</v-card>


	        </v-flex>
        	<v-flex xs12 md4 mt-3>
	        	<v-card class="radius" flat height=370 max-width=320 >
	        		<v-layout row wrap full-width justify-center class="pa-4">
       					<v-flex xs12 mt-3>
	        				<span class="yellowalg--text">Gestionamos los pagos</span>
	        			</v-flex>
	        			<v-flex xs12 text-xs-center mt-3>
	        				<v-icon color="yellowalg" x-large>fas fa-credit-card</v-icon>
	        			</v-flex>
       					<v-flex xs12 mt-3>
	        				<span class="title textpres2--text">Pagos</span>
	        			</v-flex>
			          <v-flex xs12 mt-3>
			            <span class="text-idea textpres3--text">Transferimos el dinero de todas las ventas en línea a la cuenta bancaria de tu empresa.</span>
			          </v-flex>
	        		</v-layout>
	        	</v-card>
	        </v-flex>
	        <v-flex xs12 text-xs-center mt-5>
		            <v-btn large @click="$router.push('/features')" round class="button-secondary " large dark style="height:60px; width:300px; text-transform: uppercase !important" color="white">saber más</v-btn>
	        </v-flex>
        </v-layout>
      </div>
    </section>
    <section class="color-caja-infocom-public start">
      <v-container class="container-xl mx-auto pa-5">
        <v-layout  row wrap  justify-center align-center justify-space-between >
          <v-flex xs12 sm6 md6 text-xs-center order-xs2>
            <span class="mt-4 white--text title-head display-2">Empieza a crear tu cuenta</span>
            <br /><br />
		            <v-btn @click="$router.push('/account/signup')" round class="button-secondary" large dark style="height:50px; width:200px" color="white">Comenzar</v-btn>
          </v-flex>
          <v-flex xs12 sm6 md6 class="text-xs-center" order-xs1>
            <img height="55%" width="55%" src="static/img/ilustraciones/undraw_content_creator_xeju.svg" />
		        </v-flex>
        </v-layout>
      </v-container>
    </section>
    <app_footer></app_footer>
  </div>
</template>
<script>
require('../../static/css/style.css')
import {APP_NAME } from "../app.config"
import app_menu from './Menu'
import app_footer from './Footer'

export default {
  components: { app_menu, app_footer },
  data() {
    return {
      isVisibleDetalles: false,
      APP_NAME: APP_NAME,

    }
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  }
};

</script>
<style scoped>
.start{
	background-image:url(/static/img/ilustraciones/bg_shape.png);
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.options {
/*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
/*  background-image:url(/static/img/ilustraciones/hero-e5374f0e.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.steps {
  background-image:url(/static/img/ilustraciones/hero-4dce6e5e.svg);
}
.page {
background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;

  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image:url(/static/img/ilustraciones/swoosh-background.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 300 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.text-idea{
  font-size: 17px;
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 300 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-why {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 700 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-head display-2 {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 600 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-why-h2 {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 600 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

a {
  text-decoration-line: none;
}

.color-caja-infocom-public {
  background-color: #5151c9 !important;
}

.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}
.btn-pri{
	background:linear-gradient(#aeb7ff, #5468ff);
	box-shadow:0 7px 13px -3px rgba(45,35,66,0.3), 0 2px 4px 0 rgba(45,35,66,0.4), inset 0 -2px 0 0 #4b58ba;
	text-shadow:0 1px 0 #4b5ef0;
/*	border-radius:9999px;*/
}
.titulo{
    display: block;
    font-size: 2em;
    margin-block-start: 0.67em;
    margin-block-end: 0.67em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    font-weight: bold;
}
.spa{
	letter-spacing:-0.04em !important;
	line-height: 32px !important;
	font-family:  'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}
.radius{
	border-radius: 5px;
}

.display-4{
  font-size: calc(14px + 4vw) ! important;
}
.display-3{
  font-size: calc(14px + 3vw) ! important;
}
.display-2{
  font-size: calc(14px + 2vw) ! important;
}
.display-1{
  font-size: calc(14px + 1vw) ! important;
}
</style>
