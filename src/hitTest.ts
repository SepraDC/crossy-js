import * as THREE from "three";
import { metadata as rows } from "./components/Map";
import { player, position } from "./components/Player";
import { tileSize } from "./constants";
import { listener } from "./main";

const resultDom = document.getElementById(
	"result-container",
) as HTMLElement | null;
const finalScoreDom = document.getElementById(
	"final-score",
) as HTMLElement | null;

const loader = new THREE.AudioLoader();
let clapSound: THREE.Audio | null = null;

export function hitTest(): void {
	const row = rows[position.currentRow - 1];
	if (!row) return;

	if (row.type === "car" || row.type === "truck" || row.type === "motorcycle") {
		const playerBox = new THREE.Box3().setFromObject(player);

		row.vehicles.forEach(({ ref }) => {
			if (!ref) throw new Error("Vehicle reference not found");

			const vehicleBox = new THREE.Box3().setFromObject(ref);

			if (playerBox.intersectsBox(vehicleBox)) {
				if (!resultDom || !finalScoreDom) return;

				if (!clapSound) {
					clapSound = new THREE.Audio(listener);
				}

				loader.load("/sounds/clap.mp3", (audioBuffer) => {
					clapSound?.setBuffer(audioBuffer);
					// biome-ignore lint/style/noNonNullAssertion: need to check if clapSound is null
					clapSound!.loop = false;
					clapSound?.setVolume(0.7);
					clapSound?.play();
				});

				resultDom.style.visibility = "visible";
				finalScoreDom.innerText = position.currentRow.toString();
			}
		});
	}

	if (row.type === "river") {
		const playerTileIndex = Math.round(player.position.x / tileSize);

		// Check if player is on a log with margin tolerance
		const isOnLog = row.logs?.some((log) => {
			if (!log.ref) return false;
			const logTileIndex = Math.round(log.ref.position.x / tileSize);
			const distance = Math.abs(logTileIndex - playerTileIndex);
			return distance <= 0.95; // Margin of 0.5 tiles
		});

		if (!isOnLog) {
			if (!resultDom || !finalScoreDom) return;

			resultDom.style.visibility = "visible";
			finalScoreDom.innerText = position.currentRow.toString();
		}
	}
}
