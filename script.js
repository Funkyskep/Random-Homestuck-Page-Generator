const randbutton = document.getElementById('randomButton');
const select = document.getElementById('select');
const iframe = document.getElementById('comicFrame');
const pageName = document.getElementById('pageName');
let  seriesName = document.getElementById('seriesName');
let seriesPage = document.getElementById('seriesPage');
let seriesLink = document.getElementById('seriesLink');
let epRoute = document.getElementById('epilogueroute');

// if (iframe.error) {
//     iframe.addEventListener('error', () => {
//         console.error("Error loading iframe content.");
//         //show iframe error image
//         iframe.src ="./img/iframe_error.png";
//     })};

/*LIST OF SERIES*/
const SERIES = {
    "Homestuck": {
        start: 1901, 
        end: 10030,
        url: "https://homestuck.com/"
    },
    "Epilogues": {
        candy: {
            start: 1,
            end: 41,
            url: "https://homestuck.com/epilogues/candy/"
        },
        meat: {
            start: 1,
            end: 44,
            url: "https://homestuck.com/epilogues/meat/"
        }
    },
    "Beyond Canon": {
            start: 1,
            end: 1187,
            url: "https://beyondcanon.com/story/"
    }
}

function updateRouteVisibility() {
    epRoute.hidden = select.value !== "Epilogues";
}

select.addEventListener('change', updateRouteVisibility);
updateRouteVisibility();


/*RANDOM PAGE GENERATOR*/
function getRandomPage(min, max) {
    let page = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log("random page number: " + page);
    return page;
}

/*GO TO RANDOM PAGE*/

randbutton.addEventListener('click', goToRandomPage = () => {
    const choice = select.value;
    let series = SERIES[choice];
    let page = getRandomPage(series.start, series.end);
    console.log("selected series: " + choice);

    //error failsafe if the series is not found
    if (!series) {
        console.error("Invalid series choice: " + choice);
        return;
    }

    //epilogue route selection
    if (choice === "Epilogues") {
        const selectedRoute = epRoute.querySelector('input[name="epilogueroute"]:checked');
        if (!selectedRoute) {
            epRoute.querySelector('input[name="epilogueroute"]').reportValidity();
            return;
        }
        series = SERIES.Epilogues[selectedRoute.value];
    }
    
    //homestuck page number format
    if (choice === "Homestuck") {
        page = `00${page}`;
        console.log(page);
    }

    //sets up link to the page
    const url = `${series.url}${page}`;

    //displays  series page, link, and name
    seriesinfo.style.display = "block";
    seriesName.innerHTML = `<strong>Series: </strong>${choice}`;
    seriesPage.innerHTML = `<strong>Page number: </strong>${page}`;
    seriesLink.innerHTML = `${url}`;

    //Opens up the iframe
    if(iframe){
        iframe.src = url;
    }else if(!iframe){
        window.open(url, '_blank');
    }
    console.log("navigating to: " + url);
});