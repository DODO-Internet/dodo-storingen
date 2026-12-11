"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const contributors = [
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
const repo = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;
if (rem_label) {
    const save = JSON.parse(fs.readFileSync("data.json", "utf-8"));
    save[rem_label] = {};
    fs.writeFileSync("data.json", JSON.stringify(save, null, 2), "utf-8");
}
issuelabel.forEach(label => {
    if (label === "Storing") {
        return;
    }
    const jsonarray = {
        "items": []
    };
    const firstarray = {
        "title": issueTitle,
        "text": issueBody,
        "time": time
    };
    jsonarray.items.push(firstarray);
    const comments = JSON.parse(fs.readFileSync("comments.json", "utf-8"));
    comments.forEach((element) => {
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
    fs.writeFileSync("data.json", JSON.stringify(save, null, 2), "utf-8");
});
