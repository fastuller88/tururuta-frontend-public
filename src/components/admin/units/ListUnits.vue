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
              <span class="headline">Vehículos</span><br />
              <span class="gris--text subheading">Listado de vehículos de tu empresa</span><br />
            </div>
          </v-flex>
          <v-flex xs7>
            <el-input placeholder="Buscar unidad..." v-model="searchInput" size='medium' style="width:100%" clearable>ƒ</el-input>
          </v-flex>
          <v-flex xs2 text-xs-left pl-5>
            <span class="negro--text subheading highlighted">Vehículos</span><span class="ml-1 counter">{{listUnitys.length}}</span>
          </v-flex>
          <v-flex xs12 sm3 ma-0 pa-0 text-xs-right>
            <v-btn v-if="$can('create', 'transports')" medium @click="newUnity" class="button-primary justify-end" dark>Nuevo vehículo</v-btn>
          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 v-if="isVisbleNew">
            <v-card flat class="card-resultado pa-3">
              <v-form ref="formUnity" lazy-validation>
                <v-layout row wrap>
                  <v-flex xs12 text-xs-left selected="false">
                    <v-chip :color="backgroundChip" text-color="white">{{form.number == '' ? '###' : form.number}}</v-chip>
                  </v-flex>
                  <v-flex xs2>
                    <v-text-field label="N° vehículo" v-model="form.number" :rules="[rules.required, rules.numero_unico,  rules.maxtext]" outline></v-text-field>
                  </v-flex>
                  <v-flex xs2>
                    <v-text-field label="Placa" v-model="form.plate" :rules="[rules.required]" outline></v-text-field>
                  </v-flex>
                  <v-flex xs4>
                    <v-text-field label="Nombre propietario" counter="40" v-model="form.owner" :rules="[rules.required, rules.max]" outline></v-text-field>
                  </v-flex>
                  <v-flex xs4>
                    <v-text-field label="Empresa" v-model="form.company" :rules="[rules.required, rules.max]" disabled outline></v-text-field>
                  </v-flex>
                  <v-flex xs2>
                    <v-select :items="typeTransports" item-value="value" item-text="name" return-object v-model="form.type" :rules="[rules.required]" label="Tipo" outline></v-select>
                  </v-flex>
                  <!--                 <v-flex xs3>
                  <v-select :items="items" @change="handleChangeFloors(form.floor)"  v-model="form.floor" :rules="[rules.required]" label="Pisos" outline></v-select>
                </v-flex> -->
                  <v-flex xs3 v-for="item, index in form.seats">
                    <v-text-field v-on:keyup="handlerChangeNumberSeat" v-model="item.number" mask="###" :label="'Cantidad de asientos'" :rules="[rules.required, rules.minseats]" outline></v-text-field>
                  </v-flex>
                </v-layout>
                <v-card-actions>
                  <v-layout row wrap class="justify-start align-top">
                    <v-flex xs12 md6 v-if="showBusType">
                      <small class="gris--text">Puedes usar esta distribución estándar de asientos . Si quieres personalizar esta distribución, comunícate con nosotros <strong class="text-lowercase primary--text">service@{{APP_NAME}}.com</strong></small><br />
                      <BusDefault :key="keyBus" :seats="form.seats[0].number"></BusDefault>
                    </v-flex>
                    <v-spacer></v-spacer>
                    <v-btn class="button-secondary" @click="cancel()">Cancelar</v-btn>
                    <v-btn class="button-completion" @click="submit">Crear Vehículo</v-btn>
                  </v-layout>
                </v-card-actions>
              </v-form>
            </v-card>
          </v-flex>
          <v-flex xs12 mt-3>
            <v-data-table :headers="headers" :items="listUnitys" hide-actions class="elevation-0" item-key="_id">
              <template slot="no-data">
                <v-layout my-3 justify-center align-center row wrap class="box-no-result">
                  <v-flex xs6 text-xs-center>
                    <span class="title gris--text">Ninguna unidad de transporte encontrada</span>
                  </v-flex>
                </v-layout>
              </template>
              <template slot="items" slot-scope="props">
                <tr>
                  <td class="text-xs-center">
                    <v-chip :color="props.item.color" text-color="white">{{props.item.number}}</v-chip>
                  </td>
                  <td>{{props.item.plate }}</td>                  
                  <td>{{props.item.owner }}</td>
                  <td class="text-xs-left">{{ props.item.floor}}</td>
                  <td class="text-xs-center">
                    <span v-for="(seat, index) in props.item.seats">[ {{seat.number}} ] </span>
                  </td>
                  <td class="text-xs-right">
                    <v-btn v-if="$can('update', 'prices')" color="transparent" flat small @click="props.expanded = !props.expanded; editSelected(props.item)">
                      <v-icon small class="px-2" color="gris2">edit</v-icon><span class="gris2--text caption">editar</span>
                    </v-btn>
                    <v-btn v-if="$can('delete', 'prices')" color="transparent" flat small @click="deleteUnity(props.item)">
                      <v-icon small class="px-2" color="gris2">clear</v-icon><span class="gris2--text caption">eliminar</span>
                    </v-btn>
                  </td>
                </tr>
              </template>
              <template slot="expand" slot-scope="props">
                <v-card flat class="pa-5">
                  <v-form ref="formUnityUpdate" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-left selected="false">
                        <v-chip :color="formUpdate.color" text-color="white">{{formUpdate.number}}</v-chip>
                      </v-flex>
                      <v-flex xs2>
                        <v-text-field readonly label="N° Unidad" v-model="formUpdate.number" :rules="[rules.required, rules.numero_unico,  rules.maxtext]" outline></v-text-field>
                      </v-flex>
                      <v-flex xs2>
                        <v-text-field  label="Placa" v-model="formUpdate.plate" :rules="[rules.required]" outline></v-text-field>
                      </v-flex>
                      <v-flex xs4>
                        <v-text-field label="Nombre propietario" counter="40" v-model="formUpdate.owner" :rules="[rules.required, rules.max]" outline></v-text-field>
                      </v-flex>
                      <v-flex xs4>
                        <v-text-field label="Empresa" v-model="formUpdate.company" :rules="[rules.required, rules.max]" disabled outline></v-text-field>
                      </v-flex>
                      <v-flex xs2>
                        <v-select :items="typeTransports" item-value="value" item-text="name" return-object v-model="formUpdate.type" :rules="[rules.required]" label="Tipo" outline></v-select>
                      </v-flex>
                      <!--                 <v-flex xs3>
                  <v-select :items="items" @change="handleChangeFloorsUpdate(formUpdate.floor)"  v-model="formUpdate.floor" :rules="[rules.required]" label="Pisos" outline></v-select>
                </v-flex> -->
                      <v-flex xs3 v-for="item, index in formUpdate.seats">
                        <v-text-field v-model="item.number" mask="###" :label="'Cantidad de asientos'" :rules="[rules.required, rules.minseats]" outline></v-text-field>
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
        <v-card-text><span>¿Esta seguro de elimnar la unidad de trasporte </span><span class="highlighted">{{toDelete.number}}</span><span class="body-1">? Si ya se han asignado horarios a esta unidad de transporte estos permacerán igual.</span></v-card-text>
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
import BusDefault from './templates/BusDefault'
import Generic from './templates/Generic'
import axios from 'axios'
import { HTTP, APP_NAME, MBOX_ACC_TOKEN } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu,
    BusDefault,
    Generic
    // ViewCardRoute
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      COMPANY_DOMAIN: localStorage.getItem('domain'),
      color: [
        '#3944a0',
        '#565db6',
        '#7178cc',
        '#8c93e2',
        '#a6b0f9',
        '#008fba',
        '#2da7cb',
        '#5bbfdd',
        '#88d6ee',
        '#b5eeff',
        '#3ab2bd',
        '#61c5c8',
        '#89d9d3',
        '#b0ecde',
        '#d7ffe9',
        '#ec8b63',
        '#f3a57e',
        '#f8be9a',
        '#fcd7b7',
        '#fdf1d4',
        '#ed5a6a',
        '#f27885',
        '#f695a0',
        '#fbb3ba',
        '#ffd0d5',
        '#ae3e88',
        '#d44fa4',
        '#ea71bc',
        '#f89ad3',
        '#ffcae9',
      ],
      backgroundChip: 'citrus',
      isVisbleNew: false,
      keyBus: 1,
      items: ['1', '2'],
      showBusType: false,
      form: {
        number: '',
        plate: '',
        owner: '',
        floor: 'Uno',
        color: '',
        type: '',
        company: '',
        seats: [{ floor: '1', number: '' }]
      },
      formUpdate: {},
      typeTransports: [
        { name: 'Bus', value: 'bus' },
        { name: 'Buseta', value: 'van' },
        { name: 'Tren', value: 'train' },
        { name: 'Avión', value: 'plane' },
        { name: 'Auto', value: 'car' },
        { name: 'Bote', value: 'boat' },
      ],
      company: '',
      listUnitys: [],
      headers: [{
          text: 'Número Unidad',
          align: 'center',
          sortable: true,
          value: 'number'
        },
        {
          text: 'Placa',
          align: 'center',
          sortable: true,
          value: 'plate'
        },
        { text: 'Nombre Propietario', value: 'owner', align: 'left' },
        { text: 'Pisos', value: 'floor', align: 'left' },
        { text: 'Número de asientos', value: 'carbs', align: 'center', sortable: false },
        { text: '', value: '', align: 'left', sortable: false }
      ],
      rules: {
        required: (value) => !!value || 'Requerido',
        numero_unico: (v) => this.existeNumero(v) || 'Ya existe este número',
        max: (v) => v.length <= 40 || 'Máximo 40 caracteres',
        maxtext: (v) => v.length <= 10 || 'Máximo 10 caracteres',
        minseats: (v) => v > 0 || 'Debe ser mayor a 0'
      },
      dialog: false,
      listUnitysOriginal: [],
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
      let result = _.filter(this.listUnitysOriginal,
        function(o) {
          return o.owner.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.number).indexOf(String(val)) > -1
        }
      )
      this.listUnitys = result
    }
  },
  methods: {
    handlerChangeNumberSeat() {
      // if(this.form)
      //   this.showBusType = this.form.type == 'bus' && this.form.seats[0].number > 0    
      this.showBusType = this.form.seats[0].number > 0
      this.keyBus++
    },
    handleChangeFloors(floor) {
      this.form.seats = [];
      for (let i = 1; i <= floor; i++)
        this.form.seats.push({ floor: i, number: '' });
    },
    handleChangeFloorsUpdate(floor) {
      this.formUpdate.seats = [];
      for (let i = 1; i <= floor; i++)
        this.formUpdate.seats.push({ floor: i, number: '' });
    },
    editSelected(item) {
      this.formUpdate = {
        _id: item._id,
        number: item.number,
        plate: item.plate,
        color: item.color,
        owner: item.owner,
        floor: item.floor,
        company: item.company,
        seats: item.seats,
        type: item.type
      };
      //console.log(this.formUpdate);
    },
    cancel() {
      this.isVisbleNew = false
      this.resetValues()
      this.$refs.formUnity.reset()
    },
    existeNumero(v) {
      let result = _.find(this.listUnitysOriginal, (r) => { return r.number == v })
      if (this.formUpdate)
        if (result && this.formUpdate._id)
          result = result._id !== this.formUpdate._id;
      let r = !!result
      return !r
    },
    toUppercase: function(v) {
      // console.log(v)
      this.form.owner = this.form.owner.toUpperCase()
    },
    resetValues() {
      this.form = {
        number: '',
        plate: '',
        owner: '',
        floor: '1',
        color: '',
        type: '',
        company: this.company,
        seats: [{ floor: '1', number: '' }]
      }
      this.formUpdate = null;
    },
    submit() {
      if (this.$refs.formUnity.validate()) {
        this.form.owner = this.form.owner.toUpperCase();
        this.form.number = this.form.number.toUpperCase();
        this.form.plate = this.form.plate.toUpperCase();
        let data = {
          companyId: this.companyId,
          transports: this.form
        }
        this.isVisbleNew = false
        this.$http.post('admin/transport/new', data).then((res) => {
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
      if (this.$refs.formUnityUpdate.validate()) {
        this.formUpdate.owner = this.formUpdate.owner.toUpperCase();
        this.formUpdate.number = this.formUpdate.number.toUpperCase();
        this.formUpdate.plate = this.formUpdate.plate.toUpperCase();
        let data = {
          companyId: this.companyId,
          transports: this.formUpdate
        }
        //this.isVisbleNew = false
        this.$http.post('admin/transport/update', data).then((res) => {
            if (res.status == 200) {
              //this.isVisbleNew = false
              //this.resetValues()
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
    newUnity() {
      this.resetValues()
      this.isVisbleNew = true
      this.getRandom()
    },
    getRandomInt(min, max) {
      min = Math.ceil(min)
      max = Math.floor(max)
      return Math.floor(Math.random() * (max - min + 1)) + min
    },
    getRandom() {
      this.form.color = this.backgroundChip = this.color[this.getRandomInt(0, this.color.length)]
    },
    deleteUnity(unity) {
      console.log(unity)
      this.toDelete = unity
      this.dialog = true
    },
    confirmDelete() {
      this.$http.post('admin/transport/delete', {
          transport: this.toDelete,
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
          //console.log(company)
          this.listUnitys = company.transports
          this.listUnitysOriginal = this.listUnitys;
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
