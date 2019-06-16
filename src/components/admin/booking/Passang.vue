<template>
  <el-form :model="data" :rules="rules" ref="ruleForm" v-if="isMain">
    <v-layout row wrap>
      <v-flex xs12 mb-3>
        <v-icon color="greencompletion">event_seat</v-icon><span class="title"> {{data.seat}}</span>
        <br />
        <span class="body-2" v-if="!isMain">
          <v-icon small color="git">person</v-icon> Pasajero
        </span>
        <span class="body-2" v-if="isMain">
          <v-icon small color="git">person</v-icon> Pasajero Principal
        </span>
      </v-flex>
      <v-flex xs12 md6 v-if="isMain">
        <span class="body-1">Tipo identificación</span>
        <el-form-item prop="tipo_identificacion">
          <el-select :disabled="blockField" v-model="data.tipo_identificacion" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in options" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
      <!--       <v-flex xs12 md6 v-if="isMain">
        <v-flex xs12><span class="body-1">Número identificación</span></v-flex>
        <el-form-item prop="identifiacion">
        <el-select v-model="data.identifiacion" :remote-method="remoteMethodIndentity" remote filterable allow-create placeholder="Selecciona o agrega" style="width:100%;">
          <el-option v-for="item in listIdentitys" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      </v-flex> -->
      <v-flex xs12 md6 v-if="isMain">
        <v-flex xs12><span class="body-1">Número identificación</span></v-flex>
        <el-form-item prop="identifiacion">
          <el-input v-model="data.identifiacion" @blur="tryTogetPassanger" @keyup.enter.native="tryTogetPassanger" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Nombres</span>
        <el-form-item prop="nombre">
          <el-input :disabled="blockField" v-model="data.nombre" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Apellidos</span>
        <el-form-item prop="apellido">
          <el-input v-model="data.apellido" clearable :disabled="blockField">
          </el-input>
        </el-form-item>
      </v-flex>
      <!--       <v-flex xs12 md6 v-if="isMain">
        <v-flex xs12><span class="body-1">Email</span></v-flex>
        <el-form-item prop="email">
          <el-input v-model="data.email" clearable>
          </el-input>
        </el-form-item>
      </v-flex> -->
      <v-flex xs12 md6>
        <span class="body-1">Tipo pasajero</span>
        <el-form-item prop="tipo_pasajero">
          <el-select v-model="data.tipo_pasajero" :disabled="blockField" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in types_passenger" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
    </v-layout>
  </el-form>
  <el-form :model="data" :rules="rules" ref="ruleForm" v-else>
    <v-layout row wrap>
      <v-flex xs12 mb-3>
        <v-icon color="greengit">event_seat</v-icon><span class="title"> {{data.seat}}</span>
        <br />
        <span class="body-2" v-if="!isMain">
          <v-icon small color="git">person</v-icon> Pasajero
        </span>
        <span class="body-2" v-if="isMain">
          <v-icon small color="git">person</v-icon> Pasajero Principal
        </span>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Tipo identificación</span>
        <el-form-item prop="tipo_identificacion">
          <el-select v-model="data.tipo_identificacion" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in options" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <v-flex xs12><span class="body-1">Número identificación</span></v-flex>
        <el-form-item prop="identifiacion">
          <el-input v-model="data.identifiacion" @blur="tryTogetPassanger" clearable @keyup.enter.native="tryTogetPassanger">
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Nombres</span>
        <el-form-item prop="nombre">
          <el-input v-model="data.nombre" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Apellidos</span>
        <el-form-item prop="apellido">
          <el-input v-model="data.apellido" clearable>
          </el-input>
        </el-form-item>
      </v-flex>
      <v-flex xs12 md6>
        <span class="body-1">Tipo pasajero</span>
        <el-form-item prop="tipo_pasajero">
          <el-select v-model="data.tipo_pasajero" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in types_passenger" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex>
    </v-layout>
  </el-form>
</template>
<script>
import { HTTP } from "../../../app.config";
//import axios from 'axios';

export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    isMain: { default: false, type: Boolean },
    data: { type: Object }
  },
  data() {
    var validateCi = (rule, value, callback) => {
      if (value === '' && (this.data.tipo_identificacion == 'CI' || this.data.tipo_identificacion == 'RUC' || this.data.tipo_identificacion == 'Pasaporte')) {
        callback(new Error('Requerido'));
      } else {
        let result = this.data.tipo_identificacion == 'CI' ? this.vCed(value) : true;
        if (result) {
          callback();
        }
        callback(new Error('CI incorrecta'));
      }
    };
    return {
      blockField: false,
      listIdentitys: [{
        value: 'HTML',
        label: 'HTML'
      }, {
        value: 'CSS',
        label: 'CSS'
      }, {
        value: 'JavaScript',
        label: 'JavaScript'
      }],
      value: '',
      isComponentValid: false,
      nombre: '',
      companyId: '',
      rules: {
        nombre: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: 'blur' }
        ],
        apellido: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: ['blur', 'change'] }
        ],
        // email: [
        //   // { required: true, message: 'Requerido', trigger: 'blur' },
        //   { type: 'email', message: 'Formato incorrecto', trigger: ['blur', 'change'] }
        // ],
        pais: [
          // { required: true, message: 'Requerido', trigger: 'blur, change' }
        ],
        identifiacion: [
          { validator: validateCi, trigger: 'blur' }
        ],
        tipo_identificacion: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] }
        ],

      },
      options: [{
          value: 'CI',
          label: 'CI'
        },
        {
          value: 'RUC',
          label: 'RUC'
        },
        {
          value: 'Pasaporte',
          label: 'Pasaporte'
        },
        {
          value: 'Desconocido',
          label: 'Desconocido'
        },
        {
          value: 'Otros',
          label: 'Otros'
        }
      ],
      types_passenger: [{
        value: 'adult',
        label: 'Adulto'
      }, {
        value: 'child',
        label: 'Niño'
      }, {
        value: 'senior',
        label: 'Tercera edad'
      }, 
      {
        value: 'special',
        label: 'Discapacitado'
      },
      {
        value: 'student',
        label: 'Estudiante'
      }      
      ],
      value: '',
      countries: [],
      loading: false,
    }
  },
  watch: {
    "data.nombre": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid

    },
    "data.apellido": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.identifiacion": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.tipo_identificacion": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid;
      if (val == 'Otros' || val == 'Desconocido') {
        this.data.isNew = false;

        //console.log("poner como no nuevo");
      }
      if (val == 'Desconocido') this.data.identifiacion = ''
    },
    "data.email": function(val) {
      this.submitForm();
      this.data.valid = this.isComponentValid
    },
    "data.tipo_pasajero": function(val) {
      this.$emit("updatePassanger", true);
    }

  },
  methods: {

    vCed(v) {

      let cedula = v;
      if (cedula.length == 10 && cedula != '2222222222') {

        //Obtenemos el digito de la region que sonlos dos primeros digitos
        var digito_region = cedula.substring(0, 2);

        //Pregunto si la region existe ecuador se divide en 24 regiones
        if (digito_region >= 1 && digito_region <= 24) {

          // Extraigo el ultimo digito
          var ultimo_digito = cedula.substring(9, 10);

          //Agrupo todos los pares y los sumo
          var pares = parseInt(cedula.substring(1, 2)) + parseInt(cedula.substring(3, 4)) + parseInt(cedula.substring(5, 6)) + parseInt(cedula.substring(7, 8));

          //Agrupo los impares, los multiplico por un factor de 2, si la resultante es > que 9 le restamos el 9 a la resultante
          var numero1 = cedula.substring(0, 1);
          var numero1 = (numero1 * 2);
          if (numero1 > 9) { var numero1 = (numero1 - 9); }

          var numero3 = cedula.substring(2, 3);
          var numero3 = (numero3 * 2);
          if (numero3 > 9) { var numero3 = (numero3 - 9); }

          var numero5 = cedula.substring(4, 5);
          var numero5 = (numero5 * 2);
          if (numero5 > 9) { var numero5 = (numero5 - 9); }

          var numero7 = cedula.substring(6, 7);
          var numero7 = (numero7 * 2);
          if (numero7 > 9) { var numero7 = (numero7 - 9); }

          var numero9 = cedula.substring(8, 9);
          var numero9 = (numero9 * 2);
          if (numero9 > 9) { var numero9 = (numero9 - 9); }

          var impares = numero1 + numero3 + numero5 + numero7 + numero9;

          //Suma total
          var suma_total = (pares + impares);

          //extraemos el primero digito
          var primer_digito_suma = String(suma_total).substring(0, 1);

          //Obtenemos la decena inmediata
          var decena = (parseInt(primer_digito_suma) + 1) * 10;

          //Obtenemos la resta de la decena inmediata - la suma_total esto nos da el digito validador
          var digito_validador = decena - suma_total;

          //Si el digito validador es = a 10 toma el valor de 0
          if (digito_validador == 10)
            var digito_validador = 0;

          //Validamos que el digito validador sea igual al de la cedula
          if (digito_validador == ultimo_digito) {
            return true;
          } else {
            return false;
          }

        } else {
          // imprimimos en consola si la region no pertenece
          return false;
        }
      } else {
        //imprimimos en consola si la cedula tiene mas o menos de 10 digitos
        return false;
      }
    },

    // isCiValid(v) {
    //   var cad = v;
    //   var total = 0;
    //   var longitud = cad.length;
    //   var longcheck = longitud - 1;

    //   if (cad !== "" && longitud === 10 || this.validStranger(v)) {
    //     for (let i = 0; i < longcheck; i++) {
    //       if (i % 2 === 0) {
    //         var aux = cad.charAt(i) * 2;
    //         if (aux > 9) aux -= 9;
    //         total += aux;
    //       } else {
    //         total += parseInt(cad.charAt(i)); // parseInt o concatenará en lugar de sumar
    //       }
    //     }

    //     total = total % 10 ? 10 - total % 10 : 0;

    //     if (cad.charAt(longitud - 1) == total) {
    //       return true;
    //     } else {
    //       return false;
    //     }
    //   } else {
    //     return false;
    //   }


    // },
    // isCiValid(v){
    //   if (!v)
    //     return false
    //   else {
    //     var cad = v;
    //     var total = 0;
    //     var longitud = cad.length;
    //     var longcheck = longitud - 1;
    //     var i = 0;
    //     for (i = 0; i < longcheck; i++) {
    //       if (i % 2 === 0) {
    //         var aux = cad.charAt(i) * 2;
    //         if (aux > 9) aux -= 9;
    //         total += aux;
    //       } else {
    //         total += parseInt(cad.charAt(i)); // parseInt o concatenará en lugar de sumar
    //       }
    //     }
    //     total = total % 10 ? 10 - total % 10 : 0;
    //     if (cad.charAt(longitud - 1) == total) {
    //       return true
    //     } else {
    //       return false
    //     }
    //   }
    // },
    submitForm() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          this.isComponentValid = true;
          return true;
        } else {
          this.isComponentValid = false;
          return false;
        }
      });
    },
    remoteMethodIndentity(query) {
      if (query !== '') {
        this.loading = true;
        setTimeout(() => {
          this.loading = false;
          this.listIdentitys = this.listIdentitys.filter(item => {
            return item.label.toLowerCase()
              .indexOf(query.toLowerCase()) > -1;
          });
        }, 200);
      } else {
        this.listIdentitys = [];
      }
    },
    remoteMethod(query) {
      var vm = this;
      if (query !== '') {
        this.loading = true;

        // axios.get('https://restcountries.eu/rest/v2/name/' + query)
        //   .then(function(response) {
        //     vm.loading = false;
        //     vm.countries = response.data
        //     console.log(response);
        //   })
        //   .catch(function(error) {
        //     console.log(error);
        //   });

      } else {
        this.options4 = [];
      }
    },
    tryTogetPassanger() {
      if (this.data.tipo_identificacion != 'Otros' && this.data.tipo_identificacion != 'Desconocido') {
        this.blockField = true;
        if (this.data.identifiacion) {
          HTTP.get(`client/${this.data.identifiacion}/${this.companyId}`)
            .then(res => {
              let pass = res.data
              if (pass) {
                this.data.tipo_identificacion = pass.identity_type;
                this.data.identifiacion = pass.identity_number;
                this.data.nombre = pass.name;
                this.data.apellido = pass.last_name;
                this.data.email = pass.email;
                this.data.isNew = false;
              } else {
                // this.data.nombre = '';
                // this.data.apellido = '';
                // this.data.email = '';
                this.data.isNew = true;

              }
              this.blockField = false;
            })
            .catch(e => {
              console.log(e);
            });
        } else {
          this.blockField = false;
        }
        //console.log(this.data.identifiacion)
      } else {
        this.data.isNew = false;
      }

    },
  },
  mounted() {
    //this.submitForm();
    this.companyId = localStorage.getItem("companyId");
  }
};

</script>
<style>
.el-scrollbar__view {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px !important;
  font-weight: 400;
}

.el-select-dropdown__empty {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px !important;
  font-weight: 400;
}

</style>
