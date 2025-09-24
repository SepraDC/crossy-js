import * as THREE from "three";
import type { MoveDirection, Position } from "../type";
import { endsUpInValidPosition } from "../utils/endsUpInValidPosition";
import { addRows, metadata as rows } from "./Map";

export const player = Player();

function Player(): THREE.Group {
	const player = new THREE.Group();

	const body = new THREE.Mesh(
		new THREE.BoxGeometry(15, 15, 20),
		new THREE.MeshLambertMaterial({
			color: "white",
			flatShading: true,
		}),
	);
	body.position.z = 10;
	body.castShadow = true;
	body.receiveShadow = true;
	player.add(body);

	const cap = new THREE.Mesh(
		new THREE.BoxGeometry(2, 4, 2),
		new THREE.MeshLambertMaterial({
			color: 0xf0619a,
			flatShading: true,
		}),
	);

	cap.position.z = 21;
	cap.castShadow = true;
	cap.receiveShadow = true;
	player.add(cap);

	const playerContainer = new THREE.Group();
	playerContainer.add(player);
	return playerContainer;
}

export const position: Position = {
	currentRow: 0,
	currentTile: 0,
};

export const movesQueue: MoveDirection[] = [];

export function initializePlayer(): void {
	player.position.x = 0;
	player.position.y = 0;
	player.children[0].position.z = 0;

	position.currentRow = 0;
	position.currentTile = 0;
	movesQueue.length = 0;
}

export function queueMove(direction: MoveDirection): void {
	const isValidMove = endsUpInValidPosition(
		{ rowIndex: position.currentRow, tileIndex: position.currentTile },
		[...movesQueue, direction],
	);
	if (!isValidMove) return;

	movesQueue.push(direction);
}

export function stepCompleted(): void {
	const direction = movesQueue.shift();
	if (!direction) return;

	if (direction === "forward") position.currentRow++;
	if (direction === "backward") position.currentRow--;
	if (direction === "left") position.currentTile--;
	if (direction === "right") position.currentTile++;

	if (position.currentRow > rows.length - 10) addRows();

	const scoreDom = document.getElementById("score") as HTMLElement | null;
	if (scoreDom) scoreDom.innerText = position.currentRow.toString();
}
