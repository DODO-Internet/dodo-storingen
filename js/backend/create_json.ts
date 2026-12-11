import * as fs from "fs";
import { json } from "stream/consumers";
const contributors: string[] = [
    "mjavanwijk",
];

const issueNumber = process.env.ISSUE_NUMBER;
const issueTitle = process.env.ISSUE_TITLE;
const issueBody = process.env.ISSUE_BODY;
const issuelabel = process.env.ISSUE_LABELS?.split(",") ?? [];
const time = process.env.UPLOAD_TIME;
const rem_label = process.env.REMOVED_LABEL;

const issueAction = process.env.ISSUE_ACTION;
const issueAuthor = process.env.ISSUE_AUTHOR;
const triggeredBy = process.env.TRIGGERED_BY;

const repo = process.env.GITHUB_REPOSITORY!;
const token = process.env.GITHUB_TOKEN!;

if(rem_label){
    const save = JSON.parse(fs.readFileSync("data.json", "utf-8"));
    save[rem_label] = {};
    fs.writeFileSync(
        "data.json",
        JSON.stringify(save, null, 2),
        "utf-8"
    );
}

issuelabel.forEach(label => {
    if (label === "Storing") {
        return;
    }
    const jsonarray = {
        "items": [] as Array<{
            title: string | null | undefined;
            text: string | null | undefined;
            time: string | null | undefined
        }>
    };

    const firstarray = {
        "title": issueTitle,
        "text": issueBody,
        "time": time
    }
    jsonarray.items.push(firstarray)

    const comments = JSON.parse(fs.readFileSync("comments.json", "utf-8"));
    interface GitHubComment {
        user: {
            login: string;
        };
        body: string;
    }

    comments.forEach((element: GitHubComment) => {
        if (contributors.includes(element.user.login)) {
            const array_to_add = {
                "title": '',
                "text": element.body,
                "time": time
            };
            jsonarray.items.push(array_to_add);
        }
    });

    const save = JSON.parse(fs.readFileSync("data.json", "utf-8"));
    save[label] = jsonarray;

    fs.writeFileSync(
        "data.json",
        JSON.stringify(save, null, 2),
        "utf-8"
    );
});