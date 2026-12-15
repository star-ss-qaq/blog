<template>
	<Block class="main">
		<div>
			<Input v-model="data.title" />
			<Select
				multiple
				v-model="data.tags"
				:options="tags.tags"
				value="id"
				label="name"
			/>
			<Button theme="primary" @click="handleSubmit">提交</Button>
		</div>
		<div class="content">
			<div class="content-main">
				<textarea v-model="data.content" />
				<div class="preview star-ui-container">
					<MarkdownRender :markdown="data.content || ''" />
				</div>
			</div>
		</div>
	</Block>
</template>
<script setup lang="ts">
import { Article } from "@/database/article";
import { Button, Input, notification, Select } from "@thestarweb/ui";
import { ref } from "vue";
import MarkdownRender from "@/component/markdown-render/index.vue";
import { useTags } from "@/utils/use/tags";
import { useRequest } from "@thestarweb/star-framework-app-web-vue";
import Block from "@/component/block.vue";
const { article } = defineProps<{
	article?: null | (Article & { tags: number[] });
}>();
const data = ref({ ...article });
const tags = useTags();
const request = useRequest();
async function handleSubmit() {
	if (!data.value.title) return;
	await request.post("self:/admin/article/save", { body: data.value });
	if (!data.value.id) {
		data.value = { ...article };
	}
	notification({ title: "提交成功" });
	history.back();
}
</script>
<style scoped>
.main {
	height: 100%;
	display: flex;
	flex-direction: column;
	height: calc(100vh - 280px);
	overflow: hidden;
}
.content {
	flex: 1 1 0;
	display: flex;
	flex-direction: column;
	align-items: stretch;
	overflow: hidden;
}

.content-main {
	width: 100%;
	overflow: hidden;
	display: flex;
	flex-direction: row;
	flex: 1 1 0;
}
.su-view-control-mobile .content-main {
	flex-direction: column;
}
.content-main > * {
	flex: 1 1 0;
}
textarea {
	resize: none;
}
.preview {
	overflow: auto;
}
</style>
