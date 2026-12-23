window.RufflePlayer = {
	config: {
		autoplay: "on",
		unmuteOverlay: "hidden",
		splashScreen: false,
		forceScale: true,
		forceAlign: true,
		letterbox: "fullscreen",
		backgroundColor: "#000000",
		allowFullscreen: true
	}
};

function loadGame(container, game, width = 640, aspectRatio = "32 / 25") {
	const ruffle = window.RufflePlayer.newest();
	const player = ruffle.createPlayer();

	container.innerHTML = "";
	container.setAttribute("style", `--width:${width}px; --aspectRatio:${aspectRatio};`);

	container.appendChild(player);
	player.load(game);
}