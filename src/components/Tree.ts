import * as THREE from "three";
import { tileSize } from "../constants";

export function Tree(tileIndex: number, height: number): THREE.Group {
	const tree = new THREE.Group();
	const trunkHeight = 20;

	tree.position.x = tileIndex * tileSize;

	const trunk = new THREE.Mesh(
		new THREE.BoxGeometry(15, 15, trunkHeight),
		new THREE.MeshLambertMaterial({
			color: 0x4d2926,
			flatShading: true,
		}),
	);
	trunk.position.z = 10;
	trunk.castShadow = true;
	trunk.receiveShadow = true;
	tree.add(trunk);

	const leaves = new THREE.Mesh(
		new THREE.BoxGeometry(30, 30, height),
		new THREE.MeshLambertMaterial({
			color: 0x7aa21d,
			flatShading: true,
		}),
	);

	leaves.position.z = height / 2 + trunkHeight;
	leaves.castShadow = true;
	leaves.receiveShadow = true;
	tree.add(leaves);

	return tree;
}
