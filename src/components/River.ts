import * as THREE from "three";
import { tileSize, tilesPerRow } from "../constants";

export function River(rowIndex: number): THREE.Group {
	const river = new THREE.Group();
	river.position.y = rowIndex * tileSize;

	const foundation = new THREE.Mesh(
		new THREE.BoxGeometry((tilesPerRow + 2) * tileSize, tileSize, -2),
		new THREE.MeshLambertMaterial({
			color: 0x86b4bc,
		}),
	);

	foundation.position.z = 1.5;
	foundation.receiveShadow = true;

	river.add(foundation);
	return river;
}
