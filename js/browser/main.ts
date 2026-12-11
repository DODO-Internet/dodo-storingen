interface Item {
    title: string;
    text: string;
}

interface Data {
    items: Item[];
}

async function loadData() {
    const response = await fetch("data.json");
    const data: Data = await response.json();
    console.log(data);
    if(Array.isArray(data)){
        const infoplace = document.querySelector('.uptime_info_container');
        if(infoplace){
            data.items.forEach((item) => {
                const div = document.createElement('div');

                const title = document.createElement("h3");
                title.textContent = item.title;
                const text = document.createElement("p");
                text.textContent = item.text;

                div.appendChild(title);
                div.appendChild(text);
                infoplace.appendChild(div);
            });
        }
    }
}
loadData();