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

function loadGame(container, game, width = 640, height = 500) {
	const ruffle = window.RufflePlayer.newest();
	const player = ruffle.createPlayer();

	container.innerHTML = "";
	container.setAttribute("style", `--width:${width}px; --aspectRatio:${width} / ${height};`);

	container.appendChild(player);
	player.load(game);
}