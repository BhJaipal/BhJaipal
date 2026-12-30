<script setup lang="ts">
import AppMenu from "./AppMenu.vue";
import { AiOutlineFolder } from "vue-icons-plus/ai";
</script>

<template>
	<v-dialog>
		<template v-slot:activator="{ props: activatorProps }">
			<a v-bind="activatorProps" title="Folders">
				<AiOutlineFolder color="white" :size="50" />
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
.v-overlay__scrim {
	height: fit-content;
}
a {
	padding: 10px;
	cursor: pointer;
}
</style>
