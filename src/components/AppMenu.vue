<script setup lang="ts">
import java from "@/assets/java.png";
import clang from "@/assets/c.png";
import cpplang from "@/assets/cpp.svg";
import golang from "@/assets/go.svg";
import python from "@/assets/python.png";
import typescript from "@/assets/typescript.png";
import rust from "@/assets/rust.png";

import vue_img from "@/assets/vue.svg";
import nuxt from "@/assets/nuxt.svg";
import gtk from "@/assets/gtk.png";
import flutter from "@/assets/flutter.png";

import bash from "@/assets/bash.svg";
import cmake from "@/assets/cmake.svg";
import makefile from "@/assets/Makefile.png";
import meson from "@/assets/meson.svg";

import linux from "@/assets/linux.svg";
import pop_os from "@/assets/pop-os.svg";
import git from "@/assets/git.png";
import mysql from "@/assets/mysql.png";
import sqlite from "@/assets/sqlite.svg";

import { BsDatabase, BsFiletypeTxt } from "vue-icons-plus/bs";
import { AiFillTool } from "vue-icons-plus/ai";
import { BiLogoVuejs } from "vue-icons-plus/bi";
import { FcLinux } from "vue-icons-plus/fc";
import { ref } from "vue";
import { IpAllApplication } from "vue-icons-plus/ip";
import { GiDonut } from "vue-icons-plus/gi";

let skills = [
	[
		{ src: java, alt: "Java" },
		{ src: clang, alt: "C" },
		{ src: cpplang, alt: "C++" },
		{ src: golang, alt: "Go" },
		{ src: python, alt: "Python" },
		{ src: typescript, alt: "TypeScript" },
		{ src: rust, alt: "Rust" },
	],

	[
		{ src: bash, alt: "Bash" },
		{ src: cmake, alt: "CMake" },
		{ src: makefile, alt: "Makefile" },
		{ src: meson, alt: "Meson" },
		{ src: git, alt: "Git" },
	],

	[
		{ src: vue_img, alt: "Vue" },
		{ src: nuxt, alt: "Nuxt" },
		{ src: gtk, alt: "GTK" },
		{ src: flutter, alt: "Flutter" },
	],

	[
		{ src: linux, alt: "Linux" },
		{ src: pop_os, alt: "Pop!_OS" },
	],
	[
		{ src: sqlite, alt: "SQLite" },
		{ src: mysql, alt: "MySQL" },
	],
];

let apps = [
	{
		name: "Spinning Donut",
		logo: GiDonut,
		href: "/donut",
	},
];

let files = [
	{
		name: "Programming Languages",
		logo: BsFiletypeTxt,
		list: skills[0],
	},
	{
		name: "Tools",
		logo: AiFillTool,
		list: skills[1],
	},
	{
		name: "Frameworks",
		logo: BiLogoVuejs,
		list: skills[2],
	},
	{
		name: "Platform",
		logo: FcLinux,
		list: skills[3],
	},
	{
		name: "Database",
		logo: BsDatabase,
		list: skills[4],
	},
];

let active_file = ref<string>(files[0]!.name);

function set_active(name: string) {
	active_file.value = name;
}
</script>
<template>
	<div id="app-menu">
		<div class="skill-list" v-if="active_file == 'Applications'">
			<a v-for="skill in apps" :href="skill.href">
				<div class="skill">
					<component :is="skill.logo" :size="50" />

					<p>{{ skill.name }}</p>
				</div>
			</a>
		</div>
		<template v-for="file in files">
			<div class="skill-list" v-if="file.name == active_file">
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
				@click="set_active('Applications')"
				class="file"
				:class="'Applications' == active_file ? 'active' : ''"
			>
				<IpAllApplication :size="50" />
				<p>Applications</p>
			</button>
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

	background: var(--app-menu);
}
.skill-list {
	display: grid;
	grid-template-columns: repeat(8, 1fr);
	height: calc(80px * 4);
	width: calc(80px * 8);
	overflow-y: scroll;
	padding: 10px;
	gap: 0px;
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
</style>
