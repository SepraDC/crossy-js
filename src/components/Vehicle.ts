import * as THREE from "three";
import { tileSize } from "../constants";

export function Truck(
	initialTileIndex: number,
	direction: boolean,
	color: string | number,
): THREE.Group {
	const truck = new THREE.Group();
	truck.position.x = initialTileIndex * tileSize;
	if (!direction) truck.rotation.z = Math.PI;

	const cargo = new THREE.Mesh(
		new THREE.BoxGeometry(70, 35, 35),
		new THREE.MeshLambertMaterial({
			color: color,
			flatShading: true,
		}),
	);
	cargo.position.x = -15;
	cargo.position.z = 25;
	cargo.castShadow = true;
	cargo.receiveShadow = true;
	truck.add(cargo);

	const cabin = new THREE.Mesh(
		new THREE.BoxGeometry(33, 30, 30),
		new THREE.MeshLambertMaterial({
			color: "white",
			flatShading: true,
		}),
	);
	cabin.position.x = 35;
	cabin.position.z = 20;
	cabin.castShadow = true;
	cabin.receiveShadow = true;
	truck.add(cabin);

	const frontWheel = Wheel(37);
	truck.add(frontWheel);

	const middleWheel = Wheel(5);
	truck.add(middleWheel);

	const backWheel = Wheel(-35);
	truck.add(backWheel);

	return truck;
}

export function Car(
	initialTileIndex: number,
	direction: boolean,
	color: string | number,
): THREE.Group {
	const car = new THREE.Group();
	car.position.x = initialTileIndex * tileSize;
	if (!direction) car.rotation.z = Math.PI;

	const main = new THREE.Mesh(
		new THREE.BoxGeometry(60, 30, 15),
		new THREE.MeshLambertMaterial({
			color: color,
			flatShading: true,
		}),
	);
	main.position.z = 12;
	main.castShadow = true;
	main.receiveShadow = true;
	car.add(main);

	const cabin = new THREE.Mesh(
		new THREE.BoxGeometry(33, 24, 12),
		new THREE.MeshLambertMaterial({
			color: "white",
			flatShading: true,
		}),
	);
	cabin.position.x = -6;
	cabin.position.z = 25.5;
	cabin.castShadow = true;
	cabin.receiveShadow = true;
	car.add(cabin);

	const frontWheel = Wheel(18);
	car.add(frontWheel);

	const backWheel = Wheel(-18);
	car.add(backWheel);

	return car;
}

export function Motorcycle(
	initialTileIndex: number,
	direction: boolean,
	color: string | number,
): THREE.Group {
	const motorcycle = new THREE.Group();
	motorcycle.position.x = initialTileIndex * tileSize;
	if (!direction) motorcycle.rotation.z = Math.PI;

	// Main body
	const body = new THREE.Mesh(
		new THREE.BoxGeometry(30, 5, 8),
		new THREE.MeshLambertMaterial({
			color: color,
			flatShading: true,
		}),
	);
	body.position.z = 12;
	body.castShadow = true;
	body.receiveShadow = true;
	motorcycle.add(body);

	// Seat
	const seat = new THREE.Mesh(
		new THREE.BoxGeometry(25, 6, 4),
		new THREE.MeshLambertMaterial({
			color: 0x8b4513,
			flatShading: true,
		}),
	);
	seat.position.x = -5;
	seat.position.z = 15;
	seat.castShadow = true;
	seat.receiveShadow = true;
	motorcycle.add(seat);

	// Handlebar
	const handlebar = new THREE.Mesh(
		new THREE.BoxGeometry(15, 3, 3),
		new THREE.MeshLambertMaterial({
			color: 0x333333,
			flatShading: true,
		}),
	);
	handlebar.rotation.z = Math.PI / 2;
	handlebar.position.x = 10;
	handlebar.position.z = 18;
	handlebar.castShadow = true;
	handlebar.receiveShadow = true;
	motorcycle.add(handlebar);

	// Front wheel
	const frontWheel = MotorcycleWheel(15);
	motorcycle.add(frontWheel);

	// Back wheel
	const backWheel = MotorcycleWheel(-15);
	motorcycle.add(backWheel);

	return motorcycle;
}

export function Wheel(x: number): THREE.Mesh {
	const wheel = new THREE.Mesh(
		new THREE.BoxGeometry(12, 33, 12),
		new THREE.MeshLambertMaterial({
			color: 0x333333,
			flatShading: true,
		}),
	);

	wheel.position.x = x;
	wheel.position.z = 6;

	return wheel;
}

export function MotorcycleWheel(x: number): THREE.Mesh {
	const wheel = new THREE.Mesh(
		new THREE.CylinderGeometry(6, 6, 2),
		new THREE.MeshLambertMaterial({
			color: 0x333333,
			flatShading: true,
		}),
	);

	wheel.position.x = x;
	wheel.position.z = 8;

	wheel.castShadow = true;

	return wheel;
}
