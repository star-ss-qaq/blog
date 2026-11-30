<template>
	<Block>
		<h1>{{ prop.tag.name }}</h1>
		<div v-if="prop.tag.info">{{ prop.tag.info }}</div>
	</Block>
	<ListArticle v-bind="prop" :tag="undefined" />
</template>
<script setup lang="ts">
import Block from "@/component/block.vue";
import ListArticle from "@/component/list-article.vue";
import { Article, Tag } from "@/database/types";

const prop = defineProps<{
	tag: Tag;
	data: Article[];
	total: number;
}>();
</script>
