import type {
	GetTableDataType,
	TableSchema,
} from "@thestarweb/star-framework-db";

export const comment = {
	columns: {
		id: {
			type: "int",
			autoIncrement: true,
		},
		articleId: { type: "int" },
		uid: { type: "int" },
		time: { type: "int-datetime" },
		content: { type: "string" },
	},
	indexes: ["articleId"],
} satisfies TableSchema;
export type Comment = GetTableDataType<typeof comment>;
