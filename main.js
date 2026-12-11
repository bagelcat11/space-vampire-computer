
jobject = {
    "2ceac7e": "Assist in mining operation.",
    "3bc6978": "Monitor digital citizens in cyberspace community.",
    "4046df1": "Clear zone for future habitation.",
    "4695cfc": "Participate in drug trials for new medicine.",
    "4762ac5": "Deliver confidential package to scientific researcher.",
    "52524f5": "Gather information on newly sighted species of interest.",
    "5d1e19e": "Shut down dangerous organization on factory world.",
    "65c8ca2": "Enter the Sagittarius A* black hole.",
    "6b195a5": "Investigate anomalous properties of cosmic void.",
    "772e151": "Remove biological contaminant from genetics lab.",
    "7edb798": "Act as a PanCorp brand ambassador.",
    "84a6099": "Assassinate resistance leader on border world.",
    "990c114": "Establish outpost on inhabited world.",
    "a3e6ef7": "Excavate and salvage ruins.",
    "ada1e1b": "Operate tollbooth on inter-region shipping route.",
    "adf814d": "Research novel fuel source.",
    "b398ae1": "Acquire last reserve of valuable biological resource.",
    "d20264c": "Augment workforce at regional command station.",
    "d49cf3c": "Await message from military expedition.",
    "dc984b0": "Label dataset for supervised learning.",
    "e5bedb2": "Dissuade new company against market competition.",
    "eec2262": "Tail suspect and keep them under watch.",
    "f608767": "Clean up remains of incident on mining station.",
    "fc1f3fd": "Conduct vital ship repairs.",
};

function main() {
    let jobs = Object.entries(jobject);

    let nextJobButton = document.getElementById("nextJobButton");
    let jobNumText = document.getElementById("jobNum");
    let jobText = document.getElementById("jobText");
    let bubbleBorders = Array.from(document.getElementsByClassName("speechBubbleBorder"));

    nextJobButton.onclick = () => {
        if (jobs.length == 0) { // could be a nicer handle but oh well
            jobNumText.textContent = "0000000";
            jobText.textContent = "[DEBUG] all out of jobs!";
            nextJobButton.onclick = () => {};
        } else {
            let randIdx = Math.floor(Math.random() * jobs.length);
            let currentJob = jobs.splice(randIdx, 1)[0];    // pop random job
            jobNumText.textContent = currentJob[0]; // key
            jobText.textContent = currentJob[1];    // value
        }

        bubbleBorders.forEach(e => {
            e.textContent = "-".repeat(jobText.textContent.length + 2);
        });
    };
}