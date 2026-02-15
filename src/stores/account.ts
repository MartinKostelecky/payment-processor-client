import { defineStore } from 'pinia';

interface AccountState {
  balance: number;
}

export const useAccountStore = defineStore('account', {
  state: (): AccountState => ({
    balance: 0,
  }),

  getters: {
    formattedBalance: (state) => `CZK ${state.balance.toFixed(2)}`,
  },

  actions: {
    credit(amount: number) {
      if (amount <= 0) throw new Error('Amount must be positive');
      this.balance += amount;
    },

    reset() {
      this.balance = 0;
    },
  },
});
