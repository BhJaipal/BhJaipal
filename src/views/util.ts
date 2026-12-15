import { data, running_control, renderer } from "./sort-globals";

export async function msleep(millis: number) {
	return new Promise((resolve) => setTimeout(resolve, millis));
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
	h = ((h % 360) + 360) % 360;

	const c = (1 - Math.abs(2 * l - 1)) * s;
	const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
	const m = l - c / 2;

	let r1 = 0,
		g1 = 0,
		b1 = 0;

	if (h < 60) {
		[r1, g1, b1] = [c, x, 0];
	} else if (h < 120) {
		[r1, g1, b1] = [x, c, 0];
	} else if (h < 180) {
		[r1, g1, b1] = [0, c, x];
	} else if (h < 240) {
		[r1, g1, b1] = [0, x, c];
	} else if (h < 300) {
		[r1, g1, b1] = [x, 0, c];
	} else {
		[r1, g1, b1] = [c, 0, x];
	}

	return [r1 + m, g1 + m, b1 + m];
}

export async function visualize_data(r: number, l: number) {
	if (renderer.render == null) return;
	while (!renderer.ignore_pause && running_control.pause) {
		if (running_control.stop_prev) return;
		await msleep(250);
	}
	renderer.render.clear();

	for (let i in data.list) {
		let i_num = Number(i);
		if (running_control.stop_prev) return;
		let el = data.list[i]!;
		let [r_c, g_c, b_c] = [0, 0, 0];

		if (data.use_color) [r_c, g_c, b_c] = hslToRgb(el / 2, 0.75, 0.5);
		else if (i_num == r || i_num == l) {
			[r_c, g_c, b_c] = [0.999, 0.5, 0.5];
		} else {
			[r_c, g_c, b_c] = [1, 1, 1];
		}

		let x1 = (Number(i) / data.list.length) * 2 - 1;
		let x2 = x1 + data.width / 2.5 / data.list.length;
		let yTop = (el - 400) / 400;

		renderer.render.use((gl, program) => {
			if (renderer.render == null) return;
			renderer.render.glBind();
			const uColor = gl.getUniformLocation(program, "uColor");

			gl.uniform3f(uColor, r_c, g_c, b_c);

			const vertices = new Float32Array([
				x1,
				-1,
				0,
				x1,
				yTop,
				0,
				x2,
				-1,
				0,
				x2,
				yTop,
				0,
			]);

			gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
			gl.enableVertexAttribArray(0);
			gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		});

		while (!renderer.ignore_pause && running_control.pause) {
			if (running_control.stop_prev) return;
			await msleep(250);
		}
	}
	await msleep(10);
}
