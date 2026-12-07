import * as fs from "fs";
const contributors: string[] = [
    "mjavanwijk",
    "username2"
];

const issueNumber = process.env.ISSUE_NUMBER;
const issueTitle = process.env.ISSUE_TITLE;
const issueBody = process.env.ISSUE_BODY;

const issueAction = process.env.ISSUE_ACTION;
const issueAuthor = process.env.ISSUE_AUTHOR;
const triggeredBy = process.env.TRIGGERED_BY;

const repo = process.env.GITHUB_REPOSITORY!;
const token = process.env.GITHUB_TOKEN!;

const jsonarray = {
    "items": [] as Array<{
        title: string | null | undefined;
        text: string | null | undefined;
    }>
};

const firstarray = {
    "title": issueTitle,
    "text": issueBody,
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
        };
        jsonarray.items.push(array_to_add);
    }
});

fs.writeFileSync(
    "../other/data.json",
    JSON.stringify(jsonarray, null, 2)
);