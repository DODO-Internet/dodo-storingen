import { info } from "node:console";

interface Update {
    title: string;
    text: string;
    time: string;
}

interface Data {
    [server: string]: {
        items?: Update[];
    };
}

async function loadData() {
    const response = await fetch("data.json");
    const data: Data = await response.json();
    const infoplace = document.querySelector('.uptime_info_container');
    console.log(infoplace);
    alert();
    if(infoplace){
        console.log(infoplace.children.length === 0);

        Object.entries(data).forEach(([server, serverData]) => {
            if (Array.isArray(serverData.items)) {

                serverData.items.forEach((item) => {
                    const div = document.createElement('div');
                    div.className = 'info_keeper';

                    if(item.title){
                        const title = document.createElement("h1");
                        title.textContent = item.title;
                        div.appendChild(title);
                    }
                    if(item.time){
                        const time = document.createElement("h3");
                        time.textContent = item.time;
                        div.appendChild(time);
                    }
                    if(item.text){
                        const text = document.createElement("p");
                        text.textContent = item.text;
                        div.appendChild(text);
                    }

                    infoplace.appendChild(div);
                });

            }
        });
        alert(infoplace.children.length === 0);
        if(infoplace.children.length === 0){
            const div = document.createElement('div');
            div.textContent = "er zijn momenteel geen storingen bekend. Als u deze pagina blijft zien na de site nog eens te bezoeken neem dan contact op met DODO.nl/Studioviv.nl";
            infoplace.appendChild(div);
        }
    }
}
loadData();
