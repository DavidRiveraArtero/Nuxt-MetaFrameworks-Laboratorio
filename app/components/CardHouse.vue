<script lang="ts" setup>
    import "./CardHouse.scss"
    import { computed } from 'vue'
    import { useRoute } from 'vue-router'

    const {reservas, addReserva, removeReserva} = UseCart()
    const route = useRoute()
    const showButton = computed(() => route.path !== '/booking')
    
    defineProps<{
        house: House
    }>()
</script>

<template>
    <div class="card">
        <div class="card_info">
            <NuxtLink class="card_info_location" :to="`/house/${house.id}`">
                <img :src="house.image" :alt="house.name">
                <h4>{{ house.name }}</h4>
                <p>{{ house.city }}</p>
            </NuxtLink>

            <div class="card_info_footer">
                <p><span>{{ house.price }} €</span> / noche</p>
                <button

                    v-on:click="addReserva(house)"
                    v-if="showButton"
                    :disabled="reservas.some((reserva) => reserva.house?.id === house?.id)" 
                    class="card_info_footer_btn">Reservar</button>

                <button
                    v-on:click="removeReserva(house)" 
                    v-if="reservas.some((reserva) => reserva.house?.id === house?.id) && !showButton" 
                    class="card_info_footer_btn remove" >Cancelar</button>
            </div>


        </div>
    </div>
</template>  