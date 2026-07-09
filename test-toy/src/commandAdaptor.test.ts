import { toyRobotSimulationCommandAdaptor } from "./commandAdaptor";
import { ToyRobotSimulation } from "./toyRobotSimulation";

describe("integration", () => {
  test("should run example A", () => {
    runAndCompareOutput(
      "PLACE 0,0,NORTH\n" + "MOVE\n" + "REPORT",
      "0,1,NORTH\n",
    );
  });

  test("should run example B", () => {
    runAndCompareOutput(
      "PLACE 0,0,NORTH\n" + "LEFT\n" + "REPORT",
      "0,0,WEST\n",
    );
  });

  test("should run example C", () => {
    runAndCompareOutput(
      "PLACE 1,2,EAST\n" + "MOVE\n" + "MOVE\n" + "LEFT\n" + "MOVE\n" + "REPORT",
      "3,3,NORTH\n",
    );
  });

  test("should run BACK and REPORT", () => {
    runAndCompareOutput("PLACE 0,1,NORTH\nBACK\nREPORT", "0,0,NORTH\n");
  });

  test("should run UNDO after MOVE and REPORT", () => {
    runAndCompareOutput("PLACE 0,0,NORTH\nMOVE\nUNDO\nREPORT", "0,0,NORTH\n");
  });

  test("should ignore REPORT after UNDO PLACE", () => {
    runAndCompareOutput("PLACE 0,0,NORTH\nUNDO\nREPORT", "");
  });
  test("should prevent robot moving into obstacle", () => {
    runAndCompareOutput(
      "PLACE 0,0,NORTH\n" + "OBSTACLE 0,1\n" + "MOVE\n" + "REPORT",
      "0,0,NORTH\n",
    );
  });
});

const runAndCompareOutput = (input: string, expectedOutput: string) => {
  let output = "";
  const logger = (message: string) => {
    output += message + "\n";
  };
  const trsca = toyRobotSimulationCommandAdaptor(
    new ToyRobotSimulation(),
    logger,
  );
  input.split("\n").forEach((line) => trsca.processCommand(line));
  expect(output).toEqual(expectedOutput);
};
