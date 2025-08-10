class Rectangle {
  width: number;
  height: number;
  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
  perimeter(width: number, height: number): number {
    return (width + height) * 2;
  }

  area(width: number, height: number): number {
    return width * height;
  }
  printInfo() {
    console.log("width: ", this.width);
    console.log("height: ", this.height);
    console.log("perimeter: ", this.perimeter(this.width, this.height));
    console.log("area: ", this.area(this.width, this.height));
  }
}
const rectangle = new Rectangle(3, 4);
rectangle.printInfo();
