<template>
  <div id="listUsersCompany">
    <Menu class="mb-4"></Menu>
    <div class="container-xxl">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex xs12 mb-3>
            <div class="subhead">
              <router-link :to="'/'+COMPANY_DOMAIN+'/admin'" class="headline link">
                Administración ·
              </router-link>
              <span class="headline">Usuarios</span><br />
              <span class="gris--text subheading">Listado de usuarios de tu empresa</span><br />
            </div>
          </v-flex>
          <v-flex xs7>
            <el-input placeholder="Buscar usuario..." v-model="searchInput" size='medium' style="width:100%" clearable>ƒ</el-input>
          </v-flex>
          <v-flex xs2 text-xs-left pl-5>
            <span class="negro--text subheading highlighted">Usuarios</span><span class="ml-1 counter">{{data.length}}</span>
          </v-flex>
          <v-flex xs12 sm3 ma-0 pa-0 text-xs-right>
            <v-btn v-if="$can('create', 'transports')" medium @click="newUser" class="button-primary justify-end" dark>Nuevo usuario</v-btn>
          </v-flex>
          <v-flex xs12 mb-3>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 v-if="isVisbleNew" mb-5>
            <v-card flat class="card-resultado pa-3">
              <v-form ref="formUser" lazy-validation>
                <v-layout row wrap>
                  <v-flex xs12 mb-3>
                    <span class="title">Nuevo usuario</span>
                  </v-flex>
                  <v-flex xs12 md4>
                    <v-select :items="items" item-value="value" item-text="name" v-model="form.role" :rules="[rules.required]" label="Tipo" outline></v-select>
                  </v-flex>
                  <v-flex xs12 md4 hidden-xs-only></v-flex>
                  <v-flex xs12 md4 hidden-xs-only></v-flex>
                  <v-flex md4>
                    <v-text-field label="Nombre" placeholder="Persona/Tienda" v-model="form.name" :rules="[rules.required, rules.nombre]" outline></v-text-field>
                  </v-flex>
                  <v-flex md4>
                    <v-text-field outline label="Correo electrónico" v-model="form.email" :rules="[rules.required, rules.email, rules.email_unico]"></v-text-field>
                  </v-flex>
                  <v-flex md4>
                    <v-text-field label="Teléfono" v-model="form.phone" outline></v-text-field>
                  </v-flex>
                  <!-- <v-flex md4 v-if="form.role == 'agent'"> -->
                  <v-flex md4>
                    <v-autocomplete :items="listPlaces" item-text="nameStation" return-object v-model="form.place" :rules="[rules.required]" label="Oficina" outline> </v-autocomplete>
                  </v-flex>
                  <v-flex xs12 v-if="form.role == 'foreign'">
                    <v-text-field label="Observaciones" placeholder="Esrcibe algunos detalles (dirección, contacto, etc) sobre este usuario post-pago" v-model="form.observations" outline></v-text-field>
                  </v-flex>
                  <v-flex xs12>
                    <span class="gris--text" v-html="info"></span>
                  </v-flex>
                </v-layout>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn class="button-secondary" @click="cancel()">Cancelar</v-btn>
                  <v-btn class="button-completion" @click="submit">Crear Usuario</v-btn>
                </v-card-actions>
              </v-form>
            </v-card>
          </v-flex>
          <v-flex xs12 mt-3>
            <v-data-table :headers="headers" :items="data" hide-actions class="elevation-0" item-key="_id">
              <template slot="no-data">
                <v-layout my-3 justify-center align-center row wrap class="box-no-result">
                  <v-flex xs6 text-xs-center>
                    <span class="title gris--text">Ningún usuario encontrado</span>
                  </v-flex>
                </v-layout>
              </template>
              <template slot="items" slot-scope="props">
                <tr>
                  <td class="text-xs-left">
                    <span :class="getColorStatus(props.item.status)">{{ props.item.status == 'enable' ? 'activo' : props.item.status == 'pending' ? 'pendiente' : 'desactivo'}}</span>
                  </td>
                  <td class="text-xs-left">
                    <v-chip :color="getColor(props.item.role)" text-color="white">{{props.item.role == 'administrator' ? 'Administrador' : props.item.role == 'agent' ? 'Agente' : 'Externo'}}</v-chip>
                  </td>
                  <td>{{props.item.name }}</td>
                  <td class="text-xs-left">{{ props.item.email}}</td>
                  <!-- <td class="text-xs-left">{{ props.item.phone}}</td> -->
                  <td class="text-xs-left">{{ props.item.place ? props.item.place.name : ''}}</td>
                  <td class="text-xs-right">
                    <v-btn v-if="$can('update', 'users')" color="transparent" flat small @click="props.expanded = !props.expanded; editSelected(props.item)">
                      <v-icon small class="px-2" color="gris2">edit</v-icon><span class="gris2--text caption">editar</span>
                    </v-btn>
                    <v-btn v-if="$can('update', 'users')" :disabled="disabled(props)" color="transparent" flat small @click="deleteUser(props.item)">
                      <v-icon small class="px-2" color="gris2">clear</v-icon><span class="gris2--text caption">eliminar</span>
                    </v-btn>
                  </td>
                </tr>
              </template>
              <template slot="expand" slot-scope="props">
                <v-card flat class="pa-5">
                  <v-form ref="formUserUpdate" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs12 mb-3>
                        <span class="title">Editar usuario</span>
                      </v-flex>
                      <v-flex xs12 v-if="formUpdate.status != 'pending'">
                        <v-switch :disabled="disabled(props)" @change="handlerChangeStatus(formUpdate.status); props.expanded = !props.expanded" color="greengit" v-model="status" :label="formUpdate.status == 'enable' ? 'activo' : 'desactivo'"></v-switch>
                      </v-flex>
                      <v-flex xs12 md4>
                        <v-select :items="items" item-value="value" item-text="name" v-model="formUpdate.role" :rules="[rules.required]" label="Tipo" outline></v-select>
                      </v-flex>
                      <v-flex xs12 md4 hidden-xs-only></v-flex>
                      <v-flex xs12 md4 hidden-xs-only></v-flex>
                      <v-flex md4>
                        <v-text-field label="Nombre" placeholder="Persona/Tienda" v-model="formUpdate.name" :rules="[rules.required, rules.nombre]" outline></v-text-field>
                      </v-flex>
                      <v-flex md4>
                        <v-text-field outline label="Correo electrónico" v-model="formUpdate.email" :rules="[rules.required, rules.email, rules.email_unico]"></v-text-field>
                      </v-flex>
                      <v-flex md4>
                        <v-text-field label="Teléfono" v-model="formUpdate.phone" outline></v-text-field>
                      </v-flex>
                      <!-- <v-flex md4 v-if="formUpdate.role == 'agent'"> -->
                      <v-flex md4>
                        <v-autocomplete :items="listPlaces" item-text="nameStation" return-object v-model="formUpdate.place" :rules="[rules.required]" label="Oficina" outline></v-autocomplete>
                      </v-flex>
                      <v-flex xs12 v-if="formUpdate.role == 'foreign'">
                        <v-text-field label="Observaciones" placeholder="Esrcibe algunos detalles (dirección, contacto, etc) sobre este usuario post-pago" v-model="formUpdate.observations" outline></v-text-field>
                      </v-flex>
                      <v-flex xs12>
                        <span class="gris--text" v-html="info"></span>
                      </v-flex>
                    </v-layout>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn color="button-secondary" @click="props.expanded = !props.expanded">Cancelar</v-btn>
                      <v-btn class="white--text  button-completion" @click="submitUpdate(props);">Guardar cambios</v-btn>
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
        <v-card-text><span>¿Esta seguro de elimnar el usuario</span><span class="highlighted"> {{toDelete.name}}?</span></v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="dialog=false">Cancelar</v-btn>
          <v-btn color="btndialog" flat="flat" @click.native="confirmDelete">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="isCompleted" max-width="500" persistent>
      <v-layout justify-center align-center row wrap class="box-no-result">
        <v-flex xs12 text-xs-center>
          <v-progress-circular indeterminate color="gris"></v-progress-circular>
          <v-flex xs12 text-xs-center mt-1>
            <span class="gris--text">Actualizando datos...</span>
          </v-flex>
        </v-flex>
      </v-layout>
    </v-dialog>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import Menu from '../Menu'
import axios from 'axios'
import { HTTP, MBOX_ACC_TOKEN, APP_NAME } from '../../../app.config'
import store from '../../../store'
require('../../../../static/css/style.css')
var _ = require('lodash')
export default {
  name: 'list-unity-company',
  components: {
    Menu
    // ViewCardRoute
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      COMPANY_DOMAIN: localStorage.getItem('domain'),
      isCompleted: false,
      validacion_email: false,
      isVisbleNew: false,
      info: '',
      status: false,
      form: {
        name: '',
        email: '',
        role: '',
        company: '',
        phone: '',
        status: 'enable',
        observations: '',
        place: '',
      },
      items: [
        { name: 'Adminstrador', value: 'administrator' },
        { name: 'Agente', value: 'agent' },
        { name: 'Externo', value: 'foreign' },
      ],

      formUpdate: {},
      originalEmail: '',
      company: '',
      data: [],
      headers: [
        { text: 'Estado', value: 'status', align: 'left' },
        {
          text: 'Tipo',
          align: 'left',
          sortable: true,
          value: 'role'
        },
        { text: 'Nombre', value: 'name', align: 'left' },
        { text: 'Email', value: 'email', align: 'left' },
        // { text: 'Teléfono', value: 'phone', align: 'center', sortable: false },
        { text: 'Oficina', value: 'place', align: 'left' },
        { text: '', value: '', align: 'left', sortable: false }

      ],
      rules: {
        required: (value) => !!value || 'Requerido',
        email: (value) => {
          const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value ? value.trim() : '') || 'Correo electrónico inválido'
        },
        nombre: (v) => v && v.length <= 64 || 'Tamaño máximo 64 caracteres',
        email_unico: (v) => {
          if (v) this.consultarEmail(v);
          return v && this.validacion_email || 'El email ya existe'
        },
      },
      dialog: false,
      dataOriginal: [],
      searchInput: '',
      toDelete: '',
      toUpdate: '',
      companyId: null
    }
  },
  filters: {

  },
  computed: {

  },
  watch: {
    "formUpdate.status"(val) {
      //console.log(val)
      this.status = val == "enable" ? true : false;
    },
    "formUpdate.role"(val) {
      // if (val == 'administrator')
      // this.formUpdate.place = "";
    },
    "form.role"(val) {
      if (val == 'administrator')
        this.info = `Los usuarios <strong>Administradores</strong> tienen total acceso a todos los módulos de ${this.APP_NAME}. Estos pueden cambiar incluso las configuraciones de tu empresa. <strong>Se recomienda discreción</strong> con la creación este tipo de usuarios. <br/>  <br/> Los Administradores son los únicos que puden ingresar la planificación de los recorridos. Por lo tanto estos usuarios deberán preparar los recorridos para que los agentes o vendores externos puedan hacer su trabajo`
      else if (val == 'agent')
        this.info = `Los usuarios <strong>Agentes</strong> solamente podrán buscar recorridos, vender y cancelar boletos. En ningún caso podrán modificar los datos de los recorridos excepto la asginación o cambio de transporte. <strong>Crea este tipo de usuarios para los agentes vendedores de tus oficinas</strong>.`
      else if (val == 'foreign')
        this.info = `Los usuarios <strong>Externos</strong> son usuarios que deben ser creados únicamente si quieres vender boletos en lugares como tiendas, agencias de viajes, etc., bajo la modalidad de <strong>POST-PAGO</strong>. ${this.APP_NAME} te informará de estas ventas, pero recuerda que tu empresa es la responsable de realizar estos cobros. <br/><br/> Obviamente estos boletos podrían venderse a precios diferentes a los de ventanilla, por lo que, en la creación de precios puedes establecer los valores a los cuales ellos venderán.`
    },
    searchInput(val) {
      let result = _.filter(this.dataOriginal,
        function(o) {
          //console.log(o)
          let isPlace = o.place ? o.place.name.toLowerCase().indexOf(val.toLowerCase()) > -1 : false;
          return o.name.toLowerCase().indexOf(val.toLowerCase()) > -1 ||
            o.email.toLowerCase().indexOf(val.toLowerCase()) > -1 || isPlace
        }
      )
      this.data = result
    }
  },
  methods: {
    disabled(prop) {
      //console.log(user)
      let user = prop.item;
      let isSameUser = user._id == localStorage.getItem("userId");
      return isSameUser
    },
    handlerChangeStatus(val) {
      let status = this.status ? "enable" : "disabled";
      let data = {
        companyId: this.companyId,
        userId: this.formUpdate._id,
        data: {
          status: status,
        }
      };
      this.updateUser(data);
    },
    showInfo() {
      this.$notify({
        title: "Exitoso",
        message: "Usuario guardado",
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    loadPlaces() {
      HTTP.get('company/places/' + localStorage.getItem('companyId'))
        .then(response => {
          //console.log(response);
          this.listPlaces = response.data;
          this.listPlaces = _.filter(this.listPlaces, place => {
            return place.type == 'shop'
          });
        });
    },
    getColorStatus(status) {
      return status == 'enable' ? 'greengit--text' : status == 'pending' ? 'gris--text' : 'pink--text'
    },
    getColor(role) {
      return role == 'administrator' ? 'primary' : role == 'agent' ? 'greengit' : 'fly'
    },
    consultarEmail(email) {
      let mailIsSameUser = this.originalEmail == email;
      //console.log("Correo del mismo usuario " + mailIsSameUser +" "+this.originalEmail + " " + email) ;
      if (!mailIsSameUser) {
        HTTP.get('user/auth/' + email)
          .then(response => {

            if (response.data.message == "ok") {
              this.validacion_email = true
            } else { this.validacion_email = false }
          })
          .catch(e => {
            console.log(this.errors)
            this.validacion_email = false;
          })
      } else {
        this.validacion_email = true;
      }

    },
    editSelected(item) {
      // console.log(item)
      this.formUpdate = _.clone(item);
      this.originalEmail = this.formUpdate.email;
      //console.log(this.formUpdate);
    },
    cancel() {
      this.isVisbleNew = false
      this.resetValues()
      this.$refs.formUser.reset()
    },
    existeNumero(v) {
      let result = _.find(this.dataOriginal, (r) => { return r.number == v })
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
        name: '',
        email: '',
        role: '',
        company: '',
        phone: '',
        status: 'enable',
        observations: '',
        place: ''
      }
      this.formUpdate = {};
    },
    submit() {
      if (this.$refs.formUser.validate()) {
        this.isCompleted = true;
        this.isVisbleNew = false
        this.form.company = this.companyId;

        //console.log(this.form)

        this.$http.post('user/new', this.form).then((res) => {
            if (res.status == 200) {
              this.isVisbleNew = false
              this.resetValues()
              this.cargarCompany()
              this.isCompleted = false;
              this.showInfo();
            }
          })
          .catch((err) => {
            console.log(err)
            this.isCompleted = false;
            this.$store.dispatch('emitError', err);
          })
      }
    },
    submitUpdate(props) {
      let data = {
        companyId: this.companyId,
        userId: this.formUpdate._id,
        data: {
          name: this.formUpdate.name,
          role: this.formUpdate.role,
          email: this.formUpdate.email,
          phone: this.formUpdate.phone,
          place: this.formUpdate.place,
          observations: this.formUpdate.observations
        }
      };
      // console.log(data)
      this.updateUser(data);
      if (this.$refs.formUserUpdate.validate()) {
        props.expanded = !props.expanded
      }
    },
    newUser() {
      this.isVisbleNew = true;
    },
    deleteUser(user) {
      console.log(user)
      this.toDelete = user
      this.dialog = true
    },
    updateUser(data) {
      let isValid = false;
      console.log(data.data)
      if(data.data.status == 'deleted')
        isValid = true
      else
        isValid = this.$refs.formUserUpdate.validate();
      if (isValid) {
        this.isCompleted = true;
        this.$http.post('user/update', data).then((res) => {
            if (res.status == 200) {
              this.dialog = false
              this.cargarCompany()
              this.isCompleted = false;
              this.showInfo();
            }
          })
          .catch((err) => {
            console.log(err)
            this.isCompleted = false;
            this.$store.dispatch('emitError', err);
          })
      }
    },
    confirmDelete() {
      let data = {
        companyId: this.companyId,
        userId: this.toDelete._id,
        data: {
          status: "deleted",
          reset_password_token: '',
          token: ''
        }
      };
      this.updateUser(data);
    },
    cargarCompany() {
      this.$Progress.start();
      this.$http.get(`users/${this.companyId}`)
        .then(response => {
          this.data = response.data
          //console.log(this.data)
          this.dataOriginal = this.data;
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
  mounted() {
    this.loadPlaces();
  }
};

</script>
<style>
</style>
