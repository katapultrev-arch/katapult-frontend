
console.log("Katapult Streaming Connected!");

const API_URL = "https://katapult-music.onrender.com/api/music/";

document.addEventListener("DOMContentLoaded", () => {
    const songList = document.getElementById("songList");
    const audioPlayer = document.getElementById("audioPlayer");
    const nowPlaying = document.getElementById("nowPlaying");

    async function loadMusic() {
        songList.textContent = "Loading approved songs...";

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Server error: " + response.status);
            }

            const data = await response.json();
            const songs = Array.isArray(data) ? data : data.results;

            if (!Array.isArray(songs)) {
                throw new Error("Unexpected music data.");
            }

            songList.innerHTML = "";

            if (songs.length === 0) {
                songList.textContent = "No approved songs yet.";
                return;
            }

            songs.forEach(song => {
                const card = document.createElement("div");
                card.style.cssText =
                    "background:#171717;padding:16px;margin:12px 0;border-radius:12px;";

                const title = document.createElement("h3");
                title.textContent = song.title || "Untitled";
                title.style.color = "#ff6b00";

                const artist = document.createElement("p");
                artist.textContent = "Artist: " + (song.artist ?? "Unknown");

                const playButton = document.createElement("button");
                playButton.textContent = "▶ Play";
                playButton.style.cssText =
                    "background:#ff6b00;color:white;border:0;padding:12px 24px;border-radius:25px;margin-top:12px;";

                playButton.addEventListener("click", () => {
                    if (!song.audio) {
                        nowPlaying.textContent = "Audio file unavailable.";
                        return;
                    }

                    audioPlayer.src = song.audio;
                    nowPlaying.textContent = "Now playing: " + song.title;
                    audioPlayer.play().catch(() => {
                        nowPlaying.textContent =
                            "Press Play on the audio player to start.";
                    });
                });

                card.appendChild(title);
                card.appendChild(artist);
                card.appendChild(playButton);
                songList.appendChild(card);
            });

        } catch (error) {
            console.error("Katapult error:", error);
            songList.textContent =
                "Unable to load songs. Please check the music server.";
        }
    }

    loadMusic();
});
