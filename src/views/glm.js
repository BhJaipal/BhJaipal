"use strict";
export class vec2 { data; constructor(t, a) { this.data = new Float32Array(2), !(typeof t > "u") && (t instanceof Float32Array || Array.isArray(t) ? this.data = new Float32Array(t) : t instanceof vec2 ? this.data = new Float32Array(t.arr) : typeof a < "u" && (this.data = new Float32Array([t, a]))) } set x(t) { this.data[0] = t } set y(t) { this.data[1] = t } get x() { return this.at(0) } get y() { return this.at(1) } get arr() { return [this.x, this.y] } at(t) { let a = this.data[t]; if (typeof a > "u") throw "Not possible vec2[" + t + "]"; return a } }
export class vec3 { data; constructor(t) { this.data = new Float32Array(3), t && (t instanceof Float32Array || Array.isArray(t) ? this.data = new Float32Array(t) : this.data = new Float32Array(t.arr)) } static from(t, a, e) { if (e && typeof t == "number" && typeof a == "number") return new vec3([t, a, e]); if (t instanceof vec2 && typeof a == "number") return new vec3([t.at(0), t.at(1), a]); if (a instanceof vec2 && typeof t == "number") return new vec3([t, a.at(0), a.at(1)]) } get x() { return this.at(0) } get y() { return this.at(1) } get z() { return this.at(2) } set x(t) { this.data[0] = t } set y(t) { this.data[1] = t } set z(t) { this.data[2] = t } get arr() { return [this.x, this.y, this.z] } normalize() { let t = Math.sqrt(this.dot(this)); if (t === 0) throw "Cannot normalize zero-length vec3"; return new vec3([this.x / t, this.y / t, this.z / t]) } cross(t) { return new vec3([this.y * t.z - this.z * t.y, this.z * t.x - this.x * t.z, this.x * t.y - this.y * t.x]) } at(t) { let a = this.data[t]; if (typeof a > "u") throw "Not possible vec3[" + t + "]"; return a } dot(t) { let a = 0; for (let e = 0; e < 3; e++)a += this.at(e) * t.at(e); return a } mat_dot(t) { let a = new vec3, e = t.transpose(); for (let r = 0; r < 3; r++)a.data[r] = this.dot(e.mat_at(r)); return a } } export class vec4 { data; constructor(t) { this.data = new Float32Array(4), !(typeof t > "u") && (t instanceof Float32Array || Array.isArray(t) ? this.data = new Float32Array(t) : this.data = new Float32Array(t.arr)) } static from(t, a, e, r) { if (typeof r < "u" && typeof e < "u" && typeof t == "number") return new vec4([t, a, e, r]); if (typeof e < "u" && t instanceof vec2) return new vec4([t.at(0), t.at(1), a, e]); if (t instanceof vec3) return new vec4([t.at(0), t.at(1), t.at(2), a]) } normalize() { let t = Math.sqrt(this.dot(this)); if (t === 0) throw "Cannot normalize zero-length vec3"; return new vec4([this.x / t, this.y / t, this.z / t, this.w / t]) } get arr() { return [this.x, this.y, this.z, this.w] } dot(t) { let a = 0; for (let e = 0; e < 4; e++)a += this.at(e) * t.at(e); return a } mat_dot(t) { let a = new vec4, e = t.transpose(); for (let r = 0; r < 4; r++)a.data[r] = this.dot(e.mat_at(r)); return a } at(t) { let a = this.data[t]; if (typeof a > "u") throw "Not possible vec4[" + t + "]"; return a } get x() { return this.at(0) } get y() { return this.at(1) } get z() { return this.at(2) } get w() { return this.at(3) } set x(t) { this.data[0] = t } set y(t) { this.data[1] = t } set z(t) { this.data[2] = t } set w(t) { this.data[3] = t } } export class mat3x3 { data = [new vec3, new vec3, new vec3]; mat_at(t) { let a = this.data[t]; if (typeof a > "u") throw "Not possible mat3[" + t + "]"; return a } constructor(t) { t && (Array.isArray(t) ? (this.data[0] = new vec3(t[0]), this.data[1] = new vec3(t[1]), this.data[2] = new vec3(t[2])) : typeof t == "number" && (this.data[0] = new vec3([t, 0, 0]), this.data[1] = new vec3([0, t, 0]), this.data[2] = new vec3([0, 0, t]))) } mat_dot(t) { let a = new mat3x3; for (let e = 0; e < 3; e++)a.data[e] = this.mat_at(e).mat_dot(t); return a } transpose() { let t = new mat3x3([this.data[0], this.data[1], this.data[2]]), a = t.data[0].y; return t.data[0].y = t.data[1].x, t.data[1].x = a, a = t.data[0].z, t.data[0].z = t.data[2].x, t.data[2].x = a, a = t.data[1].z, t.data[1].z = t.data[2].y, t.data[2].y = a, t } } export class mat4x4 {
	data = [new vec4, new vec4, new vec4, new vec4]; constructor(t) { t && (Array.isArray(t) ? (this.data[0] = new vec4(t[0]), this.data[1] = new vec4(t[1]), this.data[2] = new vec4(t[2]), this.data[3] = new vec4(t[3])) : typeof t == "number" && (this.data[0] = new vec4([t, 0, 0, 0]), this.data[1] = new vec4([0, t, 0, 0]), this.data[2] = new vec4([0, 0, t, 0]), this.data[3] = new vec4([0, 0, 0, t]))) } mat_at(t) { let a = this.data[t]; if (typeof a > "u") throw "Not possible mat4[" + t + "]"; return a } mat_dot(t) { let a = new mat4x4; for (let e = 0; e < 4; e++)a.data[e] = this.mat_at(e).mat_dot(t); return a } static from(t, a) { return new mat4x4([vec4.from(t.mat_at(0), 0), vec4.from(t.mat_at(1), 0), vec4.from(t.mat_at(2), 0), vec4.from(t.mat_at(3), a)]) }
	transpose() { let t = new mat4x4([this.data[0], this.data[1], this.data[2], this.data[3]]), a = t.data[0].y; return t.data[0].y = t.data[1].x, t.data[1].x = a, a = t.data[0].z, t.data[0].z = t.data[2].x, t.data[2].x = a, a = t.data[0].w, t.data[0].w = t.data[3].x, t.data[3].x = a, a = t.data[1].z, t.data[1].z = t.data[2].y, t.data[2].y = a, a = t.data[1].w, t.data[1].w = t.data[3].y, t.data[3].y = a, a = t.data[2].w, t.data[2].w = t.data[3].z, t.data[3].z = a, t }
}
// Mirrors glm::lookAtRH(eye, center, up)
export function lookAt(eye, center, up) {
	let f = vec3.from(center.x - eye.x, center.y - eye.y, center.z - eye.z).normalize();
	let s = f.cross(up);
	if (s.dot(s) === 0) throw "lookAt: up vector is parallel to view direction";
	s = s.normalize();
	let u = s.cross(f);

	return new mat4x4([
		[s.x, s.y, s.z, -s.dot(eye)],
		[u.x, u.y, u.z, -u.dot(eye)],
		[-f.x, -f.y, -f.z, f.dot(eye)],
		[0, 0, 0, 1]
	]);
}

// Mirrors glm::translate(mat4(1), v)
export function translate(t) {
	return new mat4x4([
		[1, 0, 0, t.x],
		[0, 1, 0, t.y],
		[0, 0, 1, t.z],
		[0, 0, 0, 1]
	]);
}

// Mirrors glm::perspectiveRH_NO(fovy, aspect, zNear, zFar)
// NO = "negative one to one" clip-space depth (OpenGL convention)
export function perspective(fovy, aspect, zNear, zFar) {
	let tanHalfFovy = Math.tan(fovy / 2);

	return new mat4x4([
		[1 / (aspect * tanHalfFovy), 0, 0, 0],
		[0, 1 / tanHalfFovy, 0, 0],
		[0, 0, -(zFar + zNear) / (zFar - zNear), -(2 * zFar * zNear) / (zFar - zNear)],
		[0, 0, -1, 0]
	]);
}
export default {
	mat4x4, mat3x3, vec2, vec3, vec4,
	perspective, lookAt, translate
};
