<template>
  <div class="container mx-auto p-4 md:p-8">
    
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800">Listagem de Usuários</h1>
      <BaseButton color="primary" @click="newUser">
        Novo Usuário
      </BaseButton>
    </div>

    <form 
      @submit.prevent="applyFilters" 
      class="mb-6 p-4 bg-gray-50 rounded-lg shadow-sm flex flex-wrap items-center gap-4"
    >
      <input 
        type="text" 
        v-model="filters.name" 
        placeholder="Filtrar por nome" 
        class="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[150px]"
      />
      <input 
        type="text" 
        v-model="filters.cpf" 
        placeholder="Filtrar por CPF" 
        class="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[150px]"
      />
      
      <select 
        v-model="filters.date_field" 
        class="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="created_at">Data de Criação</option>
        <option value="updated_at">Data de Edição</option>
      </select>
      
      <input 
        type="date" 
        v-model="filters.start_date"
        title="Data Início"
        class="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <input 
        type="date" 
        v-model="filters.end_date"
        title="Data Fim"
        class="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <BaseButton color="secondary" type="submit">
        Filtrar
      </BaseButton>
    </form>

    <div class="bg-white shadow-md rounded-lg overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CPF</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Perfil</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ user.name }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ user.email }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ user.cpf }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ user.profile?.name }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
              <button @click="editUser(user)" class="text-blue-600 hover:text-blue-900 font-semibold">Editar</button>
              <button @click="confirmDeleteUser(user)" class="text-red-600 hover:text-red-900 font-semibold">Deletar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div class="pagination">
      </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue' 

const router = useRouter()

const filters = ref({
  name: '',
  cpf: '',
  profile_id: null,
  page: 1,
  start_date: '',
  end_date: '',  
  date_field: 'created_at' 
})
const users = ref([])
const pagination = ref({})


async function fetchUsers() {
  try {
    const response = await api.get('/users', {
      params: filters.value 
    })
    users.value = response.data.data
    pagination.value = response.data.meta
  } catch (error) {
    console.error('Erro ao buscar usuários:', error)
  }
}

function applyFilters() {
  filters.value.page = 1
  fetchUsers()
}

function editUser(user) {
  router.push(`/users/edit/${user.id}`)
}

function newUser() {
  router.push('/users/new')
}

async function confirmDeleteUser(user) {
  if (window.confirm(`Tem certeza que deseja deletar ${user.name}?`)) {
    try {
      await api.delete(`/users/${user.id}`)
      fetchUsers() 
      alert('Usuário deletado com sucesso!')
    } catch (error) {
      console.error('Erro ao deletar usuário:', error)
      alert('Erro ao deletar usuário.')
    }
  }
}

onMounted(() => {
  fetchUsers()
})
</script>