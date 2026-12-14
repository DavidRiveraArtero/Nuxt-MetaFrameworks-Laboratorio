<script setup lang="ts">
    import "./Search.scss"
    const props = defineProps<{
        houses: House[]
        //filterHouse: House[]
    }>()

    const {houses} = props
    let location:string = ""
    let bedrooms:number = 0

    const filterHouse = defineModel<House[]>('filterHouse', {required:true})

    const Addfilter = (event: PointerEvent, location:string, bedrooms:number) => {
        event.preventDefault()
        const guest = Number(bedrooms)
        if(location.trim() === "" && bedrooms === 0){
            filterHouse.value = houses;
            return
        }

  
        filterHouse.value = houses
            .filter((house) => house.city.toLocaleLowerCase().includes(location.toLocaleLowerCase()))
            .filter((houseBed) => {
                if(guest === 0){
                    return true
                }

                if(guest === 5){
                    return houseBed.bedrooms >= guest
                }

                

                return houseBed.bedrooms === guest
            })
        console.log(filterHouse.value)

        

    }

</script>

<template>
    <form class="search_container" role="search" aria-label="Buscar alojamientos">
    <!-- Campo 1: Destino -->
    <div class="search_container_field">
        <!--ICON 1-->
        <span class="search-bar_field_icon" aria-hidden="true">
        <!-- Sustituye por tu SVG o componente de icono de mapa -->
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
            <path d="M9 3v15M15 6v15" />
        </svg>
        </span>

        <div class="search_container_field_content">
            <label class="search_container_field_content_label" for="destino">Destino</label>
            <input
                id="destino"
                name="destino"
                type="text"
                v-model="location"
                v-on:change=""
                class="search_container_field_content_input"
                placeholder="Ej. Barcelona, Madrid..."
                autocomplete="off"
            />
        </div>
    </div>

    <!-- Campo 2: Huéspedes -->
    <div class="search_container_field">
        <!--ICON 2-->
        <span class="search_container_field_icon" aria-hidden="true">
        <!-- Sustituye por tu SVG o componente de icono de personas -->
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        </span>

        <div class="search_container_field_content">
            <label class="search_container_field_content_label" for="huespedes">¿Cuantas habitaciones?</label>
            <!-- Si se abre un popover/contador en lugar de un <select>, puedes usar un <button type="button"> o <input readonly> -->
            <select 
                id="bedrooms" 
                name="bedrooms" 
                class="search_container_field_content_input"
                v-model="bedrooms"
                >
              
                <option value="0" selected></option>
                <option value="1">1 habitacion</option>
                <option value="2">2 habitaciones</option>
                <option value="3">3 habitaciones</option>
                <option value="4">4 habitaciones</option>
                <option value="5">5 o más habitacion</option>
            </select>
        </div>
    </div>

    <!-- Botón de envío -->
    <button 
        type="submit" 
        class="search_container_submit" 
        v-on:click="(event) => Addfilter(event, location, bedrooms)">
        Buscar
    </button>
    </form>
</template>