<template>
	<section id="donut">
		<div id="controls">
			<button id="play" @click="pause = !pause">
				{{ pause ? "Paused" : "Playing" }}
			</button>
			<RouterLink to="/">
				<button>Home</button>
			</RouterLink>
		</div>
		<canvas id="screen" ref="canvas"></canvas>
	</section>
</template>

<script setup lang="ts">
import Renderer from "./render";
/// <reference types="./glm.d.ts" />
import glm from "./glm.js";
import { onMounted, ref } from "vue";

/// <reference types="@webgpu/types" />

async function msleep(millis: number) {
	return new Promise((resolve) => setTimeout(resolve, millis));
}
let pause = ref(true);

// A is at 135 deg
let A = 0.785,
	B = 0;
const nPhi = 314;
const nTheta = 100;
const buf_len = nTheta * nPhi * 8;

let View = glm.lookAt(
	new glm.vec3([0, 0, 10]),
	new glm.vec3([0, 0, 0]),
	new glm.vec3([0, 1, 0]),
);
let Projection = glm.perspective((45 * Math.PI) / 180, 2, 0.1, 100);

let mvp = Projection.mat_dot(View).transpose(); // Model is identity, so P*V*M = P*V
let flat = mvp.data.flatMap((v) => v.arr);

function fillFromIndex(buff: Float32Array, index: number, ...data: number[]) {
	for (let i = 0; i < data.length; i++) {
		buff[index + i] = data[i]!;
	}
}

async function main(canvas: HTMLCanvasElement) {
	let render = new Renderer(canvas);
	render.vs = `#version 300 es

/**
 * SPDX-Identifier: GPL-3.0-or-later
 * Copyright (c) 2026 BhJaipal
*/

uniform mat4 MVP;
uniform vec2 rotate; //  x = A and y = B
in vec2 vertex;
out float zDist;

void main() {
    mat3 Rx = mat3(
		vec3(1, 0, 0),
		vec3(0,  cos(rotate.x), sin(rotate.x)),
		vec3(0, -sin(rotate.x), cos(rotate.x))
	);

	mat3 Rz = mat3(
		vec3( cos(rotate.y), sin(rotate.y), 0),
		vec3(-sin(rotate.y), cos(rotate.y), 0),
		vec3(0, 0, 1)
	);

	mat3 Ry = mat3(
		vec3( cos(vertex.y), 0, sin(vertex.y)),
		vec3(       0,       1,       0      ),
		vec3(-sin(vertex.y), 0, cos(vertex.y))
	);

	vec3 circle = vec3(2.0 + cos(vertex.x), sin(vertex.x), 0);
    vec3 donut = Rz * Rx * Ry * circle;
	gl_Position = MVP * vec4(donut, 1);
	zDist = donut.z;
}`;
	render.fs = `#version 300 es

/** 
 * SPDX-Identifier: GPL-3.0-or-later
 * Copyright (c) 2026 BhJaipal
*/
precision mediump float;
in float zDist;
out vec4 FragColor;

void main() {
	float brightness = clamp(zDist / 6.0 + 0.55, 0.0, 1.0);
	FragColor = vec4(vec3(brightness), 1);
}`;

	render.createContext();
	let buffer = new Float32Array(buf_len);

	render.use((gl, program) => {
		gl.uniformMatrix4fv(gl.getUniformLocation(program, "MVP"), false, flat);
	});
	render.clear(20 / 255, 20 / 255, 20 / 255, 1);

	while (true) {
		let index = 0;

		for (let ti = 0; ti < nTheta; ti++) {
			let theta = ti * 0.0628;
			let dtheta = theta + 0.0628;
			if (ti == nTheta - 1) dtheta = 0;

			for (let pii = 0; pii < nPhi; pii++) {
				let phi = pii * 0.02;

				let dphi = phi + 0.02;
				if (pii == nPhi - 1) dphi = 0;
				let angles = [
					theta,
					phi,
					dtheta,
					phi,
					theta,
					dphi,
					dtheta,
					dphi,
				];
				fillFromIndex(buffer, index, ...angles);
				index += 8;
			}
		}

		A += 0.0704;
		B += 0.0352;

		await msleep(20);

		render.use((gl, program) => {
			render.clear();
			gl.uniform2fv(gl.getUniformLocation(program, "rotate"), [A, B]);

			render.glBind();

			gl.bufferData(gl.ARRAY_BUFFER, buffer, gl.DYNAMIC_DRAW);

			gl.enableVertexAttribArray(0);
			gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

			gl.drawArrays(gl.TRIANGLE_STRIP, 0, buffer.length / 2);
		});
		while (pause.value) {
			await msleep(100);
		}
	}
}

let canvas = ref<HTMLCanvasElement | null>(null);

onMounted(async () => {
	if (canvas.value) await main(canvas.value);
});
</script>
<style scoped>
a {
	text-decoration: none;
	color: inherit;
}
#donut {
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
	align-items: center;
	height: 100vh;
	gap: 20px;
}
#screen {
	background-color: rgba(50, 50, 75, 0.5);
	backdrop-filter: blur(3px);
	width: 60vw;
	height: 40vw;
}

#controls {
	width: 80vw;
	display: flex;
	flex-direction: row;
	gap: 20px;
}
button {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 10px;
	font-size: large;
	border-radius: 10px;
	cursor: pointer;
	width: 144px;
}
@media (prefers-color-scheme: dark) {
	button {
		color: lightskyblue;
		background-color: rgb(30, 30, 30);
		border: 2px solid rgb(50, 50, 50);
	}
	button:hover {
		outline: none;
		border: 2px solid cornflowerblue;
	}
}
@media (prefers-color-scheme: light) {
	button {
		background-color: rgb(10, 255, 255);
		border: 2px solid lightskyblue;
	}
	button:hover {
		outline: none;
		border: 2px solid cornflowerblue;
	}
}

@media (max-width: 700px) {
	#donut {
		justify-content: start;
		margin-top: 25px;
		gap: 100px;
	}
	#screen {
		width: 80vw;
		height: 50vw;
	}
}
</style>
