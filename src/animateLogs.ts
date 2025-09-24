import * as THREE from "three";
import { metadata as rows } from "./components/Map";
import { maxTileIndex, minTileIndex, tileSize } from "./constants";

const clock = new THREE.Clock();

export function animateLogs(): void {
	const delta = clock.getDelta();

	rows.forEach((rowData) => {
		if (rowData.type === "river") {
			const beginingOfRow = (minTileIndex - 1) * tileSize;
			const endOfRow = (maxTileIndex + 1) * tileSize;

			rowData.logs.forEach(({ ref }) => {
				if (!ref) throw new Error("Log reference not found");

				if (!clock.running) clock.start();

				const movementSpeed = 4;
				const progress = Math.min(1, clock.getElapsedTime() / movementSpeed);

				if (rowData.direction) {
					ref.position.x =
						ref.position.x > endOfRow
							? beginingOfRow
							: ref.position.x + rowData.speed * delta;
				} else {
					ref.position.x =
						ref.position.x < beginingOfRow
							? endOfRow
							: ref.position.x - rowData.speed * delta;
				}

				ref.position.z = Math.sin(progress * Math.PI) * 2;

				if (progress >= 1) {
					clock.stop();
				}
			});
		}
	});
}
