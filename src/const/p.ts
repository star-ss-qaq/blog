import { PermissionMap } from "@thestarweb/star-web-user-center-sdk";

export const permissions = {
	article: {
		name: { "zh-cn": "文章操作操作" },
		sub: {
			create: { name: { "zh-cn": "创建文章" } },
			delete: { name: { "zh-cn": "删除文章" } },
			edit: {
				name: { "zh-cn": "修改文章" },
			},
		},
	},
} satisfies PermissionMap;
type T = typeof permissions;
declare module "@thestarweb/star-web-user-center-sdk" {
	interface RegisterPermissionMap extends T {}
}
