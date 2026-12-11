
jobject = {
    "65c8ca2": "Enter the Sagittarius A* black hole.",
    "772e151": "Remove biological contaminant from genetics lab.",
    "84a6099": "Assassinate resistance leader on border world.",
    "adf814d": "Research novel fuel source.",
    "dc984b0": "Label dataset for supervised learning.",
    "f608767": "Clean up remains of incident on mining station.",
};

function main() {
    let jobs = Object.entries(jobject);
    let currentJob;

    let nextJobButton = document.getElementById("nextJobButton");
    let jobNumText = document.getElementById("jobNum");
    let jobText = document.getElementById("jobText");
    let bubbleBorders = Array.from(document.getElementsByClassName("speechBubbleBorder"));

    nextJobButton.onclick = () => {
        currentJob = jobs.pop();    //TODO: get random element
        console.log(currentJob)
        jobNumText.textContent = currentJob[0]; // key
        jobText.textContent = currentJob[1];    // value
        bubbleBorders.forEach(e => {
            e.textContent = "-".repeat(jobText.textContent.length + 2);
        });
    }
}