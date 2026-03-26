const myAudio=document.querySelector("audio")
const myPlay=document.getElementById("play")


isAudioPlaying = false

function playAudio()
{
    isAudioPlaying = true
    myAudio.play()
    myPlay.classList.replace("fa-play","fa-pause")

}

function pauseAudio()
{
    isAudioPlaying = false
    myAudio.pause()
    myPlay.classList.replace("fa-pause","fa-play")

}

myPlay.addEventListener("click", function()
{
    // write the logic to play the audio and pause the audio

    if(isAudioPlaying){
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
    myImage.src = `IMAGES/${song.info}.jpg`
    myAudio.src = `AUDIO/${song.info}.mp3`
}

let songIndex = 0

myForward.addEventListener("click",function() 
{
    if(songIndex > data.length - 1)
    {
        songIndex = 0
    }
    //  Logic where the next song will be played
    console.log(songIndex)
    loadSong(data[songIndex])
    songIndex ++
    playAudio()

}
)

myBackward.addEventListener("click",function() 
{
    if(songIndex < 0)
    {
        songIndex = data.length - 1 

    }
    console.log(songIndex)
    loadSong(data[songIndex])
    songIndex --
    playAudio()

}
)

// currenTime, duration -> audio

const myProgressBar = document.getElementById("progressbar")

const Duration = document.getElementById("duration")

const CurrentTime = document.getElementById("currentTime")

myAudio.addEventListener("timeupdate", function(event)
{


    if(isAudioPlaying)
    {
    
    // logic to get the currentTime as the audio keeps playing, total duration
    let myCurrentTime = event.srcElement.currentTime
    let myDuration = event.srcElement.duration
    // console.log(myCurrentTime,myDuration)

    let myPercentage = (myCurrentTime/ myDuration) * 100 
    // console.log(myPercentage)

    myProgressBar.style.width = `${myPercentage}%`
    const Duration = document. getElementById("duration")
    const CurrentTime = document.getElementById("currentTime")

// ================================================================
    const durationInMinutes = Math.floor(myDuration / 60)
// console.log(durationInMinutes)

    let durationInSeconds = Math.floor(myDuration  % 60)
// console.log(durationInSeconds)

    if(durationInSeconds < 10)
    {
        durationInSeconds = `0${durationInSeconds}`
    }

    // Duration.innerText = `${durationInMinutes}:${durationInSeconds}`


    let totalTime = `${durationInMinutes}:${durationInSeconds}`
    // console.log(totalTime)
    Duration.innerText = totalTime


// ======================================================================

    const currentTimeInMinutes = Math.floor(myCurrentTime / 60)
// console.log(durationInMinutes)

    let currentTimeInSeconds = Math.floor(myCurrentTime % 60)
// console.log(durationInSeconds)

    if(currentTimeInSeconds < 10)
    {
        currentTimeInSeconds = `0${currentTimeInSeconds}`
    }
    let totalCurrentTime = `${currentTimeInMinutes}:${currentTimeInSeconds}`
    // console.log(totalTime)
    CurrentTime.innerText = totalCurrentTime

// ==============================================

}}
)





   
        
    
