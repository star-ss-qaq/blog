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
					<img class="avatar" :src="userHandle?.getHeadImgUrl(comment.uid)" />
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
			<div v-else class="star-ui-container">
				需要<Button @click="userHandle.openLogin()">登录</Button>才能评论
			</div>
		</Block>
	</div>
</template>
<script lang="ts" setup>
import Block from "@/component/block.vue";
import { Article, Tag, Comment } from "@/database/types";
import { useRequest } from "@thestarweb/star-framework-app-web-vue";
import MarkdownRender from "@/component/markdown-render/index.vue";
import dayjs from "dayjs";
import ArticleHeader from "@/component/article-header.vue";
import { ref, watch } from "vue";
import { Button, Layout } from "@thestarweb/ui";
import { useUser, useUserHandle } from "@/utils/use/user";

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
const user = useUser();
const userHandle = useUserHandle();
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
	.avatar {
		width: 40px;
		height: 40px;
		border-radius: var(--star-ui-border-radius-base);
	}
	.comment-time {
		line-height: 1;
		font-size: 12px;
		color: var(--star-ui-text-color-weak);
	}
}
</style>
