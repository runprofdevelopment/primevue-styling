<script setup lang="ts">
import Select from 'primevue/select';
const items = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
  { label: 'Option 3', value: 'option3' },
];
</script>
<template>
  <div class=" my-4 mx-4 flex flex-col max-w-[50%] gap-4">
   <span>Primevue styling</span>
    <Select :options="items" optionLabel="label" optionValue="value" />
    <InputText placeholder="Enter your name" />
    <BaseDateSelect />
   <BaseSwitch />
    <Button label="Click" />
  </div>
</template>
