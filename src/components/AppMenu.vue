<script setup lang="ts">
import java from "@/assets/java.png";
import clang from "@/assets/c.png";
import cpplang from "@/assets/cpp.svg";
import golang from "@/assets/go.svg";
import python from "@/assets/python.png";

import typescript from "@/assets/typescript.png";
import vue_img from "@/assets/vue.svg";
import nuxt from "@/assets/nuxt.svg";
import gtk from "@/assets/gtk.png";
import flutter from "@/assets/flutter.png";

import bash from "@/assets/bash.svg";
import rust from "@/assets/rust.png";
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
		<hr />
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
#app-menu {
	margin-top: 10px;
	width: fit-content;
	backdrop-filter: blur(5px);
}
@media (prefers-color-scheme: dark) {
	#app-menu {
		background-color: hsla(215, 23%, 16%, 0.75);
	}
}
.skill-list {
	display: grid;
	grid-template-columns: repeat(8, 1fr);
	height: calc(80px * 4);
	width: calc(75px * 8);
	overflow-y: scroll;
	padding: 10px;
}
hr {
	color: darkslateblue;
	height: 1px;
}
.skill {
	display: flex;
	flex-direction: column;
	align-items: center;
	max-height: 80px;
	max-width: 75px;
}
.skill-logo {
	max-height: 50px;
	max-width: 50px;
}
.skill:hover {
	background-color: rgb(35, 35, 65, 0.7);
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
	background: none;
}
.file:hover {
	background-color: rgb(35, 35, 65, 0.7);
}
.file.active {
	background-color: hsla(215, 15%, 10%, 0.75);
}
.file p {
	white-space: pre-wrap;
}
</style>
