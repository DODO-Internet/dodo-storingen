interface Update {
    title: string;
    text: string;
    time: string;
}

interface Data {
    [server: string]: {
        items: {
            title:  string | null
            text:   string | null
            time:   string | null
        }
    }
}

async function loadData() {
    const response = await fetch("data.json");
    const data: Data = await response.json();
    console.log(data);
    if(Array.isArray(data.items)){
        const infoplace = document.querySelector('.uptime_info_container');
        if(infoplace){
            data.items.forEach((item) => {
                const div = document.createElement('div');

                if(item.title){
                    console.log(item.title);
                const title = document.createElement("h3");
                title.textContent = item.title;
                div.appendChild(title);
                }
                if(item.text){
                    console.log(item.text);
                const text = document.createElement("p");
                text.textContent = item.text;
                div.appendChild(text);
                }
                if(item.time){
                    console.log(item.time);
                const time = document.createElement("p");
                time.textContent = item.time;
                div.appendChild(time);
                }

                infoplace.appendChild(div);
            });
        }
    }
}
loadData();