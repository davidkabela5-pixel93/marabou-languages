import {readFileSync,writeFileSync} from "node:fs";
const source=readFileSync(new URL("../sync/progress-merge.mjs",import.meta.url),"utf8");
const generated='(()=>{"use strict";\n'+source.replace(/^export function /gm,"function ")+'\nwindow.MarabouProgressMerge={mergeProgress,validateProgress};\n})();\n';
const target=new URL("../progress-merge.js",import.meta.url);
if(process.argv.includes("--check")){if(readFileSync(target,"utf8")!==generated)throw Error("Progress merge generated file is stale");}else writeFileSync(target,generated);
