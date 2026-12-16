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
    const response = await fetch(
        'data.json')
        {
            cache: "no-store"
        };
    const data: Data = await response.json();
    const infoplace: Element | null = document.querySelector('.uptime_info_container');

    const trying_to_reach: Element | null = document.querySelector('.trying_to_reach');
    if(trying_to_reach){
        trying_to_reach.innerHTML = document.URL
    }

    if(infoplace){

        Object.entries(data).forEach(([server, serverData]) => {

            if (Array.isArray(serverData.items)) {

                serverData.items.forEach((item) => {
                    const div = document.createElement('div');
                    div.className = 'info_keeper';

                    if(item.title){
                        const server_name = document.createElement("h2");
                        server_name.textContent = "server: " +  server;
                        div.appendChild(server_name); 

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

        // if(infoplace.children.length === 0){
        //     const div = document.createElement('div');
        //     div.textContent = "Er zijn momenteel geen storingen bekend. Als u deze pagina blijft zien neem dan contact op met ";

        //     const dodo = document.createElement("a");
        //     dodo.href = "https://DODO.nl";
        //     dodo.textContent = "DODO";

        //     const studioviv = document.createElement("a");
        //     studioviv.href = "https://Studioviv.nl";
        //     studioviv.textContent = "Studioviv";

        //     div.append(dodo, " of ", studioviv);

        //     infoplace.appendChild(div);
        // }
    }
}

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function Checksite(){
    const timer: Element | null = document.querySelector('.timer');
    let i: number = 5
    while(i !== 0){
        if(timer){
            timer.textContent = String(i);
        }
        await sleep(1000)
        i--;
    }
    
    const has_issue = document.getElementsByClassName("uptime_info_container");
    if (has_issue[0].textContent.trim() !== "") {
        window.location.replace(document.URL);
    } else {
        window.location.replace("http://localhost:3000");
    }
}

window.onload = function() {
    loadData();
    Checksite();
};