import nextJest from "next/jest";
const createJestConfig = nextJest({ dir: "./" });

const config = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/setupTests.ts"],
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" },
};
export default createJestConfig(config);
