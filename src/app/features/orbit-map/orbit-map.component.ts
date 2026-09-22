import { Component, ElementRef, OnInit, AfterViewInit, ViewChild, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-orbit-map',
  templateUrl: './orbit-map.component.html',
  styleUrl: './orbit-map.component.scss'
})
export class OrbitMapComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mapCanvas') mapCanvas!: ElementRef<HTMLCanvasElement>;

  selectedSatellite = 'Satélite ISS Orion-1';
  satellites = ['Satélite ISS Orion-1', 'Cohete Artemis SLS-2', 'Sonda Europa Clipper'];

  speed = 1;
  isPaused = false;

  // Live telemetry metrics
  altitude = 420; // km
  velocity = 27600; // km/h
  period = 92.6; // min
  inclination = 51.6; // deg
  angle = 0; // current angle in degrees

  private animationFrameId?: number;

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.startCanvasAnimation();
  }

  togglePause(): void {
    this.isPaused = !this.isPaused;
  }

  setSpeed(newSpeed: number): void {
    this.speed = newSpeed;
  }

  private startCanvasAnimation(): void {
    const canvas = this.mapCanvas?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      this.drawMap(ctx, canvas.width, canvas.height);
      if (!this.isPaused) {
        this.angle = (this.angle + 0.5 * this.speed) % 360;
        // Minor telemetry fluctuation for realism
        this.velocity = 27600 + Math.sin(this.angle * Math.PI / 180) * 120;
        this.altitude = 420 + Math.cos(this.angle * Math.PI / 180) * 15;
      }
      this.animationFrameId = requestAnimationFrame(render);
    };

    render();
  }

  private drawMap(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // Clear background
    ctx.fillStyle = '#0b132b';
    ctx.fillRect(0, 0, width, height);

    // Draw background grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const centerX = width / 2;
    const centerY = height / 2;
    const radiusX = Math.min(width, height) * 0.35;
    const radiusY = Math.min(width, height) * 0.22;

    // Draw Orbit Path Ellipse
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radiusX, radiusY, Math.PI / 8, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.35)';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Central Celestial Body (Earth)
    const earthRadius = Math.min(width, height) * 0.12;

    // Earth glow
    const glowGradient = ctx.createRadialGradient(centerX, centerY, earthRadius * 0.5, centerX, centerY, earthRadius * 1.5);
    glowGradient.addColorStop(0, 'rgba(79, 172, 254, 0.6)');
    glowGradient.addColorStop(1, 'rgba(79, 172, 254, 0)');
    ctx.fillStyle = glowGradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, earthRadius * 1.5, 0, 2 * Math.PI);
    ctx.fill();

    // Earth body
    const earthGradient = ctx.createRadialGradient(centerX - 10, centerY - 10, 5, centerX, centerY, earthRadius);
    earthGradient.addColorStop(0, '#00f2fe');
    earthGradient.addColorStop(0.7, '#4facfe');
    earthGradient.addColorStop(1, '#000033');
    ctx.fillStyle = earthGradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, earthRadius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Label Earth
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TIERRA (ESTACIÓN BASE)', centerX, centerY + 4);

    // Calculate Satellite Position on Ellipse
    const rad = (this.angle * Math.PI) / 180;
    const tilt = Math.PI / 8;
    const rawX = radiusX * Math.cos(rad);
    const rawY = radiusY * Math.sin(rad);

    // Rotate by tilt
    const satX = centerX + (rawX * Math.cos(tilt) - rawY * Math.sin(tilt));
    const satY = centerY + (rawX * Math.sin(tilt) + rawY * Math.cos(tilt));

    // Draw Line from Earth to Satellite (Telemetry Link)
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(satX, satY);
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw Satellite Glow & Blip
    ctx.beginPath();
    ctx.arc(satX, satY, 14, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(0, 242, 254, 0.25)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(satX, satY, 6, 0, 2 * Math.PI);
    ctx.fillStyle = '#00f2fe';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Satellite Label & Vector
    ctx.fillStyle = '#00f2fe';
    ctx.font = 'bold 12px Roboto, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`🛰️ ${this.selectedSatellite}`, satX + 12, satY - 8);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Roboto, sans-serif';
    ctx.fillText(`${Math.round(this.velocity)} km/h | ${Math.round(this.altitude)} km`, satX + 12, satY + 8);
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
