<template>
	<div>
		<Block>
			<ArticleHeader :article="data" :is-index="false" />
			<div>
				<MarkdownRender :markdown="data.content" />
			</div>
		</Block>
		<Block>
			<Layout
				class="comment"
				v-for="comment in data.comments"
				:key="comment.id"
			>
				<div class="star-ui-container comment-avatar">
					<img src="" alt="" />
				</div>
				<Layout.Main>
					<div class="star-ui-container comment-time">
						{{ dayjs(comment.time).format("YYYY-MM-DD HH:mm:ss") }}
					</div>
					<div class="star-ui-container comment-content">
						{{ comment.content }}
					</div>
				</Layout.Main>
			</Layout>
			<template v-if="user">
				<textarea v-model="comment" rows="5" />
				<Button
					:disabled="comment.length === 0"
					theme="primary"
					@click="handleComment"
				>
					评论
				</Button>
			</template>
			<div v-else class="star-ui-container">需要登录才能评论</div>
		</Block>
	</div>
</template>
<script lang="ts" setup>
import Block from "@/component/block.vue";
import { Article, Tag, Comment } from "@/database/types";
import { useRequest, useRoute } from "@thestarweb/star-framework-app-web-vue";
import MarkdownRender from "@/component/markdown-render/index.vue";
import dayjs from "dayjs";
import ArticleHeader from "@/component/article-header.vue";
import { inject, Ref, ref, watch } from "vue";
import { Button, Layout } from "@thestarweb/ui";
import { LoginInfo } from "@thestarweb/star-web-user-center-sdk";

const { data } = defineProps<{
	data: Article & { tags: Tag[]; comments: Comment[] };
}>();

const comment = ref("");
watch(
	() => data.id,
	() => {
		comment.value = "";
	},
);
const user = inject<Ref<LoginInfo>>("user");
const request = useRequest();
async function handleComment() {
	if (!comment.value || !user?.value) return;
	let uid = user.value.uid;
	const { id } = await request.post("self:/comment", {
		body: {
			articleId: data.id,
			content: comment.value,
		},
	});
	data.comments.unshift({
		id,
		articleId: data.id,
		uid,
		time: new Date(),
		content: comment.value,
	});
	comment.value = "";
}
</script>
<style scoped>
textarea {
	width: 100%;
}
.comment {
	img {
		width: 40px;
		height: 40px;
	}
	.comment-time {
		line-height: 1;
		font-size: 12px;
		color: var(--star-ui-text-color-weak);
	}
}
</style>
