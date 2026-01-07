<template>
  <v-container>
    <h2 class="mb-4">Manajemen Diskon</h2>

    <v-text-field
      v-model="apiUrl"
      label="API URL"
      placeholder="https://crudcrud.com/api/xxxx/discount"
    />

    <DiscountForm
      :modelValue="selected"
      @save="saveDiscount"
      @cancel="selected = null"
    />

    <DiscountTable
      :items="discounts"
      @edit="selected = $event"
      @delete="deleteDiscount"
    />
  </v-container>
</template>

<script setup>
import { ref, watch } from 'vue'
import { api } from '../services/api'
import DiscountForm from '../components/DiscountForm.vue'
import DiscountTable from '../components/DiscountTable.vue'

const apiUrl = ref('')
const discounts = ref([])
const selected = ref(null)

let client = null

watch(apiUrl, (url) => {
  if (url) {
    client = api(url)
    fetchDiscounts()
  }
})

const fetchDiscounts = async () => {
  const res = await client.get('/')
  discounts.value = res.data
}

const saveDiscount = async (data) => {
  if (!client) return
  if (selected.value?._id) {
    await client.put(`/${selected.value._id}`, data)
  } else {
    await client.post('/', data)
  }
  selected.value = null
  fetchDiscounts()
}

const deleteDiscount = async (id) => {
  if (!client) return
  await client.delete(`/${id}`)
  fetchDiscounts()
}
</script>