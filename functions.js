import { tracks } from "/data.js"

let currentIndex = 0

export function updateProgress() {
    if (isNaN(audio.duration)) {
      return;
    }

  progress.value = audio.currentTime / audio.duration * 100;
  currentTime.innerText = formatTime(audio.currentTime);
  duration.innerText = formatTime(audio.duration);
}


export function showTrackList() {
  
    trackList.innerHTML = ''

    for (let i = 0; i < tracks.length; i++) {
      createTrackItem(tracks[i], i);
      
  }
  
}

export function createTrackItem(track, index) {
  
  let trackDiv = document.createElement('div');
  trackDiv.className = 'track';
  trackList.append(trackDiv);

  let cover = document.createElement('img');
  cover.src = track.cover;
  trackDiv.append(cover);

  let info = document.createElement('div');
  trackDiv.append(info);

  let title = document.createElement('p');
  title.innerText = track.title;
  info.append(title);

  let artist = document.createElement('p');
  artist.innerText = track.artist;
  info.append(artist);

    trackDiv.addEventListener('click', function () {
      currentIndex = index;
      loadTrack();

      listBlock.classList.add('hidden');
      playerBlock.classList.remove('hidden');

      audio.play();
      
    })
  
}

export function loadTrack() {
  let track = tracks[currentIndex];

  audio.src = track.src;
  coverImg.src = track.cover;
  trackTitle.innerText = track.title;
  trackArtist.innerText = track.artist;
  lyricsText.innerText = track.lyrics;
  lyricsText.classList.add('hidden');

  downloadLink.href = track.src;
  downloadLink.download = track.title + '.mp3';

    
  progress.value = 0;
  currentTime.innerText = '0:00';
  duration.innerText = '0:00';
}

export function nextTrack() {
  currentIndex++;
    if (currentIndex >= tracks.length) {
      currentIndex = 0;
  }
  loadTrack();
  audio.play();
}

export function prevTrack() {
  currentIndex--;
    if (currentIndex < 0) {
      currentIndex = tracks.length - 1;
    }
  loadTrack();
  audio.play();
}


export function shuffleTracks() {
  let currentTrack = tracks[currentIndex];

    tracks.sort(function () {
      return Math.random() - 0.5;
    })

  currentIndex = tracks.indexOf(currentTrack);
  showTrackList();
}

export function formatTime(seconds) {
  let min = Math.floor(seconds / 60);
  let sec = Math.floor(seconds % 60);

    if (sec < 10) {
      sec = '0' + sec;
    }

  return min + ':' + sec;
}


