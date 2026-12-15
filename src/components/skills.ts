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
import { AiFillHome, AiFillTool } from "vue-icons-plus/ai";
import { BiLogoVuejs } from "vue-icons-plus/bi";
import { FcLinux } from "vue-icons-plus/fc";
import { GiDonut, GiNetworkBars } from "vue-icons-plus/gi";

export const skills = [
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

export const apps = [
	{
		name: "Home",
		logo: AiFillHome,
		href: "/",
	},
	{
		name: "Spinning Donut",
		logo: GiDonut,
		href: "/donut",
	},
	{
		name: "Sorting",
		logo: GiNetworkBars,
		href: "/sort",
	},
];

export const files = [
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
