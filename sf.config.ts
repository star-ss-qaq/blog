import { SFWebPlugin } from "@thestarweb/star-framework-app-web";
import { SFWebVuePlugin } from "@thestarweb/star-framework-app-web-vue";
import { defineConfig } from "@thestarweb/star-framework-cli";
import dayjs from "dayjs";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const packageInfo = JSON.parse(readFileSync("./package.json", "utf8"));
const version = packageInfo.version;

export default defineConfig({
	plugin: [
		SFWebPlugin({
			htmlPath: "./index.html",
			devServer: {
				instances: [
					{
						prefix: "/sucs/",
						package: "../starweb-user-center/server/dist/web/.unpack",
						loader: "WorkerThread",
						env: {
							SQLITE_FILE: "../starweb-user-center/server/db.sqlite",
							NODE_ENV: "",
						},
					},
				],
			},
		}),
		SFWebVuePlugin(),
	],
	resolve: {
		tsconfigPaths: true,
	},
	define: {
		"process.env.VERSION": JSON.stringify(version),
		"process.env.BUILD_AT": JSON.stringify(
			dayjs().format("YYYY-MM-DD HH:mm:ss"),
		),
		"process.env.SUCS_URL": JSON.stringify(process.env.SUCS_URL),
	},
});
