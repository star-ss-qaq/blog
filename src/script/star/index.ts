import { Drawer } from "./draw";
import { IRenderObj } from "./i-render-obj";
import { Meteor } from "./meteor";
import { Star } from "./star";

function initObj() {
	let objs: IRenderObj[] = [];
	const t = (window.innerWidth * window.innerHeight) / 5000;
	for (let i = 0; i < t; i++) {
		objs.push(new Star());
	}
	for (let i = 0; i < Math.max(5, window.innerWidth / 200); i++) {
		objs.push(new Meteor());
	}
	return objs;
}
let drawer: Drawer;
function createStar() {
	drawer?.stop();
	drawer = new Drawer(initObj());
}
window.addEventListener("load", createStar);
let t: NodeJS.Timeout;
window.addEventListener("resize", () => {
	clearTimeout(t);
	t = setTimeout(createStar, 500);
});
