/**
 * Cross-cutting shell state that other isolated features need to observe
 * without touching the DOM. The header writes `drawerOpen` when its mobile
 * drawer opens or closes; the chat mascot hides while it is open.
 */
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiStateService {
  private readonly drawerOpenSignal = signal(false);
  private readonly activeWheelZoneSignal = signal<'left' | 'right' | null>(null);
  private readonly wheelZoneListeners = new Set<(zone: 'left' | 'right' | null) => void>();

  /** The header's full-screen mobile drawer is open. */
  readonly drawerOpen = this.drawerOpenSignal.asReadonly();

  /** Which side owns the current wheel gesture, so its momentum cannot retarget. */
  readonly activeWheelZone = this.activeWheelZoneSignal.asReadonly();

  setDrawerOpen(open: boolean): void {
    this.drawerOpenSignal.set(open);
  }

  claimWheelZone(zone: 'left' | 'right'): void {
    if (this.activeWheelZoneSignal() === zone) return;
    this.activeWheelZoneSignal.set(zone);
    for (const listener of this.wheelZoneListeners) listener(zone);
  }

  releaseWheelZone(zone: 'left' | 'right'): void {
    if (this.activeWheelZoneSignal() !== zone) return;
    this.activeWheelZoneSignal.set(null);
    for (const listener of this.wheelZoneListeners) listener(null);
  }

  /** Synchronous subscription so window listeners can toggle passive/non-passive on the same event tick. */
  onWheelZoneChange(listener: (zone: 'left' | 'right' | null) => void): () => void {
    this.wheelZoneListeners.add(listener);
    return () => this.wheelZoneListeners.delete(listener);
  }
}
