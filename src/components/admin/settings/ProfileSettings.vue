<template>
  <div id="companySettings">
    <Menu :key="keyMenu"></Menu>
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap >
          <v-flex md3>
            <MenuVertical active="0"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
            <v-flex xs12>
                <span class="headline">General</span>
            </v-flex>
            <v-flex xs12 mb-4>
              <v-divider></v-divider>
            </v-flex>
            <v-flex md12>
               <v-layout row wrap>
                <v-flex md8>
                  <el-form :model="data" status-icon :rules="rules" ref="ruleForm" label-width="120px">
                    <v-layout row wrap v-if="data">
                      <v-flex xs12>
                        <span class="body-2">Nombre</span><br/>
                        <small class="gris--text">El nombre de tu empresa, como se mostrará a tus clientes.</small>
                      </v-flex>
                      <v-flex xs12>
                        <el-form-item  label-width="0" prop="name">
                          <el-input  v-model="data.name"></el-input>
                        </el-form-item>
                      </v-flex>
                      <v-flex xs12>
                        <span class="body-2">Dominio</span><br/>
                        <small  class="gris--text">Como te econtrarán tus clientes. </small><small class="gris--text text-lowercase">https://{{APP_NAME}}.com/<strong>{{data.domain}}</strong></small>
                      </v-flex>
                      <v-flex xs12>
                        <el-form-item  label-width="0" prop="domain">
                          <el-input :disabled="enabledDomain" v-model="data.domain">
                             <template slot="prepend"><span  class="text-lowercase">https://{{APP_NAME}}.com/</span></template>
                          </el-input>
                        </el-form-item>
                        <el-button size="small" @click="changeEditDomain" type="text">{{enabledDomain == true ? 'Editar dominio' : 'Cancelar edición dominio'}}</el-button><br/>
                        <small class="gris--text">Editar tu dominio puede tener efectos negativos, como la ruptura de enlaces ya direccionados al nombre previamente elegido. <strong>Cámbialo solamente si aún no lo has hecho público</strong>  </small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Idioma</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled  v-model="data.languages[0].nativeName"></el-input>
                        <br/><small class="gris--text">El idioma por defecto de tu tienda. La página de inicio de tu área de reserva se abrirá en este idioma por defecto.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Moneda</span>
                      </v-flex>
                      <v-flex xs12>
                        <el-input disabled v-model="data.currencies[0].code"></el-input>
                        <br/><small class="gris--text">Todos los precios de los boletos, y todos los pagos serán recibido en esta moneda.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <span class="body-2">Zona horaria</span>
                      </v-flex>
                      <v-flex xs12>
                      <el-select disabled v-model="data.timezones.default" placeholder="Seleccionar">
                        <el-option
                          v-for="item in data.timezones.options"
                          :key="item"
                          :label="item"
                          :value="item">
                        </el-option>
                      </el-select>
                         <br/><small class="gris--text">La zona horaria predeterminada de tu empresa. Sin embargo, esta zona horaria se refiere solo a las marcas de tiempo que se muestran en el área de administración. Las zonas horarias para los horarios de salida / llegada están vinculadas a la estación correspondiente.</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <v-btn  @click="updateInfoCompany" class="button-completion">Actualizar información</v-btn>
                      </v-flex>
                      <v-flex xs12>
                        <v-divider></v-divider>
                      </v-flex>
                      <v-flex xs12 mt-4>
                        <span class="body-2">Visibilidad</span>
                      </v-flex>
                      
                    <el-alert
                      v-if="data.status !== 'valid'"
                      title="Cuenta no verificada"
                      description="Asegúrate de completar la información de tu empresa y comunícate con nosotros para que puedas activar la visibilidad."
                      :closable="false"
                      type="warning">
                    </el-alert>

                      <v-flex xs12>
                        <v-switch
                          color="greengit"
                          :disabled = "data.status !== 'valid'"
                          v-model="isVisible"
                          hide-details
                        ></v-switch>
                         <br/>
                         <small class="gris--text">Si tu empresa estará o no disponible para los clientes. Útil para hacer su tienda "privada" hasta que todo esté configurado.<br/>Cuando está visible tus clientes pueden revisar tus recorridos en <a :href="'https://www.buscarfly.com'+COMPANY_DOMAIN">{{'www.buscarfly.com'+COMPANY_DOMAIN}}</a> y comprar boletos si en tus precios has activado la venta por internet</small>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <v-btn  :disabled = "data.status !== 'valid'"  @click="updatePrivacyCompany" class="button-secondary">Actualizar visibilidad</v-btn>
                      </v-flex>
                    </v-layout>
                  </el-form>
                </v-flex>
                <v-flex md4 pl-3>
                  <v-card flat>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-center layout align-center justify-center v-if="!showUpload" class="px-3">
                          <img style="max-width:100%; max-height:200px; border-radius:4px;" :src="urlLogos+logo">
                      </v-flex>
                      <v-flex text-xs-center v-if="!showUpload">
                        <el-button type="text" @click="showUpload=true; nameFile=''; imageUrl=''">Cambiar imagen</el-button>
                      </v-flex>
                      <v-flex xs12 text-xs-center layout align-center justify-center  v-if="showUpload">
                        <el-upload :headers='uploadHeader' class="avatar-uploader" name="foo" :action="urlEndPoint" :show-file-list="false" accept="image/*" :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
                          <img v-if="imageUrl" :src="imageUrl" class="avatar">
                          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                        </el-upload>
                      </v-flex>
                      <v-flex text-xs-center v-if="showUpload">
                        <v-btn small class="button-secondary" dark @click="showUpload=false; imageUrl=''" flat>Cancelar</v-btn>
                        <v-btn small class="button-completion" dark @click="updateLogoCompany" flat>Guardar</v-btn>
                      </v-flex>
                    </v-layout>
                  </v-card>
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
      isVisible: false,
      keyMenu :'1',
      enabledDomain: true,
      snackbar: false,
      APP_NAME: APP_NAME,
      validacionDomain :false,
      data: null,
      nameFile:'',
      originalDomain:'',
      COMPANY_DOMAIN: '/'+localStorage.getItem('domain'),
      imageUrl: '',
      logoDefault: "company_default.svg",
      logo: 'company_default.svg',
      showUpload: false,
      urlEndPoint: APIENDPOINT + 'upload',
      uploadHeader:  {
       'Authorization': 'Bearer ' + localStorage.getItem('token'),
      },
      urlLogos: "/upload/",
      dialog: false,
      companyId: null,
      rules: {
        name: [{ required: true, message: 'Requerido' }],
        domain: [
          { required: true, message: 'Requerido' },
          { validator: validateDomain}
        ]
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
      beforeAvatarUpload(file) {
        const isJPG = file.type === 'image/jpeg' || file.type === 'image/png';
        const isLt2M = file.size / 1024 / 1024 < 2;

        if (!isJPG) {
          this.showError('La imagen debe estar en formato JPG o PNG!');
        }
        if (!isLt2M) {
          this.showError('La imagen excede los 2MB!');
        }
        return isJPG && isLt2M;
      },    
    showError(message){
      this.$notify({
        title: "Error",
        message: message,
        type: "error"
      });
    },
    showInfo(message){
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success"
      });
    },
    changeEditDomain(){
      this.enabledDomain=!this.enabledDomain;
      if(this.enabledDomain)
        this.data.domain = this.originalDomain;
    },
    consultarDomain(value) {

    },
    validDomain(value){
      //console.log(value)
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
              name: this.data.name,
              domain: this.data.domain,
              languages: this.data.languages,
              timezones: this.data.timezones,
              //private: this.data.private,
              coutry: this.data.country,
              currencies: this.data.currencies,
            }
          }
          HTTP.post('admin/company', data)
            .then(response => {
              //console.log(response)
              this.originalDomain = this.data.domain;
              this.enabledDomain = true;
              this.showInfo("Cambios realizados");
              this.isUpdateCompany = false
            }).catch(e=>{
              this.$store.dispatch('emitError', e);
            });
        }
      });
    },
    updatePrivacyCompany() {
      let data = {
        id: this.data._id,
        data: {
          private: !this.isVisible,
        }
      }
      HTTP.post('admin/company', data)
        .then(response => {
          this.showInfo("Has cambiado la visibilidad de tu empresa");
          localStorage.setItem('private', !this.isVisible)
          this.keyMenu = this.keyMenu + 1;
        }).catch(e=>{
          this.$store.dispatch('emitError', e);
        });
    },
    updateLogoCompany() {
      let data = { id: this.companyId, data: { logo: this.nameFile } }
      HTTP.post('admin/company', data)
        .then(response => {
          this.showUpload = false
          this.data.logo = this.nameFile
          this.logo = this.nameFile;
          this.keyMenu = this.keyMenu + 1;
          localStorage.setItem('logo', this.nameFile)
          //console.log(this.nameFile)
          if (this.nameFile == "") {
            this.data.logo = this.logoDefault
            localStorage.setItem('logo', this.logoDefault)
          }
        })
    },
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.nameFile = res.nameFile
    },
    loadData() {
      this.$Progress.start();
      HTTP.get('admin/company/' + this.companyId)
        .then(response => {
          this.data = response.data.company
          this.isVisible = !this.data.private;
          //console.log(this.data)
          this.originalDomain =  this.data.domain;
          if (this.data.logo == "") {
            this.data.logo = this.logoDefault
            this.data.private = !this.data.private;
            this.logo = this.logoDefault;
            localStorage.setItem('logo', this.logoDefault)
          }else{
            this.logo = this.data.logo;
          }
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
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px ! important;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
  border-radius: 4px ! important;
}

.logo {
  font-family: 'Montserrat', sans-serif;
  font-size: 32px;
  letter-spacing: -.07em;
  font-weight: bold;
  font-style: italic;
  color: white;
  padding: 5px
}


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
