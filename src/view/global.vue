<template>
	<Layout v-if="code === 401"> <Block>该页面需要登录</Block> </Layout>
	<Layout v-else-if="code === 403"><Block>权限不足</Block></Layout>
	<sf-route v-else />
</template>
<script setup lang="ts">
import { onMounted, provide, shallowRef, watch } from "vue";
import { initWeb } from "@thestarweb/star-web-user-center-sdk";
import type { LoginInfo } from "@thestarweb/star-web-user-center-sdk";
import Block from "@/component/block.vue";
import Layout from "./public/layout.vue";
import { reconcileMatchedRoute } from "@thestarweb/star-framework-app-web";
const { code } = defineProps<{ code?: number }>();
const user = shallowRef<null | undefined | LoginInfo>(null);
provide("user", user);
const sdk = process.env.SUCS_URL
	? initWeb(process.env.SUCS_URL, (data) => (user.value = data?.user))
	: undefined;
provide("user-handle", sdk);
watch(
	() => user?.value?.uid,
	() => {
		if (code && [401, 403].includes(code)) {
			reconcileMatchedRoute();
		}
	},
);
onMounted(() => {
	sdk?.start();
});
</script>
