import { IRenderObj } from "./i-render-obj";

const METEOR_COLORS = [
	"#64FFFF", // 亮青色
	"#00B4FF", // 深蓝色
	"#C864FF", // 紫红色
	"#9632FF", // 深紫色
];

export class Meteor implements IRenderObj {
	tick(t: number, ctx: CanvasRenderingContext2D): void {
		if (this.delay > 0) {
			this.delay--;
			return;
		}
		this.x += this.dx * t * 0.5;
		this.y += this.dy * t * 0.5;
		if (this.y > window.innerHeight + this.length) {
			this.reset();
		}
		ctx.beginPath();
		const { x, y, dx, dy, length } = this;
		// 计算流星的尾部坐标
		const endX = x - dx * length;
		const endY = y - dy * length;
		// 创建线性渐变，头部亮，尾部透明
		const gradient = ctx.createLinearGradient(x, y, endX, endY);
		gradient.addColorStop(0, this.headColor);
		gradient.addColorStop(0.1, this.headColor);
		gradient.addColorStop(1, `${this.headColor}00`);

		ctx.strokeStyle = gradient;
		ctx.lineWidth = this.lineWidth;
		ctx.lineCap = "round";

		ctx.moveTo(this.x, this.y);
		ctx.lineTo(endX, endY);
		ctx.stroke();

		// 绘制流星头部的高光点 (增加发光感)
		// ctx.beginPath();
		// ctx.arc(this.x, this.y, this.lineWidth * 0.8, 0, Math.PI * 2);
		// ctx.fillStyle = "#ffffff88";
		// ctx.fill();
	}
	pos = Math.random();
	x!: number;
	y!: number;
	dx: number;
	dy: number;
	length = Math.random() * 200 + 200;
	lineWidth = Math.random() * 5;
	headColor = METEOR_COLORS[Math.floor(Math.random() * METEOR_COLORS.length)];
	delay = Math.random() * 500;
	constructor() {
		this.reset();
		let toX = this.pos * window.innerWidth;
		let tDx = toX - this.x;
		const tLength = Math.sqrt(
			tDx * tDx + window.innerHeight * window.innerHeight,
		);
		this.dx = tDx / tLength;
		this.dy = window.innerHeight / tLength;
	}
	reset() {
		this.x = this.pos * window.innerWidth * 0.6 + window.innerWidth * 0.2;
		this.y = 0;
	}
}
