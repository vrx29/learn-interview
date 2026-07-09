import { Orientation } from "./orientation";
import { ToyRobotSimulation } from "./toyRobotSimulation";

export const toyRobotSimulationCommandAdaptor = (
  toyRobotSimulation: ToyRobotSimulation,
  logger: (message: string) => void,
) => {
  const processCommand = (commandString: string): void => {
    const trimmedCommand = commandString.trim();
    if (!trimmedCommand) {
      return;
    }

    const command = trimmedCommand.split(/\s+/)[0].toUpperCase();
    switch (command) {
      case "PLACE":
        return place(trimmedCommand);
      case "MOVE":
        return toyRobotSimulation.moveRobot();
      case "BACK":
        return toyRobotSimulation.backRobot();
      case "LEFT":
        return toyRobotSimulation.turnRobotLeft();
      case "RIGHT":
        return toyRobotSimulation.turnRobotRight();
      case "UNDO":
        return toyRobotSimulation.undoLastCommand();
      case "OBSTACLE":
        return obstacle(trimmedCommand);
      case "REPORT":
        return report();
    }
  };

  const place = (commandString: string): void => {
    const match = commandString.match(
      /PLACE\s+(\d+),(\d+),(NORTH|EAST|SOUTH|WEST)/i,
    );
    if (match) {
      toyRobotSimulation.placeRobot({
        x: parseInt(match[1], 10),
        y: parseInt(match[2], 10),
        orientation:
          Orientation[match[3].toUpperCase() as keyof typeof Orientation],
      });
    }
  };

  const obstacle = (commandString: string): void => {

  const match =
    commandString.match(/OBSTACLE (\d+),(\d+)/);

  if (match) {
    toyRobotSimulation.addObstacle(
      parseInt(match[1], 10),
      parseInt(match[2], 10)
    );
  }
}

  const report = () => {
    const robotPos = toyRobotSimulation.getRobot();
    if (robotPos) {
      logger(
        `${robotPos.x},${robotPos.y},${Orientation[robotPos.orientation]}`,
      );
    }
  };

  return {
    processCommand,
  };
};
