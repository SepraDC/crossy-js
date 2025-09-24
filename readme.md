<a name="readme-top"></a>
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <h3 align="center">Three.js Crossy Road</h3>

  <p align="center">
    A 3D Crossy Road game developed with Three.js
    <br />
    <a href="https://github.com/SepraDC/crossy-js"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/SepraDC/crossy-js">View Demo</a>
    ·
    <a href="https://github.com/SepraDC/crossy-js/issues">Report Bug</a>
    ·
    <a href="https://github.com/SepraDC/crossy-js/issues">Request Feature</a>
  </p>
</div>



<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project

[![Product Name Screen Shot][product-screenshot]](https://github.com/SepraDC/crossy-js)

A Crossy Road clone developed with Three.js and TypeScript. The player must cross roads and rivers while avoiding vehicles and jumping on logs. The game offers an immersive 3D experience with simple controls and addictive gameplay mechanics.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Built With

* [![Three.js][Three.js]][Three-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Vite][Vite]][Vite-url]
* [![Biome][Biome]][Biome-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- GETTING STARTED -->
## Getting Started

Instructions for setting up the project locally.
To get a local copy up and running, follow these simple steps.

### Prerequisites

The project is developed with Three.js, TypeScript and Vite. You need to have Node.js installed on your machine.

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/SepraDC/crossy-js.git
   ```
2. Install dependencies
   ```sh
   npm install
   ```
3. Start the development server
   ```sh
   npm run dev
   ```
4. Open http://localhost:5173 in your browser

### Installation as Chrome Extension

To install the game as a Chrome extension:

1. Build the project for production
   ```sh
   npm run build
   ```

2. Open Chrome and go to `chrome://extensions/`

3. Enable "Developer mode" (toggle in the top right)

4. Click "Load unpacked"

5. Select the `dist/` folder of the project

6. The extension will be installed and accessible via the Chrome extensions icon

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- USAGE EXAMPLES -->
## Usage

### Game Controls

- **Arrow keys** : Move the player
- **On-screen buttons** : Touch alternative for mobile
- **R** : Restart the game
- **Retry button** : Restart after Game Over

### Available Scripts

```sh
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run format   # Format code with Biome
npm run lint     # Lint code with Biome
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- LICENSE -->
## License

Distributed under the MIT License. See `LICENSE.txt` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- SOURCES -->
## Sources

This project is inspired by tutorials from [JavaScript Game Tutorials](https://javascriptgametutorials.com) for learning Three.js and React Three Fiber.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- CONTACT -->
## Contact

Lucas Birac - [@SepraDC](https://twitter.com/SepraDC)

Project Link: [https://github.com/SepraDC/crossy-js](https://github.com/SepraDC/crossy-js)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



[contributors-shield]: https://img.shields.io/github/contributors/SepraDC/crossy-js.svg?style=for-the-badge
[contributors-url]: https://github.com/SepraDC/crossy-js/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/SepraDC/crossy-js.svg?style=for-the-badge
[forks-url]: https://github.com/SepraDC/crossy-js/network/members
[stars-shield]: https://img.shields.io/github/stars/SepraDC/crossy-js.svg?style=for-the-badge
[stars-url]: https://github.com/SepraDC/crossy-js/stargazers
[issues-shield]: https://img.shields.io/github/issues/SepraDC/crossy-js.svg?style=for-the-badge
[issues-url]: https://github.com/SepraDC/crossy-js/issues
[license-shield]: https://img.shields.io/github/license/SepraDC/crossy-js.svg?style=for-the-badge
[license-url]: https://github.com/SepraDC/crossy-js/blob/master/LICENSE.txt
[product-screenshot]: docs/game-shot.png
[Three.js]: https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white
[Three-url]: https://threejs.org
[TypeScript]: https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org
[Vite]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev
[Biome]: https://img.shields.io/badge/Biome-000000?style=for-the-badge&logo=biome&logoColor=white
[Biome-url]: https://biomejs.dev
