<script setup lang="ts">
    import "./index.scss"

    const {data: houses} = await useFetch<House[]>('http://localhost:3001/api/houses')

    const filterHouse = ref<House[]>(houses.value ? [...houses.value] : [])

    useSeoMeta({
        title: 'HotelMania',
        description: 'Encuentra tu hotel ideal',
    });
       
</script>
<template>
    <div class="main">
        <section class="main_section_header">
            <h2>Encuentra tu hotel ideal</h2>
            <h3>Busca y reserva en un solo click</h3>
        </section>
        <Search :houses="houses ?? []" v-model:filter-house="filterHouse!"/>
        <section class="main_section_houses">
            <h3>Hoteles populares</h3>
            <div class="main_section_houses_list">
                <article v-for="house in filterHouse" :key="house.id" >
                    <CardHouse :house="house" />
                </article>
            </div>
  
        </section>
    </div>
</template>