<template>
	<Block>
		<Button theme="primary" href="/admin/article/edit">新文章</Button>
	</Block>
	<ListBase v-bind="arg">
		<template #="item">
			<a
				class="p"
				:href="`/admin/article/edit?id=${item.id}` || `/p/${item.id}`"
			>
				<span>
					{{ item.title }}
				</span>
				<span>{{ dayjs(item.time).format("YYYY-MM-DD HH:mm:ss") }}</span>
			</a>
		</template>
	</ListBase>
</template>
<script setup lang="ts">
import { Article } from "@/database/types";
import dayjs from "dayjs";
import ListBase from "@/component/list-base.vue";
import Block from "@/component/block.vue";
import { Button } from "@thestarweb/ui";
const arg = defineProps<{ data: Article[]; total: number }>();
</script>
<style scoped>
.p {
	width: 100%;
	display: flex;
	justify-content: space-between;
}
</style>
