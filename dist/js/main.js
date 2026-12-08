"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function loadData() {
    const response = await fetch("./data.json");
    const data = await response.json();
    data.items.forEach((item) => {
        console.log(item.title);
        console.log(item.text);
    });
}
loadData();
