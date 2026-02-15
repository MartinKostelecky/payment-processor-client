<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">E‑shop Balance</div>

    <div class="text-h6">{{ balance }}</div>

    <q-btn label="Back" color="primary" class="q-mt-lg" @click="router.push('/')" />
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAccountStore } from 'stores/account';
import { api } from 'boot/axios';

const router = useRouter();
const store = useAccountStore();

const balance = ref('Loading...');

onMounted(async () => {
  const response = await api.get('/balance');

  // Ensure it's a number
  const value = Number(response.data.balance);

  // Update store
  store.balance = value;

  // Update local display
  balance.value = `CZK ${value.toFixed(2)}`;
});
</script>


