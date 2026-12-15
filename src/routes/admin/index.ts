import {
	AddInterceptor,
	Layout,
	SubRoute,
	View,
} from "@thestarweb/star-framework-app-web";
import { ArticleManageRoute } from "./article";
import { Inject } from "@thestarweb/star-framework-di";
import { TagManageRoute } from "./tag";
import {
	RequireLogin,
	UserPermissions,
} from "@thestarweb/star-web-user-center-sdk";
import { VueRender } from "@thestarweb/star-framework-app-web-vue";

@RequireLogin()
@Layout(new VueRender(() => import("@/view/admin/layout.vue")), undefined, {
	handleSelfData: (_, rawData) => ({
		// @ts-ignore
		permissions: rawData.permissions,
	}),
})
@AddInterceptor(async (prop, next) =>
	Object.assign({}, await next(prop), {
		permissions: prop.context.userPermissions,
	}),
)
export class AdminRoute {
	@View("", new VueRender(() => import("@/view/admin/index.vue")))
	@RequireLogin("admin.*")
	index(@UserPermissions() userPermissions: any) {}
	@Inject()
	@SubRoute("article")
	article!: ArticleManageRoute;
	@Inject()
	@SubRoute("tag")
	tag!: TagManageRoute;
}
