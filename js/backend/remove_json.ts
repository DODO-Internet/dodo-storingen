import * as fs from "fs";
import { json } from "stream/consumers";
const contributors: string[] = [
    "mjavanwijk",
];

const issuelabel = process.env.ISSUE_LABELS?.split(",") ?? [];

issuelabel.forEach(label => {
    if (label === "Storing") {
        return;
    }

    const save = JSON.parse(fs.readFileSync("data.json", "utf-8"));
    save[label] = [];

    fs.writeFileSync(
        "data.json",
        JSON.stringify(save, null, 2),
        "utf-8"
    );
});