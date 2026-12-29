// Runs after `vite build`.
// "/" is the ready-made page in home/index.html, so Google can read it without JavaScript.
// The React app (admin and stats pages, 404) becomes shell.html, which firebase.json serves for every other address.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

let shell = readFileSync("dist/index.html", "utf8");
if (!shell.includes('id="root"')) throw new Error("dist/index.html is not the React page. Run vite build first.");
shell = shell
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace("</head>", '    <meta name="robots" content="noindex" />\n  </head>');
writeFileSync("dist/shell.html", shell);
copyFileSync("home/index.html", "dist/index.html");
console.log("New homepage is in dist/index.html");
