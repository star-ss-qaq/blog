<template>
	<Layout :menu="menus" />
</template>
<script setup lang="ts">
import {
	PermissionsTree,
	checkPermission,
} from "@thestarweb/star-web-user-center-sdk";
import Layout from "../public/layout.vue";
import { computed } from "vue";
import { MenuItem } from "@thestarweb/ui";

const { permissions } = defineProps<{ permissions: PermissionsTree }>();
function getMenu() {
	const ret: MenuItem[] = [];
	if (checkPermission(permissions, "admin.article.*")) {
		ret.push({
			title: "文章管理",
			path: "/admin/article/list",
		});
	}
	if (checkPermission(permissions, "admin.tag.*")) {
		ret.push({
			title: "标签管理",
			path: "/admin/tag/list",
		});
	}
	return ret;
}
const menus = getMenu();
</script>
