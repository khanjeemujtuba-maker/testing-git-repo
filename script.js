// // let songs = [

// // {
// // songName:"Alan Walker Fade",
// // filePath:"songs/1.mp3",
// // cover:"1.jpg"
// // },

// // {
// // songName:"Faded",
// // filePath:"songs/2.mp3",
// // cover:"2.jpg"
// // },

// // {
// // songName:"Spectre",
// // filePath:"songs/3.mp3",
// // cover:"1.jpg"
// // },

// // {
// // songName:"On My Way",
// // filePath:"songs/4.mp3",
// // cover:"2.jpg"
// // },

// // {
// // songName:"Darkside",
// // filePath:"songs/5.mp3",
// // cover:"1.jpg"
// // }

// // ];

// // let songIndex=0;

// // let audioElement=new Audio(songs[0].filePath);

// // let masterPlay=document.getElementById("masterPlay");

// // let progressBar=document.getElementById("progressBar");

// // let songInfo=document.getElementById("songInfo");

// // let songContainer=document.getElementById("songContainer");

// // function loadSongs(){

// // songs.forEach((song,index)=>{

// // songContainer.innerHTML+=`

// // <div class="songItem">

// // <img src="${song.cover}">

// // <span>${song.songName}</span>

// // <button onclick="playSong(${index})">▶</button>

// // </div>

// // `;

// // });

// // }

// // loadSongs();

// // function playSong(index){

// // songIndex=index;

// // audioElement.src=songs[index].filePath;

// // audioElement.currentTime=0;

// // audioElement.play();

// // masterPlay.innerHTML="⏸";

// // songInfo.innerHTML=songs[index].songName;

// // }

// // masterPlay.addEventListener("click",()=>{

// // if(audioElement.paused){

// // audioElement.play();

// // masterPlay.innerHTML="⏸";

// // }else{

// // audioElement.pause();

// // masterPlay.innerHTML="▶";

// // }

// // });

// // audioElement.addEventListener("timeupdate",()=>{

// // let progress=parseInt((audioElement.currentTime/audioElement.duration)*100);

// // progressBar.value=progress;

// // });

// // progressBar.addEventListener("change",()=>{

// // audioElement.currentTime=progressBar.value*audioElement.duration/100;

// // });

// // document.getElementById("next").addEventListener("click",()=>{

// // songIndex++;

// // if(songIndex>=songs.length){

// // songIndex=0;

// // }

// // playSong(songIndex);

// // });

// // document.getElementById("previous").addEventListener("click",()=>{

// // songIndex--;

// // if(songIndex<0){

// // songIndex=songs.length-1;

// // }

// // playSong(songIndex);

// // });

// // audioElement.addEventListener("ended",()=>{

// // songIndex++;

// // if(songIndex>=songs.length){

// // songIndex=0;

// // }

// // playSong(songIndex);

// // });

// // let songs = [

// // {
// // songName:"Alan Walker Fade",
// // filePath:"songs/1.mp3",
// // cover:"1.jpg"
// // },

// // {
// // songName:"Faded",
// // filePath:"songs/2.mp3",
// // cover:"2.jpg"
// // },

// // {
// // songName:"Spectre",
// // filePath:"songs/3.mp3",
// // cover:"1.jpg"
// // },

// // {
// // songName:"On My Way",
// // filePath:"songs/4.mp3",
// // cover:"2.jpg"
// // },

// // {
// // songName:"Darkside",
// // filePath:"songs/5.mp3",
// // cover:"1.jpg"
// // }

// // ];

// // let songIndex=0;

// // let audioElement=new Audio(songs[0].filePath);

// // let masterPlay=document.getElementById("masterPlay");

// // let progressBar=document.getElementById("progressBar");

// // let songInfo=document.getElementById("songInfo");

// // let songContainer=document.getElementById("songContainer");

// // function loadSongs(){

// // songs.forEach((song,index)=>{

// // songContainer.innerHTML+=`

// // <div class="songItem">

// // <img src="${song.cover}">

// // <span>${song.songName}</span>

// // <button onclick="playSong(${index})">▶</button>

// // </div>

// // `;

// // });

// // }

// // loadSongs();

// // function playSong(index){

// // songIndex=index;

// // audioElement.src=songs[index].filePath;

// // audioElement.currentTime=0;

// // audioElement.play();

// // masterPlay.innerHTML="⏸";

// // songInfo.innerHTML=songs[index].songName;

// // }

// // masterPlay.addEventListener("click",()=>{

// // if(audioElement.paused){

// // audioElement.play();

// // masterPlay.innerHTML="⏸";

// // }else{

// // audioElement.pause();

// // masterPlay.innerHTML="▶";

// // }

// // });

// // audioElement.addEventListener("timeupdate",()=>{

// // let progress=parseInt((audioElement.currentTime/audioElement.duration)*100);

// // progressBar.value=progress;

// // });

// // progressBar.addEventListener("change",()=>{

// // audioElement.currentTime=progressBar.value*audioElement.duration/100;

// // });

// // document.getElementById("next").addEventListener("click",()=>{

// // songIndex++;

// // if(songIndex>=songs.length){

// // songIndex=0;

// // }

// // playSong(songIndex);

// // });

// // document.getElementById("previous").addEventListener("click",()=>{

// // songIndex--;

// // if(songIndex<0){

// // songIndex=songs.length-1;

// // }

// // playSong(songIndex);

// // });

// // audioElement.addEventListener("ended",()=>{

// // songIndex++;

// // if(songIndex>=songs.length){

// // songIndex=0;

// // }

// // playSong(songIndex);

// // });
// // let songs = [
// // {
// //     songName: "Song 1",
// //     filePath: "songs/1.mp3",
// //     cover: "1.jpg"
// // },
// // {
// //     songName: "Song 2",
// //     filePath: "songs/2.mp3",
// //     cover: "2.jpg"
// // },
// // {
// //     songName: "Song 3",
// //     filePath: "songs/3.mp3",
// //     cover: "3.jpg"
// // }
// // ];
// // let audioElement = new Audio(songs[0].filePath);

// // function playSong(index) {
// //     audioElement.src = songs[index].filePath;
// //     audioElement.currentTime = 0;
// //     audioElement.play();
// // }

// // masterPlay.addEventListener("click", () => {

// //     if (audioElement.paused || audioElement.currentTime <= 0) {
// //         audioElement.play();
// //         masterPlay.innerHTML = "⏸";
// //     } else {
// //         audioElement.pause();
// //         masterPlay.innerHTML = "▶";
// //     }

// // });


// let songs = [
//     {
//         songName: "Song 1",
//         filePath: "songs/1.mp3"
//     },
//     {
//         songName: "Song 2",
//         filePath: "songs/2.mp3"
//     },
//     {
//         songName: "Song 3",
//         filePath: "songs/3.mp3"
//     },
//     {
//         songName: "Song 4",
//         filePath: "songs/4.mp3"
//     }
// ];

// let songIndex = 0;

// let audioElement = new Audio(songs[songIndex].filePath);

// const masterPlay = document.getElementById("masterPlay");
// const previous = document.getElementById("previous");
// const next = document.getElementById("next");
// const songInfo = document.getElementById("songInfo");

// songInfo.innerText = songs[songIndex].songName;

// masterPlay.addEventListener("click", () => {

//     if (audioElement.paused) {
//         audioElement.play();
//         masterPlay.innerHTML = "⏸";
//     } else {
//         audioElement.pause();
//         masterPlay.innerHTML = "▶";
//     }

// });
// next.addEventListener("click", () => {

//     songIndex++;

//     if (songIndex >= songs.length) {
//         songIndex = 0;
//     }

//     playSong(songIndex);

// });
// previous.addEventListener("click", () => {

//     songIndex--;

//     if (songIndex < 0) {
//         songIndex = songs.length - 1;
//     }

//     playSong(songIndex);

// });
// audioElement.addEventListener("ended", () => {

//     songIndex++;

//     if (songIndex >= songs.length) {
//         songIndex = 0;
//     }

//     playSong(songIndex);

// });





// const songs = [
//     {songName:"Alan Walker - Fade", filePath:"songs/1.mp3"},
//     {songName:"Faded", filePath:"songs/2.mp3"},
//     {songName:"Darkside", filePath:"songs/3.mp3"},
//     {songName:"On My Way", filePath:"songs/4.mp3"},
//     {songName:"Spectre", filePath:"songs/5.mp3"}
// ];

// let songContainer = document.getElementById("songContainer");

// songs.forEach((song,index)=>{

// songContainer.innerHTML += `

// <div class="songItem">

// <span>${song.songName}</span>

// <button onclick="playSong(${index})">▶ Play</button>

// </div>

// `;

// });
// let audioElement = new Audio();
// let songIndex = 0;

// function playSong(index){

// songIndex=index;

// audioElement.src=songs[index].filePath;

// audioElement.currentTime=0;

// audioElement.play();

// document.getElementById("songInfo").innerHTML=songs[index].songName;

// document.getElementById("masterPlay").innerHTML="⏸";

// }
// let volumeBar=document.getElementById("volumeBar");

// volumeBar.addEventListener("input",()=>{

// audioElement.volume=volumeBar.value/100;

// });
// document.getElementById("previous").addEventListener("click",()=>{

// songIndex--;

// if(songIndex<0){

// songIndex=songs.length-1;

// }

// playSong(songIndex);

// });
// document.getElementById("next").addEventListener("click",()=>{

// songIndex++;

// if(songIndex>=songs.length){

// songIndex=0;

// }

// playSong(songIndex);

// });
// audioElement.addEventListener("timeupdate"
// ,()=>{

// let progress=parseInt((audioElement.currentTime/audioElement.duration)*100);

// document.getElementById("progressBar").value=progress;

// });

// document.getElementById("progressBar").addEventListener("change",()=>{

// audioElement.currentTime=document.getElementById("progressBar").value*audioElement.duration/100;

// });




// new


// ===========================
// Spotify Clone Script
// ===========================

const songs = [
    {
        songName: "Alan Walker - Fade",
        filePath: "songs/1.mp3"
    },
    {
        songName: "Faded",
        filePath: "songs/2.mp3"
    },
    {
        songName: "Darkside",
        filePath: "songs/3.mp3"
    },
    {
        songName: "On My Way",
        filePath: "songs/4.mp3"
    },
    {
        songName: "Spectre",
        filePath: "songs/5.mp3"
    }
];

let songIndex = 0;

let audioElement = new Audio(songs[songIndex].filePath);

// Elements
const masterPlay = document.getElementById("masterPlay");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");
const songInfo = document.getElementById("songInfo");

// First Song Name
songInfo.innerText = songs[songIndex].songName;

// ==========================
// Play Song
// ==========================

function playSong(index){

    songIndex = index;

    audioElement.src = songs[index].filePath;

    audioElement.currentTime = 0;

    audioElement.play();

    masterPlay.innerHTML = "⏸";

    songInfo.innerText = songs[index].songName;

}

// ==========================
// Play / Pause
// ==========================

masterPlay.addEventListener("click",()=>{

    if(audioElement.paused){

        audioElement.play();

        masterPlay.innerHTML="⏸";

    }else{

        audioElement.pause();

        masterPlay.innerHTML="▶";

    }

});

// ==========================
// Progress Bar
// ==========================

audioElement.addEventListener("timeupdate",()=>{

    if(audioElement.duration){

        let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);

        progressBar.value = progress;

    }

});

progressBar.addEventListener("input",()=>{

    if(audioElement.duration){

        audioElement.currentTime =
        (progressBar.value*audioElement.duration)/100;

    }

});

// ==========================
// Volume
// ==========================

volumeBar.addEventListener("input",()=>{

    audioElement.volume = volumeBar.value/100;

});

// ==========================
// Next Song
// ==========================

next.addEventListener("click",()=>{

    songIndex++;

    if(songIndex >= songs.length){

        songIndex = 0;

    }

    playSong(songIndex);

});

// ==========================
// Previous Song
// ==========================

previous.addEventListener("click",()=>{

    songIndex--;

    if(songIndex < 0){

        songIndex = songs.length-1;

    }

    playSong(songIndex);

});

// ==========================
// Auto Next
// ==========================

audioElement.addEventListener("ended",()=>{

    songIndex++;

    if(songIndex >= songs.length){

        songIndex = 0;

    }

    playSong(songIndex);

});
