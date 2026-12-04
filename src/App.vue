<script setup lang="ts">
import { RouterView } from "vue-router";

import Dock from "./components/Dock.vue";
</script>

<template>
	<main>
		<RouterView />
	</main>

	<Dock />
</template>

<style scoped></style>
