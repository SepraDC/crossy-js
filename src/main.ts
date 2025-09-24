import * as THREE from "three";
import { animateLogs } from "./animateLogs";
import { animatePlayer } from "./animatePlayer";
import { animateVehicles } from "./animateVehicles";
import { Camera } from "./components/Camera";
import { DirectionalLight } from "./components/DirectionalLight";
import { initializeMap, map } from "./components/Map";
import { initializePlayer, player } from "./components/Player";
import { Renderer } from "./components/Renderer";
import "./style.css";
import "./collectUserInput";
import { hitTest } from "./hitTest";

const scene = new THREE.Scene();
scene.add(player);
scene.add(map);

const ambientLight = new THREE.AmbientLight();
scene.add(ambientLight);

const directionalLight = DirectionalLight();
directionalLight.target = player;
player.add(directionalLight);

const camera = Camera();

export const listener = new THREE.AudioListener();
camera.add(listener);
player.add(camera);

const scoreDom = document.getElementById("score") as HTMLElement | null;
const resultDom = document.getElementById(
	"result-container",
) as HTMLElement | null;
let gameRunning = true;

initializeGame();
gameRunning = true;

document
	.querySelector("#retry")
	?.addEventListener("click", () => initializeGame());

document.addEventListener("keydown", (event: KeyboardEvent) => {
	if (event.key === "r") {
		initializeGame();
	}
});

function initializeGame(): void {
	initializePlayer();
	initializeMap();

	if (resultDom) resultDom.style.visibility = "hidden";
	if (scoreDom) scoreDom.innerText = "0";
}

const renderer = Renderer();

renderer.setAnimationLoop(animate);

function animate(): void {
	if (!gameRunning) return;
	animateVehicles();
	animatePlayer();
	animateLogs();
	hitTest();
	renderer.render(scene, camera);
}
