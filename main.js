import {
  updateProgress,
  formatTime,
  shuffleTracks,
  prevTrack,
  nextTrack,
  loadTrack,
  createTrackItem,
  showTrackList,
} from "./functions.js"

import { tracks } from "./data.js"

const listBlock = document.getElementById('listBlock')
const playerBlock = document.getElementById('playerBlock')
const trackList = document.querySelector("#trackList")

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

playBtn.addEventListener('click', function () {
    audio.play()
})

pauseBtn.addEventListener('click', function () {
    audio.pause()
})
nextBtn.addEventListener('click', nextTrack)
prevBtn.addEventListener('click', prevTrack)
shuffleBtn.addEventListener('click', shuffleTracks)


backBtn.addEventListener('click', function () {
    playerBlock.classList.add('hidden')
    listBlock.classList.remove('hidden')
})


progress.addEventListener('input', function () {
    audio.currentTime = progress.value / 100 * audio.duration
})

audio.addEventListener('timeupdate', updateProgress)
audio.addEventListener('loadedmetadata', updateProgress)


volume.addEventListener('input', function () {
    audio.volume = volume.value
})


lyricsBtn.addEventListener('click', function () {
    lyricsText.classList.toggle('hidden')
})


audio.addEventListener('ended', nextTrack)

showTrackList()
