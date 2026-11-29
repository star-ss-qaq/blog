<template>
	<Block v-if="code === 401">该页面需要登录</Block>
	<sf-route v-else />
</template>
<script setup lang="ts">
import { onMounted, provide, shallowRef, watch } from "vue";
import { initWeb } from "@thestarweb/star-web-user-center-sdk";
import type { LoginInfo } from "@thestarweb/star-web-user-center-sdk";
import Block from "@/component/block.vue";
const { code } = defineProps<{ code?: number }>();

const user = shallowRef<null | undefined | LoginInfo>(null);
provide("user", user);

onMounted(
	() =>
		process.env.SUCS_URL &&
		initWeb(process.env.SUCS_URL, (data) => (user.value = data?.user)),
);
watch(user, () => {
	console.log(user.value);
});
</script>
