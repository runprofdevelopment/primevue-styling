<script setup lang="ts">
const checked1 = ref(false);
const checked2 = ref(false);
</script>
<template>
    <div>
        <ToggleSwitch v-model="checked1" 
            :pt="{
                root:'w-[500px]  ',
                slider:'border-[green]'
            }"
        />
        <ToggleSwitch v-model="checked2" 
        :dt="{
             width:'500px',
             border:{
                color:'green'
             }
        }" 
        />
    </div>
</template>