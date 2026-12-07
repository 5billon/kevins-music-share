// export function renderHomepage(element, tracksArray = []) {
//   function renderTracksList(container) {
//     if (!container) return;

//     if (tracksArray.length === 0) {
//       container.innerHTML = '<p>No tracks shared yet.</p>';
//       return;
//     }

//     container.innerHTML = tracksArray.map(track => `
//       <div class="track-card">
//         ${track.coverUrl ? `<img src="${track.coverUrl}" alt="${track.album} cover" class="album-cover" />` : ''}
//         <div><strong>${track.title}</strong></div>
//         <div>By: ${track.artist}</div>
//         <div>From: ${track.album}</div>
//         <div>Genre: ${track.genre}</div>
//         ${track.audioUrl ? `<audio controls src="${track.audioUrl}"></audio>` : ''}
//       </div>
//     `).join('');
//   }

//   element.innerHTML = `
//     <div class="homepage-container">
//       <div class="homepage-card">
//         <h1>Welcome to Kevin's Music Share! 🎵</h1>
//         <p>Here you can upload and share your favorite songs!</p>
//       </div>
//       <section class="homepage-feed">
//         <h2>Shared Tracks</h2>
//         <div id="homepage-live-feed"></div>
//       </section>
//     </div>
//   `;

//   const feedContainer = element.querySelector('#homepage-live-feed');
//   renderTracksList(feedContainer);

//   return {
//     refresh: () => renderTracksList(element.querySelector('#homepage-live-feed'))
//   };
// }

function readTrackFormData(form) {
  const audioFile = form.querySelector('#music-file')?.files?.[0] ?? null;
  const albumFile = form.querySelector('#album-file')?.files?.[0] ?? null;

  return {
    title: form.querySelector('#song-title')?.value.trim() ?? '',
    artist: form.querySelector('#artist-name')?.value.trim() ?? '',
    album: form.querySelector('#album-name')?.value.trim() ?? '',
    genre: form.querySelector('#genre-name')?.value.trim() ?? '',
    audioFile,
    albumFile
  };
}

function buildTrackItem({ title, artist, album, genre, audioFile, albumFile }) {
  return {
    title,
    artist,
    album,
    genre,
    uploadedFile: audioFile,
    albumFile,
    audioUrl: audioFile ? URL.createObjectURL(audioFile) : null,
    coverUrl: albumFile ? URL.createObjectURL(albumFile) : null
  };
}

function createTrackCardMarkup(track) {
  return `
    <div class="track-card">
      ${track.coverUrl ? `<img src="${track.coverUrl}" alt="${track.album} cover" class="album-cover" />` : ''}
      <div><strong>${track.title}</strong></div>
      <div>By: ${track.artist}</div>
      <div>From: ${track.album}</div>
      <div>Genre: ${track.genre}</div>
      ${track.audioUrl ? `<audio controls src="${track.audioUrl}"></audio>` : ''}
    </div>
  `;
}

function renderTracksCollection(container, tracksArray) {
  if (!container) return;

  if (tracksArray.length === 0) {
    container.innerHTML = '<p>No tracks shared yet.</p>';
    return;
  }

  container.innerHTML = tracksArray.map(createTrackCardMarkup).join('');
}

function Homepage(element) {
  element.innerHTML = `
    <div class="homepage-container">
      <div class="homepage-card">
        <h1>Welcome to Kevin's Music Share! 🎵</h1>
        <p>Here you can upload and share your favorite songs!</p>
      </div>
      <section class="homepage-feed">
        <h2>Shared Tracks</h2>
        <div id="homepage-live-feed"></div>
      </section>
    </div>
  `;
}

export function renderHomepage(element, tracksArray = []) {
  if (!element) {
    return { refresh: () => {} };
  }

  Homepage(element);

  const refresh = () => {
    const feedContainer = element.querySelector('#homepage-live-feed');
    renderTracksCollection(feedContainer, tracksArray);
  };

  refresh();

  return { refresh };
}