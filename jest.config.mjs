import nextJest from "next/jest.js";

// next.config와 .env를 테스트 환경에서 불러오기 위해 앱 경로를 넘긴다
const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};

export default createJestConfig(config);
