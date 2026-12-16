<script lang="ts" setup>
  
    
    // GET THE ID FROM THE URL
    const {id} = useRoute().params
    const {data: house} = await useFetch<House>(`http://localhost:3001/api/houses/${id}`)
    const {reservas,addReserva, removeReserva} = UseCart()

    useSeoMeta({
        title: `${house.value?.name ?? 'house'}`,
        description: house.value?.description ?? 'Detalles del producto',
    });

    


</script>


<template>
    <div class="house_container">
        <section class="house_container_header">
            <h2>{{ house?.name}}</h2>
            <p>{{ house?.address }}, {{ house?.city }}, {{ house?.country }}</p>
        </section>

        <section class="house_container_main">

            <section class="house_container_main_img card">
                <img :src="house?.image" :alt="house?.name">
            </section>

            <section class="house_container_main_info">
                <div class="house_container_main_info_about card">
                    <h2>Sobre este alojamiento</h2>
                    <div class="house_container_main_info_about_labels">
                        <div class="label">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M22 22L2 22" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round" /><path d="M2 11L10.1259 4.49931C11.2216 3.62279 12.7784 3.62279 13.8741 4.49931L22 11" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round" /><path opacity="0.5" d="M15.5 5.5V3.5C15.5 3.22386 15.7239 3 16 3H18.5C18.7761 3 19 3.22386 19 3.5V8.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round" /><path d="M4 22V9.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round" /><path d="M20 22V9.5" stroke="#1C274C" stroke-width="1.5" stroke-linecap="round" /><path opacity="0.5" d="M15 22V17C15 15.5858 15 14.8787 14.5607 14.4393C14.1213 14 13.4142 14 12 14C10.5858 14 9.87868 14 9.43934 14.4393C9 14.8787 9 15.5858 9 17V22" stroke="#1C274C" stroke-width="1.5" /><path opacity="0.5" d="M14 9.5C14 10.6046 13.1046 11.5 12 11.5C10.8954 11.5 10 10.6046 10 9.5C10 8.39543 10.8954 7.5 12 7.5C13.1046 7.5 14 8.39543 14 9.5Z" stroke="#1C274C" stroke-width="1.5" /></svg>
                            <p>{{ house?.bedrooms }} habitaciones</p>
                        </div>
                        <div class="label">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M3 5V19M3 16H21M21 19V13.2C21 12.0799 21 11.5198 20.782 11.092C20.5903 10.7157 20.2843 10.4097 19.908 10.218C19.4802 10 18.9201 10 17.8 10H11V15.7273M7 12H7.01M8 12C8 12.5523 7.55228 13 7 13C6.44772 13 6 12.5523 6 12C6 11.4477 6.44772 11 7 11C7.55228 11 8 11.4477 8 12Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            <p>{{ house?.beds }} camas</p>
                        </div>
                        <div class="label">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path fill="var(--ci-primary-color, #000000)" d="M464,280H80V100A51.258,51.258,0,0,1,95.113,63.515l.4-.4a51.691,51.691,0,0,1,58.6-10.162,79.1,79.1,0,0,0,11.778,96.627l10.951,10.951-20.157,20.158,22.626,22.626,20.157-20.157h0L311.157,71.471h0l20.157-20.157L308.687,28.687,288.529,48.844,277.578,37.893a79.086,79.086,0,0,0-100.929-8.976A83.61,83.61,0,0,0,72.887,40.485l-.4.4A83.054,83.054,0,0,0,48,100V280H16v32H48v30.7a23.95,23.95,0,0,0,1.232,7.589L79,439.589A23.969,23.969,0,0,0,101.766,456h12.9L103,496h33.333L148,456H356.1l12,40H401.5l-12-40h20.73A23.969,23.969,0,0,0,433,439.589l29.766-89.3A23.982,23.982,0,0,0,464,342.7V312h32V280ZM188.52,60.52a47.025,47.025,0,0,1,66.431,0L265.9,71.471,199.471,137.9,188.52,126.951A47.027,47.027,0,0,1,188.52,60.52ZM432,341.4,404.468,424H107.532L80,341.4V312H432Z" class="ci-primary" /></svg>
                            <p>{{ house?.bathrooms }} baños</p>                        </div>
                    </div>
                    <p>{{ house?.description }}</p>
                </div>
                
                
                <div class="house_container_main_info_about card">
                    <h2>Comodidades</h2>
                    <div class="house_container_main_info_about_labels">
                        <div class="label" v-for="amenities in house?.amenities">
                            <p>{{ amenities }}</p>
                        </div>
                    </div>
                </div>

                <div class="card house_container_main_info_payment">
                     <h2>{{ house?.price }} € / <span>noche</span></h2>
                     <div class="house_container_main_info_payment_btn">
                         <button 
                             v-on:click="addReserva(house)"
                             :disabled="reservas.some((reserva) => reserva.house?.id === house?.id)">
                             Reserva
                         </button>
                         <button 
                             v-on:click="removeReserva(house!)"
                             v-if="reservas.find((reserva) => reserva.house?.id === house?.id)">
                             Cancelar
                         </button>
                     </div>
                 </div>
                    
            </section>
             
        </section>

       
    </div>
</template>

<style  lang="scss" scoped>
    @use "./id.scss";
</style>