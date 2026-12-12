// Runs on Netlify before each publish: lists every song in room/media/music and writes playlist.json for the site radio.
// Song title comes from the file name: "01-Power-On_the_Grid.mp3" shows as "Power On the Grid". Files play in name order.
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'room', 'media', 'music');
const songs = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter(f => /\.(mp3|m4a|aac|ogg|wav)$/i.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  .map(f => ({ title: f.replace(/\.[^.]+$/, '').replace(/^\d+[\s._-]*/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() || f, file: f }));
fs.writeFileSync(path.join(dir, 'playlist.json'), JSON.stringify(songs, null, 1) + '\n');
console.log(`site radio: ${songs.length} song(s)`, songs.map(s => s.title).join(' | '));
