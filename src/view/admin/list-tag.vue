<template>
	<Button
		@click="
			editTag = {};
			showEdit = true;
		"
		theme="primary"
	>
		新增
	</Button>
	<ListBase v-bind="prop">
		<template #="tag">
			<div
				@click="
					editTag = tag;
					showEdit = true;
				"
			>
				{{ tag.name }}
			</div>
		</template>
	</ListBase>
	<!-- TODO 需要换成对话框 -->
	<Dialog :title="editTag?.id ? '修改标签' : '添加标签'" v-model="showEdit">
		<div class="edit-tag">
			<Input v-model="editTag.name" placeholder="标签名字" />
			<Input v-model="editTag.eName" placeholder="特殊标签路径" />
			<textarea v-model="editTag.info" />
			<Button theme="primary" @click="handleSubmit">提交</Button>
		</div>
	</Dialog>
</template>
<script setup lang="ts">
import ListBase from "@/component/list-base.vue";
import { Tag } from "@/database/types";
import { getTagUrl } from "@/utils";
import { useRequest } from "@thestarweb/star-framework-app-web-vue";
import { Button, Dialog, Input } from "@thestarweb/ui";
import { ref } from "vue";

const prop = defineProps<{ data: Tag[]; total: number }>();
const showEdit = ref(false);
const editTag = ref<Partial<Tag>>({});
const request = useRequest();
function handleSubmit() {
	if (!editTag.value?.name) return;
	request
		.post("self:/admin/tag/save", { body: editTag.value as any })
		.then(() => {
			showEdit.value = false;
			editTag.value = {};
		});
}
</script>
<style scoped>
.edit-tag {
	display: flex;
	flex-direction: column;
}
</style>
