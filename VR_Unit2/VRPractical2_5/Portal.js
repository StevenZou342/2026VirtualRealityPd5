class Portal {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.da = 3;

    this.obj = document.createElement("a-torus");
    this.obj.setAttribute("radius", 0.3);
    this.obj.setAttribute("color", "purple");
    this.obj.setAttribute("position", { x: x, y: y, z: z });
    scene.append(this.obj);
  }

  animate() {
    this.y += this.da;
    this.obj.setAttribute("rotation", { x: 0, y: this.y, z: 0 });
  }
}