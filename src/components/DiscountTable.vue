<template>
  <v-table>
    <thead>
      <tr>
        <th>Nama</th>
        <th>Diskon (%)</th>
        <th>Expired</th>
        <th>Aksi</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items" :key="item._id">
        <td>{{ item.name }}</td>
        <td>{{ item.percent }}%</td>
        <td>{{ item.expired_at }}</td>
        <td>
          <v-btn size="small" @click="$emit('edit', item)">Edit</v-btn>
          <v-btn
            size="small"
            color="red"
            @click="$emit('delete', item._id)"
          >
            Hapus
          </v-btn>
        </td>
      </tr>
    </tbody>
  </v-table>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
})
</script>