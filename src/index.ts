import "./index.css";
import "@thestarweb/ui/style.css";
import { AddInterceptor, SubRoute } from "@thestarweb/star-framework-app-web";
import { Inject } from "@thestarweb/star-framework-di";
import { Route } from "./routes/index.js";
import "./database/index.js";
import { createLoginInterceptor } from "@thestarweb/star-web-user-center-sdk";
// import "../scripts/handle-old-data.js";
@AddInterceptor(createLoginInterceptor("http://127.0.0.1:3000/"))
export default class App {
	@Inject()
	@SubRoute("/")
	route!: Route;
}
