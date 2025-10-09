import { ref, computed } from 'vue';
import axios from 'axios';

export default function useCLima() {
    const clima = ref({});

    const cargando = ref(false);
    const error = ref('')

  // const obtenerClima = (busqueda) => {
  //     console.log('Obteniendo clima...', busqueda);
  // }

  // Simulando llamada a API (Otra forma de definir la función)
  // const obtenerClima = ({ciudad, pais}) => {
  //     console.log('Obteniendo clima...', ciudad);
  //     console.log('Obteniendo clima...', pais);
  // }

  const obtenerClima = async ({ ciudad, pais }) => {
    //Importar el Api Key
    const key = import.meta.env.VITE_API_KEY;

    cargando.value = true
    clima.value = {}
    error.value = ''

    try {
        //Obtener la lat, lng
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${ciudad},${pais}&limit=1&appid=${key}`;
        const {data} = await axios(url);

        // console.log(data[0])

        //Destructuring
        const {lat, lon} = data[0]
        // console.log(lat)
        // console.log(lon)

        //Obtener el clima
        const urlClima = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`
        const {data: resultado} = await axios(urlClima); //Destructuring
        clima.value = resultado;
    } catch {
        error.value = 'Ciudad no encontrada'

    } finally {
        cargando.value = false
    }

  };

  const mostrarCLima = computed(() => {
    return Object.values(clima.value).length > 0
  });

  const formatearTemperatura = temperatura => parseInt(temperatura - 273.1)

  return {
    obtenerClima,
    clima,
    mostrarCLima,
    formatearTemperatura,
    cargando,
    error
  };
}
