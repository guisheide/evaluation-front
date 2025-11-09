<template>
  <div>
    <label v-if="label" :for="id" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
    </label>
    <select
      :id="id"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      class="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      :required="required"
    >
      <option vIS-if="defaultOption" :value="null" disabled>
        {{ defaultOption }}
      </option>
      
      <slot />
    </select>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number, null],
  },
  label: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    required: true,
  },
  defaultOption: {
    type: String,
    default: 'Selecione uma opção', // Texto da opção padrão
  },
  required: {
    type: Boolean,
    default: false,
  }
})

defineEmits(['update:modelValue'])
</script>