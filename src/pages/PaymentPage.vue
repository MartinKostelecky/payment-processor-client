<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Payment Processor</div>

    <q-form @submit.prevent="submit">
      <q-input
        v-model.number="amount"
        label="Amount"
        type="number"
        outlined
        class="q-mb-md"
        :rules="[val => val > 0 || 'Amount must be positive']"
      />

      <q-option-group
        v-model="method"
        :options="methods"
        type="radio"
        class="q-mb-md"
      />

      <q-btn label="Submit" type="submit" color="primary" />
    </q-form>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAccountStore } from 'stores/account'
import { api } from 'boot/axios'
import { PaymentMethod } from 'src/types/payment';  // Direct import for composables [web:15][web:21]

const router = useRouter()
const store = useAccountStore()

const amount = ref(0)
const method = ref(PaymentMethod.A2A)

const methods = [
  { label: 'Account Transfer', value: PaymentMethod.A2A },
  { label: 'Credit Card', value: PaymentMethod.CREDIT_CARD },
  { label: 'PayPal', value: PaymentMethod.PAYPAL }
]

async function submit() {
  const response = await api.post('/process-payment', {
    amount: amount.value,
    paymentMethod: method.value
  })

  store.balance = response.data.newBalance

  await router.push('/balance')
}

</script>
