interface matrix {
	data: matrix[] | Float32Array;
	dot?(mat: matrix): number;
	mat_dot?(mat: matrix): matrix;
	at?(index: number): number;
	mat_at?(index: number): matrix;
	transpose?(): matrix;
}
export declare class vec2 implements matrix {
	data: Float32Array;
	constructor();
	constructor(array: Float32Array | number[] | vec2);
	constructor(x: number, y?: number);
	set x(value: number);
	set y(value: number);
	get x(): number;
	get y(): number;
	get arr(): number[];
	at(index: number): number;
}
export declare class vec3 implements matrix {
	data: Float32Array;
	constructor();
	constructor(array?: Float32Array | [number, number, number] | vec3);
	static from(x: number, y: number, z: number): vec3;
	static from(xy: vec2, z: number): vec3;
	static from(x: number, yz: vec2): vec3;
	get x(): number;
	get y(): number;
	get z(): number;
	set x(value: number);
	set y(value: number);
	set z(value: number);
	get arr(): number[];
	normalize(): vec3;
	cross(vec: vec3): vec3;
	at(index: number): number;
	dot(vec: vec3 | vec4): number;
	mat_dot(mat: mat3x3 | mat4x4): vec3;
}
export declare class vec4 implements matrix {
	data: Float32Array;
	constructor();
	constructor(array?: Float32Array | number[] | vec4);
	static from(x: number, y: number, z: number, w: number): vec4;
	static from(xyz: vec3, w: number): vec4;
	static from(xy: vec2, z: number, w: number): vec4;
	normalize(): vec4;
	get arr(): number[];
	dot(mat: vec4): number;
	mat_dot(mat: mat4x4): vec4;
	at(index: number): number;
	get x(): number;
	get y(): number;
	get z(): number;
	get w(): number;
	set x(value: number);
	set y(value: number);
	set z(value: number);
	set w(value: number);
}
export declare class mat3x3 implements matrix {
	data: [vec3, vec3, vec3];
	mat_at(index: number): vec3;
	constructor();
	constructor(x: number);
	constructor(x: [number, number, number][]);
	constructor(x: vec3[]);
	mat_dot(mat: mat3x3): mat3x3;
	transpose(): mat3x3;
}
export declare class mat4x4 implements matrix {
	data: [vec4, vec4, vec4, vec4];
	constructor();
	constructor(x: number);
	constructor(x: number[][]);
	constructor(x: vec4[]);
	mat_at(index: number): vec4;
	mat_dot(mat: mat4x4): mat4x4;
	static from(mat: mat3x3, w44: number): mat4x4;
	transpose(): mat4x4;
}
export declare function lookAt(eye: vec3, target: vec3, up: vec3): mat4x4;
export declare function translate(t: vec3): mat4x4;
export declare function perspective(
	fovyRadians: number,
	aspect: number,
	near: number,
	far: number,
): mat4x4;

declare const glm: {
	mat4x4: typeof mat4x4;
	mat3x3: typeof mat3x3;
	vec2: typeof vec2;
	vec3: typeof vec3;
	vec4: typeof vec4;
	perspective: typeof perspective;
	lookAt: typeof lookAt;
	translate: typeof translate;
};
export default glm;
