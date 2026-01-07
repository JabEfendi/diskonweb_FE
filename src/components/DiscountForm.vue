<template>
  <v-card class="mb-4">
    <v-card-title>{{ isEdit ? 'Edit Diskon' : 'Tambah Diskon' }}</v-card-title>

    <v-card-text>
      <v-form @submit.prevent="submit">
        <v-text-field
          v-model="form.name"
          label="Nama Diskon"
          required
        />

        <v-text-field
          v-model="form.percent"
          label="Persentase (%)"
          type="number"
          required
        />

        <v-text-field
          v-model="form.expired_at"
          label="Tanggal Expired"
          type="date"
        />

        <v-btn type="submit" color="primary">
          {{ isEdit ? 'Update' : 'Simpan' }}
        </v-btn>

        <v-btn
          v-if="isEdit"
          variant="text"
          @click="$emit('cancel')"
        >
          Batal
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { reactive, watch, computed } from 'vue'

const props = defineProps({
  modelValue: Object
})

const emit = defineEmits(['save', 'cancel'])

const form = reactive({
  name: '',
  percent: '',
  expired_at: ''
})

const isEdit = computed(() => !!props.modelValue?._id)

watch(
  () => props.modelValue,
  (val) => {
    if (val) Object.assign(form, val)
  },
  { immediate: true }
)

const submit = () => {
  emit('save', { ...form })
}
</script>