<template>
  <div class="header2">
    <!--  <v-layout row wrap style="padding-top:75px">  -->
    <v-layout row wrap justify-center align-center py-5>
      <v-flex xs12 text-xs-center>
        <v-layout row wrap justify-center align-center>
               <v-flex xs12 text-xs-center >
                    <span class="display-1 white--text">Únete a {{APP_NAME}}</span><br />
                    <span class="subheading grey--text">Administra tu flota de transporte y vende boletos por internet</span><br />
                </v-flex>  
        </v-layout>        
        <v-layout row wrap justify-center align-center mt-4>          
          <v-card width=400>
            <v-form v-model="valid" ref="form" lazy-validation>
              <v-layout row wrap pa-4>
 
                <v-flex xs12>
                  <v-text-field label="Nombre del usuario" v-model="registro.user" :rules="[rules.required, rules.nombre]"></v-text-field>
                </v-flex>
                <v-flex xs12>
                  <v-text-field label="Nombre de la empresa de transporte" v-model="registro.nombre" :rules="[rules.required, rules.nombre]"></v-text-field>
                </v-flex>
                <v-flex xs12>
                  <v-text-field mask="nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn" label="Dominio de la empresa" :prefix="getPrefix()" v-model="registro.domain" :rules="[rules.required, rules.nombre,  rules.domain_unico]"></v-text-field>
                </v-flex>
                <v-flex xs12>
                  <v-autocomplete v-model="country" :loading="loading" :rules="[rules.required]" :items="items" item-text="name" no-data-text="Escribe el País" item-value="name" :search-input.sync="search" cache-items placeholder="Escribe el País" label="País" return-object></v-autocomplete>
                </v-flex>
                <v-flex xs12>
                  <v-text-field label="Correo electrónico" v-model="registro.email" :rules="[rules.required, rules.email, rules.email_unico]"></v-text-field>
                </v-flex>
                <v-flex xs12>
                  <v-text-field label="Contraseña" v-model="registro.clave" :rules="[rules.required, rules.clave]" :append-icon="e1 ? 'visibility' : 'visibility_off'" hint="Mínimo 8 caracteres" :append-icon-cb="() => (e1 = !e1)" :type="e1 ? 'password' : 'text'"></v-text-field>
                </v-flex>
                <v-flex xs12 text-xs-center>
                  <span class="caption grey--text">Registrándote estás de acuerdo con los 
        <router-link to="/terms">términos del servicio</router-link> de {{APP_NAME}}</span><br />
                </v-flex>
                <v-flex xs12>
                  <v-alert outline class="ma-3 text-xs-center" color="error" icon="warning" value="true" v-if="error" transition="scale-transition">
                    El correo electrónico debe existir
                  </v-alert>
                </v-flex>
                <v-flex class="text-xs-left" xs12 mt-2>
                  <v-btn block round large class="btn-buscar white--text" @click="submit">
                    Crear cuenta
                  </v-btn>
                </v-flex>
              </v-layout>
            </v-form>
          </v-card>
        </v-layout>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import axios from 'axios';
import { HTTP, APP_NAME } from '../../app.config';
require('../../../static/css/style.css');

export default {
  data() {
    return {
      APP_NAME: APP_NAME,
      country: '',
      items: [],
      search: null,
      loading: false,
      error: false,
      mascara_ci: '##########',
      email_existe: true,
      mascara_telefono: '############',
      e1: true,
      validacion_email: false,
      e2: true,
      valid: true,
      registro: {
        country: '',
        domain: '',
        user: '',
        nombre: '',
        apellido: '',
        ci: '',
        email: '',
        telefono: '',
        clave: '',
        clave_repetir: ''
      },
      posts: [],
      error: null,
      errors: [],
      mensaje: '',
      validacionDomain: false,
      rules: {
        required: (value) => !!value || 'Requerido',
        email_existe: (value) => this.email_existe || 'El correo tiene que existir',
        email: (value) => {
          const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value.trim()) || 'Correo electrónico inválido'
        },
        nombre: (v) => v && v.length <= 64 || 'Tamaño máximo 64 caracteres',
        ci: (v) => v && v.length === 10 || 'Tamaño 10 caracteres',
        clave: (v) => v && v.length >= 8 && v.length <= 16 || 'Tamaño mínimo 8 y máximo 16 caracteres',
        clave_repetir: (v) => v && v == this.registro.clave || 'Las contraseñas no son inguales',
        email_unico: (v) => {
          if (v) this.consultarEmail();
          return v && this.validacion_email || 'El email ya existe'
        },
        domain_unico: (v) => {
          if (v) this.consultarDomain();
          return v && this.validacionDomain || 'Este dominio ya está tomado'
        },
        domain: (v) => { v && v.length === 10 || 'Tamaño 10 caracteres' },
      }
    }
  },
  watch: {
    search(val) {
      this.getCountries(val);
    }
  },
  computed: {
    uppercase() {
      return this.registro.nombre.toUpperCase()
    }
  },
  methods: {
    getPrefix(){
      let domain = this.APP_NAME.toLowerCase();
      return "https://"+domain+".com/";
    },
    submit() {
      if (this.$refs.form.validate()) {
        const formData = {
          domain: this.registro.domain.trim(),
          email: this.registro.email.trim(),
          password: this.registro.clave.trim(),
          name: this.registro.nombre.trim(),
          apellido: this.registro.apellido.trim(),
          telefono: this.registro.telefono.trim(),
          user: this.registro.user.trim(),
          country: this.country.name,
          timezone: this.country.timezones,
          currencies: this.country.currencies,
          languages: this.country.languages,
          altSpellings: this.altSpellings
        }
        this.error = false;
        this.$store.dispatch('signup', formData);
      }
    },
    clear() {
      this.$refs.form.reset();
      this.error = false;
    },
    consultarEmail() {
      HTTP.get('user/auth/' + this.registro.email)
        .then(response => {
          if (response.data.message == "ok")
            this.validacion_email = true;
          else this.validacion_email = false;
        })
        .catch(e => {
          console.log(this.errors)
          this.validacion_email = false;
        })

    },
    consultarDomain() {
      //console.log(this.registro.domain.trim())
      HTTP.get('user/auth/domain/name/' + this.registro.domain.trim())
        .then(response => {
          if (response.data.message === "ok")
            this.validacionDomain = true;
          else this.validacionDomain = false;
        })
        .catch(e => {
          console.log("Dominio tomado");
          console.log(this.errors)
          this.validacionDomain = false;
        })
    },
    getCountries(query) {
      var vm = this;
      if (query !== '') {
        this.loading = true;
        axios.get('https://restcountries.eu/rest/v2/name/' + query)
          .then(function(response) {
            //console.log(response);
            vm.items = response.data
            vm.loading = false;
          })
          .catch(function(error) {
            console.log(error);
          });

      } else {
        this.options4 = [];
      }
    }
  }
};

</script>
<style scoped>
.header2 {
  /*background-image:linear-gradient(to bottom right,#7753eb,#4264fb) !important;*/
  /*background-color: #4264fb!important;*/
  /*background-image: url(/static/img/ilustraciones/home-top-grid-xl.svg);*/
  background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;

  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
  min-height: 1000px !important;
}

a {
  text-decoration-line: none;
}

.btn-primary {
  color: #fff ! important;
  background-color: #28a745 ! important;
  background-image: linear-gradient(-180deg, #34d058 0%, #28a745 90%) ! important;
}

.btn-buscar {
  color: #fff ! important;
  background-color: #28a745 ! important;
  background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%) ! important;
}

</style>
