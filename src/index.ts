import "./index.css";
import "@thestarweb/ui/style.css";
import { AddInterceptor, SubRoute } from "@thestarweb/star-framework-app-web";
import { Inject } from "@thestarweb/star-framework-di";
import { Route } from "./routes/index.js";
import "./database/index.js";
import { ApplyUserFun } from "@thestarweb/star-web-user-center-sdk";
import { permissions } from "./const/p.js";
// import "../scripts/handle-old-data.js";

@ApplyUserFun(
	process.env.SYSTEM_NAME || "blog",
	permissions,
	process.env.LOCAL_URL?.split(";") || ["http://127.0.0.1:3000/"],
)
export default class App {
	@Inject()
	@SubRoute("/")
	route!: Route;
}
