// Break-room vending machine, one bag short of freedom.
const popupLine =
  "Restart required. In the break room at 2:47 p.m., my $1.75 Doritos hang by one corner from the coil, three coworkers are filming, and the reboot will finish the job for whoever pays next.";

const cap = 199;
if (popupLine.includes("\n") || popupLine.length > cap) {
  throw new Error(`entry must be one line of at most ${cap} characters`);
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", popupLine + "\n", "utf8");
