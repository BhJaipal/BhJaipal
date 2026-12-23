<script setup lang="ts">
import { ref } from "vue";
import { IpAllApplication } from "vue-icons-plus/ip";

import { files as files_without_routes, apps } from "./skills";
let files = [
	{
		name: "Applications",
		logo: IpAllApplication,
		list: [],
	},
	...files_without_routes,
];

let active_file = ref<string>(files[0]!.name);

function set_active(name: string) {
	active_file.value = name;
}
</script>
<template>
	<div id="app-menu">
		<template v-for="file in files">
			<div class="skill-list" v-if="file.name == active_file">
				<template v-if="active_file == 'Applications'">
					<RouterLink v-for="skill in apps" :to="skill.href">
						<div class="skill">
							<component :is="skill.logo" :size="50" />

							<p>{{ skill.name }}</p>
						</div>
					</RouterLink>
				</template>

				<div class="skill" v-for="skill in file.list">
					<img
						:src="skill.src"
						:alt="skill.alt"
						:title="skill.alt"
						class="skill-logo"
					/>
					<p>{{ skill.alt }}</p>
				</div>
			</div>
		</template>
		<div id="file-list">
			<button
				@click="set_active(file.name)"
				v-for="file in files"
				class="file"
				:class="file.name == active_file ? 'active' : ''"
			>
				<component :is="file.logo" :size="50" />
				<p>{{ file.name }}</p>
			</button>
		</div>
	</div>
</template>

<style scoped>
a {
	text-decoration: none;
	color: inherit;
	text-align: center;
}
#app-menu {
	margin-top: 10px;
	width: fit-content;
	backdrop-filter: blur(1.5px);
	align-self: center;

	background: var(--app-menu);
}

.skill-list {
	display: grid;
	grid-template-columns: repeat(8, 1fr);
	height: calc(80px * 4);
	width: calc(80px * 8);
	overflow-y: scroll;
	padding: 10px;
}
.skill {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	max-height: 80px;
	max-width: 80px;
}
.skill-logo {
	max-height: 50px;
	max-width: 50px;
}
#file-list {
	display: flex;
	flex-direction: row;
	justify-content: space-evenly;
	padding: 10px;
	column-gap: 10px;
}
.file {
	flex: 1;
	padding: 10px 10px;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	text-align: center;
	height: auto;
	min-width: 0;
	border: none;
}

.file p {
	white-space: pre-wrap;
}
@media (max-width: 1000px) {
	#app-menu {
		width: 80%;
	}
}

@media (max-width: 800px) {
	.skill-list {
		grid-template-columns: repeat(6, 1fr);
		height: 30vh;
		width: 100%;
		align-content: start;
		justify-content: space-evenly;
		gap: 10px;
	}
	#app-menu {
		width: 90vw;
	}
	#file-list {
		display: grid !important;
		grid-template-columns: 1fr 1fr 1fr;
		grid-auto-flow: row;
	}
}
@media (max-width: 550px) {
	.skill-list {
		grid-template-columns: repeat(4, 1fr);
		height: 30vh;
		width: 100%;
		align-content: start;
		justify-content: space-evenly;
		gap: 10px;
	}
	#app-menu {
		width: 90vw;
	}
	#file-list {
		display: grid !important;
		grid-template-columns: 1fr 1fr 1fr;
		grid-auto-flow: row;
	}
}
</style>
