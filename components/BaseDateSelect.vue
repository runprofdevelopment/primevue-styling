<script lang="ts">
import DatePicker from 'primevue/datepicker';
</script>
<template>
    <div>
        <DatePicker :pt="{
            root:'bg-green-300',
            panel:(params:any) => {
                console.log(params);
                return 'bg-red-300'
            }
        }" />
    </div>
</template>

<style>

</style>