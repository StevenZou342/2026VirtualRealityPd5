class GEM {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.01;
    this.a = 0;
    this.da = 2;

    this.obj = document.createElement("a-octahedron");
    this.obj.setAttribute("radius", 0.35);
    this.obj.setAttribute("color", "cyan");
    this.obj.setAttribute("position", { x: x, y: y, z: z });
    scene.append(this.obj);
  }

  spin() {
    this.a += this.da;
    this.y += this.dy;

    if (this.y > 1.3 || this.y < 0.8) {
      this.dy = -this.dy;
    }

    this.obj.setAttribute("rotation", { x: this.a, y: 0, z: 0 });
    this.obj.setAttribute("position", { x: this.x, y: this.y, z: this.z });
  }
}