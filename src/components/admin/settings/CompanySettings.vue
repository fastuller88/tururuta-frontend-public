<template>
  <div id="companySettings">
    <Menu></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap >
          <v-flex md3>
            <MenuVertical active="1"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
            <v-flex xs12>
                <span class="headline">Empresa</span>
            </v-flex>
            <v-flex xs12 mb-4>
              <v-divider></v-divider>
            </v-flex>
            <v-flex md12>
               <v-layout row wrap>
                <v-flex md10>
                  <el-form :model="data" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm">
                    <v-layout row wrap v-if="data">
                      <v-flex xs12>
                        <span class="body-2">Nombre Legal</span><br/>
                      </v-flex>
                      <v-flex xs12>
                          <el-input  v-model="data.legal_name"></el-input>
                          <small class="gris--text">Nombre completo y legal de tu empresa</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">RUC de la empresa</span><br/>
                      </v-flex>
                      <v-flex xs12>
                        <el-input  v-model="data.number_identification"></el-input>
                        <small class="gris--text">Número de identificación de tu empresa</small>
                      </v-flex>

                      <v-flex xs12 mt-3>
                        <span class="body-2">Dirección</span><br/>
                      </v-flex>
                      <v-flex xs12>
                          <el-input  v-model="data.address"></el-input>
                          <small class="gris--text">Dirección en dónde se encuentra tu empresa de transporte.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">País</span><br/>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled  v-model="data.country"></el-input>
                         <br/><small class="gris--text">El país donde se encuentra la oficina principal de tu empresa</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Número de teléfono</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input v-model="data.phone"></el-input>
                        <br/><small class="gris--text">Contacto telefónico al cual tus clientes pueden llamar</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Correo electrónico de soporte</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-form-item  label-width="0" prop="email_support">
                          <el-input  v-model="data.email_support"></el-input>
                        </el-form-item>
                        <small class="gris--text">Dirección de correo electrónico al cual tus clientes pueden escribirte</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Página web</span>
                      </v-flex>
                      <v-flex xs12>
                <!--         <el-form-item  label-width="0" prop="web"> -->
                          <el-input  v-model="data.web"></el-input>
                     <!--    </el-form-item> -->
                        <small class="gris--text">Tus clientes podrán ver tu página web</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Página web de la tienda de boletos</span>
                      </v-flex>
                      <v-flex xs12>
                <!--         <el-form-item  label-width="0" prop="web"> -->
                          <el-input  v-model="data.web_shop"></el-input>
                     <!--    </el-form-item> -->
                        <small class="gris--text">Tus clientes podrán comprar los boletos en este sitio</small>
                      </v-flex>                      
                      <v-flex xs12 mt-3>
                        <span class="body-2">Correo para notificaciones</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-form-item  label-width="0" prop="email_notifications">
                          <el-input  v-model="data.email_notifications"></el-input>
                        </el-form-item>
                        <small class="gris--text">{{APP_NAME}} te enviará notificaciones a este correo electrónico</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <v-btn  @click="updateInfoCompany" class="button-completion">Actualizar información</v-btn>
                      </v-flex>
                      <v-flex xs12>
                        <v-divider></v-divider>
                      </v-flex>
                    </v-layout>
                  </el-form>
                </v-flex>
               </v-layout>

            </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import Menu from '../MainMenu'
import MenuVertical from './Menu'
import axios from 'axios'
import {APIENDPOINT, APP_NAME, HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    MenuVertical
  },
  data() {
      var validateDomain = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('Requerido'));
        } else {
          let isValid = this.validDomain(value);
          if(!isValid)  callback(new Error('No poner mayúsculas, espacios ni caracteres especiales'));
          else{
            if(value.trim() != this.originalDomain.trim()){
              HTTP.get('user/auth/domain/name/' + value.trim())
                .then(response => {
                  if (response.data.message != "ok")
                    callback(new Error('Dominio ya está tomado'));
                  else  callback();
                })
                .catch(e => {
                  console.log("Dominio tomado");
                  console.log(this.errors)
                  callback(new Error('Dominio ya está tomado'));
                  this.validacionDomain = false;
                })
            } else callback();
          }
        }
      };
    return {
      APP_NAME: APP_NAME,
      data: null,
      dialog: false,
      companyId: null,
      rules: {
        email_notifications: [{ type: "email", message: 'Correo inválido' }],
        email_support: [{ type: "email", message: 'Correo inválido' }],
        //web: [{ type: "web", message: 'Web inválida' }],
      }
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
  },
  methods: {
    showInfo(message){
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    validDomain(value){
      console.log(value)
      const pattern = /^[a-z0-9]*$/;
      let isvalid = pattern.test(value.trim())
      return isvalid ;
    },
    updateInfoCompany() {
      this.$refs["ruleForm"].validate((valid) => {
        if (valid) {
          let data = {
            id: this.data._id,
            data: {
              legal_name: this.data.legal_name,
              number_indetification: this.data.number_indetification,
              address: this.data.address,
              country: this.data.country,
              phone: this.data.phone,
              email_notifications: this.data.email_notifications,
              email_support: this.data.email_support,
              web: this.data.web,
              web_shop: this.data.web_shop

            }
          }
          // console.log(data)
          HTTP.post('admin/company', data)
            .then(response => {
              console.log(response)
              this.showInfo("Cambios realizados");
            }).catch(e=>{
              this.$store.dispatch('emitError', e);
            });
        }
      });
    },
    loadData() {
      this.$Progress.start();
      HTTP.get('admin/company/' + this.companyId)
        .then(response => {
          this.data = response.data.company
          this.$Progress.finish();
        }).catch(e => {
          console.log(e)
          this.$Progress.fail();
        });
    }
  },
  created() {
    this.companyId = localStorage.getItem('companyId')
    this.loadData()
  },
  mouted() {

  }
};
</script>
<style>
.el-dropdown-link2 {
  cursor: pointer;
  color: white;
  font-size: 18px;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
}

.dropdown-divider {
  height: 1px;
  margin: 8px 1px;
  background-color: #e1e4e8;
}

.item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

</style>
