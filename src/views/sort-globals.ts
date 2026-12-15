import Renderer from "./render";
import { reactive } from "vue";

export let data = reactive({
	list: [] as number[],
	use_color: true,
	width: 5.333333333333333,
	inp_len: 150,
});

export let renderer = reactive({
	render: null as null | Renderer,
	ignore_pause: false,
});

export let running_control = reactive({
	stop_prev: false,
	pause: true,
	use_color: true,
	prev_running: false,
});
