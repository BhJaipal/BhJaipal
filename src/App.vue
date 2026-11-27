<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";

import bash from "@/assets/bash.svg";
import clang from "@/assets/c.png";
import cpplang from "@/assets/cpp.svg";

import golang from "@/assets/go.svg";
import python from "@/assets/python.png";
import java from "@/assets/java.png";

import typescript from "@/assets/typescript.png";
import vue_img from "@/assets/vue.svg";
import nuxt from "@/assets/nuxt.svg";

import gtk from "@/assets/gtk.png";
import flutter from "@/assets/flutter.png";
import rust from "@/assets/rust.png";

import cmake from "@/assets/cmake.svg";
import makefile from "@/assets/Makefile.png";
import meson from "@/assets/meson.svg";

import linux from "@/assets/linux.svg";
import pop_os from "@/assets/pop-os.svg";
import git from "@/assets/git.png";

import sqlite from "@/assets/sqlite.svg";

let skills = [
	[
		{ src: java, alt: "Java" },
		{ src: clang, alt: "C" },
		{ src: cpplang, alt: "C++" },
		{ src: golang, alt: "Go" },
		{ src: python, alt: "Python" },
	],

	[
		{ src: typescript, alt: "TypeScript" },
		{ src: vue_img, alt: "Vue" },
		{ src: nuxt, alt: "Nuxt" },
		{ src: gtk, alt: "GTK" },
		{ src: flutter, alt: "Flutter" },
	],

	[
		{ src: bash, alt: "Bash" },
		{ src: rust, alt: "Rust" },
		{ src: cmake, alt: "CMake" },
		{ src: makefile, alt: "Makefile" },
		{ src: meson, alt: "Meson" },
	],

	[
		{ src: linux, alt: "Linux" },
		{ src: pop_os, alt: "Pop!_OS" },
		{ src: git, alt: "Git" },
		{ src: sqlite, alt: "SQLite" },
		{ src: "", alt: "MySQL" },
	],
];

let links = [
	{ href: "https://codeberg.org/BhJaipal", desc: "Codeberg: BhJaipal" },
	{ href: "https://github.com/BhJaipal", desc: "Github: BhJaipal" },
	{ href: "https://instagram.com/jaipalbh7", desc: "Instagram: jaipalbh7" },
	{ href: "https://linkedin.com/in/jaipalbh7", desc: "LinkedIn: jaipalbh7" },
];
</script>

<template>
	<header>
		<section id="intro">
			<h2>Jaipal Bhanwariya</h2>

			<p>
				<template v-for="link in links">
					<a :href="link.href" target="_blank">{{ link.desc }}</a>
					<br />
				</template>
			</p>
		</section>
		<section id="skills">
			<table>
				<tr v-for="image_list in skills">
					<td v-for="image in image_list">
						<img
							:src="image.src"
							:alt="image.alt"
							v-if="image.src != ''"
						/>
						<p>{{ image.alt }}</p>
					</td>
				</tr>
			</table>
		</section>
	</header>

	<RouterView />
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
#skills table {
	border-collapse: collapse;
}
#skills img {
	width: 50px;
}
#skills td {
	border: 2px solid #555;
	list-style-type: none;
	padding: 10px;
	text-align: center;
	min-width: 100px;
}

.logo {
	display: block;
	margin: 0 auto 2rem;
}

nav {
	width: 100%;
	font-size: 12px;
	text-align: center;
	margin-top: 2rem;
}

nav a:not(.router-link-exact-active) {
	color: var(--color-text);
}

nav a.router-link-exact-active:hover {
	background-color: transparent;
}

nav a {
	display: inline-block;
	padding: 0 1rem;
	border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
	border: 0;
}

@media (min-width: 1024px) {
	header {
		display: flex;
		place-items: center;
		padding-right: calc(var(--section-gap) / 2);
	}

	.logo {
		margin: 0 2rem 0 0;
	}

	header .wrapper {
		display: flex;
		place-items: flex-start;
		flex-wrap: wrap;
	}

	nav {
		text-align: left;
		margin-left: -1rem;
		font-size: 1rem;

		padding: 1rem 0;
		margin-top: 1rem;
	}
}
</style>
