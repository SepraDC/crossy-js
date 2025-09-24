import * as THREE from "three";
import { maxTileIndex, minTileIndex } from "../constants";
import type { Row } from "../type";

export function generateRows(amount: number): Row[] {
	const rows: Row[] = [];

	for (let i = 0; i < amount; i++) {
		const rowData = generateRow();
		rows.push(rowData);
	}

	return rows;
}

function generateRow(): Row {
	const type = randomElement(["forest", "car", "truck", "river", "motorcycle"]);

	if (type === "car") return generateCarLaneMetadata();
	if (type === "truck") return generateTruckLaneMetadata();
	if (type === "motorcycle") return generateMotorcycleLaneMetadata();
	if (type === "river") return generateRiverRowMetadata();
	return generateForestRowMetadata();
}

function randomElement<T>(array: T[]): T {
	return array[Math.floor(Math.random() * array.length)];
}

function generateForestRowMetadata(): Row {
	const occupiedTiles = new Set<number>();
	const trees = Array.from({ length: 4 }, () => {
		let tileIndex: number;
		do {
			tileIndex = THREE.MathUtils.randInt(minTileIndex, maxTileIndex);
		} while (occupiedTiles.has(tileIndex));
		occupiedTiles.add(tileIndex);

		const height = THREE.MathUtils.randInt(20, 60);
		return { tileIndex, height };
	});
	return { type: "forest", trees };
}

function generateCarLaneMetadata(): Row {
	const direction = randomElement([true, false]);
	const speed = randomElement([125, 156, 288]);

	const occupiedTiles = new Set<number>();
	const vehicles = Array.from({ length: 3 }, () => {
		let initialTileIndex: number;
		do {
			initialTileIndex = THREE.MathUtils.randInt(minTileIndex, maxTileIndex);
		} while (occupiedTiles.has(initialTileIndex));

		occupiedTiles.add(initialTileIndex - 1);
		occupiedTiles.add(initialTileIndex);
		occupiedTiles.add(initialTileIndex + 1);

		const color = randomElement([
			0x78b14b, 0xbdb638, 0xa52523, 0x2196f3, 0xe91e63, 0x9c27b0, 0xff9800,
			0x795548,
		]);
		return { initialTileIndex, color };
	});
	return { type: "car", direction, speed, vehicles };
}

function generateTruckLaneMetadata(): Row {
	const direction = randomElement([true, false]);
	const speed = randomElement([125, 156, 288]);

	const occupiedTiles = new Set<number>();
	const vehicles = Array.from({ length: 2 }, () => {
		let initialTileIndex: number;
		do {
			initialTileIndex = THREE.MathUtils.randInt(minTileIndex, maxTileIndex);
		} while (occupiedTiles.has(initialTileIndex));
		occupiedTiles.add(initialTileIndex - 2);
		occupiedTiles.add(initialTileIndex - 1);
		occupiedTiles.add(initialTileIndex);
		occupiedTiles.add(initialTileIndex + 1);
		occupiedTiles.add(initialTileIndex + 2);

		const color = randomElement([
			0x78b14b, 0xbdb638, 0xa52523, 0x2196f3, 0xe91e63, 0x9c27b0, 0xff9800,
			0x795548,
		]);
		return { initialTileIndex, color };
	});
	return { type: "truck", direction, speed, vehicles };
}

function generateMotorcycleLaneMetadata(): Row {
	const direction = randomElement([true, false]);
	const speed = randomElement([288, 300, 312]);

	const occupiedTiles = new Set<number>();

	const vehicles = Array.from({ length: 1 }, () => {
		let initialTileIndex: number;
		do {
			initialTileIndex = THREE.MathUtils.randInt(minTileIndex, maxTileIndex);
		} while (occupiedTiles.has(initialTileIndex));

		occupiedTiles.add(initialTileIndex - 1);
		occupiedTiles.add(initialTileIndex);
		occupiedTiles.add(initialTileIndex + 1);

		const color = randomElement([
			0x78b14b, 0xbdb638, 0xa52523, 0x2196f3, 0xe91e63, 0x9c27b0, 0xff9800,
			0x795548,
		]);
		return { initialTileIndex, color };
	});
	return { type: "motorcycle", direction, speed, vehicles };
}

function generateRiverRowMetadata(): Row {
	const direction = randomElement([true, false]);
	const speed = randomElement([3, 10, 33]);

	const occupiedTiles = new Set<number>();
	const logs = Array.from({ length: 4 }, () => {
		let initialTileIndex: number;
		do {
			initialTileIndex = THREE.MathUtils.randInt(minTileIndex, maxTileIndex);
		} while (occupiedTiles.has(initialTileIndex));
		occupiedTiles.add(initialTileIndex);

		return { initialTileIndex };
	});
	return { type: "river", direction, speed, logs };
}
