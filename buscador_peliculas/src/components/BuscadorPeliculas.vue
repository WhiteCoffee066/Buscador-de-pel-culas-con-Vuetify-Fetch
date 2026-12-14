<script setup>
import imagenPorDefecto from "@/assets/sin-imagen.png";
import logo from "@/assets/logoPedralbes.png";
import { ref } from "vue";
import { cercar, info } from "@/services/communicationManager";
import "@/styles/main.scss";

const textCerca = ref("");
const resultats = ref([]);


const idExpandido = ref(null);
const resultatsInfo = ref(null);

const carregant = ref(false);
const error = ref("");

async function ferCerca() {
  resultats.value = await cercar(textCerca.value);
  idExpandido.value = null; 
}

async function masInfo(textId) {

  if (idExpandido.value === textId) {
    idExpandido.value = null;
    return;
  }
  
  resultatsInfo.value = await info(textId);
  idExpandido.value = textId; 
}



function subirArriba() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}



</script>

<template>
  <v-app-bar class="tarjeta-pelicula-i-barra ps-3" @click="subirArriba">
    <v-img :src="logo" max-width="40" max-height="40" class="me-3" alt="Logo" />
    <v-app-bar-title>AEA 1.1 Cercador de pel·licules amb Vuetify + Fetch</v-app-bar-title>
  </v-app-bar>

  <v-container>
    <h3>Cercador de pel·lícules</h3>

    <v-text-field
      v-model="textCerca"
      label="Quina pel·lícula vols buscar?"
    ></v-text-field>

    <v-btn class="cercar-btn"@click="ferCerca"> Cercar </v-btn>

    <p v-if="carregant">Carregant...</p>

    <p v-if="error">
      {{ error }}
    </p>

    <v-row>
      <v-col v-for="element in resultats" :key="element.imdbID" class="pa-3" cols="12" md="4">
        <v-card class="tarjeta-pelicula-i-barra d-flex flex-column h-100">


<v-img :src="element.Poster" alt="">
  <template #error>
    <v-img :src="imagenPorDefecto"  alt="" />
  </template>
</v-img>

          

          <v-container class="ps-3">
            <h3>{{ element.Title }}</h3>
            <p>{{ element.Year }}</p>
          </v-container>


          <v-card-actions class="ps-3 pb-3">
            <v-btn
              variant="outlined" 
              class="boton-info"
              @click="masInfo(element.imdbID)"
            >
              {{ idExpandido === element.imdbID ? 'Menys info' : 'Més info' }}
            </v-btn>
          </v-card-actions>


          <v-expand-transition>
            <div v-if="idExpandido === element.imdbID && resultatsInfo">
              <v-divider></v-divider>
              <v-card-text class="pa-4 bg-grey-darken-4">
                <p><strong>Director:</strong> {{ resultatsInfo.Director }}</p>
                <p><strong>Génere:</strong> {{ resultatsInfo.Genre }}</p>
                <p><strong>Actors:</strong> {{ resultatsInfo.Actors }}</p>
                <p>
                  <strong>Puntuació IMDb:</strong>
                  {{ resultatsInfo.imdbRating }}
                </p>
                <p class="mt-2">{{ resultatsInfo.Plot }}</p>
              </v-card-text>
            </div>
          </v-expand-transition>

        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
