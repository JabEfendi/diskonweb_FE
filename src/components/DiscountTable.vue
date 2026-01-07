<template>
  <v-data-table :items="items" :headers="headers">
    <template #item.actions="{ item }">
      <v-btn size="small" @click="$emit('edit', item)">Edit</v-btn>
      <v-btn size="small" color="red" @click="$emit('delete', item._id)">
        Hapus
      </v-btn>
    </template>
  </v-data-table>
</template>

<script setup>
defineProps({
  items: Array
})

const headers = [
  { title: 'Nama', key: 'name' },
  { title: 'Diskon (%)', key: 'percent' },
  { title: 'Expired', key: 'expired_at' },
  { title: 'Aksi', key: 'actions' }
]
</script>