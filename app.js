// --- Isaify Application Logic ---

// State variables
let activeQueue = [...SONGS];
let currentTrackIndex = -1;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 'none'; // 'none' | 'all' | 'one'
let likedSongs = []; // Array of song IDs
let playlists = []; // Array of { id, name, tracks: [songId, ...] }
let manualQueue = []; // Songs added via "Add to Queue" — played next before activeQueue continues

// Navigation History
let historyStack = ['home'];
let forwardStack = [];
let currentView = 'home'; // 'home' | 'search' | 'playlist' | 'queue'
let activePlaylistId = null; // null | 'liked' | number (custom playlist id)
let isQueueOpen = false; // Tracks whether queue panel is currently displayed

// DOM Elements
const audio = document.getElementById('audio-player-element');
const sidebarPlaylistsList = document.getElementById('sidebar-playlists-list');

// Main Views
const homeView = document.getElementById('home-view');
const searchView = document.getElementById('search-view');
const playlistView = document.getElementById('playlist-view');
const queueView = document.getElementById('queue-view');
const searchInputContainer = document.getElementById('search-input-container');

// Header elements
const greetingText = document.getElementById('greeting-text');
const btnHistoryBack = document.getElementById('btn-history-back');
const btnHistoryForward = document.getElementById('btn-history-forward');
const searchInput = document.getElementById('search-input');

// Bottom Player Elements
const currentTrackCover = document.getElementById('current-track-cover');
const currentTrackTitle = document.getElementById('current-track-title');
const currentTrackArtist = document.getElementById('current-track-artist');
const btnPlayerLike = document.getElementById('btn-player-like');
const btnPlayPause = document.getElementById('btn-play-pause');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');
const currentTimeLabel = document.getElementById('current-time');
const totalTimeLabel = document.getElementById('total-time');
const progressRange = document.getElementById('progress-range');
const progressRangeFill = document.getElementById('progress-range-fill');
const volumeRange = document.getElementById('volume-range');
const volumeRangeFill = document.getElementById('volume-range-fill');
const btnVolumeMute = document.getElementById('btn-volume-mute');

// Modals
const createPlaylistModal = document.getElementById('create-playlist-modal');
const playlistNameInput = document.getElementById('playlist-name-input');
const btnSavePlaylist = document.getElementById('btn-save-playlist');
const btnCancelModal = document.getElementById('btn-cancel-modal');
const btnCloseModal = document.getElementById('btn-close-modal');

// Context Menu
const songContextMenu = document.getElementById('song-context-menu');
const contextLikeToggle = document.getElementById('context-like-toggle');
const contextLikeText = document.getElementById('context-like-text');
const playlistSubmenuList = document.getElementById('playlist-submenu-list');
let contextMenuSongId = null;

// Visualizer Screen
const visualizerScreen = document.getElementById('visualizer-screen');
const btnToggleVisualizer = document.getElementById('btn-toggle-visualizer');
const btnCloseVisualizer = document.getElementById('btn-close-visualizer');
const visualizerTrackCover = document.getElementById('visualizer-track-cover');
const visualizerTrackTitle = document.getElementById('visualizer-track-title');
const visualizerTrackArtist = document.getElementById('visualizer-track-artist');
const visualizerBarsContainer = document.getElementById('visualizer-bars');
const visualizerGlow = document.getElementById('visualizer-glow');
let visualizerAnimationId = null;
let isVisualizerActive = false;

// Initial Setup & Page Load
window.addEventListener('DOMContentLoaded', () => {
    loadLocalStorageData();
    updateGreeting();
    renderSidebarPlaylists();
    initHomeView();
    initSearchView();
    setupEventListeners();
    setupPlayerEventListeners();
    updatePlayerUI();
});

// Load state from LocalStorage
function loadLocalStorageData() {
    try {
        const storedLikes = localStorage.getItem('isaify_liked_songs');
        if (storedLikes) {
            likedSongs = JSON.parse(storedLikes);
        }
        
        const storedPlaylists = localStorage.getItem('isaify_playlists');
        if (storedPlaylists) {
            playlists = JSON.parse(storedPlaylists);
        } else {
            // Seed a sample playlist for nice user experience
            playlists = [
                { id: 101, name: "Morning Vibe ☕", tracks: [1, 3, 5, 207] },
                { id: 102, name: "Workout Hits 🔥", tracks: [127, 30, 180, 53] }
            ];
            savePlaylistsToStorage();
        }
    } catch (e) {
        console.error("Could not load local storage", e);
    }
}

function saveLikesToStorage() {
    localStorage.setItem('isaify_liked_songs', JSON.stringify(likedSongs));
}

function savePlaylistsToStorage() {
    localStorage.setItem('isaify_playlists', JSON.stringify(playlists));
}

// Welcome greeting dynamically sets based on hours
function updateGreeting() {
    const hours = new Date().getHours();
    let text = "Good Evening";
    if (hours < 12) text = "Good Morning";
    else if (hours < 18) text = "Good Afternoon";
    
    if (greetingText) {
        greetingText.textContent = text;
    }
}

// ----------------- VIEW ROUTING -----------------
function navigateTo(viewName, playlistId = null) {
    // Save to history stack for back/forward buttons
    if (historyStack[historyStack.length - 1] !== viewName || 
        (viewName === 'playlist' && activePlaylistId !== playlistId)) {
        
        // If we are pushing new state, clear forward stack
        forwardStack = [];
        historyStack.push(playlistId ? `playlist:${playlistId}` : viewName);
    }
    
    renderView(viewName, playlistId);
}

function renderView(viewName, playlistId = null) {
    currentView = viewName;
    activePlaylistId = playlistId;

    // Toggle active tab inside sidebar
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    document.getElementById('link-liked-songs').classList.remove('active');
    
    // Custom Playlists highlighters
    document.querySelectorAll('.custom-playlist-item').forEach(item => {
        item.classList.remove('active');
        if (playlistId && item.dataset.playlistId == playlistId) {
            item.classList.add('active');
        }
    });

    if (viewName === 'home') {
        document.getElementById('nav-home').classList.add('active');
        homeView.style.display = 'block';
        searchView.style.display = 'none';
        playlistView.style.display = 'none';
        queueView.style.display = 'none';
        searchInputContainer.style.display = 'none';
        isQueueOpen = false;
        updateQueueButtonState();
    }
    else if (viewName === 'search') {
        document.getElementById('nav-search').classList.add('active');
        homeView.style.display = 'none';
        searchView.style.display = 'block';
        playlistView.style.display = 'none';
        queueView.style.display = 'none';
        searchInputContainer.style.display = 'flex';
        isQueueOpen = false;
        updateQueueButtonState();
        searchInput.focus();
    }
    else if (viewName === 'playlist') {
        if (playlistId === 'liked') {
            document.getElementById('link-liked-songs').classList.add('active');
        }
        homeView.style.display = 'none';
        searchView.style.display = 'none';
        playlistView.style.display = 'block';
        queueView.style.display = 'none';
        searchInputContainer.style.display = 'none';
        isQueueOpen = false;
        updateQueueButtonState();
        renderPlaylistDetailView(playlistId);
    }
    else if (viewName === 'queue') {
        homeView.style.display = 'none';
        searchView.style.display = 'none';
        playlistView.style.display = 'none';
        queueView.style.display = 'block';
        searchInputContainer.style.display = 'none';
        isQueueOpen = true;
        updateQueueButtonState();
        renderQueueView();
    }

    // Update navigation buttons status
    btnHistoryBack.disabled = historyStack.length <= 1;
    btnHistoryForward.disabled = forwardStack.length === 0;
}

// Queue button active highlight
function updateQueueButtonState() {
    const btn = document.getElementById('btn-toggle-queue');
    if (btn) {
        btn.classList.toggle('active', isQueueOpen);
    }
}

// Browser navigation actions
function goBack() {
    if (historyStack.length > 1) {
        const current = historyStack.pop();
        forwardStack.push(current);
        const previous = historyStack[historyStack.length - 1];
        
        if (previous.startsWith('playlist:')) {
            const id = previous.split(':')[1];
            renderView('playlist', id === 'liked' ? 'liked' : parseInt(id));
        } else {
            renderView(previous);
        }
    }
}

function goForward() {
    if (forwardStack.length > 0) {
        const next = forwardStack.pop();
        historyStack.push(next);
        
        if (next.startsWith('playlist:')) {
            const id = next.split(':')[1];
            renderView('playlist', id === 'liked' ? 'liked' : parseInt(id));
        } else {
            renderView(next);
        }
    }
}

// ----------------- HOME VIEW POPULATION -----------------
function initHomeView() {
    // 1. Populate 6-Quick Grid (take first 6 songs)
    const quickGrid = document.getElementById('quick-access-grid');
    quickGrid.innerHTML = '';
    
    const quickSongs = SONGS.slice(0, 6);
    quickSongs.forEach(song => {
        const div = document.createElement('div');
        div.className = 'quick-card';
        div.innerHTML = `
            <div class="quick-card-cover" style="background-color: ${song.cover}"></div>
            <div class="quick-card-title">${song.title}</div>
            <button class="play-btn-float" title="Play">
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
            </button>
        `;
        // Play song on click
        div.addEventListener('click', (e) => {
            if (e.target.closest('.play-btn-float')) {
                playSongById(song.id);
            } else {
                playSongById(song.id);
            }
        });
        quickGrid.appendChild(div);
    });

    // 2. Populate rails by categories
    populateRail('Indie Pop Sensations', 'Indie Pop', 'indie-pop-rail');
    populateRail('Tamil Blockbuster Beats', 'Tamil Blockbusters', 'tamil-blockbusters-rail');
    populateRail('International Pop Hits', 'International Pop', 'international-pop-rail');

    // 3. Populate All Tracks Table
    const tbody = document.getElementById('all-tracks-tbody');
    renderTrackTableRows(SONGS, tbody, 'all');
}

function populateRail(title, categoryName, railId) {
    const rail = document.getElementById(railId);
    rail.innerHTML = '';
    
    const filtered = SONGS.filter(s => s.category === categoryName).slice(0, 8);
    filtered.forEach(song => {
        const div = document.createElement('div');
        div.className = 'music-card';
        div.innerHTML = `
            <div class="music-card-cover" style="background-color: ${song.cover}">
                <button class="play-btn-float" title="Play">
                    <svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
                </button>
            </div>
            <div class="music-card-title">${song.title}</div>
            <div class="music-card-desc">${song.artist}</div>
        `;
        div.addEventListener('click', (e) => {
            playSongById(song.id);
        });
        rail.appendChild(div);
    });
}

// Render song rows inside tracklist tables
function renderTrackTableRows(tracksArray, tbodyElement, queueType, queueId = null) {
    tbodyElement.innerHTML = '';
    
    if (tracksArray.length === 0) {
        tbodyElement.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted); font-size: 16px;">
                    No tracks in this section yet.
                </td>
            </tr>
        `;
        return;
    }

    tracksArray.forEach((song, idx) => {
        const isCurrentSong = currentTrackIndex >= 0 && activeQueue[currentTrackIndex] && activeQueue[currentTrackIndex].id === song.id;
        const isLiked = likedSongs.includes(song.id);
        const rowClass = `track-row ${isCurrentSong ? 'playing' : ''}`;
        
        const tr = document.createElement('tr');
        tr.className = rowClass;
        tr.dataset.songId = song.id;
        tr.dataset.index = idx;
        
        tr.innerHTML = `
            <td class="col-num">
                <div class="track-index">
                    <span class="index-num">${idx + 1}</span>
                    <svg viewBox="0 0 24 24" class="play-icon-table"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
                </div>
            </td>
            <td class="col-title">
                <div class="title-cell-content">
                    <div class="table-track-cover" style="background-color: ${song.cover}"></div>
                    <div class="table-title-box">
                        <span class="table-title">${song.title}</span>
                        <span class="table-artist">${song.artist}</span>
                    </div>
                </div>
            </td>
            <td class="col-album">${song.album}</td>
            <td class="col-like">
                <button class="like-row-btn ${isLiked ? 'liked' : ''}" title="${isLiked ? 'Remove from Library' : 'Save to Liked Songs'}">
                    <svg viewBox="0 0 24 24"><path fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>
            </td>
            <td class="col-duration">${song.duration}</td>
            <td class="col-actions">
                <button class="action-row-btn" title="More options">
                    <svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
                </button>
            </td>
        `;
        
        // Listeners for rows
        tr.addEventListener('click', (e) => {
            // If user clicked play icon or just the row (excluding action buttons)
            if (!e.target.closest('.like-row-btn') && !e.target.closest('.action-row-btn')) {
                // Set the active queue and play this index
                setPlayQueue(tracksArray, idx);
            }
        });
        
        // Like button handler
        tr.querySelector('.like-row-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleLikeSong(song.id);
        });
        
        // Context menu handler
        tr.querySelector('.action-row-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            openContextMenu(e, song.id);
        });
        
        tbodyElement.appendChild(tr);
    });
}

// Set playback queue and index
function setPlayQueue(queue, index) {
    activeQueue = [...queue];
    currentTrackIndex = index;
    const song = activeQueue[currentTrackIndex];
    
    playTrack(song);
}

// Play song directly by ID
function playSongById(songId) {
    // Try to find the song index in current queue, or default to all songs
    let idx = activeQueue.findIndex(s => s.id === songId);
    if (idx === -1) {
        activeQueue = [...SONGS];
        idx = activeQueue.findIndex(s => s.id === songId);
    }
    setPlayQueue(activeQueue, idx);
}

// ----------------- SEARCH VIEW POPULATION -----------------
function initSearchView() {
    const genreGrid = document.getElementById('genre-grid-container');
    genreGrid.innerHTML = '';
    
    // Dynamic mock search categories
    const categories = [
        { name: "Tamil Blockbusters", color: "#e11a38" },
        { name: "Indie Pop", color: "#1db954" },
        { name: "International Pop", color: "#2d96c8" },
        { name: "Devotional Specials", color: "#e97f12" },
        { name: "Party & Remix", color: "#8d67ab" },
        { name: "Tamil Melodies & Beats", color: "#e8125c" },
        { name: "Acoustic Hits", color: "#777777" },
        { name: "Podcasts & Talk", color: "#006450" }
    ];

    categories.forEach((cat, index) => {
        const div = document.createElement('div');
        div.className = 'genre-card';
        div.style.backgroundColor = cat.color;
        
        // Unsplash abstract geometry cover
        const coverUrl = `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=150&auto=format&fit=crop`;
        
        div.innerHTML = `
            <div class="genre-title">${cat.name}</div>
            <div class="genre-cover" style="background-image: url('${coverUrl}')"></div>
        `;
        
        div.addEventListener('click', () => {
            // Fill search and search automatically
            const keyword = cat.name.split(' ')[0]; // take first word (e.g. "Tamil", "Indie")
            searchInput.value = keyword;
            handleSearch(keyword);
        });
        
        genreGrid.appendChild(div);
    });
}

// Search text filtering handler
function handleSearch(query) {
    const resultsContainer = document.getElementById('search-results-container');
    const genreGrid = document.getElementById('genre-grid-container');
    const tbody = document.getElementById('search-results-tbody');
    
    if (!query.trim()) {
        resultsContainer.style.display = 'none';
        genreGrid.style.display = 'grid';
        return;
    }
    
    resultsContainer.style.display = 'block';
    genreGrid.style.display = 'none';
    
    const cleanQuery = query.toLowerCase().trim();
    const filtered = SONGS.filter(song => {
        return song.title.toLowerCase().includes(cleanQuery) || 
               song.artist.toLowerCase().includes(cleanQuery) ||
               song.category.toLowerCase().includes(cleanQuery) ||
               song.album.toLowerCase().includes(cleanQuery);
    });
    
    renderTrackTableRows(filtered, tbody, 'search');
}

// ----------------- PLAYLIST / LIKED SONGS VIEW -----------------
function renderPlaylistDetailView(playlistId) {
    const titleEl = document.getElementById('playlist-detail-title');
    const descEl = document.getElementById('playlist-detail-desc');
    const coverEl = document.getElementById('playlist-cover-big');
    const countEl = document.getElementById('playlist-song-count');
    const durationEl = document.getElementById('playlist-total-duration');
    const tbody = document.getElementById('playlist-tracks-tbody');
    const deleteBtn = document.getElementById('btn-playlist-delete');
    
    let tracks = [];
    let title = "";
    let desc = "";
    let colorGradient = "linear-gradient(135deg, #450af5 0%, #c4efd9 100%)";
    
    if (playlistId === 'liked') {
        title = "Liked Songs";
        desc = "Your personal library of starred tracks.";
        coverEl.innerHTML = `
            <div class="liked-heart-square" style="width: 100%; height: 100%; border-radius: 0;">
                <svg viewBox="0 0 24 24" style="width: 80px; height: 80px;"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </div>
        `;
        coverEl.style.background = "none";
        deleteBtn.style.display = 'none';
        
        // Find liked tracks
        tracks = SONGS.filter(song => likedSongs.includes(song.id));
    } 
    else {
        // Custom playlist
        const pl = playlists.find(p => p.id === playlistId);
        if (!pl) return;
        
        title = pl.name;
        desc = `A playlist created by Rohit with custom curated tracks.`;
        deleteBtn.style.display = 'block';
        
        // Dynamic gradient based on playlist ID
        const hue = (pl.id * 35) % 360;
        colorGradient = `linear-gradient(135deg, hsl(${hue}, 80%, 40%) 0%, #111111 100%)`;
        
        coverEl.innerHTML = `
            <svg viewBox="0 0 24 24" class="playlist-icon-large"><path fill="currentColor" d="M19 9H2v2h17V9zm0-4H2v2h17V5zM2 15h13v-2H2v2zm15-2v6l5-3-5-3z"/></svg>
        `;
        coverEl.style.background = colorGradient;
        
        // Find tracks belonging to custom playlist
        tracks = pl.tracks.map(tid => SONGS.find(s => s.id === tid)).filter(Boolean);
    }
    
    // Set headers
    titleEl.textContent = title;
    descEl.textContent = desc;
    countEl.textContent = `${tracks.length} ${tracks.length === 1 ? 'song' : 'songs'}`;
    
    // Approximate duration (3m45s per song average)
    const totalMinutes = Math.round((tracks.length * 225) / 60);
    durationEl.textContent = `${totalMinutes} min`;
    
    // Render songs
    renderTrackTableRows(tracks, tbody, 'playlist', playlistId);
}

// ----------------- SIDEBAR PLAYLIST RENDER -----------------
function renderSidebarPlaylists() {
    sidebarPlaylistsList.innerHTML = '';
    
    playlists.forEach(pl => {
        const a = document.createElement('a');
        a.href = '#';
        a.className = 'custom-playlist-item';
        a.dataset.playlistId = pl.id;
        a.textContent = pl.name;
        
        a.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo('playlist', pl.id);
        });
        
        sidebarPlaylistsList.appendChild(a);
    });
}

// Add/Remove songs from likes list
function toggleLikeSong(songId) {
    const index = likedSongs.indexOf(songId);
    let added = false;
    
    if (index === -1) {
        likedSongs.push(songId);
        added = true;
    } else {
        likedSongs.splice(index, 1);
    }
    
    saveLikesToStorage();
    
    // Refilter playlist view if we are on Liked page
    if (currentView === 'playlist' && activePlaylistId === 'liked') {
        renderPlaylistDetailView('liked');
    }
    
    // Update player button state
    const activeSong = currentTrackIndex >= 0 ? activeQueue[currentTrackIndex] : null;
    if (activeSong && activeSong.id === songId) {
        updateLikeButtonState(added);
    }
    
    // Re-render current page tables to ensure liked icons match state
    refreshAllSongRowsLikedStates();
}

function refreshAllSongRowsLikedStates() {
    document.querySelectorAll('.track-row').forEach(row => {
        const id = parseInt(row.dataset.songId);
        const likeBtn = row.querySelector('.like-row-btn');
        if (likeBtn) {
            const isLiked = likedSongs.includes(id);
            if (isLiked) {
                likeBtn.classList.add('liked');
                likeBtn.querySelector('path').setAttribute('fill', 'currentColor');
                likeBtn.setAttribute('title', 'Remove from Library');
            } else {
                likeBtn.classList.remove('liked');
                likeBtn.querySelector('path').setAttribute('fill', 'none');
                likeBtn.setAttribute('title', 'Save to Liked Songs');
            }
        }
    });
}

function updateLikeButtonState(isLiked) {
    if (isLiked) {
        btnPlayerLike.classList.add('liked');
        btnPlayerLike.querySelector('.heart-liked').style.display = 'block';
        btnPlayerLike.querySelector('.heart-unliked').style.display = 'none';
        btnPlayerLike.setAttribute('title', 'Remove from Liked Songs');
    } else {
        btnPlayerLike.classList.remove('liked');
        btnPlayerLike.querySelector('.heart-liked').style.display = 'none';
        btnPlayerLike.querySelector('.heart-unliked').style.display = 'block';
        btnPlayerLike.setAttribute('title', 'Add to Liked Songs');
    }
}

// Create custom playlist
function createPlaylist(name) {
    if (!name.trim()) return;
    
    const newId = Date.now();
    playlists.push({
        id: newId,
        name: name.trim(),
        tracks: []
    });
    
    savePlaylistsToStorage();
    renderSidebarPlaylists();
    navigateTo('playlist', newId);
}

function deletePlaylist(playlistId) {
    playlists = playlists.filter(p => p.id !== playlistId);
    savePlaylistsToStorage();
    renderSidebarPlaylists();
    navigateTo('home');
}

function addSongToPlaylist(songId, playlistId) {
    const pl = playlists.find(p => p.id === playlistId);
    if (!pl) return;
    
    // Avoid duplicates
    if (!pl.tracks.includes(songId)) {
        pl.tracks.push(songId);
        savePlaylistsToStorage();
        
        // If viewing this playlist currently, update row lists
        if (currentView === 'playlist' && activePlaylistId === playlistId) {
            renderPlaylistDetailView(playlistId);
        }
        showToast(`Added to "${pl.name}"`);
    } else {
        showToast(`Already in "${pl.name}"`);
    }
}

// Helper to show brief Spotify-like toast notifications
function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notification';
        toast.style.cssText = `
            position: fixed;
            bottom: 110px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #2e77d0;
            color: #fff;
            padding: 12px 24px;
            border-radius: 4px;
            font-size: 14px;
            font-weight: 700;
            z-index: 2000;
            pointer-events: none;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            opacity: 0;
            transition: opacity 0.2s ease, transform 0.2s ease;
        `;
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(10px)';
    }, 2500);
}

// ----------------- AUDIO PLAYER CORE -----------------
function playTrack(song) {
    if (!song) return;
    
    // Set audio source
    audio.src = song.url;
    audio.load();
    
    // Attempt playback
    audio.play().then(() => {
        isPlaying = true;
        btnPlayPause.querySelector('.play-svg').style.display = 'none';
        btnPlayPause.querySelector('.pause-svg').style.display = 'block';
        
        // Spin album cover
        currentTrackCover.classList.add('playing');
        
        // Update document page title
        document.title = `${song.title} • Isaify`;
        
        // If visualizer is active, update
        if (isVisualizerActive) {
            visualizerTrackCover.style.backgroundImage = `url('${song.cover}')`;
            visualizerTrackCover.style.backgroundColor = song.cover;
            visualizerTrackTitle.textContent = song.title;
            visualizerTrackArtist.textContent = song.artist;
            // update visualizer glow background
            visualizerGlow.style.background = `radial-gradient(circle at center, hsla(${song.coverHue}, 75%, 25%, 0.2) 0%, transparent 60%)`;
        }
    }).catch(err => {
        console.error("Playback block or error", err);
        isPlaying = false;
        btnPlayPause.querySelector('.play-svg').style.display = 'block';
        btnPlayPause.querySelector('.pause-svg').style.display = 'none';
        currentTrackCover.classList.remove('playing');
    });

    updatePlayerUI();
    highlightPlayingRow();
    if (isQueueOpen) renderQueueView();
}

function togglePlayPause() {
    if (currentTrackIndex === -1) {
        // Start playing from first track
        if (activeQueue.length > 0) {
            setPlayQueue(activeQueue, 0);
        }
        return;
    }
    
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        btnPlayPause.querySelector('.play-svg').style.display = 'block';
        btnPlayPause.querySelector('.pause-svg').style.display = 'none';
        currentTrackCover.classList.remove('playing');
    } else {
        audio.play().then(() => {
            isPlaying = true;
            btnPlayPause.querySelector('.play-svg').style.display = 'none';
            btnPlayPause.querySelector('.pause-svg').style.display = 'block';
            currentTrackCover.classList.add('playing');
        }).catch(err => console.error("Play failed", err));
    }
    highlightPlayingRow();
}

function nextSong() {
    if (activeQueue.length === 0) return;

    // Drain manual queue first (songs added via Add to Queue)
    if (manualQueue.length > 0) {
        const nextSong = manualQueue.shift();
        // Find it in activeQueue or keep index and just play it
        const idx = activeQueue.findIndex(s => s.id === nextSong.id);
        if (idx !== -1) {
            currentTrackIndex = idx;
        } else {
            // Inject at next position
            activeQueue.splice(currentTrackIndex + 1, 0, nextSong);
            currentTrackIndex = currentTrackIndex + 1;
        }
        playTrack(activeQueue[currentTrackIndex]);
        if (isQueueOpen) renderQueueView();
        return;
    }

    if (isShuffle) {
        currentTrackIndex = Math.floor(Math.random() * activeQueue.length);
    } else {
        currentTrackIndex = (currentTrackIndex + 1) % activeQueue.length;
    }
    
    playTrack(activeQueue[currentTrackIndex]);
}

function prevSong() {
    if (activeQueue.length === 0) return;
    
    // If track has been playing for more than 3 seconds, restart it
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    
    if (isShuffle) {
        currentTrackIndex = Math.floor(Math.random() * activeQueue.length);
    } else {
        currentTrackIndex = currentTrackIndex - 1;
        if (currentTrackIndex < 0) {
            currentTrackIndex = activeQueue.length - 1; // loop back to end
        }
    }
    
    playTrack(activeQueue[currentTrackIndex]);
}

// ----------------- PLAYER EVENT HANDLING & UI -----------------
function setupPlayerEventListeners() {
    // Time updating slider fills
    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const current = audio.currentTime;
            const duration = audio.duration;
            const percentage = (current / duration) * 100;
            
            progressRange.value = percentage;
            progressRangeFill.style.width = `${percentage}%`;
            currentTimeLabel.textContent = formatTime(current);
        }
    });

    // Loaded metadata sets duration totals
    audio.addEventListener('loadedmetadata', () => {
        totalTimeLabel.textContent = formatTime(audio.duration);
        
        // Dynamically assign actual track durations to the database record!
        const activeSong = activeQueue[currentTrackIndex];
        if (activeSong) {
            activeSong.duration = formatTime(audio.duration);
            // Refresh table cells
            document.querySelectorAll(`.track-row[data-song-id="${activeSong.id}"]`).forEach(row => {
                const durationCell = row.querySelector('.col-duration');
                if (durationCell) durationCell.textContent = activeSong.duration;
            });
        }
    });

    // Auto-next track trigger on play end
    audio.addEventListener('ended', () => {
        if (repeatMode === 'one') {
            audio.currentTime = 0;
            audio.play().catch(e => console.error(e));
        } else if (repeatMode === 'all') {
            nextSong();
        } else {
            // none: play next, but stop if we loop back to index 0
            if (currentTrackIndex < activeQueue.length - 1) {
                nextSong();
            } else {
                isPlaying = false;
                btnPlayPause.querySelector('.play-svg').style.display = 'block';
                btnPlayPause.querySelector('.pause-svg').style.display = 'none';
                currentTrackCover.classList.remove('playing');
                audio.currentTime = 0;
            }
        }
    });

    // Progress Bar slide tracking
    progressRange.addEventListener('input', () => {
        if (audio.duration) {
            const percentage = progressRange.value;
            const newTime = (percentage / 100) * audio.duration;
            audio.currentTime = newTime;
            progressRangeFill.style.width = `${percentage}%`;
            currentTimeLabel.textContent = formatTime(newTime);
        }
    });

    // Volume range slider controls
    volumeRange.addEventListener('input', () => {
        const vol = volumeRange.value;
        audio.volume = vol / 100;
        volumeRangeFill.style.width = `${vol}%`;
        
        if (vol == 0) {
            btnVolumeMute.querySelector('.vol-mute').style.display = 'block';
            btnVolumeMute.querySelector('.vol-high').style.display = 'none';
        } else {
            btnVolumeMute.querySelector('.vol-mute').style.display = 'none';
            btnVolumeMute.querySelector('.vol-high').style.display = 'block';
        }
    });

    // Mute/Unmute volume click
    btnVolumeMute.addEventListener('click', () => {
        if (audio.muted) {
            audio.muted = false;
            btnVolumeMute.querySelector('.vol-mute').style.display = 'none';
            btnVolumeMute.querySelector('.vol-high').style.display = 'block';
            volumeRange.value = audio.volume * 100;
            volumeRangeFill.style.width = `${audio.volume * 100}%`;
        } else {
            audio.muted = true;
            btnVolumeMute.querySelector('.vol-mute').style.display = 'block';
            btnVolumeMute.querySelector('.vol-high').style.display = 'none';
            volumeRangeFill.style.width = `0%`;
        }
    });

    // Keyboard Hotkeys
    document.addEventListener('keydown', (e) => {
        // Only trigger keys if they aren't typing in inputs
        if (document.activeElement.tagName === 'INPUT') return;
        
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlayPause();
        } else if (e.code === 'ArrowRight' && e.ctrlKey) {
            e.preventDefault();
            nextSong();
        } else if (e.code === 'ArrowLeft' && e.ctrlKey) {
            e.preventDefault();
            prevSong();
        }
    });
}

function updatePlayerUI() {
    const song = currentTrackIndex >= 0 ? activeQueue[currentTrackIndex] : null;
    
    if (!song) {
        currentTrackTitle.textContent = "Select a track";
        currentTrackArtist.textContent = "to start listening";
        currentTrackCover.style.backgroundImage = 'none';
        currentTrackCover.style.backgroundColor = 'var(--bg-card)';
        updateLikeButtonState(false);
        return;
    }
    
    // Set current text info
    currentTrackTitle.textContent = song.title;
    currentTrackArtist.textContent = song.artist;
    currentTrackCover.style.backgroundImage = `url('${song.cover}')`;
    currentTrackCover.style.backgroundColor = song.cover;
    
    // Handle scrolling text wrapper if too long
    if (song.title.length > 22) {
        currentTrackTitle.classList.add('scroll-text');
    } else {
        currentTrackTitle.classList.remove('scroll-text');
    }

    // Liked heart updater
    updateLikeButtonState(likedSongs.includes(song.id));
    
    // Dynamic Ambient Theme Glow: Sets gradient based on song hue
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.backgroundImage = `linear-gradient(to bottom, hsla(${song.coverHue}, 45%, 15%, 0.9) 0%, var(--bg-black) 40%, var(--bg-black) 100%)`;
    }
}

function highlightPlayingRow() {
    // Remove active styles on all rows
    document.querySelectorAll('.track-row').forEach(row => {
        row.classList.remove('playing');
        
        // Reset row indexes text vs play button icons
        const playIcon = row.querySelector('.play-icon-table');
        const numLabel = row.querySelector('.index-num');
        if (playIcon && numLabel) {
            playIcon.style.display = 'none';
            numLabel.style.display = 'block';
        }
    });
    
    const activeSong = currentTrackIndex >= 0 ? activeQueue[currentTrackIndex] : null;
    if (!activeSong) return;
    
    // Highlight all rows in viewport matching current song ID
    document.querySelectorAll(`.track-row[data-song-id="${activeSong.id}"]`).forEach(row => {
        row.classList.add('playing');
        
        const numLabel = row.querySelector('.index-num');
        const playIcon = row.querySelector('.play-icon-table');
        if (numLabel && playIcon) {
            if (isPlaying) {
                // Spotify uses a tiny dancing equaliser animation, or green play indicator
                // We'll hide the index and show the play icon
                numLabel.style.display = 'none';
                playIcon.style.display = 'block';
                // Show pause icon inside table play
                playIcon.innerHTML = `<path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
            } else {
                numLabel.style.display = 'block';
                playIcon.style.display = 'none';
            }
        }
    });

    // Update play button icons inside details headers too
    const headerPlayBtn = document.getElementById('btn-playlist-play');
    if (headerPlayBtn) {
        if (isPlaying) {
            headerPlayBtn.querySelector('.play-svg').style.display = 'none';
            headerPlayBtn.querySelector('.pause-svg').style.display = 'block';
        } else {
            headerPlayBtn.querySelector('.play-svg').style.display = 'block';
            headerPlayBtn.querySelector('.pause-svg').style.display = 'none';
        }
    }
}

// Convert seconds to standard track timer duration format (M:SS)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// ----------------- EVENT LISTENERS ROUTINES -----------------
function setupEventListeners() {
    // Sidebar items
    document.getElementById('nav-home').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('home');
    });
    document.getElementById('nav-search').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('search');
    });
    document.getElementById('nav-library').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('home'); // Defaults home (has library data)
    });
    document.getElementById('link-liked-songs').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('playlist', 'liked');
    });

    // Back Forward Arrows navigation
    btnHistoryBack.addEventListener('click', goBack);
    btnHistoryForward.addEventListener('click', goForward);

    // Search Keyup
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });

    // Play/Pause Main Buttons Click
    btnPlayPause.addEventListener('click', togglePlayPause);
    btnPrev.addEventListener('click', prevSong);
    btnNext.addEventListener('click', nextSong);

    // Shuffle state click toggle
    btnShuffle.addEventListener('click', () => {
        isShuffle = !isShuffle;
        btnShuffle.classList.toggle('active', isShuffle);
        showToast(isShuffle ? "Shuffle on" : "Shuffle off");
    });

    // Repeat mode toggling
    btnRepeat.addEventListener('click', () => {
        const badge = btnRepeat.querySelector('.repeat-badge-one');
        if (repeatMode === 'none') {
            repeatMode = 'all';
            btnRepeat.classList.add('active');
            badge.style.display = 'none';
            showToast("Repeat all");
        } else if (repeatMode === 'all') {
            repeatMode = 'one';
            btnRepeat.classList.add('active');
            badge.style.display = 'flex';
            showToast("Repeat track");
        } else {
            repeatMode = 'none';
            btnRepeat.classList.remove('active');
            badge.style.display = 'none';
            showToast("Repeat off");
        }
    });

    // Header Playlist Action play
    const headerPlayBtn = document.getElementById('btn-playlist-play');
    if (headerPlayBtn) {
        headerPlayBtn.addEventListener('click', () => {
            if (currentView === 'playlist') {
                let listTracks = [];
                if (activePlaylistId === 'liked') {
                    listTracks = SONGS.filter(s => likedSongs.includes(s.id));
                } else {
                    const pl = playlists.find(p => p.id === activePlaylistId);
                    if (pl) listTracks = pl.tracks.map(tid => SONGS.find(s => s.id === tid)).filter(Boolean);
                }
                
                if (listTracks.length > 0) {
                    // Check if current playing belongs to this list already, if so toggle play
                    const activeSong = currentTrackIndex >= 0 ? activeQueue[currentTrackIndex] : null;
                    const matchesCurrentList = activeSong && listTracks.some(t => t.id === activeSong.id);
                    
                    if (matchesCurrentList) {
                        togglePlayPause();
                    } else {
                        setPlayQueue(listTracks, 0);
                    }
                } else {
                    showToast("No tracks to play!");
                }
            }
        });
    }

    // Header Playlist Delete
    document.getElementById('btn-playlist-delete').addEventListener('click', () => {
        if (currentView === 'playlist' && activePlaylistId !== 'liked') {
            if (confirm("Are you sure you want to delete this playlist?")) {
                deletePlaylist(activePlaylistId);
            }
        }
    });

    // Modal Triggers
    const openCreateModal = () => {
        createPlaylistModal.classList.add('active');
        playlistNameInput.value = '';
        playlistNameInput.focus();
    };
    
    document.getElementById('btn-create-playlist-sidebar').addEventListener('click', openCreateModal);
    
    // Close Modal actions
    const closeModal = () => createPlaylistModal.classList.remove('active');
    btnCloseModal.addEventListener('click', closeModal);
    btnCancelModal.addEventListener('click', closeModal);
    
    // Save playlist
    btnSavePlaylist.addEventListener('click', () => {
        const name = playlistNameInput.value.trim();
        if (name) {
            createPlaylist(name);
            closeModal();
        }
    });

    // Save on hitting Enter
    playlistNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const name = playlistNameInput.value.trim();
            if (name) {
                createPlaylist(name);
                closeModal();
            }
        }
    });

    // Closing context menu on body clicks
    document.body.addEventListener('click', () => {
        songContextMenu.style.display = 'none';
    });
    
    window.addEventListener('resize', () => {
        songContextMenu.style.display = 'none';
    });

    // Like player button
    btnPlayerLike.addEventListener('click', () => {
        if (currentTrackIndex >= 0 && activeQueue[currentTrackIndex]) {
            toggleLikeSong(activeQueue[currentTrackIndex].id);
        }
    });

    // Visualizer overlay controls
    btnToggleVisualizer.addEventListener('click', openFullScreenVisualizer);
    btnCloseVisualizer.addEventListener('click', closeFullScreenVisualizer);

    // Queue toggle button — opens/closes the queue view
    document.getElementById('btn-toggle-queue').addEventListener('click', () => {
        if (isQueueOpen) {
            // Go back to previous non-queue view
            navigateTo('home');
        } else {
            navigateTo('queue');
        }
    });

    // Clear Queue button
    document.getElementById('btn-clear-queue').addEventListener('click', () => {
        manualQueue = [];
        showToast('Queue cleared');
        renderQueueView();
    });

    // Context menu: Add to Queue
    document.getElementById('context-add-to-queue').addEventListener('click', (e) => {
        e.stopPropagation();
        if (contextMenuSongId !== null) {
            addToQueue(contextMenuSongId);
        }
        songContextMenu.style.display = 'none';
    });
}

// ----------------- QUEUE MANAGEMENT -----------------
function addToQueue(songId) {
    const song = SONGS.find(s => s.id === songId);
    if (!song) return;
    manualQueue.push(song);
    showToast(`Added "${song.title}" to queue`);
    // Refresh queue view if it's open
    if (isQueueOpen) renderQueueView();
}

function renderQueueView() {
    const nowPlayingTbody = document.getElementById('queue-now-playing-tbody');
    const nextTbody = document.getElementById('queue-next-tbody');

    // --- Now Playing row ---
    nowPlayingTbody.innerHTML = '';
    const currentSong = currentTrackIndex >= 0 ? activeQueue[currentTrackIndex] : null;
    if (currentSong) {
        const tr = document.createElement('tr');
        tr.className = 'track-row playing';
        tr.dataset.songId = currentSong.id;
        tr.innerHTML = `
            <td class="col-num">
                <div class="track-index">
                    <svg viewBox="0 0 24 24" style="width:18px;height:18px;color:var(--spotify-green)">
                        <path fill="currentColor" d="M8 5v14l11-7z"/>
                    </svg>
                </div>
            </td>
            <td class="col-title">
                <div class="title-cell-content">
                    <div class="table-track-cover" style="background-color:${currentSong.cover}"></div>
                    <div class="table-title-box">
                        <span class="table-title" style="color:var(--spotify-green)">${currentSong.title}</span>
                        <span class="table-artist">${currentSong.artist}</span>
                    </div>
                </div>
            </td>
            <td class="col-album">${currentSong.album}</td>
            <td class="col-like"></td>
            <td class="col-duration">${currentSong.duration}</td>
            <td class="col-actions"></td>
        `;
        nowPlayingTbody.appendChild(tr);
    } else {
        nowPlayingTbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-muted)">Nothing playing yet.</td></tr>`;
    }

    // --- Next in Queue rows ---
    nextTbody.innerHTML = '';

    // Merge: manual queue first, then upcoming tracks from activeQueue
    const upcomingManual = [...manualQueue];
    const upcomingFromQueue = currentTrackIndex >= 0
        ? activeQueue.slice(currentTrackIndex + 1)
        : [];

    const allNext = [...upcomingManual, ...upcomingFromQueue];

    if (allNext.length === 0) {
        nextTbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-muted)">Queue is empty. Right-click a song and choose "Add to Queue".</td></tr>`;
        return;
    }

    allNext.forEach((song, idx) => {
        const isManual = idx < upcomingManual.length;
        const tr = document.createElement('tr');
        tr.className = 'track-row';
        tr.dataset.songId = song.id;

        tr.innerHTML = `
            <td class="col-num">
                <div class="track-index">
                    <span class="index-num">${idx + 1}</span>
                    <svg viewBox="0 0 24 24" class="play-icon-table" style="display:none;"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
                </div>
            </td>
            <td class="col-title">
                <div class="title-cell-content">
                    <div class="table-track-cover" style="background-color:${song.cover}">
                        ${isManual ? '<div style="position:absolute;top:2px;left:2px;background:var(--spotify-green);border-radius:2px;font-size:8px;font-weight:800;color:#000;padding:1px 4px;line-height:1.2;">Q</div>' : ''}
                    </div>
                    <div class="table-title-box">
                        <span class="table-title">${song.title}</span>
                        <span class="table-artist">${song.artist}</span>
                    </div>
                </div>
            </td>
            <td class="col-album">${song.album}</td>
            <td class="col-like"></td>
            <td class="col-duration">${song.duration}</td>
            <td class="col-actions">
                ${isManual ? `<button class="action-row-btn remove-from-queue-btn" data-queue-idx="${idx}" title="Remove from queue" style="color:var(--text-muted);">
                    <svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>` : ''}
            </td>
        `;

        // Click row to play that track
        tr.addEventListener('click', (e) => {
            if (e.target.closest('.remove-from-queue-btn')) return;
            if (isManual) {
                // Remove this and all before it from manual queue, then play
                manualQueue.splice(0, idx + 1);
                playSongById(song.id);
            } else {
                const queueOffset = idx - upcomingManual.length;
                setPlayQueue(activeQueue, currentTrackIndex + 1 + queueOffset);
            }
            renderQueueView();
        });

        // Remove-from-queue X button
        const removeBtn = tr.querySelector('.remove-from-queue-btn');
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const queueIdx = parseInt(removeBtn.dataset.queueIdx);
                manualQueue.splice(queueIdx, 1);
                renderQueueView();
                showToast('Removed from queue');
            });
        }

        nextTbody.appendChild(tr);
    });
}

// ----------------- DYNAMIC CONTEXT MENUS -----------------
function openContextMenu(event, songId) {
    event.preventDefault();
    contextMenuSongId = songId;
    
    const isLiked = likedSongs.includes(songId);
    contextLikeText.textContent = isLiked ? "Remove from Library" : "Save to Liked Songs";
    
    // Clear & Populate context playlists submenu
    playlistSubmenuList.innerHTML = '';
    
    if (playlists.length === 0) {
        playlistSubmenuList.innerHTML = `<div class="submenu-item" style="color: var(--text-muted);">No playlists created</div>`;
    } else {
        playlists.forEach(pl => {
            const div = document.createElement('div');
            div.className = 'submenu-item';
            div.textContent = pl.name;
            div.addEventListener('click', () => {
                addSongToPlaylist(songId, pl.id);
                songContextMenu.style.display = 'none';
            });
            playlistSubmenuList.appendChild(div);
        });
    }

    // Context menu location sizing
    songContextMenu.style.display = 'block';
    
    const menuWidth = songContextMenu.offsetWidth || 180;
    const menuHeight = songContextMenu.offsetHeight || 100;
    
    let left = event.clientX;
    let top = event.clientY;
    
    // Check edge bounds
    if (left + menuWidth > window.innerWidth) {
        left = window.innerWidth - menuWidth - 10;
    }
    if (top + menuHeight > window.innerHeight) {
        top = window.innerHeight - menuHeight - 10;
    }
    
    songContextMenu.style.left = `${left}px`;
    songContextMenu.style.top = `${top}px`;
}

// Global context menu intercept for table rows
document.addEventListener('contextmenu', (e) => {
    const row = e.target.closest('.track-row');
    if (row) {
        const id = parseInt(row.dataset.songId);
        openContextMenu(e, id);
    }
});

// ----------------- FLOATING VISUALIZER -----------------
function openFullScreenVisualizer() {
    const song = currentTrackIndex >= 0 ? activeQueue[currentTrackIndex] : null;
    if (!song) {
        showToast("Play a song first to open the visualizer!");
        return;
    }
    
    isVisualizerActive = true;
    visualizerScreen.classList.add('active');
    
    // Set elements
    visualizerTrackCover.style.backgroundImage = `url('${song.cover}')`;
    visualizerTrackCover.style.backgroundColor = song.cover;
    visualizerTrackTitle.textContent = song.title;
    visualizerTrackArtist.textContent = song.artist;
    visualizerGlow.style.background = `radial-gradient(circle at center, hsla(${song.coverHue}, 75%, 25%, 0.2) 0%, transparent 60%)`;

    // Populate visualizer bars
    visualizerBarsContainer.innerHTML = '';
    const barCount = 40;
    const bars = [];
    
    for (let i = 0; i < barCount; i++) {
        const bar = document.createElement('div');
        bar.className = 'visualizer-bar';
        visualizerBarsContainer.appendChild(bar);
        bars.push(bar);
    }
    
    // Animation loop (simulates frequency spectrum matching the playback beat)
    let angle = 0;
    const draw = () => {
        if (!isVisualizerActive) return;
        
        angle += 0.05;
        bars.forEach((bar, idx) => {
            // Combine multiple sine waves with random noise to simulate real music frequency responses
            let height = 4;
            if (isPlaying) {
                const baseFactor = Math.sin(angle + idx * 0.15) * 15;
                const noise = Math.random() * 8;
                const indexFactor = (idx < barCount / 2) ? (idx / (barCount / 2)) : ((barCount - idx) / (barCount / 2));
                height = 5 + Math.abs(baseFactor * indexFactor) + noise;
            }
            
            bar.style.height = `${height}px`;
            // Color shifts based on current song hues
            bar.style.backgroundColor = `hsla(${(song.coverHue + idx * 4) % 360}, 85%, 55%, 0.95)`;
        });
        
        // Album cover pulses slightly on bass beats
        if (isPlaying) {
            const beatPulse = 1 + Math.abs(Math.sin(angle * 2)) * 0.03;
            visualizerTrackCover.style.transform = `scale(${beatPulse})`;
        } else {
            visualizerTrackCover.style.transform = 'scale(1)';
        }
        
        visualizerAnimationId = requestAnimationFrame(draw);
    };
    
    draw();
}

function closeFullScreenVisualizer() {
    isVisualizerActive = false;
    visualizerScreen.classList.remove('active');
    if (visualizerAnimationId) {
        cancelAnimationFrame(visualizerAnimationId);
    }
}
