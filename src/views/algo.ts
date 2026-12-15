/**
 * @license GPL-3.or-later
 * @author BhJaipal
 * SPDX-Identifier: GPL-3.0-or-later
 * Copyright (c) 2026 BhJaipal
 */

import { running_control, data } from "./sort-globals";
import { visualize_data } from "./util";

/**
 * @param {number} low
 * @param {number} high
 */
export async function quickSort(low: number, high: number) {
	if (low >= high) return;
	let pivot = data.list[high]!;
	let i = low - 1;

	for (let j = low; j <= high - 1; j++) {
		if (data.list[j]! < pivot) {
			i++;
			[data.list[i], data.list[j]] = [data.list[j]!, data.list[i]!];
			await visualize_data(i, j);
			if (running_control.stop_prev) return;
		}
	}
	[data.list[i + 1], data.list[high]] = [data.list[high]!, data.list[i + 1]!];
	await visualize_data(i + 1, high);
	if (running_control.stop_prev) return;

	let pi = i + 1;

	await quickSort(low, pi - 1);
	await quickSort(pi + 1, high);
}

function getPosition(num: number, place: number) {
	return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

/**
 * @param {number[]} data.list
 */
export async function radixSort() {
	let max = 0;
	for (let num of data.list) {
		if (max < num.toString().length) {
			max = num.toString().length;
		}
	}

	for (let i = 0; i < max; i++) {
		let buckets = Array.from({ length: 10 }, () => []) as number[][];
		for (let j = 0; j < data.list.length; j++) {
			buckets[getPosition(data.list[j]!, i)]!.push(data.list[j]!);
		}
		let out = ([] as number[]).concat(...buckets);
		for (let i in out) {
			data.list[i] = out[i]!;
		}
		await visualize_data(-1, -1);
		if (running_control.stop_prev) return;
	}
}

function merge(l: number, m: number, r: number) {
	let i, j, k;
	let n1 = m - l + 1;
	let n2 = r - m;

	let L = Array.from({ length: n1 }, () => 0),
		R = Array.from({ length: n2 }, () => 0);

	for (i = 0; i < n1; i++) L[i] = data.list[l + i]!;
	for (j = 0; j < n2; j++) R[j] = data.list[m + 1 + j]!;

	i = 0;
	j = 0;
	k = l;

	while (i < n1 && j < n2) {
		if (L[i]! <= R[j]!) {
			data.list[k] = L[i]!;
			i++;
		} else {
			data.list[k] = R[j]!;
			j++;
		}
		k++;
	}

	while (i < n1) {
		data.list[k] = L[i]!;
		i++;
		k++;
	}

	while (j < n2) {
		data.list[k] = R[j]!;
		j++;
		k++;
	}
}

/**
 * @param {number} l start
 * @param {number} r end
 */
export async function mergeSort(l: number, r: number) {
	if (l < r) {
		let m = Math.floor(l + (r - l) / 2);
		await mergeSort(l, m);
		await visualize_data(l, m);
		if (running_control.stop_prev) return;

		await mergeSort(m + 1, r);
		await visualize_data(m + 1, r);
		if (running_control.stop_prev) return;

		merge(l, m, r);
		await visualize_data(l, r);
		if (running_control.stop_prev) return;
	}
}

export async function insertionSort() {
	let i,
		key = 0,
		j;
	for (i = 1; i < data.list.length; i++) {
		key = data.list[i]!;
		j = i - 1;

		while (j >= 0 && data.list[j]! > key) {
			data.list[j + 1] = data.list[j]!;
			j = j - 1;
			await visualize_data(j, j + 1);
			if (running_control.stop_prev) return;
		}
		data.list[j + 1] = key;
	}
}

export async function selectionSort() {
	for (var i = 0; i < data.list.length; i++) {
		let min = i;
		for (var j = i + 1; j < data.list.length; j++) {
			if (data.list[min]! > data.list[j]!) {
				min = j;
			}
		}
		if (i != min) {
			[data.list[i], data.list[min]] = [data.list[min]!, data.list[i]!];
			await visualize_data(min, i);
			if (running_control.stop_prev) return;
		}
	}
	return data.list;
}
