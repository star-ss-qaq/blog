import { IRenderObj } from "./i-render-obj";

export class Star implements IRenderObj {
	tick(t: number, ctx: CanvasRenderingContext2D) {
		this.alpha += this.twinkleSpeed * t;
		if (this.alpha > 1 || this.alpha < 0.1) {
			this.twinkleSpeed *= -1;
		}
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
		ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
		ctx.fill();
	}
	x = Math.random() * window.innerWidth;
	y = Math.random() * window.innerHeight;
	radius = Math.random() * 1.5;
	alpha = Math.random();
	twinkleSpeed = Math.random() * 0.0004 + 0.0002;
}
