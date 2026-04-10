function confirmLevel() {
    var levelEntry = Number (document.getElementById('enter').value);

    switch (levelEntry) {
        case 1: 
        document.getElementById("level").innerHTML="Level: Easy Mode";
        break;

        case 2: 
        document.getElementById("level").innerHTML="Level: Normal Mode";
        break;

        case 3: 
        document.getElementById("level").innerHTML="Level: Difficult Mode";
        break;

        default:
        window.alert("Invalid Section Number")
    }
}