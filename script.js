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

///need to add an extra radio to choose from when epilogues are seleted, so the user can choose between meat and candy routes


///i also want it to automatically check if user had selected epilogues, then immediantly apply the routes


/*LIST OF SERIES*/
const SERIES = {
    "Homestuck": {
        start: 1901, 
        end: 10030,
        url: "https://homestuck.com/"
    },
    //probably cant do this since this splits off with words rather than numbers
    //need to add subsections for meat and candy routes
    "Epilogues":
    //MEAT//
    [ {
            start: 1,
            end: 41,
            url: "www.homestuck.com/epilogues/candy/"
        },
    //CANDY//
        {
            start: 1,
            end: 44,
            url: "www.homestuck.com/epilogues/meat/"
        }],
    "Beyond Canon": {
            start: 1,
            end: 1187,
            url: "https://beyondcanon.com/story/"
    }
}



/*RANDOM PAGE GENERATOR*/
function getRandomPage(min, max) {
    let page = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log("random page number: " + page);
    return page;
}

/*GO TO RANDOM PAGE*/

randbutton.addEventListener('click', goToRandomPage = () => {
    const choice = select.value;
    console.log("selected series: " + choice);
    const series = SERIES[choice];
    
    console.log(SERIES[choice]);
    if (!series) {
        console.error("Invalid series choice: " + choice);
        return;
    }
    
    let page = getRandomPage(series.start, series.end);
    
    //adding the 00 in front if it is homestuck
    if (choice === "Homestuck"){
        page = `00${page}`;
        console.log(page);
    }
    /* 
    needs to check id epilogues was selected, display radio buttons, checks which route 
    was selected, then applies start and end values to the generator and applies it to the correct url
    */
     else if (choice === "Epilogues") {
        epRoute.style.display = "block";
        epRoute.addEventListener('change', () => {
            if (epRoute.value === "candy") {
                SERIES.Epilogues[0];
            }else if(epRoute.value === "meat"){
                SERIES.Epilogues[1];
    
        }})
    }

    const url = `${series.url}${page}`;


    //just in case it wants to be a bitch and not open on iframe
    if(iframe){
        iframe.src = url;
    }else if(!iframe){
        window.open(url, '_blank');
    }
    console.log("navigating to: " + url);
});