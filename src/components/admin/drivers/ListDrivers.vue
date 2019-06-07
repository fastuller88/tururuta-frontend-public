<template>
  <div id="listUnityCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex xs12 mb-3>
            <div class="subhead">
              <router-link :to="'/'+COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <span class="headline">Conductores</span><br />
              <span class="gris--text subheading">Listado de conductores de tu empresa</span><br />
            </div>
          </v-flex>
          <v-flex xs7>
            <el-input placeholder="Buscar conductor..." v-model="searchInput" size='medium' style="width:100%" clearable>ƒ</el-input>
          </v-flex>
          <v-flex xs2 text-xs-left pl-4>
            <span class="negro--text subheading highlighted">Conductores</span><span class="ml-1 counter">{{listDrivers.length}}</span>
          </v-flex>
          <v-flex xs12 sm3 ma-0 pa-0 text-xs-right>
            <v-btn v-if="$can('create', 'drivers')" medium @click="newDriver" class="button-primary justify-end" dark>Nuevo conductor</v-btn>
          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 v-if="isVisbleNew">
            <v-card flat class="card-resultado pa-3">
              <v-form ref="formDriver" lazy-validation>
                <v-layout row wrap>
                  <v-flex xs6>
                    <v-text-field label="Nombre conductor" counter="40" v-model="form.name" :rules="[rules.required, rules.max]" outline></v-text-field>
                  </v-flex>
                  <v-flex xs3>
                    <v-select :items="typeLicense" item-value="value" item-text="name"  v-model="form.type_license" :rules="[rules.required]" label="Tipo licencia" outline></v-select>
                  </v-flex>
                  <v-flex xs3>
                    <v-text-field label="Número licencia" v-model="form.number_license" :rules="[rules.required]" outline></v-text-field>
                  </v-flex>
                </v-layout>
                <v-card-actions>
                  <v-layout row wrap class="justify-start align-top">
                    <v-spacer></v-spacer>
                    <v-btn class="button-secondary" @click="cancel()">Cancelar</v-btn>
                    <v-btn class="button-completion" @click="submit">Crear Conductor</v-btn>
                  </v-layout>
                </v-card-actions>
              </v-form>
            </v-card>
          </v-flex>
          <v-flex xs12 mt-3>
            <v-data-table :headers="headers" :items="listDrivers" hide-actions class="elevation-0" item-key="_id">
              <template slot="no-data">
                <v-layout my-3 justify-center align-center row wrap class="box-no-result">
                  <v-flex xs6 text-xs-center>
                    <span class="title gris--text">Ningún conductor encontrado</span>
                  </v-flex>
                </v-layout>
              </template>
              <template slot="items" slot-scope="props">
                <tr>
                  <td>{{props.item.name }}</td>
                  <td class="text-xs-left">{{ props.item.type_license}}</td>
                  <td class="text-xs-left">{{ props.item.number_license}}</td>
                  <td class="text-xs-right">
                    <v-btn v-if="$can('update', 'drivers')" color="transparent" flat small @click="props.expanded = !props.expanded; editSelected(props.item)">
                      <v-icon small class="px-2" color="gris2">edit</v-icon><span class="gris2--text caption">editar</span>
                    </v-btn>
                    <v-btn v-if="$can('delete', 'drivers')" color="transparent" flat small @click="deleteUnity(props.item)">
                      <v-icon small class="px-2" color="gris2">clear</v-icon><span class="gris2--text caption">eliminar</span>
                    </v-btn>
                  </td>
                </tr>
              </template>
              <template slot="expand" slot-scope="props">
                <v-card flat class="pa-5">
                  <v-form ref="formDriverUpdate" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs5>
                        <v-text-field label="Nombre conductor" counter="40" v-model="formUpdate.name" :rules="[rules.required, rules.max]" outline></v-text-field>
                      </v-flex>
                      <v-flex xs2>
                        <v-select :items="typeLicense" item-value="value" item-text="name" v-model="formUpdate.type_license" :rules="[rules.required]" label="Tipo licencia" outline></v-select>
                      </v-flex>
                      <v-flex xs5>
                        <v-text-field label="Número licencia" v-model="formUpdate.number_license" :rules="[rules.required]" outline></v-text-field>
                      </v-flex>
                    </v-layout>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="button-secondary" @click="props.expanded = !props.expanded">Cancelar</v-btn>
                      <v-btn class="white--text  button-completion" @click="submitUpdate(props)">Guardar cambios</v-btn>
                    </v-card-actions>
                  </v-form>
                </v-card>
              </template>
            </v-data-table>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="info2" class="mr-2">info</v-icon>Aviso
        </v-card-title>
        <v-card-text><span>¿Esta seguro de elimnar el conductor </span><span class="highlighted">{{toDelete.name}}</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="btndialog" flat="flat" @click.native="confirmDelete">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import Menu from '../Menu'
import axios from 'axios'
import { HTTP, APP_NAME, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu,

  },
  data() {
    return {
      APP_NAME: APP_NAME,
      COMPANY_DOMAIN: localStorage.getItem('domain'),
      backgroundChip: 'citrus',
      isVisbleNew: false,
      typeLicense: [
        { name: 'A', value: 'A' },
        { name: 'B', value: 'B' },
        { name: 'C', value: 'C' },
        { name: 'D', value: 'D' },
        { name: 'E', value: 'E' },
      ],
      form: {
        name: '',
        type_license: '',
        number_license: ''
      },
      formUpdate: {},
      company: '',
      listDrivers: [],
      headers: [
        { text: 'Nombre Conductor', value: 'name', align: 'left' },
        { text: 'Tipo Licencia', value: 'type_license', align: 'left' },
        { text: 'Número de Licencia', value: 'number_license', align: 'left' },
        { text: '', value: '', align: 'left', sortable: false }
      ],
      rules: {
        required: (value) => !!value || 'Requerido',
        max: (v) => v.length <= 40 || 'Máximo 40 caracteres',
        maxtext: (v) => v.length <= 10 || 'Máximo 10 caracteres',
        minseats: (v) => v > 0 || 'Debe ser mayor a 0'
      },
      dialog: false,
      listDriversOriginal: [],
      searchInput: '',
      toDelete: '',
      companyId: null
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
    "form.type"(val) {
      //if(this.form && val)
      // this.showBusType = val.value == 'bus' && this.form.seats[0].number > 0
      this.showBusType = this.form.seats[0].number > 0
    },
    searchInput(val) {
      let result = _.filter(this.listDriversOriginal,
        function(o) {
          return o.name.toLowerCase().indexOf(val.toLowerCase()) > -1
        }
      )
      this.listDrivers = result
    }
  },
  methods: {
    editSelected(item) {
      this.formUpdate = {
        _id: item._id,
        name: item.name,
        type_license: item.type_license,
        number_license: item.number_license
      };
      //console.log(this.formUpdate);
    },
    cancel() {
      this.isVisbleNew = false
      this.resetValues()
      this.$refs.formDriver.reset()
    },
    toUppercase: function(v) {
      // console.log(v)
      this.form.owner = this.form.owner.toUpperCase()
    },
    resetValues() {
      this.form = {
        name: '',
        type_license: '',
        number_license: '',
      }
      this.formUpdate = null;
    },
    submit() {
      if (this.$refs.formDriver.validate()) {
        this.form.name = this.form.name.toUpperCase();
        this.form.number_license = this.form.number_license.toUpperCase();
        let data = {
          companyId: this.companyId,
          driver: this.form
        }
        this.isVisbleNew = false
        this.$http.post('admin/driver/new', data).then((res) => {
            if (res.status == 200) {
              this.isVisbleNew = false
              this.resetValues()
              this.cargarCompany()
            }
          })
          .catch((err) => {
            console.log(err)
            this.$store.dispatch('emitError', err);
          })
      }
    },
    submitUpdate(props) {
      if (this.$refs.formDriverUpdate.validate()) {
        this.formUpdate.name = this.formUpdate.name.toUpperCase();
        this.formUpdate.number_license = this.formUpdate.number_license.toUpperCase();        
        let data = {
          companyId: this.companyId,
          driver: this.formUpdate
        }
        this.$http.post('admin/driver/update', data).then((res) => {
            if (res.status == 200) {
              props.expanded = !props.expanded
              this.cargarCompany()
            }
          })
          .catch((err) => {
            console.log(err)
            this.$store.dispatch('emitError', err);
          })
      }
    },
    newDriver() {
      this.resetValues()
      this.isVisbleNew = true
    },
    deleteUnity(driver) {
      console.log(driver)
      this.toDelete = driver
      this.dialog = true
    },
    confirmDelete() {
      this.$http.post('admin/driver/delete', {
          driver: this.toDelete,
          companyId: this.companyId
        }).then((res) => {
          if (res.status == 200) {
            this.dialog = false
            this.cargarCompany()
          }
        })
        .catch((err) => {
          console.log(err)
          this.$store.dispatch('emitError', err);
        })
    },
    cargarCompany() {
      this.$Progress.start();
      this.$http.get(`company/find/${this.companyId}`)
        .then(response => {
          let company = response.data
          console.log(company)
          this.listDrivers = company.drivers
          this.listDriversOriginal = this.listDrivers;
          this.company = company.name;
          this.$Progress.finish();
        })
        .catch(e => {
          console.log(e)
          this.$Progress.fail();
        })
    }
  },
  created() {
    this.companyId = localStorage.getItem('companyId')
    this.cargarCompany()
  },
  mouted() {

  }
};

</script>
<style>
</style>
