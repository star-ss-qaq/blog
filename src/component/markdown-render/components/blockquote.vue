<template>
	<div class="blockquote">
		<div>
			<RenderList :items="item.children" />
		</div>
	</div>
</template>
<script setup lang="ts">
import { Blockquote } from "mdast";
import RenderBlock from "../render-block.vue";
import RenderList from "../render-list.vue";

const { item } = defineProps<{ item: Blockquote }>();
</script>
<style scoped>
.blockquote {
	display: flex;
	flex-direction: row;
	margin-left: 2em;
	background-color: rgba(0, 0, 0, 0.2);
	border-left: 2px inset var(--star-ui-primary-color);
	gap: 1em;
}
.blockquote::before,
.blockquote::after {
	font-size: 2em;
}
.blockquote::before {
	content: "“";
}
.blockquote::after {
	content: "”";
	align-self: flex-end;
}
</style>
