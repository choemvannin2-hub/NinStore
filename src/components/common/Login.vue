<template>
  <main class="min-h-[calc(100vh-11rem)] bg-slate-50 px-4 py-10 sm:py-16">
    <section class="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-200/70">
      <div class="bg-blue-950 px-6 py-8 text-center text-white sm:px-10">
        <i class="fa-solid fa-bag-shopping mb-3 text-3xl text-orange-400"></i>
        <h1 class="text-2xl font-semibold">{{ isRegistering ? 'Create your account' : 'Welcome back' }}</h1>
        <p class="mt-2 text-sm text-blue-100">
          {{ isRegistering ? 'Join NinStore for a faster checkout experience.' : 'Sign in to manage your orders and cart.' }}
        </p>
      </div>

      <div class="p-6 sm:p-8">
        <div class="mb-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            class="rounded-md px-3 py-2 text-sm font-medium transition"
            :class="!isRegistering ? 'bg-white text-blue-950 shadow-sm' : 'text-slate-500 hover:text-blue-950'"
            @click="switchForm(false)"
          >
            Sign in
          </button>
          <button
            type="button"
            class="rounded-md px-3 py-2 text-sm font-medium transition"
            :class="isRegistering ? 'bg-white text-blue-950 shadow-sm' : 'text-slate-500 hover:text-blue-950'"
            @click="switchForm(true)"
          >
            Create account
          </button>
        </div>

        <form class="space-y-4" @submit.prevent="submitForm">
          <div v-if="isRegistering">
            <label for="name" class="mb-1.5 block text-sm font-medium text-slate-700">Full name</label>
            <input id="name" v-model.trim="registerForm.name" type="text" autocomplete="name" required class="form-input" placeholder="Your full name">
          </div>

          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-slate-700">Email address</label>
            <input id="email" v-model.trim="activeForm.email" type="email" autocomplete="email" required class="form-input" placeholder="you@example.com">
          </div>

          <div>
            <label for="password" class="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
            <input id="password" v-model="activeForm.password" type="password" :autocomplete="isRegistering ? 'new-password' : 'current-password'" required minlength="6" class="form-input" placeholder="At least 6 characters">
          </div>

          <div v-if="isRegistering">
            <label for="confirm-password" class="mb-1.5 block text-sm font-medium text-slate-700">Confirm password</label>
            <input id="confirm-password" v-model="registerForm.confirmPassword" type="password" autocomplete="new-password" required minlength="6" class="form-input" placeholder="Re-enter your password">
          </div>

          <div v-if="!isRegistering" class="flex items-center justify-between text-sm">
            <label class="flex cursor-pointer items-center gap-2 text-slate-600">
              <input v-model="loginForm.remember" type="checkbox" class="size-4 rounded border-slate-300 text-blue-900 focus:ring-blue-900">
              Remember me
            </label>
            <button type="button" class="font-medium text-blue-900 hover:text-orange-600">Forgot password?</button>
          </div>

          <p v-if="message" :class="isError ? 'text-red-600' : 'text-green-600'" class="text-sm" role="alert">{{ message }}</p>

          <button type="submit" class="w-full rounded-lg bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2">
            {{ isRegistering ? 'Create account' : 'Sign in' }}
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-slate-600">
          {{ isRegistering ? 'Already have an account?' : 'New to NinStore?' }}
          <button type="button" class="font-semibold text-blue-900 hover:text-orange-600" @click="switchForm(!isRegistering)">
            {{ isRegistering ? 'Sign in' : 'Create an account' }}
          </button>
        </p>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'

const isRegistering = ref(false)
const message = ref('')
const isError = ref(false)

const loginForm = ref({
  email: '',
  password: '',
  remember: false,
})

const registerForm = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const activeForm = computed(() => (isRegistering.value ? registerForm.value : loginForm.value))

function switchForm(register) {
  isRegistering.value = register
  message.value = ''
  isError.value = false
}

function submitForm() {
  if (isRegistering.value && registerForm.value.password !== registerForm.value.confirmPassword) {
    message.value = 'Passwords do not match.'
    isError.value = true
    return
  }

  message.value = isRegistering.value
    ? 'Your account form is ready to submit.'
    : 'Your sign-in form is ready to submit.'
  isError.value = false
}
</script>

<style scoped>
.form-input {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  padding: 0.625rem 0.75rem;
  color: #0f172a;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-input::placeholder {
  color: #94a3b8;
}

.form-input:focus {
  border-color: #172554;
  box-shadow: 0 0 0 2px rgb(23 37 84 / 20%);
}
</style>
