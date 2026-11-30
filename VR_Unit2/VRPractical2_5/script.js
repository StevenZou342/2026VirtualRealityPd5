let maze = [
  "WPWWWWWWWWWWWWWWWWWWWW",
  "W--CW------------W---W",
  "W-W-W-WWWWWWWWWW-W-W-W",
  "W-W---W----C-------W-W",
  "W-WWWWW-WWWWWW-WWWWW-W",
  "W-----W------W-----W-W",
  "WWWWW-WWWWWW-WWWWW-W-W",
  "WC----W------W-------W",
  "W-WWWWW-WWWWWWWW-WWW-W",
  "W------------------W-W",
  "WWWWWCWWWWWWWWWWWWWWPW",
  "WWWWWWWWWWWWWWWWWWWW-W"
];

let scene;
let walls = [];
let crystals = [];
let portals = [];

window.addEventListener("DOMContentLoaded", function () {
  scene = document.querySelector("a-scene");

  for (let r = 0; r < maze.length; r++) {
    let row = maze[r];
    let cols = row.split("");

    for (let c = 0; c < cols.length; c++) {
      if (cols[c] == "W") {
        walls.push(new Wall(c, 1.5, r));
      } else if (cols[c] == "C") {
        crystals.push(new GEM(c, 1, r));
      } else if (cols[c] == "P") {
        portals.push(new Portal(c, 1.2, r));
      }
    }
  }

  loop();
});

function loop() {
  for (let c of crystals) {
    c.spin();
  }
  for (let p of portals) {
    p.animate();
  }

  window.requestAnimationFrame(loop);
}