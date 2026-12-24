function loadGame(container, game, width = 640, height = 500, color = "#000000", fonts = "embedded") {
	window.RufflePlayer.config = {
			// Remove Ruffle garbage
			autoplay: "on",
			unmuteOverlay: "hidden",
			splashScreen: false,

			// Accomodate for fullscreen
			allowFullscreen: true,
			forceScale: true,
			forceAlign: true,
			letterbox: "fullscreen",

			// Fixes some fonts rendering weird, apparently experimental
			deviceFontRenderer: fonts,

			// Flash background color
			backgroundColor: color,
	};
	
	const ruffle = window.RufflePlayer.newest();
	const player = ruffle.createPlayer();

	container.innerHTML = "";
	container.setAttribute("style", `--width:${width}px; --aspectRatio:${width} / ${height};`);

	container.appendChild(player);
	player.load(game);
}