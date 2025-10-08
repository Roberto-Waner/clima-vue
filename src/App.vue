<script setup>
  import Formulario from './components/_Formulario.vue';
  import useCLima from './composables/useClima';

  const {obtenerClima, clima} = useCLima();
</script>

<template>
  <h1 class="titulo">Buscador de Clima</h1>

  <div class="contenedor buscador-clima">
    <Formulario 
      @obtener-clima="obtenerClima"
    />
  </div>

</template>