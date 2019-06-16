<template>
  <v-content>
    <v-container fluid fill-height>
      <v-layout row wrap align-center justify-center>
        <v-flex xs12 sm12 md7 class="text-xs-center">
          <v-card flat class="pa-4" style="margin-top:-135px">
            <v-layout row wrap align-center justify-center>
              <v-flex xs12 text-xs-center mb-4>
                <v-icon color="gray" size="130px">access_time</v-icon>
              </v-flex>
              <v-flex xs12 ml-2 class="text-xs-center px-5">
                <span class="title-why-h2"
                  >Recorrido no disponible</span
                ><br /><br />
                <span class="title grey--text"
                  >El recorrido ya no esta disponible. Haz click en el
                  botón para volver.</span
                ><br /><br />
                <v-btn
                  large
                  @click="$router.replace('/')"
                  block
                  color="buscar white--text mt-3"
                  >Volver al inicio</v-btn
                >
              </v-flex>
            </v-layout>
          </v-card>
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
export default {
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
    }
  }
}
</script>

<style scoped>
.title-why-h2 {
  font-size: 30px;
  line-height: 24px;
  font-weight: ;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto,
    Helvetica Neue, sans-serif !important;
  text-align: left;
}
</style>
