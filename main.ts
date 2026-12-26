import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [file] = readdirSync(input);
writeFileSync(output + "/" + file.replace(/in$/, "out"), readFileSync(input + "/" + file, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
