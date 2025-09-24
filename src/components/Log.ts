import * as THREE from "three";
import { tileSize } from "../constants";

export function Log(initialTileIndex: number, direction: boolean): THREE.Group {
	const log = new THREE.Group();
	log.position.x = initialTileIndex * tileSize;
	if (!direction) log.rotation.z = Math.PI;

	// Log body
	const body = new THREE.Mesh(
		new THREE.CylinderGeometry(5, 5, tileSize - 10, 8),
		new THREE.MeshLambertMaterial({
			color: 0x8b4513, // Brown color
		}),
	);
	body.rotation.z = Math.PI / 2; // Rotate to be horizontal
	body.castShadow = true;
	body.receiveShadow = true;
	log.add(body);

	// Add some bark texture variation
	const bark = new THREE.Mesh(
		new THREE.CylinderGeometry(6, 6, tileSize - 12, 8),
		new THREE.MeshLambertMaterial({
			color: 0x654321, // Darker brown
		}),
	);
	bark.rotation.z = Math.PI / 2;
	bark.position.y = -0.05;
	log.add(bark);

	return log;
}
