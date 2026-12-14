async function loadData() {
    const response = await fetch("data.json");
    const data = await response.json();
    const infoplace = document.querySelector('.uptime_info_container');
    if (infoplace) {
        Object.entries(data).forEach(([server, serverData]) => {
            if (Array.isArray(serverData.items)) {
                serverData.items.forEach((item) => {
                    const div = document.createElement('div');
                    div.className = 'info_keeper';
                    if (item.title) {
                        const title = document.createElement("h1");
                        title.textContent = item.title;
                        div.appendChild(title);
                    }
                    if (item.time) {
                        const time = document.createElement("h3");
                        time.textContent = item.time;
                        div.appendChild(time);
                    }
                    if (item.text) {
                        const text = document.createElement("p");
                        text.textContent = item.text;
                        div.appendChild(text);
                    }
                    infoplace.appendChild(div);
                });
            }
        });
        if (infoplace.children.length === 0) {
            const div = document.createElement('div');
            div.textContent = "er zijn momenteel geen storingen bekend. Als u deze pagina blijft zien na de site nog eens te bezoeken neem dan contact op met ";

            const button1 = document.createElement("a");
            const button2 = document.createElement("a");

            button1.href = "https://dodo.nl";
            button1.textContent = "dodo";
            div.appendChild(button1);

            div.appendChild(document.createTextNode(" of "));

            button2.href = "https://studioviv.nl";
            button2.textContent = "studioviv";
            div.appendChild(button2);


            infoplace.appendChild(div);
        }
    }
}
loadData();
export {};
