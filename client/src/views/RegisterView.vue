<script setup lang="ts">
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useSessionStore } from "@/stores/session";
import BaseButton from "../components/BaseButton.vue";

const session = useSessionStore();
const email = ref<string>("");
const displayName = ref<string>("");
const password = ref<string>("");

onMounted(() => session.clearError());

const onSubmit = async () => {
  if (session.loading) return;
  await session.register({
    email: email.value.trim(),
    displayName: displayName.value.trim(),
    password: password.value,
  });
};
</script>

<template>
  <div class="register">
    <h1>Skapa konto</h1>
    <form @submit.prevent="onSubmit">
      <label>
        Visningsnamn
        <input
          v-model="displayName"
          type="text"
          autocomplete="name"
          maxlength="80"
          required
        />
      </label>
      <label>
        E-post
        <input
          v-model="email"
          type="email"
          autocomplete="email"
          maxlength="254"
          required
        />
      </label>
      <label>
        Lösenord
        <input
          v-model="password"
          type="password"
          autocomplete="new-password"
          minlength="8"
          maxlength="200"
          required
        />
      </label>
      <p v-if="session.errorParagraph" role="alert" class="error">
        {{ session.errorParagraph }}
      </p>
      <BaseButton type="submit" :disabled="session.loading">
        {{ session.loading ? "Skapar konto..." : "Skapa konto" }}
      </BaseButton>
      <p class="switch-auth">
        Har du redan ett konto?
        <RouterLink to="/logga-in">Logga in istället</RouterLink>
      </p>
    </form>
  </div>
</template>

<style scoped>
.register {
  max-width: 360px;
}

label {
  display: block;
  margin: 12px 0;
}

input {
  display: block;
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  margin-top: 4px;
}

.error {
  color: #b42318;
  margin: 8px 0 12px;
}

.switch-auth {
  margin-top: 16px;
}
</style>
