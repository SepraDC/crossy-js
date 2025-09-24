import * as THREE from "three";
import {
	movesQueue,
	player,
	position,
	stepCompleted,
} from "./components/Player";
import { tileSize } from "./constants";

const moveClock = new THREE.Clock();
const loader = new THREE.AudioLoader();
let sound: THREE.Audio | null = null;

export function animatePlayer(): void {
	if (!movesQueue.length) return;

	if (!sound) {
		// Get listener from camera (which is attached to player)
		const listener = player.children
			.find((child) => child instanceof THREE.Camera)
			?.children.find(
				(child) => child instanceof THREE.AudioListener,
			) as THREE.AudioListener;
		if (listener) {
			sound = new THREE.Audio(listener);
		}
	}

	if (!moveClock.running) {
		moveClock.start();
		// Play sound only when movement starts
		if (sound) {
			loader.load("/sounds/step.mp3", (audioBuffer) => {
				sound?.setBuffer(audioBuffer);
				// biome-ignore lint/style/noNonNullAssertion: need to check if sound is null
				sound!.loop = false; // Don't loop
				sound?.setVolume(0.5);
				sound?.play();
			});
		}
	}

	const stepTime = 0.3;
	const progress = Math.min(1, moveClock.getElapsedTime() / stepTime);

	setPosition(progress);
	setRotation(progress);

	if (progress >= 1) {
		stepCompleted();
		sound?.stop();
		moveClock.stop();
	}
}

function setPosition(progress: number): void {
	const startX = position.currentTile * tileSize;
	const startY = position.currentRow * tileSize;
	let endX = startX;
	let endY = startY;

	if (movesQueue[0] === "forward") endY += tileSize;
	if (movesQueue[0] === "backward") endY -= tileSize;
	if (movesQueue[0] === "left") endX -= tileSize;
	if (movesQueue[0] === "right") endX += tileSize;

	player.position.x = THREE.MathUtils.lerp(startX, endX, progress);
	player.position.y = THREE.MathUtils.lerp(startY, endY, progress);
	player.children[0].position.z = Math.sin(progress * Math.PI) * 8;
}

function setRotation(progress: number): void {
	let endRotation = 0;

	if (movesQueue[0] === "forward") endRotation = 0;
	if (movesQueue[0] === "backward") endRotation = Math.PI;
	if (movesQueue[0] === "left") endRotation = Math.PI / 2;
	if (movesQueue[0] === "right") endRotation = -Math.PI / 2;

	player.children[0].rotation.z = THREE.MathUtils.lerp(
		player.children[0].rotation.z,
		endRotation,
		progress,
	);
}
