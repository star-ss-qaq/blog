<template>
	<Page :menu="menu" class="app-main">
		<template #headerRight>
			<span class="user-info" v-if="user">
				<img class="avatar" :src="userHandle?.getHeadImgUrl(user.uid)" />
				{{ user.username }}
			</span>
			<span v-else>
				游客，请点击
				<span @click="userHandle?.openLogin()">登录</span>
			</span>
		</template>
		<div class="app-body">
			<slot v-if="$slots.default"></slot>
			<sf-route v-else />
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
import { useUser, useUserHandle } from "@/utils/use/user";
import { LoginInfo } from "@thestarweb/star-web-user-center-sdk";
import { MenuItem, Page, provideIsMobile } from "@thestarweb/ui";
import { inject, ref, Ref } from "vue";

const user = useUser();
const userHandle = useUserHandle();
const {
	menu = [
		{
			path: "/",
			title: "首页",
		},
		{ path: "https://www.thestarweb.cn", title: "主站" },
		{ path: "/list/1", title: "文章列表" },
		{ path: "/tag/list/1", title: "分类列表" },
	],
} = defineProps<{ menu?: MenuItem[] }>();
const version = process.env.VERSION;
const buildAt = process.env.BUILD_AT;
</script>
<style scoped>
.app-main {
	height: 100%;
	overflow: auto;
}
:deep(.su-page--header) {
	width: var(--g-width);
	margin: 0 auto;
	box-sizing: border-box;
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
	box-sizing: border-box;
}
.user-info {
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: var(--star-ui-default-padding);
}
.avatar {
	height: 32px;
	width: 32px;
	border-radius: var(--star-ui-border-radius-base);
}
</style>
