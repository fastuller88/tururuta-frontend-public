<template>
  <v-app class="white">
    <!--     <div v-cloak> -->
    <router-view style="min-height:750px" />
    <!-- set progressbar -->
    <vue-progress-bar></vue-progress-bar>
    <app_footer v-if="token"></app_footer>
    <!--    </div> -->
  </v-app>
</template>
<script>
import app_footer from './components/admin/Footer';
export default {
  components: { app_footer },
  name: 'app',
  data() {
    return {
      token: localStorage.getItem("token") ? true : false,
      stopWait: false,
    }
  },
  watch: {
    stopWait: function(val) {
      // console.log(val);

    }
  },
  methods: {

  },
  created() {
    this.$store.dispatch('tryAutoLogin')

  },
  mounted() {
    //setTimeout(function(){this.stopWait = true }, 500);
  }
};

</script>
<style>
/*[v-cloak] {
  display: none;
}*/
/*
@import url('https://fonts.googleapis.com/css?family=Dosis:200,300,400,500,600,700,800');



.application {
  font-family: 'Dosis', sans-serif;
}*/

</style>
