const dotenv = require("dotenv");
dotenv.config({
  path: ".env.development",
});

const nextJest = require("next/jest");

const jestConfigCrate = nextJest({
  dir: ".",
});

const jestConfig = jestConfigCrate({
  moduleDirectories: ["node_modules", "<rootDir>"],
  testTimeout: 600,
});

module.exports = jestConfig;
