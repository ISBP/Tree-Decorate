const firebaseConfig = {

    apiKey: "AIzaSyD-hV8ZWo9ipYNkA-CUaOlo5-tn2DcaW2c",

    authDomain: "tree-f199c.firebaseapp.com",

    databaseURL: "https://tree-f199c-default-rtdb.firebaseio.com",

    projectId: "tree-f199c",

    storageBucket: "tree-f199c.firebasestorage.app",

    messagingSenderId: "791214584215",

    appId: "1:791214584215:web:0eda19477aa79828bcd4d2",

    measurementId: "G-CVLFJMBN1Z"

};
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("ornaments");


const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const slackInput = document.getElementById("slackInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readOrnament = document.getElementById("readOrnament");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");


let tapX = 0;
let tapY = 0;
let ornamentCount = 0;
let placing = false;


function showOrnament(ornament) {
    const image = document.createElement("img");
    image.src = "img/" + ornament.picture;
    image.className = "ornament";
    image.style.left = ornament.x + "%";
    image.style.top = ornament.y + "%";

    image.addEventListener("click", function () {
        readOrnament.src = "img/" + ornament.picture;
        readMessage.textContent = ornament.message;
        let slack = ornament.slack;
        if(slack.includes("<") || slack.includes(">"))
        {
            slack = "This person tried to cross site script and instead they got this :("
        }
        if(slack !== "none")
        {
            readName.innerHTML = "From " + `<a href="https://hackclub.slack.com/team/${slack}">` +  ornament.name + "</a>";
        }
        else{
            readName.textContent = "From " + ornament.name;

        }
        readBox.showModal();
    });

    tree.appendChild(image);

    ornamentCount = ornamentCount + 1;
    count.textContent = "Total Ornaments: " + ornamentCount;
}


notebook.on("child_added", function (snapshot) {
    showOrnament(snapshot.val());
});


hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);


tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});


form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='ornament']:checked").value;
    let slackValue = slackInput.value.trim();
    if(slackValue === "")
    {
        slackValue = "none";
    }else{
        if(slackValue.includes("<") || slackValue.includes(">"))
        {
            window.alert("Woah?! XSS!? That's not allowed :(");
            while(true)
            {
                window.alert("shoo")
            }
        }
        if(slackValue.charAt(0) !== 'U')
        {
            window.alert("Why are we lying, that isn't a slack ID :(")
            slackValue = "none";
        }
    }
    notebook.push({
        name: nameInput.value.trim(),
        slack: slackValue,
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value = "";
    writeBox.close();
});


formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});

