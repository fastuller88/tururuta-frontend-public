<template>
  <div id="NewPriceTab">
    <Menu></Menu>
    <MenuTabs class="mb-1" :data="data" :active="1"></MenuTabs>
    <div class="divir2">
      <div class="container-lg">
        <v-container grid-list-md>
          <v-form v-model="validPrice" ref="formPrices" lazy-validation>
            <v-layout row wrap justify-center align-center>
              <!--        <v-flex mt-0 v-if="data.tracks">
            <span v-if="data.tracks[0].prices"  class="counter-horarios">{{data.tracks[0].prices.length}}</span>
            <div v-else>
              <span class="counter-horarios mr-1">0</span><span class="mr-3 highlighted gris--text">Modelos de precios</span>
            </div>
            <span v-if="data.tracks[0].prices"  class="mr-3 highlighted gris--text">{{data.tracks[0].length === 1 ? 'Modelos de precios' : 'Modelo de precios'}}</span>
        </v-flex>
        <v-spacer></v-spacer>
        <v-btn to="/admin/price/new-price" class="justify-end" color="primaryold white--text" small>Nuevo modelo de precios</v-btn>
 -->
            </v-layout>
            <v-flex xs12 text-xs-left>
              <h1 v-if="!isEdit">Nuevo modelo de precios para {{data.name}}</h1>
              <h1 v-else>Editar Precios</h1>
              <!--             <v-chip text-color="gris">{{ fullName }}</v-chip>
            <v-tooltip bottom>
              <v-icon slot="activator" color="green" dark>info</v-icon>
              <span>Código auto generado</span>
            </v-tooltip> -->
            </v-flex>
            <v-flex xs12 mt-3>
              <v-card flat class="card-resultado px-4 py-3">
                <v-layout row wrap>
                  <v-flex xs12 md12 text-xs-left mt-1 px-3>
                    <span class="highlighted subheading">Nombre del grupo de precios</span>
                  </v-flex>
                  <v-flex xs12 md4 text-xs-left selected="false" px-3>
                    <v-text-field counter="40" placeholder="Regular, feriado, etc." single-line label="Nombre" v-model="priceName" :rules="[rules.required, rules.max]" outline></v-text-field>
                  </v-flex>
                  <v-flex xs12>
                    <v-card flat class="px-3 pt-3" v-if="this.routeSelected.name">
                      <v-flex xs12 md12 text-xs-left mb-5>
                        <v-layout row wrap>
                          <v-flex xs12 sm1><span class="font-weight-thin gris--text"><strong>Ventanilla:</strong></span></v-flex>
                          <v-flex xs12 sm11>
                            <span class="font-weight-thin gris--text">Precios a los que vendes en tus oficinas.</span>
                            </span>
                          </v-flex>
                          <v-flex xs12 sm1><span class="font-weight-thin gris--text"><strong>Internet:</strong></span></v-flex>
                          <v-flex xs12 sm11>
                            <span class="font-weight-thin gris--text"> Precios de ventas en internet. {{APP_NAME}} aumenta el valor de las comisiones por lo que recomendamos que sean los mismos que en ventanilla.</span>
                          </v-flex>
                          <v-flex xs12 sm1><span class="font-weight-thin gris--text"><strong>Puntos de venta:</strong></span></v-flex>
                          <v-flex xs12 sm11>
                            <span class="font-weight-thin gris--text">Precios a los que vendes en puntos de ventas externos, como pueden ser agencias de viajes u otras tiendas (post-pago). Estos precios estarán solamente disponibles para tus usuarios vendedores externos.</span>
                          </v-flex>
                        </v-layout>
                        <v-flex xs12 mt-3>
                          <span class="gris--text subheading">Estos son los tramos de tu ruta. Activa haciendo click
                            en <strong>vender boletos en este tramo</strong> para
                            cofigurar los diferentes precios</span><br />
                        </v-flex>
                      </v-flex>
                      <v-layout row wrap v-for="(track, index) in listTrackPrices" :key="index" align-center justify-center>
                        <v-flex xs12 mb-4>
                          <v-layout row align-center justify-center wrap>
                            <v-flex xs3>
                              <span class="title">{{
                                routeSelected.tracks[index].lugar_origen.county
                                }}</span><br />
                              <span class="caption">{{
                                routeSelected.tracks[index].lugar_origen.name
                                }}</span>
                            </v-flex>
                            <v-flex xs1>
                              <v-icon color="primary">keyboard_arrow_right</v-icon>
                            </v-flex>
                            <v-flex xs3 ml-4>
                              <span class="title">{{
                                routeSelected.tracks[index].lugar_destino.county
                                }}</span><br />
                              <span class="caption">{{
                                routeSelected.tracks[index].lugar_destino.name
                                }}</span>
                            </v-flex>
                            <v-flex text-xs-center xs4 pl-3>
                              <v-switch solo v-model="track.isbooking" color="greengit" label="Vender boletos en este tramo" :rules="[rules.isActivedTracks]"></v-switch>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12>
                          <v-layout row wrap align-center v-if="track.isbooking">
                            <v-flex md2></v-flex>
                            <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                              <span class="highlighted">
                                <v-icon small color="primary">accessibility</v-icon>
                                Adulto
                              </span>
                            </v-flex>
                            <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center"><span class="highlighted">
                                <v-icon small color="primary">child_care</v-icon>
                                Niño
                              </span>
                            </v-flex>
                            <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                              <span class="highlighted">
                                <v-icon small color="primary">person</v-icon>
                                Tercera edad
                              </span>
                            </v-flex>
                            <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                              <span class="highlighted">
                                <v-icon small color="primary">accessible</v-icon>
                                Discapacitado
                              </span>
                            </v-flex>
                            <v-flex md2 text-xs-center d-inline-flex my-auto class="align-center justify-center">
                              <span class="highlighted">
                                <v-icon small color="primary">fas fa-user-graduate</v-icon>
                                Estudiante
                              </span>
                            </v-flex>
                            <!--                    <v-flex md1 text-xs-center></v-flex> -->
                            <v-flex xs12 mt-2>
                              <v-layout align-center v-for="(type, indexm) in track.types">
                                <v-flex md1 t text-xs-rigth d-inline-flex my-auto class="align-center justify-center">
                                  <span class="highlighted">{{
                                    type.description
                                    }}</span>
                                </v-flex>
                                <v-flex md1 text-xs-rigth d-inline-flex my-auto class="align-center justify-center">
                                  <v-checkbox color="greencompletion" :readonly="type.name == 'default'" v-model="type.active"></v-checkbox>
                                </v-flex>
                                <v-flex md2>
                                  <v-text-field v-if="type.active && !useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" single-line label="Precio" v-money="money" v-model.lazy="type.types.adult.value" :disabled="!type.active" :rules="[
                                    rules.required,
                                    rules.cantidad(
                                      type.types.adult.value,
                                      type.active
                                    )
                                  ]" outline></v-text-field>
                                  
                                  <v-autocomplete :filter="customFilter" v-if="type.active && useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" outline :items="listArticles" :disabled="!type.active" return-object v-model.lazy="type.types.adult" item-text="value" item-value="accounting.code" :placeholder="type.types.adult.value" label="Precio" :rules="[
                                    rules.listRequired]">
                                    <template slot="no-data">
                                      <v-list-tile>
                                        <v-list-tile-title>
                                          Sin resultados
                                        </v-list-tile-title>
                                      </v-list-tile>
                                    </template>
                                    <template slot="item" slot-scope="{ item, tile }">
                                      <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                                        {{ item.accounting ? item.accounting.description.charAt(0) : "" }}
                                      </v-list-tile-avatar>
                                      <v-list-tile-content>
                                        <v-list-tile-title v-text="item.value"></v-list-tile-title>
                                        <v-list-tile-sub-title v-text="item.accounting.description"></v-list-tile-sub-title>
                                      </v-list-tile-content>
                                      <v-list-tile-action>
                                        <v-icon>mdi-coin</v-icon>
                                      </v-list-tile-action>
                                    </template>
                                  </v-autocomplete>
                                </v-flex>
                                <v-flex md2>
                                  <v-text-field v-if="type.active && !useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" single-line label="Precio" v-money="money" v-model.lazy="type.types.child.value" :disabled="!type.active" :rules="[
                                    rules.required,
                                    rules.cantidad(
                                      type.types.child.value,
                                      type.active
                                    )
                                  ]" outline></v-text-field>
                                  <v-autocomplete :filter="customFilter" v-if="type.active && useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" outline :items="listArticles" :disabled="!type.active" return-object v-model.lazy="type.types.child" item-text="value" item-value="accounting.code" :placeholder="type.types.child.value" label="Precio..." :rules="[
                                    rules.listRequired]">
                                    <template slot="no-data">
                                      <v-list-tile>
                                        <v-list-tile-title>
                                          Sin resultados
                                        </v-list-tile-title>
                                      </v-list-tile>
                                    </template>
                                    <template slot="item" slot-scope="{ item, tile }">
                                      <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                                        {{ item.accounting ? item.accounting.description.charAt(0) : "" }}
                                      </v-list-tile-avatar>
                                      <v-list-tile-content>
                                        <v-list-tile-title v-text="item.value"></v-list-tile-title>
                                        <!-- <v-list-tile-sub-title v-text="item.accounting.code"></v-list-tile-sub-title> -->
                                        <v-list-tile-sub-title v-text="item.accounting.description"></v-list-tile-sub-title>
                                      </v-list-tile-content>
                                      <v-list-tile-action>
                                        <v-icon>mdi-coin</v-icon>
                                      </v-list-tile-action>
                                    </template>
                                  </v-autocomplete>
                                </v-flex>
                                <v-flex md2>
                                  <v-text-field v-if="type.active && !useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" single-line label="Precio" v-money="money" v-model.lazy="type.types.senior.value" :disabled="!type.active" :rules="[
                                    rules.required,
                                    rules.cantidad(
                                      type.types.senior.value,
                                      type.active
                                    )
                                  ]" outline></v-text-field>
                                  <v-autocomplete :filter="customFilter" v-if="type.active && useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" outline :items="listArticles" :disabled="!type.active" return-object v-model.lazy="type.types.senior" item-text="value" item-value="accounting.code" :placeholder="type.types.senior.value" label="Precio..." :rules="[
                                    rules.listRequired]">
                                    <template slot="no-data">
                                      <v-list-tile>
                                        <v-list-tile-title>
                                          Sin resultados
                                        </v-list-tile-title>
                                      </v-list-tile>
                                    </template>
                                    <template slot="item" slot-scope="{ item, tile }">
                                      <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                                        {{ item.accounting ? item.accounting.description.charAt(0) : "" }}
                                      </v-list-tile-avatar>
                                      <v-list-tile-content>
                                        <v-list-tile-title v-text="item.value"></v-list-tile-title>
                                        <!-- <v-list-tile-sub-title v-text="item.accounting.code"></v-list-tile-sub-title> -->
                                        <v-list-tile-sub-title v-text="item.accounting.description"></v-list-tile-sub-title>
                                      </v-list-tile-content>
                                      <v-list-tile-action>
                                        <v-icon>mdi-coin</v-icon>
                                      </v-list-tile-action>
                                    </template>
                                  </v-autocomplete>
                                </v-flex>
                                <v-flex md2>
                                  <v-text-field v-if="type.active && !useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" single-line label="Precio" v-money="money" v-model.lazy="type.types.special.value" :disabled="!type.active" :rules="[
                                    rules.required,
                                    rules.cantidad(
                                      type.types.special.value,
                                      type.active
                                    )
                                  ]" outline></v-text-field>
                                  <v-autocomplete :filter="customFilter" v-if="type.active && useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" outline :items="listArticles" :disabled="!type.active" return-object v-model.lazy="type.types.special" item-text="value" item-value="accounting.code" :placeholder="type.types.special.value" label="Precio..." :rules="[
                                    rules.listRequired]">
                                    <template slot="no-data">
                                      <v-list-tile>
                                        <v-list-tile-title>
                                          Sin resultados
                                        </v-list-tile-title>
                                      </v-list-tile>
                                    </template>
                                    <template slot="item" slot-scope="{ item, tile }">
                                      <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                                        {{ item.accounting ? item.accounting.description.charAt(0) : "" }}
                                      </v-list-tile-avatar>
                                      <v-list-tile-content>
                                        <v-list-tile-title v-text="item.value"></v-list-tile-title>
                                        <!-- <v-list-tile-sub-title v-text="item.accounting.code"></v-list-tile-sub-title> -->
                                        <v-list-tile-sub-title v-text="item.accounting.description"></v-list-tile-sub-title>
                                      </v-list-tile-content>
                                      <v-list-tile-action>
                                        <v-icon>mdi-coin</v-icon>
                                      </v-list-tile-action>
                                    </template>
                                  </v-autocomplete>
                                </v-flex>
                                <v-flex md2>
                                  <v-text-field v-if="type.active && !useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" single-line label="Precio" v-money="money" v-model.lazy="type.types.student.value" :disabled="!type.active" :rules="[
                                    rules.required,
                                    rules.cantidad(
                                      type.types.student.value,
                                      type.active
                                    )
                                  ]" outline></v-text-field>
                                  <v-autocomplete :filter="customFilter" v-if="type.active && useAccounting" :ref="'txt' + index + indexm" :id="'txt' + index + indexm" outline :items="listArticles" :disabled="!type.active" return-object v-model.lazy="type.types.student" item-text="value" item-value="accounting.code" :placeholder="type.types.student.value" label="Precio..." :rules="[
                                    rules.listRequired]">
                                    <template slot="no-data">
                                      <v-list-tile>
                                        <v-list-tile-title>
                                          Sin resultados
                                        </v-list-tile-title>
                                      </v-list-tile>
                                    </template>
                                    <template slot="item" slot-scope="{ item, tile }">
                                      <v-list-tile-avatar color="indigo" class="headline font-weight-light white--text">
                                        {{ item.accounting ? item.accounting.description.charAt(0) : "" }}
                                      </v-list-tile-avatar>
                                      <v-list-tile-content>
                                        <v-list-tile-title v-text="item.value"></v-list-tile-title>
                                        <!-- <v-list-tile-sub-title v-text="item.accounting.code"></v-list-tile-sub-title> -->
                                        <v-list-tile-sub-title v-text="item.accounting.description"></v-list-tile-sub-title>
                                      </v-list-tile-content>
                                      <v-list-tile-action>
                                        <v-icon>mdi-coin</v-icon>
                                      </v-list-tile-action>
                                    </template>
                                  </v-autocomplete>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                          </v-layout>
                          <v-flex xs12 mb-5 mt-4>
                            <v-divider></v-divider>
                          </v-flex>
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-flex>
                </v-layout>
                <v-card-actions class="mt-2">
                  <v-spacer></v-spacer>
                  <!--    <v-btn  color="gris3"  @click="cancel()">Cancelar</v-btn> -->
                  <v-btn large v-if="!isEdit" class="button-completion" @click="submit">Crear Precios</v-btn>
                  <v-btn large :loading="loading" v-else class="button-completion" @click="submitEdit">Actualizar Precios</v-btn>
                </v-card-actions>
              </v-card>
            </v-flex>
          </v-form>
        </v-container>
      </div>
    </div>
    <v-dialog v-model="dialog" max-width="320" persistent>
      <v-card>
        <v-card-title class="headline">
          <v-icon x-large color="verde" class="mr-2">info</v-icon>Aviso
        </v-card-title>
        <v-card-text>Su nuevo grupo de precios ha sido guardado</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="btndialog" flat="flat" @click.native="goto">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { VMoney } from 'v-money'
require("../../../../../static/css/style.css");
import { _ } from "underscore";
// import { l } from "lodash";
var unirest = require('unirest');
import Menu from "../../Menu";
import MenuTabs from "./MenuTabs";
import axios from "axios";
import { HTTP, MBOX_ACC_TOKEN, APP_NAME } from "../../../../app.config";
import store from "../../../../store";
export default {
  name: "new-price-tab",
  components: {
    MenuTabs,
    Menu
  },
  directives: { money: VMoney },
  data() {
    return {
      listArticles: [],
      price: 123.45,
      money: {
        decimal: '.',
        thousands: '',
        prefix: '$ ',
        suffix: '',
        precision: 2,
        masked: false /* doesn't work with directive */
      },
      search: null,
      APP_NAME: APP_NAME,
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      loading: false,
      useAccounting: false,
      isEdit: false,
      dataMenu: [],
      data: [],
      route: "",
      currencyCompany: {},
      isVisbleNew: false,
      form: {
        number: "",
        owner: "",
        floor: "Uno",
        color: "",
        seats: []
      },
      rules: {
        required: value => !!value || "Requerido",
        listRequired: value => {
          // console.log(value)
          // return true;
          try {
            return value.accounting.description ? true : "Requerido";
          } catch (err) {
            return "Requerido"
          }
        },
        existe_codigo: v => this.existeCodigo(v) || "Ya existe este código",
        max: v => v.length <= 40 || "Máximo 40 caracteres",
        cantidadList: (val, active) => {
          if (active)
            if (val > 0) return true;
            else return "Valor cero";
          else return true;
        },
        cantidad: (v, active) => {
          let val = v.split(' ')[1];
          if (active)
            if (val > 0) return true;
            else return "Valor cero";
          else return true;
        },
        isActivedTracks: value => {
          let tracksActived = _.find(this.listTrackPrices, track => {
            return track.isbooking === true;
          });
          let result = tracksActived ?
            !tracksActived.length > 0 :
            "Al menos un tramo debe estar activo";
          return result;
        }
      },
      items: ["Uno", "Dos"],
      listRoutes: [],
      validPrice: false,
      routeSelected: [],
      rutaSelectedCombo: "CODIGO-RUTA",
      listTrackPrices: [],
      prices: {
        _id: "",
        name: "",
        currency: "",
        types: []
      },
      dialog: false,
      priceName: "",
      priceDefault: [],
      trayectos: [],
      trayectosOriginal: [],
      searchInput: "",
      toDelete: "",
      companyId: null,
      tour: "",
      isTour: false,
      types: [{
          name: "default",
          active: true,
          description: "Ventanilla",
          types: {
            adult: { value: "0.00", accounting: { code: "" } },
            child: { value: "0.00", accounting: { code: "" } },
            senior: { value: "0.00", accounting: { code: "" } },
            special: { value: "0.00", accounting: { code: "" } },
            student: { value: "0.00", accounting: { code: "" } },
          }
        },
        {
          name: "internet",
          active: false,
          description: "Internet",
          types: {
            adult: { value: "0.00", accounting: { code: "" } },
            child: { value: "0.00", accounting: { code: "" } },
            senior: { value: "0.00", accounting: { code: "" } },
            special: { value: "0.00", accounting: { code: "" } },
            student: { value: "0.00", accounting: { code: "" } },
          }
        },
        // {
        //  name: "angecy",
        //  active: false,
        //  description: "Agencia",
        //  types: {
        //    adult: "0.00",
        //    child: "0.00",
        //    senior: "0.00",
        //    special: "0.00"
        //  }
        // },
        {
          name: "point",
          active: false,
          description: "Puntos de venta",
          types: {
            adult: { value: "0.00", accounting: { code: "" } },
            child: { value: "0.00", accounting: { code: "" } },
            senior: { value: "0.00", accounting: { code: "" } },
            special: { value: "0.00", accounting: { code: "" } },
            student: { value: "0.00", accounting: { code: "" } },
          }
        }
      ]

    };
  },
  computed: {
    fullName: function() {
      return this.priceName + " (" + this.rutaSelectedCombo + ")";
    }
  },
  watch: {
    search(val) {
      // console.log(val)
      let result = _.filter(this.listArticles,
        function(o) {
          return o.value.toLowerCase().indexOf(val.toLowerCase()) > -1 || String(o.accounting.description).indexOf(String(val)) > -1 || String(o.accounting.code).indexOf(String(val)) > -1
        }
      )
      // this.listArticles = result;
      return result;

    }
  },
  methods: {
    customFilter(item, queryText, itemText) {
      try {
        const textOne = item.value.toLowerCase()
        const textTwo = item.accounting.code.toLowerCase();
        const textThree = item.accounting.description.toLowerCase();
        const searchText = queryText.toLowerCase()
        return textOne.indexOf(searchText) > -1 ||
          textTwo.indexOf(searchText) > -1 || textThree.indexOf(searchText) > -1

      } catch (err) {
        return false;
      }

    },
    showInfo(tour) {
      this.$notify({
        title: "Exitoso",
        message: "Precios guardados",
        type: "success"
        // offset: 50,
        // position: 'top-left'
      });
    },
    goto() {
      this.dialog = false;
      this.$router.push(this.COMPANY_DOMAIN + `/admin/route/${this.routeSelected._id}/prices`);
    },
    handleActiveChanel(type) {
      //console.log(type)
      type.types.adult.value = "0.00";
      type.types.child.value = "0.00";
      type.types.senir.value = "0.00";
      type.types.special.value = "0.00";
      type.types.student.value = "0.00";
    },
    /*Ya no se usa*/
    formatDollars(price) {
      if (price) {
        var num = price;

        num = Number(num);

        var countDecimals = function(value) {
          if (Math.floor(value) === value) return 0;
          return value.toString().split(".")[1].length || 0;
        };

        var decimal = countDecimals(num);

        if (decimal < 2) {
          num = num.toFixed(2);
        }

        if (decimal > 2) {
          num = num.toFixed(decimal);
        }

        if (parseInt(num) < 1) {
          num = "." + String(num).split(".")[1];
        }
        if (num == ".00") num = "0.00";
        return num;
      }
    },
    /*ya no se usa*/
    stripTheGarbage(e) {
      if ((e.keyCode < 48 && e.keyCode !== 46) || e.keyCode > 59) {
        e.preventDefault();
      }
    },
    handleChangeRoute() {
      this.rutaSelectedCombo = this.data.name;
      this.routeSelected = this.data;
      if (!this.isEdit) {
        this.resetValues();
        this.putNewTypesPrice();
      } else this.loadPrices();
      //console.log(this.routeSelected.name);
    },
    resetValues() {
      this.listTrackPrices = [];
    },
    cancel() {
      this.isVisbleNew = false;
      this.routeSelected = [];
      this.rutaSelectedCombo = "";
      this.resetValues();
    },
    existeCodigo(v) {
      let result = _.find(this.listRoutes, r => {
        if (r.tracks.prices) return r.tracks.prices.name == this.fullName;
        else return true;
      });
      //console.log(result);
      //let r = result ? true : false;
      //return !r
      return result;
    },
    submit(isNew = true) {

      if (this.priceName == "") {
        window.scrollTo(0, 0);
      }
      if (this.$refs.formPrices.validate()) {
        let cloneListTrackPrices = JSON.parse(JSON.stringify(this.listTrackPrices));
        _.each(this.listTrackPrices, (prices, idxpri) => {
          _.each(prices.types, (tp, idxp) => {
            _.each(tp.types, (t, idxt) => {
              let price = t.value;
              console.log(price)
              //split para quitar el currency
              price = price.split(" ");
              if (price.length > 1) {
                //asigno la segunda parte de la division
                price = price[price.length - 1]
              } else {
                price = t.value;
              }
              cloneListTrackPrices[idxpri].types[idxp].types[idxt].value = price;
            })
          })
        })
        _.map(this.routeSelected.tracks, (track, index) => {
          cloneListTrackPrices[index].name = this.priceName.toUpperCase();
          //console.log(!_.has(track, "prices"));
          if (!_.has(track, "prices")) track["prices"] = [];
          return track.prices.push(cloneListTrackPrices[index]);
          //return track;
        });
        let data = {
          companyId: this.companyId,
          route: this.routeSelected
        };

        HTTP.post("admin/price/new", data)
          .then(res => {
            if (res.status == 200) {
              this.showInfo();
              if (!this.isTour)
                this.goto()
              else
                this.$router.push(this.COMPANY_DOMAIN + '/dashboard');
              //this.dialog = true;

            }
          })
          .catch(err => {
            console.log(err);
            this.$store.dispatch('emitError', err);
          });
        //console.log(this.routeSelected);
      }
    },
    submitEdit() {
      if (this.priceName == "") {
        window.scrollTo(0, 0);
      }
      let cloneListTrackPrices = JSON.parse(JSON.stringify(this.listTrackPrices));

      if (this.$refs.formPrices.validate()) {
        this.$Progress.start();
        this.loading = true;
        _.each(this.listTrackPrices, (prices, idxpri) => {
          _.each(prices.types, (tp, idxp) => {
            _.each(tp.types, (t, idxt) => {
              let price = t.value;
              price = price.split(" ");
              if (price.length > 1) {
                price = price[price.length - 1]
              } else {
                price = t.value;
              }
              cloneListTrackPrices[idxpri].types[idxp].types[idxt].value = price;
            })
          })
        })

        let dataEdited = _.map(cloneListTrackPrices, (price, index) => {
          price.name = this.priceName.toUpperCase();
          return price
        });

        //console.log(dataEdited)
        let data = {
          companyId: this.companyId,
          route: this.routeSelected._id,
          prices: dataEdited
        };

        HTTP.post("admin/price/update", data)
          .then(res => {
            this.$Progress.finish();
            if (res.status == 200) {
              this.loading = false;
              this.dialog = true;
            }
          })
          .catch(err => {
            console.log(err);
            this.$Progress.finish();
            this.$store.dispatch('emitError', err);
          });

      }
    },
    newElement() {
      //this.resetValues();
      this.isVisbleNew = true;
      //this.getRandom();
    },

    querySearch(queryString, cb) {
      var t = this.trayectos;

      //console.log(t)

      var results = queryString ? this.createFilter(queryString) : t;
      cb(results);
    },
    createFilter(queryString) {
      return ["a", "b"];
    },
    handleSelect(item) {},
    comparePrices(code, value) {
      console.log("dentro" + this.listArticles.length)
      let art = _.filter(this.listArticles, art => {
        return art.accounting.code == code;
      });

      if (art.length > 0) {
        art = art[0];
        console.log("comparando " + String(art.value) == String(value))
        return String(art.value) == String(value);
      } else {
        return false;
      }


    },
    loadPrices() {
      let litP = []
      _.each(this.routeSelected.tracks, (track, idx) => {
        _.each(track.prices, (price) => {
          if (price._id === this.idPrice) litP.push(price)
        });
      });
      //onsole.log(this.idPrice)
      this.listTrackPrices = litP;

      let listTrackPricesCopy = JSON.parse(JSON.stringify(this.listTrackPrices));
      _.each(listTrackPricesCopy, (prices, idxpri) => {
        prices.types = this.types;
        _.each(prices.types, (tp, idxp) => {
          listTrackPricesCopy[idxpri].types[idxp].active = this.listTrackPrices[idxpri].types[idxp].active;
          _.each(tp.types, (tpy, idxpy) => {
            let val = this.listTrackPrices[idxpri].types[idxp].types[idxpy];
            val = val == undefined ? '0.00' : val;
            if (this.useAccounting && this.listTrackPrices[idxpri].types[idxp].types[idxpy].accounting.description) {
              const accountingCode = this.listTrackPrices[idxpri].types[idxp].types[idxpy].accounting.code;
              let resultCompare = this.comparePrices(accountingCode, val.value);
              console.log(val)
              console.log(resultCompare)
              if (!resultCompare) {
                val.accounting = { code: "" }
              }
            }
            listTrackPricesCopy[idxpri].types[idxp].types[idxpy] = val;
          })
        })
      });


      this.listTrackPrices = listTrackPricesCopy;

      this.priceName = this.listTrackPrices[0].name;
      //console.log(litP);

    },
    putNewTypesPrice() {
      _.each(this.routeSelected.tracks, (track, idx) => {
        let pri = {
          _id: idx,
          name: this.priceName,
          isbooking: false,
          currency: this.currencyCompany,
          types: this.types
        }
        this.listTrackPrices.push(pri);
      });

      //console.log(this.listTrackPrices)
    },
    deleteRoute(trayecto) {
      this.toDelete = trayecto;
      this.dialog = true;
    },
    confirmDelete() {
      HTTP.post("routes/delete", {
          trayecto: this.toDelete,
          companyId: this.companyId
        })
        .then(res => {
          if (res.status == 200) {
            this.dialog = false;
            this.cargarCompany();
          }
        })
        .catch(err => {
          console.log(err);
          this.$store.dispatch('emitError', err);
        });
    },
    loadEdit(idPrice) {
      this.isEdit = true;
      //console.log(idPrice)
      //this.handleChangeRoute();
      //this.loadData();
    },
    loadPricesFromAccounting(data) {
      return new Promise(function(resolve, reject) {
        let directionArticles = _.filter(data.accounting.method.backward, backward => {
          return backward.name == "articles"
        })
        directionArticles = directionArticles[0]
        let query = directionArticles.url
        let request = unirest.get(query)
          .end(function(res) {
            if (res.status == 200) {
              let result = res.body;
              let data = result[directionArticles.results.data];
              let articulos = _.map(data, art => {
                let parse = {
                  value: String(art.precioVenta),
                  accounting: { code: art.codigo, description: art.nombre, value: String(art.precioVenta) }
                }
                return parse;
              })
              resolve(articulos)
            } else {

              resolve([])
            }

          });
      });

      // this.listArticles = [{ value: "3000.00", accounting: { code: "010020304020", description: "Boleto CUE-GUA Normal", value: "10.00" } }]

    },
    loadData() {
      //console.log(this.routeSelected);
    },
    cargarCompany() {
      this.$Progress.start();
      HTTP.get(`admin/find/route/${this.companyId}/${this.route}`)
        .then(response => {
          let result = response.data;
          this.data = result.data[0];
          if (this.useAccounting) {
            this.loadPricesFromAccounting(this.data).then(articles => {
              this.listArticles = articles;
              this.handleChangeRoute();
            });
          }
          console.log(this.data)
          this.currencyCompany = this.data.currency;
          this.prices = this.currencyCompany;
          this.money.prefix = this.currencyCompany.symbol + " ";
          if (!this.useAccounting) {
            this.handleChangeRoute();
          }

          this.$Progress.finish();
          //console.log(this.data);
        })
        .catch(e => {
          console.log(e);
          this.$Progress.fail();
          this.$router.replace("/admin/route/prices/NotFound/404");

        });
    }
  },
  created() {
    this.isTour = this.$route.query.tour == 'true';
    this.route = this.$route.params.route;
    this.companyId = localStorage.getItem("companyId");
    this.useAccounting = localStorage.getItem('accounting') == 'true' ? true : false;
    this.cargarCompany();
    this.idPrice = this.$route.query.price;
    if (this.idPrice)
      this.loadEdit(this.idPrice);
  },
  mouted() {

  }
};

</script>
<style scoped>
.v-input input {
  text-align: right ! important;
}

</style>
