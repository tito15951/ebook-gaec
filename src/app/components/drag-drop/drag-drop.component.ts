import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
export interface MatchPair {
  id: string;
  term: string;        // Lado izquierdo (arrastrable)
  definition: string;  // Lado derecho (slot donde soltar)
}

export interface Draggable {
  id: string;
  label: string;
}

export interface Slot {
  slotId: string;
  text: string;
  placed?: Draggable | null;
}
@Component({
  selector: 'app-drag-drop',
  templateUrl: './drag-drop.component.html',
  styleUrls: ['./drag-drop.component.scss']
})
export class DragDropComponent implements OnInit {

  @Input() pairs: MatchPair[] = [];
  @Input() labels = { left: 'Término', right: 'Definición' };
  @Input() shuffle = true;
  @Input() block = false;

  @Output() evaluated = new EventEmitter<{
    correct: boolean;
    detail: { slotId: string; expectedId: string; gotId: string | null; isCorrect: boolean }[];
  }>();

  source: Draggable[] = [];
  slots: Slot = [] as any; 
  private _slots: Slot[] = [];
  get slotsView() { return this._slots; }

  private expectedBySlot = new Map<string, string>();

  ngOnInit() {
    this.source = this.pairs.map(p => ({ id: p.id, label: p.term }));
    const defs = this.pairs.map(p => ({ slotId: `slot-${p.id}`, text: p.definition, expectedId: p.id }));

    if (this.shuffle) {
      this.shuffleArray(this.source);
      this.shuffleArray(defs);
    }

    this._slots = defs.map(d => ({ slotId: d.slotId, text: d.text, placed: null }));
    defs.forEach(d => this.expectedBySlot.set(d.slotId, d.expectedId));
  }

  // ==== HTML5 DnD handlers ====
  onDragStart(ev: DragEvent, item: Draggable) {
    if (this.block) return;
    ev.dataTransfer?.setData('text/plain', JSON.stringify(item));
    ev.dataTransfer?.setDragImage?.(this.makeGhost(item.label), 0, 0);
  }

  onDragOver(ev: DragEvent) { if (this.block) return; ev.preventDefault(); } // permite soltar

  onDrop(ev: DragEvent, slot: Slot) {
    if (this.block) return;
    ev.preventDefault();
    const raw = ev.dataTransfer?.getData('text/plain');
    if (!raw) return;
    const item: Draggable = JSON.parse(raw);

    // Si el slot ya tiene algo, no reemplazar (o cámbialo según necesites)
    if (slot.placed) return;

    // quitar de la fuente (si estaba)
    const idx = this.source.findIndex(x => x.id === item.id);
    if (idx >= 0) this.source.splice(idx, 1);

    slot.placed = item;
    this.evaluate()
  }

  removeFromSlot(slot: Slot) {
    if (this.block) return;
    if (!slot.placed) return;
    this.source.push(slot.placed);
    slot.placed = null;
  }

  evaluate() {
    const detail = this._slots.map(s => {
      const expectedId = this.expectedBySlot.get(s.slotId)!;
      const gotId = s.placed?.id ?? null;
      return { slotId: s.slotId, expectedId, gotId, isCorrect: gotId === expectedId };
    });
    const correct = detail.every(d => d.isCorrect);
    this.evaluated.emit({ correct, detail });
  }

  // Utilidades
  private shuffleArray<T>(arr: T[]) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  private makeGhost(text: string) {
    const ghost = document.createElement('div');
    ghost.textContent = text;
    ghost.style.padding = '6px 10px';
    ghost.style.background = '#fff';
    ghost.style.border = '1px solid #ddd';
    ghost.style.borderRadius = '8px';
    ghost.style.boxShadow = '0 2px 6px rgba(0,0,0,.15)';
    document.body.appendChild(ghost);
    setTimeout(() => document.body.removeChild(ghost), 0);
    return ghost;
  }

}
