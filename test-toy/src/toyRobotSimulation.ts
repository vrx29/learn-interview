import { Position } from "./position";
import { forwardMovement, left, right } from "./orientation";

const DEFAULT_TABLE_SIZE = 5;

const inFrontOf = (position: Position): Position => {
  const { x, y } = forwardMovement(position.orientation);
  return {
    orientation: position.orientation,
    x: position.x + x,
    y: position.y + y,
  };
};

const inBackOf = (position: Position): Position => {
  const { x, y } = forwardMovement(position.orientation);
  return {
    orientation: position.orientation,
    x: position.x - x,
    y: position.y - y,
  };
};

export class ToyRobotSimulation {
  private readonly tableSizeX: number;
  private readonly tableSizeY: number;
  private robot: Position | undefined;
  private history: Array<Position | undefined> = [];
  private obstacles: Set<string> = new Set();

  constructor(tableSizeX?: number, tableSizeY?: number) {
    this.tableSizeX = tableSizeX ?? DEFAULT_TABLE_SIZE;
    this.tableSizeY = tableSizeY ?? DEFAULT_TABLE_SIZE;
  }

  private pushHistory(): void {
    this.history.push(this.robot ? { ...this.robot } : undefined);
  }

  placeRobot(position: Position): void {
    if (this.isPositionValid(position)) {
      this.pushHistory();
      this.robot = position;
    }
  }

  addObstacle(x: number, y: number): void {
    if (x >= 0 && x < this.tableSizeX && y >= 0 && y < this.tableSizeY) {
      this.obstacles.add(`${x},${y}`);
    }
  }

  moveRobot(): void {
    if (this.robot) {
      const newPosition = inFrontOf(this.robot);
      if (this.isPositionValid(newPosition)) {
        this.pushHistory();
        this.robot = newPosition;
      }
    }
  }

  backRobot(): void {
    if (this.robot) {
      const newPosition = inBackOf(this.robot);
      if (this.isPositionValid(newPosition)) {
        this.pushHistory();
        this.robot = newPosition;
      }
    }
  }

  turnRobotLeft(): void {
    if (this.robot) {
      this.pushHistory();
      this.robot = {
        ...this.robot,
        orientation: left(this.robot.orientation),
      };
    }
  }

  turnRobotRight(): void {
    if (this.robot) {
      this.pushHistory();
      this.robot = {
        ...this.robot,
        orientation: right(this.robot.orientation),
      };
    }
  }

  undoLastCommand(): void {
    if (this.history.length > 0) {
      this.robot = this.history.pop();
    }
  }

  getRobot(): Position | undefined {
    return this.robot;
  }

  // isPositionValid(position: Position): boolean {
  //   return (
  //     position.x >= 0 &&
  //     position.x < this.tableSizeX &&
  //     position.y >= 0 &&
  //     position.y < this.tableSizeY
  //   );
  // }

  isPositionValid(position: Position): boolean {
    const insideBoard =
      position.x >= 0 &&
      position.x < this.tableSizeX &&
      position.y >= 0 &&
      position.y < this.tableSizeY;

    const obstaclePresent = this.obstacles.has(`${position.x},${position.y}`);

    return insideBoard && !obstaclePresent;
  }
}
