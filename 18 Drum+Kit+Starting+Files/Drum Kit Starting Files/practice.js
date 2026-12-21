// creating objects and their properties
var housekeeping1 = {
    name: "jane",
    workExperience: 12,
    cleaningReportoire: ["bathroom", "lobby", "bedroom"]
}



// constructor Function
function BellBoy(name, age, hasWorkPermit, languages){
    this.name = name;
    this.age = age;
    this.hasWorkPermit = hasWorkPermit;
    this.languages = languages;
    this.moveSuitcase = function(){
        alert("May i take your suitcase?");
        pickUpSuitcase();
        move();
    }
}

// initialise object
var bellBoy1 = new BellBoy("Timmy", 19, true, ["french", "english"]);

bellBoy1.moveSuitcase();

// now this looks like new audio play audio

// what would look like 
function Audio(fileLocation){
    this.fileLocation = fileLocation;
    this.play = function(){
        // tap into audio hardware
        // check the file at fileLocation exists
        // check the file at fileLocation is a sound file
        // play the file at fileLocation
    }
}



// callback

function anotherAddEventListener(typeOfEvent, callback){

    // detect Event code

    var eventThatHappened = {
        eventType: "keypress",
        key: "p",
        durationOfPress: 2
    }

    if(eventThatHappened.eventType === typeOfEvent){
        callback(eventThatHappened);
    }
    
}

anotherAddEventListener("keypress", function(event){
    console.log(event);
});