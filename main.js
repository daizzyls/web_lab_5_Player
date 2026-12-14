let input = document.querySelector("file-input");
let list = document.querySelector("music-list");

let tracks = [];

export function getMusicList(info) {
  tracks = Array.from(info.target.files);
  console.log(tracks);
}

addEventListener('change', info => getMusicList(info));