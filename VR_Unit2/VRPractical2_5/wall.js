class Wall {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("width", 1);
    this.obj.setAttribute("height", 3);
    this.obj.setAttribute("depth", 1);
    this.obj.setAttribute("color", "gray");
    this.obj.setAttribute("position", { x: this.x, y: this.y, z: this.z });
    scene.append(this.obj);
  }
}