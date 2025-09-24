import { metadata as rows } from "../components/Map";
import { maxTileIndex, minTileIndex, tileSize } from "../constants";
import type { MoveDirection, PositionIndex } from "../type";
import { calculatedFinalPosition } from "./calculatedFinalPosition";

export function endsUpInValidPosition(
	currentPosition: PositionIndex,
	moves: MoveDirection[],
): boolean {
	const finalPosition = calculatedFinalPosition(currentPosition, moves);

	if (
		finalPosition.rowIndex === -1 ||
		finalPosition.tileIndex === minTileIndex - 1 ||
		finalPosition.tileIndex === maxTileIndex + 1
	) {
		return false;
	}

	const finalRow = rows[finalPosition.rowIndex - 1];
	if (
		finalRow &&
		finalRow.type === "forest" &&
		finalRow.trees.some((tree) => tree.tileIndex === finalPosition.tileIndex)
	) {
		return false;
	}

	if (
		finalRow &&
		finalRow.type === "river" &&
		finalRow.logs &&
		finalRow.logs.some((log) => {
			if (!log.ref) return false;
			const currentTileIndex = Math.round(log.ref.position.x / tileSize);
			const distance = Math.abs(currentTileIndex - finalPosition.tileIndex);
			return distance <= 0.95;
		})
	) {
		return true;
	}

	if (
		finalRow &&
		finalRow.type === "river" &&
		(!finalRow.logs ||
			!finalRow.logs.some((log) => {
				if (!log.ref) return false;
				const currentTileIndex = Math.round(log.ref.position.x / tileSize);
				const distance = Math.abs(currentTileIndex - finalPosition.tileIndex);
				return distance <= 0.95;
			}))
	) {
		return false;
	}

	// Check if jumping between two rivers
	const currentRow = rows[currentPosition.rowIndex - 1];
	if (
		currentRow &&
		currentRow.type === "river" &&
		finalRow &&
		finalRow.type === "river"
	) {
		// Check if player is on a log in current row
		const isOnCurrentLog = currentRow.logs?.some((log) => {
			if (!log.ref) return false;
			const currentTileIndex = Math.round(log.ref.position.x / tileSize);
			const distance = Math.abs(currentTileIndex - currentPosition.tileIndex);
			return distance <= 0.95;
		});

		// Check if player will land on a log in final row
		const willLandOnLog = finalRow.logs?.some((log) => {
			if (!log.ref) return false;
			const currentTileIndex = Math.round(log.ref.position.x / tileSize);
			const distance = Math.abs(currentTileIndex - finalPosition.tileIndex);
			return distance <= 0.95;
		});

		// If jumping between rivers, must be on a log in at least one row
		if (!isOnCurrentLog && !willLandOnLog) {
			return false;
		}
	}

	return true;
}
