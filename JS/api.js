const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const results = document.getElementById("results");

button.addEventListener("click", searchShows);

async function searchShows() {
    const query = input.value;

    try {
        const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${query}`);

        showResults(response.data);
    } catch(error) {
        console.log("Error: ", error);
    }
}

async function getShows() {
    try {
        const response = await axios.get("https://api.tvmaze.com/shows");

        showResults(response.data);

    } catch (error) {
        console.log("Error: ", error);
    }
}

function showResults(shows) {
    results.innerHTML = "";

    shows.forEach(item => {
        
        const show = item.show ? item.show : item;

        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${show.name}</h3>
            <img src="${show.image ? show.image.medium : ''}">
            <p>${show.summary ? show.summary : "No description"}</p>
        `;

        div.classList.add("show-card");

        div.innerHTML = `
            <h3>${show.name}</h3>
            <img src="${show.image ? show.image.medium : ''}">
            <p>${show.summary ? show.summary.replace(/<[^>]*>/g, "") : "No description"}</p>
        `;

        results.appendChild(div);
    });
}

getShows();