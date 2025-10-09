<script setup>
  import Formulario from './components/_Formulario.vue';
  import CLima from './components/_Clima.vue';
  import Spinner from './components/_Spinner.vue';
  import Alerta from './components/_Alerta.vue';
  import useCLima from './composables/useClima';

  const {obtenerClima, clima, cargando, mostrarCLima, error} = useCLima();
</script>

<template>
  <h1 class="titulo">Buscador de Clima</h1>

  <div class="contenedor buscador-clima">
    <Formulario 
      @obtener-clima="obtenerClima"
    />

    <Spinner v-if="cargando" />
    <Alerta v-if="error">{{ error }}</Alerta>

    <CLima 
      v-if="mostrarCLima"
      :clima="clima"
    />
  </div>

</template>