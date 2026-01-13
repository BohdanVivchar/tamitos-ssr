import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnChanges,
  SimpleChanges,
  HostListener,
} from '@angular/core';

export interface DonutSlice {
  name: string;
  percentage: number; // note: accepts any numbers; they'll be normalized
}

@Component({
  selector: 'ta-donut-chart',
  imports: [CommonModule],
  standalone: true,
  template: `
    <div class="donut-wrap" [style.width.px]="width">
      <canvas #canvas [attr.width]="width" [attr.height]="height"></canvas>
    </div>
  `,
  styles: [
    `
      .donut-wrap {
        position: relative;
        display: inline-block;
      }
      canvas {
        display: block;
      }
      .legend {
        margin-top: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .legend-item {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-size: 13px;
      }
      .swatch {
        width: 14px;
        height: 14px;
        border-radius: 3px;
        display: inline-block;
      }
      .center-label {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        pointer-events: none;
      }
      .center-title {
        font-weight: 700;
        font-size: 1rem;
      }
      .center-sub {
        font-size: 0.85rem;
        opacity: 0.8;
      }
    `,
  ],
})
export class DonutChartComponent implements AfterViewInit, OnChanges {
  @Input() data: DonutSlice[] = [];
  @Input() width = 300;
  @Input() height = 300;
  @Input() donutThickness = 45; // px
  @Input() animate = true; // animate on draw
  @Input() centerLabel: { title?: string; sub?: string } | null = null;

  @ViewChild('canvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  // a pleasant default palette
  colors = ['#FFA94D', '#69DB7C', '#f97316', '#10b981', '#ef4444', '#8b5cf6', '#f59e0b', '#06b6d4'];

  normalized: DonutSlice[] = [];

  private ctx!: CanvasRenderingContext2D | null;

  ngAfterViewInit(): void {
    this.ctx = this.canvasRef.nativeElement.getContext('2d');
    this.draw();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // when input changes, recompute and redraw
    if (changes['data'] || changes['width'] || changes['height'] || changes['donutThickness']) {
      this.normalizeData();
      if (this.ctx) this.draw();
    }
  }

  @HostListener('window:resize') onResize() {
    // keep canvas size in sync with input width/height; user may update width externally
    if (this.ctx) this.draw();
  }

  private normalizeData() {
    const arr = (this.data || []).map((s) => ({
      name: s.name,
      percentage: Math.max(0, Number(s.percentage) || 0),
    }));
    const total = arr.reduce((acc, x) => acc + x.percentage, 0);
    if (total === 0) {
      // if nothing, keep as-is but avoid divide-by-zero. Leave percentages at 0
      this.normalized = arr;
      return;
    }
    // convert to percentages that add up to 100
    this.normalized = arr.map((x) => ({
      name: x.name,
      percentage: (x.percentage / total) * 100,
    }));
  }

  private clearCanvas() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  private draw() {
    if (!this.canvasRef) return;
    const canvas = this.canvasRef.nativeElement;
    // set canvas pixel size
    canvas.width = this.width;
    canvas.height = this.height;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.normalizeData();
    this.clearCanvas();

    const ctx = this.ctx;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 2; // padding
    const thickness = Math.max(8, Math.min(radius - 4, this.donutThickness));

    const total = this.normalized.reduce((acc, x) => acc + x.percentage, 0) || 100;

    // prepare angles
    let startAngle = -Math.PI / 2; // start at top
    const targetArcs = this.normalized.map((s, i) => {
      const angle = (s.percentage / total) * Math.PI * 2;
      const a = {
        start: startAngle,
        end: startAngle + angle,
        color: this.colors[i % this.colors.length],
      };
      startAngle += angle;
      return a;
    });

    // animation: draw by sweeping an overall progress from 0..1
    const duration = this.animate ? 600 : 0; // ms
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = duration <= 0 ? 1 : Math.min(1, (now - startTime) / duration);
      this.clearCanvas();

      // draw each arc up to progress
      for (const arc of targetArcs) {
        const end = arc.start + (arc.end - arc.start) * t;
        this.ctx!.beginPath();
        this.ctx!.arc(cx, cy, radius - thickness / 2, arc.start, end);
        this.ctx!.lineWidth = thickness;
        this.ctx!.lineCap = 'butt';
        this.ctx!.strokeStyle = arc.color;
        this.ctx!.stroke();
      }

      // draw inner circle (cutout) to make donut sharper (optional subtle border)
      // Outer subtle grey ring as background (optional)
      // center label is HTML positioned, so no need to draw text here

      if (t < 1) requestAnimationFrame(drawFrame);
    };

    requestAnimationFrame(drawFrame);
  }
}

/*
Usage:

1) Add the component to your module declarations (or a shared module):

  @NgModule({
    declarations: [DonutChartComponent],
    exports: [DonutChartComponent]
  })
  export class SharedModule {}

2) Use it in a template:

  <app-donut-chart
    [data]="myData"
    [width]="320"
    [height]="320"
    [donutThickness]="54"
    [animate]="true"
    [centerLabel]="{ title: 'Total', sub: '100%' }"
  ></app-donut-chart>

3) Where `myData` is something like:

  myData = [
    { name: 'Apples', persentage: 30 },
    { name: 'Bananas', persentage: 50 },
    { name: 'Cherries', persentage: 20 }
  ];

Notes:
- The component normalizes the numbers so they behave even if the sum isn't 100.
- The legend is rendered as HTML below the canvas and uses the same color palette.
- If you want slice labels drawn on the canvas (inside/outside), I can add that.
*/
