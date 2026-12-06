import {
	Body,
	Get,
	Layout,
	Param,
	Post,
	SubRoute,
	View,
} from "@thestarweb/star-framework-app-web";
import { Inject } from "@thestarweb/star-framework-di";
import { VueRender } from "@thestarweb/star-framework-app-web-vue";
import { db } from "@/database/index.ts";
import { Or } from "@thestarweb/star-framework-db";
import { Uid } from "@thestarweb/star-web-user-center-sdk";

export class ArticleRoute {
	@View("", new VueRender(() => import("@/view/public/index.vue")))
	async index() {
		const data = await db
			.select("article")
			.addSelect("*")
			.where("display", 1)
			.orderBy("id", "DESC")
			.limit(5);
		const tags = await db
			.select("tag")
			.addSelect("*")
			.join("articleToTag")
			.addSelect("articleToTag.articleId")
			.on("tag.id", "articleToTag.tagId")
			.where("articleToTag.articleId", Or(...data.map((i) => i.id)));
		return {
			list: data.map((i) => ({
				...i,
				tags: tags.filter((tag) => tag.articleId === i.id),
			})),
		};
	}

	@View("list/:page", new VueRender(() => import("@/view/public/list.vue")), {
		title: "文章列表",
	})
	async list(@Param("page") page: number) {
		return {
			...(await db
				.select("article")
				.addSelect("id", "title", "time", "sender")
				.orderBy("id", "DESC")
				.page(page, 20)),
			current: page,
		};
	}

	@View(
		"p/:id",
		new VueRender(() => import("@/view/public/p.vue")),
		(data) => ({
			title: data.data.title,
			htmlMeta: {
				keywords: data.data.keywords || "",
			},
		}),
	)
	async p(@Param("id") id: number) {
		const data = await db
			.select("article")
			.addSelect("*")
			.where("id", id)
			.one();
		if (!data) {
			throw new Error("error");
		}
		const [tags, comments] = await Promise.all([
			db
				.select("tag")
				.addSelect("*")
				.join("articleToTag")
				.on("tag.id", "articleToTag.tagId")
				.where("articleToTag.articleId", id),
			db
				.select("comment")
				.addSelect("id", "uid", "content", "time")
				.where("articleId", id)
				.orderBy("time", "DESC"),
		]);
		if (data.display !== 1) {
			data.content = "当前内容已隐藏";
		}
		return { data: { ...data, tags, comments } };
	}
	@Post("comment")
	async comment(
		@Uid() uid: number,
		@Body() { articleId, content }: { articleId: number; content: string },
	) {
		const { lastInsertRowid } = await db.insert("comment").data({
			articleId,
			uid,
			content,
			time: new Date(),
		});
		return { id: lastInsertRowid };
	}

	@View("*", new VueRender(() => import("@/view/public/404.vue")))
	notFind: undefined;
}
