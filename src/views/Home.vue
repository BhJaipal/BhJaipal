<script setup lang="ts">
import { files } from "@/components/skills";
</script>

<template>
	<section id="skills">
		<div>
			<template v-for="row in files">
				<v-dialog max-width="500">
					<template v-slot:activator="{ props: activatorProps }">
						<v-btn class="file" v-bind="activatorProps">
							<div>
								<component :is="row.logo" :size="50" />
								<p>{{ row.name }}</p>
							</div>
						</v-btn>
					</template>

					<template v-slot:default>
						<v-card :title="row.name">
							<v-card-text class="skill-list">
								<div class="skill" v-for="image in row.list">
									<img
										:src="image.src"
										:alt="image.alt"
										:title="image.alt"
										class="skill-logo"
									/>
									<p>{{ image.alt }}</p>
								</div>
							</v-card-text>
						</v-card>
					</template>
				</v-dialog>
			</template>
		</div>
	</section>
</template>
<style scoped>
#skills > div {
	width: fit-content;
	display: flex;
	flex-direction: column;
	padding: 10px;
	gap: 10px;
}
.skill-logo {
	max-width: 50px;
	max-height: 50px;
}
.skill-list {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 20px;
}
.skill {
	text-align: center;
}

.file {
	height: auto;
	padding: 10px 20px;
	box-shadow: unset;
}
.file div {
	display: flex;
	flex-direction: column;
	text-align: center;
	align-items: center;
	gap: 5px;
}
.file div p {
	width: 80px;
	white-space: pre-wrap;
}
</style>
