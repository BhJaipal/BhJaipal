<script setup lang="ts">
import { IpAllApplication } from "vue-icons-plus/ip";
import AppMenu from "./AppMenu.vue";
</script>

<template>
	<v-dialog max-width="500">
		<template v-slot:activator="{ props: activatorProps }">
			<a v-bind="activatorProps" title="Applications">
				<IpAllApplication color="white" :size="50" />
			</a>
		</template>

		<template v-slot:default>
			<AppMenu />
		</template>
	</v-dialog>
</template>
<style scoped>
.v-overlay-container .v-overlay {
	height: 0px;
}
a {
	padding: 10px;
	cursor: pointer;
}
</style>
