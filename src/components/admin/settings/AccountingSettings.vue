<template>
  <div id="companySettings">
    <Menu></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="4"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
              <v-flex xs12>
                <div class="subhead">
                  <span class="headline">Contabilidad</span><br />
                  <span class="gris--text">
                    Conexión con sistemas contables
                  </span>
                </div>
              </v-flex>
              <v-flex xs12 v-if="!isSettingAccounting && !isConfigAccounting">
                <strong>La plataforma {{ APP_NAME }} funciona independientemente si tienes o no un sistema de contabilidad.</strong><br />
                <span class="gris--text">
                  Si necesistas reportar las ventas de boletos generadas con {{APP_NAME}} al sistema contable, escoge una de las siguientes alternativas.
                </span>
              </v-flex>
              <!--             <v-flex xs12 mb-4>
              <v-divider></v-divider>
            </v-flex> -->
              <v-flex md12 mt-3 v-if="!isSettingAccounting && !isConfigAccounting">
                <v-layout row wrap>
                  <v-flex md10 v-for="method in listAccountingMethods">
                    <v-card class="radius pa-2">
                      <v-card-title primary-title>
                        <span class="title font-weight-bold">{{method.name}}</span>
                      </v-card-title>
                      <v-card-text>
                        <v-layout row wrap>
                          <v-flex xs12>
                            <span>Sistema contable {{method.name}}</span>
                          </v-flex>
                        </v-layout>
                      </v-card-text>
                      <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn @click="halderConfigMehod(method)" class="button-completion">Configurar</v-btn>
                      </v-card-actions>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex md12 mt-3 v-if="isConfigAccounting">
                <v-layout row wrap>
                  <v-flex md10 v-for="method in listAccountingMethods">
                    <v-card class="radius pa-2">
                      <v-card-title primary-title>
                        <span class="title font-weight-bold">{{methodSelected.name}}</span>
                      </v-card-title>
                      <v-card-text>
                        <v-layout row wrap>
                          <v-flex xs12 v-for="req in methodSelected.backward[0].params">
                            <v-layout row wrap>
                              <v-flex xs12>
                                <span class="body-2">{{req.name}}</span><br />
                                <small class="gris--text">{{req.description}}</small>
                              </v-flex>
                              <v-flex xs12>
                                <el-form :model="req" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm">
                                  <el-form-item label-width="0" prop="value">
                                    <el-input v-model="req.value"></el-input>
                                  </el-form-item>
                                </el-form>
                              </v-flex>
                            </v-layout>
                          </v-flex>
                        </v-layout>
                        <v-layout row wrap>
                          <v-flex xs12>
                            <el-alert v-if="showErrorConnection" :closable="false" title="No se ha podido conectar" type="error">
                            </el-alert>
                          </v-flex>
                        </v-layout>
                      </v-card-text>
                      <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn @click="cancelConnection" :disabled="loading" class="button-destruction">Cancelar</v-btn>
                        <v-btn :loading="loading" @click="connection(method, methodSelected.backward[0].params)" class="button-completion">Conectar</v-btn>
                      </v-card-actions>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 md10 v-if="isSettingAccounting">
                <v-card class="radius pa-2">
                  <v-card-title primary-title>
                    <span class="title font-weight-bold">{{accountingConfigure.method.name}}</span>
                  </v-card-title>
                  <v-card-text>
                    <v-layout row wrap>
                      <v-flex xs12>
                        <v-layout row wrap>
                          <v-flex xs12>
                            <v-icon :color="iconSatusColor">fiber_manual_record</v-icon> <span class="body-2">{{iconSatusColor != 'error' ? 'Conectado al sistema contable' : 'Error al conectar' }}</span><br />
                          </v-flex>
                        </v-layout>
                      </v-flex>
                    </v-layout>
                  </v-card-text>
                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn @click="dialog=!dialog" :disabled="loading" :loading="loading" class="button-destruction">Desconectar</v-btn>
                  </v-card-actions>
                </v-card>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="400" persistent>
      <v-card class="radius">
        <v-card-title class="headline">
          <v-icon x-large color="error" class="mr-2">info</v-icon>Aviso
        </v-card-title>
        <v-card-text><span>¿Estas seguro de quitar la contabilidad {{accountingConfigure.method ? accountingConfigure.method.name : ''}}?</span></v-card-text>
        <v-card-text>
          <span>Si desconectas la contabilidad <strong>{{APP_NAME}}</strong> seguirá funcionando, sin embargo <strong>las ventas no serán registradas en un sistema de contabilidad</strong>.</span>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="error" flat="flat" @click.native="disconnect">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import Menu from '../MainMenu'
import MenuVertical from './Menu'
var unirest = require('unirest');
import axios from 'axios'
import { APIENDPOINT, APP_NAME, HTTP, MBOX_ACC_TOKEN } from '../../../app.config'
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

    return {
      APP_NAME: APP_NAME,
      accountingConfigure: {},
      data: null,
      iconSatusColor: 'transparent',
      loading: false,
      params: [],
      dialog: false,
      showErrorConnection: false,
      isConnected: false,
      methodSelected: {
        req: { value: '' }
      },
      isConfigAccounting: false,
      isSettingAccounting: false,
      companyId: null,
      accounting: {},
      listAccountingMethods: {},
      rules: {
        value: [{ required: true, message: 'Requerido' }],
      }
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {},
  methods: {
    disconnect() {
      this.loading = true;
      const accounting = {
        method: this.accountingConfigure.method,
        name: this.accountingConfigure.name,
        credentials: this.accountingConfigure.credentials,
        connection: false
      }
      this.updateInfoCompany(accounting);

    },
    cancelConnection() {
      this.isConfigAccounting = false;
      this.showErrorConnection = false;
      this.loading = false;
      // this.isConnected 

    },
    async testConection() {
      const restulTest = await this.connect(this.accountingConfigure.method, this.accountingConfigure.credentials);
      // console.log(restulTest)
      this.iconSatusColor = restulTest == true ? 'greengit' : 'error';
    },
    connect(method, params) {
      // console.log(method)
      return new Promise(function(resolve, reject) {
        let token = _.filter(params, param => {
          return param.param == 'token'
        })
        token = token[0];

        let url = _.filter(method.backward, backward => {
          return backward.name == 'connect'
        })
        url = url[0].url

        const config = {
          headers: {
            Authorization: 'Basic ****'
          }
        }

        // axios.get(url, config)
        //   .then(response => {
        //     console.log(response)
        //     resolve(true);
        //   })
        //   .catch(e => {
        //     console.log(e);
        //     resolve(false)
        //   });


        let query = url
        let request = unirest.get(query)
          .end(function(res) {
            if (res.status == 200) {
              // console.log(res.body)
              resolve(true)
            } else {
              resolve(false)
            }

          });



      });
    },
    async connection(method, params) {

      // this.$refs["ruleForm"].validate((valid) => {});

      this.loading = true;
      //TODO: hacer la conexion con el sistema contabl si es ok guardamos

      // console.log(method)
      // console.log(params)

      const isConnected = await this.connect(method, params);
      if (isConnected) {
        this.showErrorConnection = false;
        const accounting = {
          method: method._id,
          name: method.name,
          credentials: params,
          connection: true
        }
        this.updateInfoCompany(accounting);

      } else {
        this.loading = false;
        this.isConnected = false;
        this.showErrorConnection = true;
      }


    },
    halderConfigMehod(method) {
      this.isConfigAccounting = true;
      this.methodSelected = method;
    },
    showInfo(message) {
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateInfoCompany(accounting) {
      let data = {
        id: this.data._id,
        data: {
          accounting: accounting
        }
      }
      HTTP.post('admin/company', data)
        .then(response => {
          // console.log(response)
          this.loading = false;
          this.dialog = false;
          this.showInfo("Cambios realizados");
          this.loadData();
        }).catch(e => {
          this.loading = false;
          this.dialog = false;
          this.$store.dispatch('emitError', e);
        });


    },
    getMethodsAccounting(country) {
      HTTP.get('admin/settings/accounting_methods/country/' + country)
        .then(response => {
          this.listAccountingMethods = response.data;
          // console.log(this.listAccountingMethods);
        }).catch(e => {
          console.log(e)
          this.$Progress.fail();
        });
    },
    loadData() {
      this.$Progress.start();
      HTTP.get('admin/company/' + this.companyId)
        .then(response => {
          this.data = response.data.company
          // console.log(this.data)
          this.isSettingAccounting = this.data.accounting.connection;
          this.accountingConfigure = this.data.accounting;
          this.isConfigAccounting = false;
          this.getMethodsAccounting(this.data.country)
          if (this.isSettingAccounting)
            this.testConection();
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
<style scoped>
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

.radius {
  border-radius: 12px ! important;
}

</style>
