import * as THREE from "three";
import { tileSize, tilesPerRow } from "../constants";

export function Road(rowIndex: number): THREE.Group {
	const road = new THREE.Group();
	road.position.y = rowIndex * tileSize;

	const foundation = new THREE.Mesh(
		new THREE.BoxGeometry(tilesPerRow * tileSize, tileSize, 3),
		new THREE.MeshLambertMaterial({
			color: 0x454545,
		}),
	);

	foundation.receiveShadow = true;
	road.add(foundation);

	// Left side dashed line
	const leftLine = createDashedLine(tilesPerRow * tileSize, -tileSize / 2);
	road.add(leftLine);

	// Right side dashed line
	const rightLine = createDashedLine(tilesPerRow * tileSize, tileSize / 2 - 2);
	road.add(rightLine);

	return road;
}

function createDashedLine(length: number, yPosition: number): THREE.Group {
	const lineGroup = new THREE.Group();
	const dashLength = 8;
	const dashGap = 8;
	const dashWidth = 2;
	const dashHeight = 0.5;

	const totalDashes = Math.floor(length / (dashLength + dashGap));
	const startX = -length / 2;

	for (let i = 0; i < totalDashes; i++) {
		const dash = new THREE.Mesh(
			new THREE.BoxGeometry(dashLength, dashWidth, dashHeight),
			new THREE.MeshLambertMaterial({
				color: 0xffffff,
			}),
		);

		dash.position.x = startX + i * (dashLength + dashGap) + dashLength / 2;
		dash.position.y = yPosition;
		dash.position.z = 3.1; // Slightly above the road surface

		lineGroup.add(dash);
	}

	return lineGroup;
}
