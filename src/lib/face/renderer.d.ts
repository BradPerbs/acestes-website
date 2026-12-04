export type ShapeId =
  | "squircle" | "orb" | "triangle" | "pebble" | "arch"
  | "hex" | "diamond" | "clover" | "spark" | "halo";
export type FinishId = "satin" | "gloss" | "glass";
export const SHAPE_IDS: ShapeId[];
export const FINISH_IDS: FinishId[];
export const REST: { yaw: number; pitch: number; roll: number };
export function whenFaceReady(): Promise<boolean>;
export function isFaceReady(): boolean;
export function drawFace(
  out: HTMLCanvasElement,
  options?: {
    shape?: ShapeId;
    finish?: FinishId;
    yaw?: number;
    pitch?: number;
    roll?: number;
    gazeX?: number;
    gazeY?: number;
    blinkL?: number;
    blinkR?: number;
    happy?: number;
    curiosity?: number;
    smile?: number;
    squish?: number;
    from?: string;
    to?: string;
    deep?: string | null;
    eye?: string | null;
    mono?: boolean;
    line?: string;
    size?: number;
  },
): boolean;
export function faceSnapshot(options?: {
  shape?: ShapeId;
  finish?: FinishId;
  from?: string;
  to?: string;
  deep?: string | null;
  eye?: string | null;
  mono?: boolean;
  size?: number;
  pixels?: number;
}): string | null;
