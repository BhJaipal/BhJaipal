<script setup lang="ts">
import { BiSolidUser } from "vue-icons-plus/bi";
import { BsGithub, BsLinkedin } from "vue-icons-plus/bs";
import { FiInstagram } from "vue-icons-plus/fi";
import { IpAllApplication } from "vue-icons-plus/ip";
import { SiCodeberg } from "vue-icons-plus/si";
import AppMenu from "./AppMenu.vue";
import AppMenuDialog from "./AppMenuDialog.vue";

let links = [
	{
		href: "https://codeberg.org/BhJaipal",
		desc: "BhJaipal",
		component: SiCodeberg,
		color: "white",
		name: "Codeberg",
	},
	{
		href: "https://github.com/BhJaipal",
		desc: "BhJaipal",
		component: BsGithub,
		color: "white",
		name: "Github",
	},
	{
		href: "https://instagram.com/jaipalbh7",
		desc: "jaipalbh7",
		component: FiInstagram,
		color: "hotpink",
		name: "Instagram",
	},
	{
		href: "https://linkedin.com/in/jaipalbh7",
		desc: "jaipalbh7",
		component: BsLinkedin,
		color: "dodgerblue",
		name: "LinkedIn",
	},
];
</script>

<template>
	<div id="dock-hollow">
		<section id="dock">
			<AppMenuDialog />
			<template v-for="link in links">
				<a
					:href="link.href"
					target="_blank"
					:title="link.name + '/' + link.desc"
				>
					<component
						:is="link.component"
						:size="50"
						:color="link.color"
					/>
				</a>
			</template>
			<v-dialog max-width="500">
				<template v-slot:activator="{ props: activatorProps }">
					<a v-bind="activatorProps" title="About me">
						<BiSolidUser color="white" :size="50" />
					</a>
				</template>

				<template v-slot:default>
					<v-card title="Dialog">
						<v-card-text>
							<name>Jaipal Bhanwariya</name>
							<address>Rajasthan, India</address>
							<date>Birthday: 18 Nov 2004</date>
						</v-card-text>
					</v-card>
				</template>
			</v-dialog>
		</section>
	</div>
</template>

<style scoped>
#dock-hollow {
	position: fixed;
	inset: auto 0 0;
	z-index: 1000;
	width: 100%;
	height: auto;
	display: flex;
	align-items: flex-end;
	justify-content: center;
}
a {
	padding: 10px;
	cursor: pointer;
}
#dock {
	width: min-content;
	display: flex;
	flex-direction: row;
	justify-content: space-evenly;

	background-color: hsla(205, 99%, 70%, 75%);
	backdrop-filter: blur(5px);
}
@media (prefers-color-scheme: dark) {
	#dock {
		background-color: hsla(205, 33%, 31%, 0.5);
		backdrop-filter: blur(5px);
	}
	.v-card {
		background-color: hsla(213, 27%, 17%, 0.5);
		backdrop-filter: blur(7px);
	}
}
a {
	display: flex;
	flex-direction: column;
	align-items: center;
	color: white;
}
@media (prefers-color-scheme: light) {
	a {
		color: black;
	}
}
</style>
