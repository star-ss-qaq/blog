<template>
	<Page :menu="menu" class="app-main">
		<template #headerRight>
			<span v-if="user">{{ user.username }}</span>
			<span v-else>游客</span>
		</template>
		<div class="app-body">
			<sf-route />
		</div>
		<footer>
			<p>{{ version }} build at {{ buildAt }}</p>
			<p>
				星星站点博客&copy;2013-{{ new Date().getFullYear() }} 星星站点
				保留所有权利
			</p>
		</footer>
	</Page>
</template>
<script lang="ts" setup>
import { LoginInfo } from "@thestarweb/star-web-user-center-sdk";
import { Page } from "@thestarweb/ui";
import { inject, Ref } from "vue";
const user = inject<Ref<null | undefined | LoginInfo>>("user");
const menu = [
	{
		path: "/",
		title: "首页",
	},
	{ path: "https://www.thestarweb.cn", title: "主站" },
	{ path: "/list/1", title: "文章列表" },
	{ path: "/tag/list/1", title: "分类列表" },
];
const version = process.env.VERSION;
const buildAt = process.env.BUILD_AT;
</script>
<style scoped>
.app-main {
	height: 100%;
	overflow: auto;
}
:deep(.su-page--header) {
	padding: 0 calc((100% - var(--g-width)) / 2);
}
:deep(.su-page--header a) {
	color: #e6eaf0;
}
footer {
	text-align: center;
	margin-bottom: 50px;

	color: #fff;
}
.app-body {
	margin: 50px auto;
	width: var(--g-width);
}
</style>
