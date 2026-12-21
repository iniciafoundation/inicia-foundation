/** Own electronic arrangements of public-domain tunes (J. Pierpont, «Jingle Bells»; M. Leontovych, «Shchedryk»). */
const TRACKS = ["1-jingle", "2-shchedryk", "3-jingle-dinamico"].map(name => `/assets/music/${name}.mp3`);
let player: HTMLAudioElement | null = null;
let track = 0;

/** Plays the three tunes one after another, in a loop. Call from a click so the browser allows sound. */
export function startMusic(): void {
  if (!player) {
    const audio = new Audio();
    audio.addEventListener("ended", () => { track = (track + 1) % TRACKS.length; audio.src = TRACKS[track]; void audio.play().catch(() => {}); });
    player = audio;
  }
  track = 0;
  player.src = TRACKS[0];
  void player.play().catch(() => {});
}

export const pauseMusic = () => player?.pause();
export const resumeMusic = () => void player?.play().catch(() => {});
