<template>
  <div class="max-w-3xl mx-auto p-4 md:p-8">
    
    <div class="bg-white p-6 rounded-lg shadow-lg">
      
      <h1 class="text-2xl font-bold text-gray-800 mb-6">
        {{ isEditMode ? 'Editar Usuário' : 'Criar Novo Usuário' }}
      </h1>

      <form @submit.prevent="handleSubmit">
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <BaseInput
            id="name"
            label="Nome:"
            v-model="user.name"
            placeholder="Ex: João da Silva"
            required
          />

          <BaseInput
            id="email"
            label="Email:"
            type="email"
            v-model="user.email"
            placeholder="Ex: joao@email.com"
            required
          />

          <BaseInput
            id="cpf"
            label="CPF:"
            v-model="user.cpf"
            placeholder="Ex: 123.456.789-00"
            required
          />

          <BaseSelect
            id="profile"
            label="Perfil:"
            v-model="user.profile_id"
            defaultOption="Selecione um perfil"
            required
          >
            <option v-for="profile in profiles" :key="profile.id" :value="profile.id">
              {{ profile.name }}
            </option>
          </BaseSelect>

        </div>

        <hr class="my-8" />

        <h2 class="text-xl font-semibold text-gray-700 mb-4">Endereços</h2>

        <div class="flex items-start gap-4 mb-4">
          <BaseInput
            id="street"
            v-model="newAddress.street"
            placeholder="Rua / Avenida"
            class="flex-1"
          />
          <BaseInput
            id="zip_code"
            v-model="newAddress.zip_code"
            placeholder="CEP"
            class="flex-1"
          />
          <BaseButton color="secondary" @click="addAddress" class="h-[42px]">
            Adicionar
          </BaseButton>
        </div>

        <ul class="space-y-2">
          <li 
            v-for="(address, index) in user.addresses" 
            :key="index"
            class="flex justify-between items-center p-3 bg-gray-50 rounded-md border"
          >
            <span class="text-sm text-gray-800">
              {{ address.street }} - {{ address.zip_code }}
            </span>
            <BaseButton color="danger" @click="removeAddress(index)">
              Remover
            </BaseButton>
          </li>
          <li v-if="user.addresses.length === 0">
            <p class="text-sm text-gray-500 text-center p-2">Nenhum endereço adicionado.</p>
          </li>
        </ul>

        <hr class="my-8" />

        <div class="flex justify-end gap-4">
          <BaseButton type="button" color="secondary" @click="goBack">
            Cancelar
          </BaseButton>
          <BaseButton type="submit" color="primary">
            {{ isEditMode ? 'Salvar Alterações' : 'Criar Usuário' }}
          </BaseButton>
        </div>
        
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'

// Importando os novos componentes
import BaseInput from '../components/BaseInput.vue'
import BaseSelect from '../components/BaseSelect.vue'
import BaseButton from '../components/BaseButton.vue'

// --- Roteamento ---
const route = useRoute()
const router = useRouter()

// --- Estado Reativo ---
const user = ref({
  name: '',
  email: '',
  cpf: '',
  password: '',
  profile_id: null,
  addresses: [] 
})
const profiles = ref([])
const newAddress = ref({ street: '', zip_code: '' })
const isEditMode = ref(false)
const userId = ref(null)

// --- Métodos de Lógica ---

async function fetchProfiles() {
  try {
    const response = await api.get('/profiles')
    profiles.value = response.data.data // <-- CORREÇÃO AQUI
  } catch (error) {
    console.error('Erro ao buscar perfis:', error)
  }
}

async function fetchUser(id) {
  try {
    const response = await api.get(`/users/${id}`)
    user.value = response.data.data
    isEditMode.value = true
    userId.value = id
  } catch (error) {
    console.error('Erro ao buscar usuário:', error)
  }
}

function addAddress() {
  if (newAddress.value.street && newAddress.value.zip_code) {
    user.value.addresses.push({ ...newAddress.value })
    newAddress.value.street = ''
    newAddress.value.zip_code = ''
  }
}

function removeAddress(index) {
  user.value.addresses.splice(index, 1)
}

async function handleSubmit() {
  try {
    if (isEditMode.value) {
      await api.put(`/users/${userId.value}`, user.value)
      alert('Usuário atualizado com sucesso!')
    } else {
      await api.post('/users', user.value)
      alert('Usuário criado com sucesso!')
    }
    router.push('/') 
  } catch (error) {
    console.error('Erro ao salvar usuário:', error)
    alert('Erro ao salvar: ' + (error.response?.data?.message || 'Erro desconhecido'))
  }
}

function goBack() {
  router.push('/')
}

// --- Ciclo de Vida ---
onMounted(() => {
  fetchProfiles()
  if (route.params.id) {
    fetchUser(route.params.id)
  }
})
</script>