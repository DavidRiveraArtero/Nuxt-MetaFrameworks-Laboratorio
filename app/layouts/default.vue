<script setup lang="ts">


</script>

<template>
    <div class="page">
        <AppHeader/>
        <main>
            <slot/>
        </main>
    </div>
</template>

<style scoped>
.page{
   min-height: 100vh;
   padding: 1.25% 8.33%;
   display: flex;
   flex-direction: column;
   gap: var(--spacing-lg);
}
</style>