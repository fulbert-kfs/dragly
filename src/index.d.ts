export type DragAxis = 'x' | 'y' | 'both';
export type PointerKind = 'mouse' | 'touch' | 'pen' | 'keyboard';

export interface DragEventPayload {
  el: HTMLElement;
  x: number;
  y: number;
  zone: HTMLElement | null;
  event: PointerEvent | KeyboardEvent;
  pointerType?: PointerKind;
  cancelled?: boolean;
}

export interface DragStartPayload {
  el: HTMLElement;
  x: number;
  y: number;
  event: PointerEvent | KeyboardEvent;
  pointerType?: PointerKind;
}

export interface DraggableOptions {
  handle?: string | null;
  bounds?: 'parent' | 'window' | string | HTMLElement | null;
  axis?: DragAxis;
  revert?: boolean;
  disabled?: boolean;
  threshold?: number;
  delay?: number;
  delayOnTouchOnly?: boolean;
  scroll?: boolean;
  scrollThreshold?: number;
  scrollSpeed?: number;
  keyboard?: boolean;
  keyboardStep?: number;
  announcements?: Partial<Record<'pick' | 'move' | 'drop' | 'cancel', string | ((ctx: any) => string)>>;
  dragClass?: string;
  onStart?: (payload: DragStartPayload) => void;
  onDrag?: (payload: DragEventPayload) => void;
  onEnd?: (payload: DragEventPayload) => void;
}

export declare class Draggable {
  el: HTMLElement;
  enabled: boolean;
  dragging: boolean;
  x: number;
  y: number;
  constructor(target: string | HTMLElement, options?: DraggableOptions);
  resetPosition(animate?: boolean): void;
  enable(): this;
  disable(): this;
  destroy(): void;
}

export interface DropPayload {
  item: HTMLElement;
  zone: HTMLElement;
  drag?: Draggable;
}

export interface DropDropPayload extends DropPayload {
  event: PointerEvent | KeyboardEvent;
}

export interface DropZoneOptions {
  accept?: string | null;
  canDrop?: (payload: DropPayload & { event?: PointerEvent | KeyboardEvent }) => boolean;
  capture?: boolean;
  disabled?: boolean;
  hoverClass?: string;
  onEnter?: (payload: DropPayload) => void;
  onLeave?: (payload: DropPayload) => void;
  onDrop?: (payload: DropDropPayload) => void;
  onReject?: (payload: DropDropPayload) => void;
}

export declare class DropZone {
  el: HTMLElement;
  enabled: boolean;
  constructor(target: string | HTMLElement, options?: DropZoneOptions);
  static hit(drag: Draggable, x: number, y: number): DropZone | null;
  enable(): this;
  disable(): this;
  destroy(): void;
}

export interface SortEventPayload {
  list: HTMLElement;
  item: HTMLElement;
  from: HTMLElement;
  to: HTMLElement;
  order: HTMLElement[];
  event?: PointerEvent | KeyboardEvent;
  pointerType?: PointerKind;
  oldIndex?: number;
  newIndex?: number;
  clone?: boolean;
  cancelled?: boolean;
}

export type SortGroup = string | { name: string; pull?: boolean | 'clone'; put?: boolean };

export interface SortableOptions {
  item?: string;
  handle?: string | null;
  group?: SortGroup | null;
  disabled?: boolean;
  threshold?: number;
  delay?: number;
  delayOnTouchOnly?: boolean;
  dragClass?: string;
  placeholderClass?: string;
  ghostClass?: string;
  animation?: number;
  scroll?: boolean;
  scrollThreshold?: number;
  scrollSpeed?: number;
  announcements?: Partial<Record<'pick' | 'move' | 'drop' | 'cancel', string | ((ctx: any) => string)>>;
  onStart?: (payload: SortEventPayload) => void;
  onSort?: (payload: SortEventPayload) => void;
  onEnd?: (payload: SortEventPayload) => void;
}

export declare class Sortable {
  list: HTMLElement;
  enabled: boolean;
  constructor(target: string | HTMLElement, options?: SortableOptions);
  order(): HTMLElement[];
  toArray(attr?: string): string[];
  sort(order: string[], attr?: string): this;
  serialize(attr?: string): { order: string[] };
  enable(): this;
  disable(): this;
  destroy(): void;
}

export declare function dragify(target: string | HTMLElement | NodeListOf<Element> | Element[], options?: DraggableOptions): Draggable | Draggable[];
export declare function dropify(target: string | HTMLElement | NodeListOf<Element> | Element[], options?: DropZoneOptions): DropZone | DropZone[];
export declare function sortify(target: string | HTMLElement | NodeListOf<Element> | Element[], options?: SortableOptions): Sortable | Sortable[];
export declare function autoInit(root?: Document | HTMLElement): Array<Draggable | DropZone | Sortable>;

declare const _default: {
  dragify: typeof dragify;
  dropify: typeof dropify;
  sortify: typeof sortify;
  autoInit: typeof autoInit;
  Draggable: typeof Draggable;
  DropZone: typeof DropZone;
  Sortable: typeof Sortable;
};

export default _default;
