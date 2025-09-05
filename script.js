let url = "http://universities.hipolabs.com/search?name:";

let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let country = document.querySelector("#inp").value;
    let collArray = await getInfo(country);
    show(collArray);
    country.innerText="";
});

function show(collArray) {
    let list = document.querySelector("#list");   
    for (let item of collArray) {
        let li = document.createElement("li");
        li.innerText = item.name;
        list.appendChild(li);   
    }
}

async function getInfo(country) {
    try {
        let res = await axios.get(url + country);
        return res.data;
    } catch (error) {
        return [];
    }
}
