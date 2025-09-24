import type * as THREE from "three";

export enum RowType {
	FOREST = "forest",
	CAR = "car",
	TRUCK = "truck",
	MOTORCYCLE = "motorcycle",
	RIVER = "river",
}

export type MoveDirection = "forward" | "backward" | "left" | "right";

export type Position = {
	currentRow: number;
	currentTile: number;
};

export type PositionIndex = {
	rowIndex: number;
	tileIndex: number;
};

export type Row =
	| {
			type: RowType.FOREST;
			trees: { tileIndex: number; height: number }[];
	  }
	| {
			type: RowType.CAR;
			direction: boolean;
			speed: number;
			vehicles: {
				initialTileIndex: number;
				color: string | number;
				ref?: THREE.Object3D;
			}[];
	  }
	| {
			type: RowType.TRUCK;
			direction: boolean;
			speed: number;
			vehicles: {
				initialTileIndex: number;
				color: string | number;
				ref?: THREE.Object3D;
			}[];
	  }
	| {
			type: RowType.MOTORCYCLE;
			direction: boolean;
			speed: number;
			vehicles: {
				initialTileIndex: number;
				color: string | number;
				ref?: THREE.Object3D;
			}[];
	  }
	| {
			type: RowType.RIVER;
			direction: boolean;
			speed: number;
			logs: {
				initialTileIndex: number;
				ref?: THREE.Object3D;
			}[];
	  };
