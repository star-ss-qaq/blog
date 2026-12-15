import { db } from "@/database";
import { Tag } from "@/database/tag";
import {
	Body,
	Param,
	Post,
	Query,
	View,
} from "@thestarweb/star-framework-app-web";
import { VueRender } from "@thestarweb/star-framework-app-web-vue";
import { RequireLogin } from "@thestarweb/star-web-user-center-sdk";

export class TagManageRoute {
	@RequireLogin("admin.tag.*")
	@View("list", new VueRender(() => import("@/view/admin/list-tag.vue")))
	async list(@Query("page") page: number = 1) {
		return await db.select("tag").addSelect("*").page(page, 20);
	}
	@RequireLogin("admin.tag.create")
	@Post("save")
	async saveTag(
		@Body()
		tag: {
			id?: number;
			name: string;
			eName?: string;
			pid?: number;
			info?: string;
		},
	) {
		const newData: Omit<Tag, "id"> = {
			name: tag.name,
			eName: tag.eName || null,
			pid: tag.pid || 0,
			info: tag.info || "",
		};
		if (tag.id) {
			await db.update("tag").set(newData).where("id", tag.id);
		} else {
			await db.insert("tag").data(newData);
		}
	}
}
