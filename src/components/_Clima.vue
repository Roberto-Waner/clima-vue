<script setup>
    import useCLima from '../composables/useClima'; 

    const {formatearTemperatura} = useCLima();

    defineProps({
        clima: {
            type: Object,
            required: true
        }
    })
</script>

<template>
    <!-- div.resultado>h2{Clima de: }+p.actual+div.temperaturas>(p*2{Min: }>span{&deg;C}) -->
    <div class="resultado">
        <h2>Clima de: {{ clima.name }}</h2>
        <p class="actual">{{ formatearTemperatura(clima.main.temp ) }} &deg;C</p>
        <div class="temperaturas">
            <p>Min: {{ formatearTemperatura(clima.main.temp_min) }} <span>&deg;C</span></p>
            <p>Min: {{ formatearTemperatura(clima.main.temp_max) }} <span>&deg;C</span></p>
        </div>
    </div>
</template>