<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
import {
	VDialog,
	VCard,
	VCardActions,
	VCardText,
	VBtn,
	VSpacer,
} from "vuetify/components";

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

import Dock from "./components/Dock.vue";
import { BsDatabase, BsFiletypeTxt } from "vue-icons-plus/bs";
import { AiFillTool } from "vue-icons-plus/ai";
import { BiLogoVuejs } from "vue-icons-plus/bi";
import { FcLinux } from "vue-icons-plus/fc";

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
</script>

<template>
	<div id="app-grid">
		<header>
			<section id="skills">
				<div>
					<template v-for="row in files">
						<v-dialog max-width="500">
							<template
								v-slot:activator="{ props: activatorProps }"
							>
								<v-btn class="file" v-bind="activatorProps">
									<div>
										<component :is="row.logo" :size="50" />
										<p>{{ row.name }}</p>
									</div>
								</v-btn>
							</template>

							<template v-slot:default="{ isActive }">
								<v-card title="Dialog">
									<v-card-text class="skill-list">
										<div
											class="box"
											v-for="image in row.list"
										>
											<img
												:src="image.src"
												:alt="image.alt"
												:title="image.alt"
												class="skill-logo"
											/>
											<p>{{ image.alt }}</p>
										</div>
									</v-card-text>

									<v-card-actions>
										<v-spacer></v-spacer>

										<v-btn
											text="Close Dialog"
											@click="isActive.value = false"
										></v-btn>
									</v-card-actions>
								</v-card>
							</template>
						</v-dialog>
					</template>
				</div>
			</section>
		</header>

		<RouterView />
	</div>

	<Dock />
</template>

<style scoped>
header {
	line-height: 1.5;
	max-height: 100vh;
	display: flex;
	flex-direction: column;
	gap: 20px;
}
#intro {
	width: 100%;
}
#skills > div {
	width: fit-content;
	display: flex;
	flex-direction: column;
}
.skill-logo {
	width: 50px;
}
.skill-list {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 50px;
}
.box {
	text-align: center;
}
.file {
	height: auto;
	padding: 10px 20px;
	background: transparent;
	box-shadow: unset;
}
.file div {
	display: flex;
	flex-direction: column;
	text-align: center;
	align-items: center;
}
.file div p {
	width: 100px;
	white-space: pre-wrap;
}
#skills img {
	width: 50px;
}
</style>
