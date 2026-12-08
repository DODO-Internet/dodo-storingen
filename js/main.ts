interface Item {
    title: string;
    text: string;
}

interface Data {
    items: Item[];
}

async function loadData() {
    const response = await fetch("./data.json");
    const data: Data = await response.json();

    data.items.forEach((item) => {
        console.log(item.title);
        console.log(item.text);
    });
}
loadData();