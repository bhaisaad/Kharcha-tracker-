# Learning Part 1: video edit project

Source for the YouTube video built from the ElevenLabs voiceover
`learning_part_1 (Natural Clear Educator, eleven_v4)`.

The voiceover, audio mixes and rendered MP4 are not in git because they are too large.

## Pipeline
1. `audio/chunks.py`: transcribe the voiceover in speech chunks (faster-whisper, large-v3-turbo).
2. `audio/cut.py`: trim the silences between sentences, then write `map.json` (old time to new time).
   Loudness is normalised to -14 LUFS with ffmpeg (highpass, +8.6 dB, limiter).
3. `audio/captions.txt`: corrected Hindi caption text, one line per chunk. It is turned into `cues.json` and `captions_hindi.srt`.
4. `render/`: canvas motion graphics (all illustrations drawn in code).
   `node render/drive.js preview <t1,t2,...> <outdir>` writes preview frames.
   `node render/drive.js render <startFrame> <endFrame> <out.mp4>` renders a range at 30 fps (run 4 in parallel, then concat).
5. `audio/music.py`: an original synthesized music bed and whoosh/chime SFX, ducked under the voice, written to `final_mix.wav`.

Fonts: Mukta and Baloo 2 (SIL Open Font License).
