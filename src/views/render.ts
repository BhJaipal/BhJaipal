/**
 * @license GPL-3.or-later
 * @author BhJaipal
 * SPDX-Identifier: GPL-3.0-or-later
 * Copyright (c) 2026 BhJaipal
 */
export default class Renderer {
	fs: string;
	vs: string;
	canvas: HTMLCanvasElement;
	context: WebGL2RenderingContext | null;
	clearOnce: boolean;
	program: WebGLProgram;

	array: WebGLVertexArrayObject;
	vertexBuffer: WebGLBuffer;

	constructor(canvas: HTMLCanvasElement) {
		this.canvas = canvas;

		this.program = WebGLProgram;
		this.context = null;
		this.clearOnce = true;

		this.array = WebGLVertexArrayObject;
		this.vertexBuffer = WebGLBuffer;

		this.fs = "";
		this.vs = "";
	}

	/**
	 *
	 * @param {boolean} useGL Use WebGL to visualize data
	 * @param {boolean} stretch_to_bigger Used for Canvas 2D context, stretchs the canvas to 1600\*800 but data look blur as 2D context is only meant for 300\*150
	 * @default useGL true
	 * @default stretch_to_bigger false
	 */
	createContext() {
		/**
		 * @type {WebGL2RenderingContext}
		 */
		let gl = this.canvas.getContext("webgl2");
		if (gl == null) {
			throw "Cannot get Web GL2 context";
		}

		function compile(
			gl: WebGL2RenderingContext,
			type: number,
			src: string,
		) {
			const sh = gl.createShader(type);
			if (sh == null) {
				throw "Cannot create shadow";
			}
			gl.shaderSource(sh, src);
			gl.compileShader(sh);

			return sh;
		}
		gl.enable(gl.DEPTH_TEST);
		gl.depthFunc(gl.LESS);
		this.program = gl.createProgram();
		gl.attachShader(this.program, compile(gl, gl.VERTEX_SHADER, this.vs));
		gl.attachShader(this.program, compile(gl, gl.FRAGMENT_SHADER, this.fs));

		gl.linkProgram(this.program);

		gl.useProgram(this.program);

		const dpr = window.devicePixelRatio || 1;
		const W = Math.floor(this.canvas.clientWidth * dpr);
		const H = Math.floor(this.canvas.clientHeight * dpr);
		this.canvas.width = W;
		this.canvas.height = H;
		gl.viewport(0, 0, this.canvas.width, this.canvas.height);
		this.context = gl;

		this.array = this.context.createVertexArray();
		this.vertexBuffer = this.context.createBuffer();
	}

	/**
	 *
	 * @default r 0.15625
	 * @default g 0.15625
	 * @default b 0.15625
	 * @default a 1
	 */
	clear(r = 0.15625, g = 0.15625, b = 0.15625, a = 1): void {
		if (this.context instanceof WebGL2RenderingContext) {
			if (!this.clearOnce) {
				this.context.clearColor(r, g, b, a);
				this.clearOnce = false;
			}
			this.context.clear(
				this.context.COLOR_BUFFER_BIT | this.context.DEPTH_BUFFER_BIT,
			);
		}
	}

	use(
		fn: (gl: WebGL2RenderingContext, program_id: WebGLProgram) => void,
	): void {
		if (this.context instanceof WebGL2RenderingContext)
			fn(this.context, this.program);
	}

	glBind() {
		if (this.context instanceof WebGL2RenderingContext) {
			this.context.bindVertexArray(this.array);
			this.context.bindBuffer(
				this.context.ARRAY_BUFFER,
				this.vertexBuffer,
			);
		}
	}
}
