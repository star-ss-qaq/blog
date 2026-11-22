import { IRenderObj } from "./i-render-obj";

export class Drawer {
	constructor(public objs: IRenderObj[] = []) {
		const dom = document.getElementById("star-bg") as HTMLCanvasElement;
		dom.width = window.innerWidth;
		dom.height = window.innerHeight;
		const ctx = dom.getContext("2d")!;
		let t = Date.now();
		const draw = () => {
			const { objs } = this;
			ctx.clearRect(0, 0, dom.width, dom.height);
			const dt = Date.now() - t;
			t += dt;
			objs.forEach((i) => i.tick(dt, ctx!));
			this.reqId = requestAnimationFrame(draw);
		};
		draw();
	}
	reqId?: number;
	stop() {
		cancelAnimationFrame(this.reqId!);
	}
}
