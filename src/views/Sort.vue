<template>
	<div id="sort">
		<canvas id="screen" ref="canvas"></canvas>
		<div id="menu">
			<button id="reset" @click="start_main">Randomize</button>
			<button
				id="color-use-box"
				@click="data.use_color = !data.use_color"
			>
				<label for="color-use">Use colors</label>
				<input
					id="color-use"
					type="checkbox"
					@click="data.use_color = !data.use_color"
					:checked="data.use_color"
				/>
			</button>
			<button
				id="stop-current"
				@click="stop_current"
				:disabled="!running_control.prev_running"
			>
				{{ running_control.prev_running ? "Terminate" : "Terminated" }}
			</button>
			<input
				id="set-len"
				type="number"
				placeholder="Size of data"
				min="25"
				v-model="inp_len"
			/>
			<button id="play" @click="set_pause">
				{{ running_control.pause ? "Paused" : "Playing" }}
			</button>
			<select id="change-algorithm" v-model="algo">
				<option value="quick" selected>Quick Sort</option>
				<option value="merge">Merge Sort</option>
				<option value="selection">Selection Sort</option>
				<option value="insertion">Insertion Sort</option>
				<option value="radix">Radix Sort</option>
			</select>
			<RouterLink to="/">
				<button>Home</button>
			</RouterLink>
		</div>
	</div>
</template>
<script setup lang="ts">
import { msleep, visualize_data } from "./util";
import {
	selectionSort,
	insertionSort,
	mergeSort,
	quickSort,
	radixSort,
} from "./algo";
import { onMounted, ref } from "vue";

import Renderer from "./render";
let canvas = ref<HTMLCanvasElement | null>(null);

let algo = ref<"quick" | "selection" | "insertion" | "merge" | "radix">(
	"quick",
);
let inp_len = ref(150);

import { data, renderer, running_control } from "./sort-globals";

function can_restart() {
	if (data.list.length == 0) return true;
	if (!running_control.prev_running) return true;
	return !data.list.some((value, i, arr) => i > 0 && arr[i - 1]! > value);
}

function set_pause() {
	running_control.pause = !running_control.pause;
	if (can_restart()) main();
}

async function randomize_data() {
	data.list = [];
	for (let i = 0; i < inp_len.value; i++) {
		data.list.push(Math.floor(Math.random() * 720));
	}
	renderer.ignore_pause = true;
	await visualize_data(-1, -1);
	renderer.ignore_pause = false;
}

async function main() {
	if (running_control.prev_running) return;
	running_control.prev_running = true;
	let unsorted = data.list.some(
		(value, i, arr) => i > 0 && arr[i - 1]! > value,
	);

	if (!unsorted) {
		data.list = [];
		await randomize_data();
	}
	try {
		switch (algo.value) {
			case "insertion":
				await insertionSort();
				break;
			case "merge":
				await mergeSort(0, inp_len.value);
				break;
			case "radix":
				await radixSort();
				break;
			case "selection":
				await selectionSort();
				break;
			default:
				await quickSort(0, data.list.length - 1);
				break;
		}
		renderer.ignore_pause = true;
		await visualize_data(-1, -1);
		renderer.ignore_pause = false;
	} catch (_) {}

	running_control.pause = true;
	running_control.prev_running = false;
}

async function stop_current() {
	running_control.stop_prev = true;
	while (running_control.prev_running) {
		// wait for previous main sorting thread to stop and main to set prev_running to false
		await msleep(20);
	}
	running_control.stop_prev = false;
	renderer.ignore_pause = true;
	await visualize_data(-1, -1);
	renderer.ignore_pause = false;
}

async function start_main() {
	running_control.stop_prev = true;
	while (running_control.prev_running) {
		await msleep(10);
	}
	running_control.stop_prev = false;
	data.list = [];
	await randomize_data();
}

onMounted(async () => {
	renderer.render = new Renderer(canvas.value!);
	renderer.render.vs = `#version 300 es
	in vec2 a_position;
	void main() {
		gl_Position = vec4(a_position, 0.0, 1.0);
	}`;

	renderer.render.fs = `#version 300 es
	precision mediump float;
	uniform vec3 uColor;
	out vec4 outColor;
	void main() {
		outColor = vec4(uColor, 1.0);
	}`;

	try {
		renderer.render.createContext();
	} catch (err) {
		console.error("Renderer initialization failed:", err);
	}

	await randomize_data();
});
</script>

<style scoped>
label {
	font-size: large;
}

#change-algorithm,
button,
div,
input,
select {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 10px;
	font-size: large;
	border-radius: 10px;
}

#menu {
	position: fixed;
	z-index: 10;

	display: grid;
	grid-template-rows: 1fr 1fr;
	grid-auto-flow: column;
	gap: 10px;

	top: 25px;
	left: 50px;

	height: min-content;
	width: fit-content;
}
#menu > * {
	height: 100%;
	width: 150px;
}

#menu button {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
}

#color-use-box {
	display: flex;
	justify-content: space-between !important;
	align-items: center;
	padding-right: 10px;
}
a {
	text-decoration: none;
	color: inherit;
}
#sort {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	height: 100vh;
	gap: 20px;
}
#screen {
	background-color: rgba(50, 50, 75, 0.5);
	backdrop-filter: blur(3px);
	width: 60vw;
	height: 60vh;
	display: flex;
	flex-direction: row;
	padding-left: 40px;
	padding-right: 40px;
}
@media (prefers-color-scheme: dark) {
	button,
	#color-use-box,
	select,
	input {
		color: lightskyblue;
		background-color: rgb(30, 30, 30);
		border: 2px solid rgb(50, 50, 50);
	}
	button:disabled {
		color: rgb(89, 132, 148);
	}
	button:hover,
	#color-use-box:hover,
	select:hover,
	input:hover {
		outline: none;
		border: 2px solid cornflowerblue;
	}
}
@media (prefers-color-scheme: light) {
	button,
	select,
	#color-use-box,
	input {
		background-color: rgb(10, 255, 255);
		border: 2px solid lightskyblue;
	}
	button:disabled {
		background-color: rgb(43, 216, 216);
	}
	button:hover,
	#color-use-box:hover,
	select:hover,
	input:hover {
		outline: none;
		border: 2px solid cornflowerblue;
	}
}

@media (max-width: 750px) {
	#menu {
		left: 5vw;
		width: 90vw;
		grid-template-columns: 1fr 1fr 1fr;
		grid-auto-flow: row;
		align-content: space-evenly;
		row-gap: 20px;
	}
	#menu > * {
		width: 100%;
	}
	#screen {
		margin-top: 30px;
		width: 100%;
		height: 30vh;
	}
}
@media (max-width: 550px) {
	#menu {
		left: 5vw;
		grid-template-columns: 1fr 1fr;
		grid-auto-flow: row;
		align-items: center;
		row-gap: 10px;
		width: 90vw;
		column-gap: 20px;
	}
	#menu > * {
		width: 100%;
	}
	#screen {
		margin-top: 50px;
		width: 100%;
		height: 30vh;
	}
}
</style>
