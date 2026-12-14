<script lang="ts" setup>
    const {reservas, removeReserva} = UseCart()
    console.log("RESERVAS", reservas)
</script>

<template>
   
    <section class="section_reservas">
        <div class="section_reservas_header">
            <h2>Mis Reservas</h2>
            <p v-if="reservas.length === 0">No hay ninguna reserva</p>
        </div>
        <div class="section_reservas_main">
            <article v-for="reserva in reservas" class="section_reservas_main_list">
                <CardHouse :house="reserva.house"/>
            </article>
        </div>
    </section>
</template>

<style lang="scss">
    @use "./booking.scss"
</style>