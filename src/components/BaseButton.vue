<template>
  <button :class="buttonClass" @click="$emit('click')">
    <slot/> </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({

  color: {
    type: String,
    default: 'primary', 
  },
  type: {
    type: String,
    default: 'button',
  }
})

defineEmits(['click'])

const baseClasses = "font-bold py-2 px-4 rounded-lg shadow-md transition duration-300"

const buttonClass = computed(() => {
  let colorClasses = ''
  
  switch (props.color) {
    case 'primary':
      colorClasses = 'bg-blue-600 hover:bg-blue-700 text-white'
      break
    case 'secondary':
      colorClasses = 'bg-gray-700 hover:bg-gray-800 text-white'
      break
    case 'danger':
      colorClasses = 'bg-red-600 hover:bg-red-700 text-white'
      break;
    default:
      colorClasses = 'bg-gray-500 hover:bg-gray-600 text-white'
  }
  
  return `${baseClasses} ${colorClasses}`
})
</script>