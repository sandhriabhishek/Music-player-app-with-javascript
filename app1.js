const myAudio= document.querySelector("audio")
const myPlay= document.getElementById("play")

const myProgressBar = document.getElementById("progressbar")
isAudioPlaying = false

function playAudio()
{
    isAudioPlaying = true
    myAudio.play()
    myPlay.classList.replace("fa-play", "fa-pause")
}

function pauseAudio()
{
    isAudioPlaying = false
    myAudio.pause()
    myPlay.classList.replace("fa-pause", "fa-play")
}


myPlay.addEventListener("click", function()
{
    // write the logic to play the audio and the pause the audio
    if(isAudioPlaying)
    {
        pauseAudio()
    }
    else{
        playAudio()
    }
})



const data = [
    {
        singerName: "BTS",
        songName: "Dynamite",
        info: "image1"
    },

    {
        singerName: "Bangtan",
        songName: "Fire",
        info: "image2"
    },

    {
        singerName: "Korean",
        songName: "Boy with Love",
        info: "image3"
    }
]

const mySinger = document.getElementById("singer")
const mySong = document.getElementById("song")
const myImage = document.querySelector("img")

const myForward= document.getElementById("forward")
const myBackward = document.getElementById("backward")



function loadSong(song)
{
mySinger.innerText = song.singerName
mySong.innerText = song.songName
myImage.src =   `IMAGES/${song.info}.jpg`
myAudio.src= `AUDIO/${song.info}.mp3`

}

let songIndex = 0

// myForward.addEventListener("click", nextsong)
// function nextsong()
// {
//     if(songIndex > myData.length - 1)
//     {
//         songIndex = 0
//     }
//     // Logic where the next song will be played
//     console.log(songIndex)
//     loadData(myData[songIndex])
//     songIndex ++
//     playAudio()
// }



// myBackward.addEventListener("click", nextsong)
// function nextsong()
// {
//     if(songIndex = myData.length - 1)
//     {
//         songIndex = 0
//     }
//     // Logic where the next song will be played
//     console.log(songIndex)
//     loadData(myData[songIndex])
//     songIndex --
//     playAudio()
// }



myBackward.addEventListener("click",function()
{
    songIndex --
    if(songIndex < 0)
    {
        songIndex = data.length - 1
    }
    console.log(songIndex)
    loadSong(data[songIndex])
})

myForward.addEventListener("click", function()
{
    songIndex ++
    if(songIndex > data.length-1)
    {
        songIndex = 0
    }
    console.log(songIndex)
    loadSong(data[songIndex])
})

// currentTime , duration --> audio

const myProgressbar = document.getElementById("progressbar")
const myDuration = document.getElementById("duration")
const CurrentTime = document.getElementById("currentTime")


function getData(event){
    // Logic to get the currentTime as the audio keeps playing, total duration
    const myCurrentTime = event.srcElement.currentTime
    const myDuration = event.srcElement.duration
    // console.log(myCurrentTime, myDuration)
    const audioDurationPercentage = (myCurrentTime / myDuration) * 100 //Percentage of audio that is played
    // console.log(audioDurationPercentage)
    myProgressBar.style.width = `${audioDurationPercentage}%` ;

}
myAudio.addEventListener("timeupdate", getData)

const CurrentTimeInMinutes = Math.floor(CurrentTime / 60)
// console.log(durationInMinutes)

let CurrentTimeInSeconds = Math.floor(CurrentTime  % 60)
// console.log(durationInSeconds)

if(CurrentTimeInSeconds < 10)
{
    durationInSeconds = `0${durationInSeconds}`
}
let totalTime = `${durationInMinutes}:${durationInSeconds}`
console.log(totalTime)
Duration.innerText = totalTime

const CurrentTimeInMinutes = Math.floor(myCurrentTime / 60)
console.log(CurrentTimeInMinutes)

let CurrentTimeInSeconds = Math.floor(myCurrentTime % 60)
console.log(CurrentTimeInSeconds)

if(CurrentTimeInSeconds < 10)
{
    CurrentTimeInSeconds = `0${CurrentTimeInSeconds}`
}

let totalCurrentTime = `${CurrentTimeInMinutes}:${CurrentTimeInSeconds}`

CurrentTime.innerText = totalCurrentTime

