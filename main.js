'use strict'
import {fetchFromUrl} from "https://esm.sh"

let TracksData = []

let tracks = [
  'music/1.mp3',
  'music/2.mp3',
  'music/3.mp3',
  "music/4.mp3",
  "music/5.mp3"
];

async function parseMusic(traks) {
  for (let path of traks) {
    try {
      const data = await parseFile(path);
      let pictures = data?.common?.picture;
      let i = 0;
      
      let info = {
        index : ++i,
        title: data.common.title,
        artist: data.common.artist,
        lyrics: data?.common?.lyrics || '',   //bool(data.common.lyrics) === 1 ? data.common.lyrics : '', 
        img: pictures.find(img => {
          return img.type === 'Cover (front)' || pictures[0];
        }),
        duration : data?.format?.duration,
      }
    }
    catch (e) {
      console.error(e);
      console.log(
        `Could not to parse file ${path}
        Error ${e}`
      );
    }
  }
  
}


let currentIndex = 0

const listBlock = document.getElementById('listBlock')
const playerBlock = document.getElementById('playerBlock')
const trackList = document.getElementById('trackList')

const audio = document.getElementById('audio')
const coverImg = document.getElementById('coverImg')
const trackTitle = document.getElementById('trackTitle')
const trackArtist = document.getElementById('trackArtist')
const lyricsText = document.getElementById('lyricsText')
const downloadLink = document.getElementById('downloadLink')

const backBtn = document.getElementById('backBtn')
const shuffleBtn = document.getElementById('shuffleBtn')
const prevBtn = document.getElementById('prevBtn')
const playBtn = document.getElementById('playBtn')
const pauseBtn = document.getElementById('pauseBtn')
const nextBtn = document.getElementById('nextBtn')
const lyricsBtn = document.getElementById('lyricsBtn')
const volume = document.getElementById('volume')
const progress = document.getElementById('progress')
const currentTime = document.getElementById('currentTime')
const duration = document.getElementById('duration')

audio.volume = 0.5


function showTrackList() {
    trackList.innerHTML = ''

  for (let element of TracksData) {
    let track = createElement('div');
    track.classList.append('track');
    
    let cover = createElement('img');
    cover.classList.append('cover');
  }
}


// подставляем данные текущей песни в плеер (2й блок)
function loadTrack() {
    let track = tracks[currentIndex]

    audio.src = track.src
    coverImg.src = track.cover
    trackTitle.innerText = track.title
    trackArtist.innerText = track.artist
    lyricsText.innerText = track.lyrics
    lyricsText.classList.add('hidden')

    downloadLink.href = track.src
    downloadLink.download = track.title + '.mp3'

    // сбрасываем ползунок
    progress.value = 0
    currentTime.innerText = '0:00'
    duration.innerText = '0:00'
}

function nextTrack() {
    currentIndex++
    if (currentIndex >= tracks.length) {
        currentIndex = 0
    }
    loadTrack()
    audio.play()
}

function prevTrack() {
    currentIndex--
    if (currentIndex < 0) {
        currentIndex = tracks.length - 1
    }
    loadTrack()
    audio.play()
}

// перемешиваем треки
function shuffleTracks() {
    let currentTrack = tracks[currentIndex]

    tracks.sort(function () {
        return Math.random() - 0.5
    })

    // ищем, где теперь текущая песня, чтобы номер не сбился
    currentIndex = tracks.indexOf(currentTrack)
    showTrackList()
}


// переводим секунды в формат 1:05
function formatTime(seconds) {
    let min = Math.floor(seconds / 60)
    let sec = Math.floor(seconds % 60)

    if (sec < 10) {
        sec = '0' + sec
    }

    return min + ':' + sec
}

// пока играет песня, двигаем ползунок
function updateProgress() {
    if (isNaN(audio.duration)) {
        return
    }

    progress.value = audio.currentTime / audio.duration * 100
    currentTime.innerText = formatTime(audio.currentTime)
    duration.innerText = formatTime(audio.duration)
}


playBtn.addEventListener('click', function () {
    audio.play()
})

pauseBtn.addEventListener('click', function () {
    audio.pause()
})
nextBtn.addEventListener('click', nextTrack)
prevBtn.addEventListener('click', prevTrack)
shuffleBtn.addEventListener('click', shuffleTracks)

// назад к списку (музыка продолжает играть)
backBtn.addEventListener('click', function () {
    playerBlock.classList.add('hidden')
    listBlock.classList.remove('hidden')
})

// перемотка: двигаем ползунок руками
progress.addEventListener('input', function () {
    audio.currentTime = progress.value / 100 * audio.duration
})

audio.addEventListener('timeupdate', updateProgress)
audio.addEventListener('loadedmetadata', updateProgress)

// громкость
volume.addEventListener('input', function () {
    audio.volume = volume.value
})

// показать / спрятать текст песни
lyricsBtn.addEventListener('click', function () {
    lyricsText.classList.toggle('hidden')
})

// когда песня закончилась - включаем следующую
audio.addEventListener('ended', nextTrack)

showTrackList()
