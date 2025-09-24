import * as THREE from "three";
import { RowType, type Row } from "../type";
import { generateRows } from "../utils/generateRows";
import { Grass } from "./Grass";
import { Log } from "./Log";
import { River } from "./River";
import { Road } from "./Road";
import { Tree } from "./Tree";
import { Truck, Car, Motorcycle } from "./Vehicle";

export const metadata: Row[] = [];

export const map = new THREE.Group();

export function initializeMap(): void {
	metadata.length = 0;
	map.remove(...map.children);

	for (let rowIndex = 0; rowIndex > -5; rowIndex--) {
		const grass = Grass(rowIndex);
		map.add(grass);
	}

	const grass = Grass(0);
	map.add(grass);
	addRows();
}

export function addRows(): void {
	const newMetadata = generateRows(20);

	const startIndex = metadata.length;

	metadata.push(...newMetadata);

	newMetadata.forEach((rowData, index) => {
		const rowIndex = startIndex + index + 1;

		if (rowData.type === RowType.FOREST) {
			const row = Grass(rowIndex);

			rowData.trees.forEach(({ tileIndex, height }) => {
				const tree = Tree(tileIndex, height);
				row.add(tree);
			});

			map.add(row);
		} else if (rowData.type === RowType.CAR) {
			const row = Road(rowIndex);

			rowData.vehicles.forEach((vehicle) => {
				const car = Car(
					vehicle.initialTileIndex,
					rowData.direction,
					vehicle.color,
				);
				vehicle.ref = car;

				row.add(car);
			});

			map.add(row);
		} else if (rowData.type === RowType.TRUCK) {
			const row = Road(rowIndex);

			rowData.vehicles.forEach((vehicle) => {
				const truck = Truck(
					vehicle.initialTileIndex,
					rowData.direction,
					vehicle.color,
				);

				vehicle.ref = truck;

				row.add(truck);
			});

			map.add(row);
		} else if (rowData.type === RowType.MOTORCYCLE) {
			const row = Road(rowIndex);

			rowData.vehicles.forEach((vehicle) => {
				const motorcycle = Motorcycle(
					vehicle.initialTileIndex,
					rowData.direction,
					vehicle.color,
				);

				vehicle.ref = motorcycle;

				row.add(motorcycle);
			});

			map.add(row);
		} else if (rowData.type === RowType.RIVER) {
			const row = River(rowIndex);

			rowData.logs.forEach((log) => {
				const newLog = Log(log.initialTileIndex, rowData.direction);
				log.ref = newLog;
				row.add(newLog);
			});

			map.add(row);
		}
	});
}
