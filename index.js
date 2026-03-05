#!/usr/bin/env node

const { exec } = require('child_process');

const sounds = {
  applause: () => beep(3, 150),
  rimshot: () => beep(2, 100),
  crickets: () => beep(5, 50),
  fail: () => beep(1, 500),
  wow: () => beep(2, 200)
};

function beep(times, delay) {
  let count = 0;
  const interval = setInterval(() => {
    process.stdout.write('\x07');
    count++;
    if (count >= times) clearInterval(interval);
  }, delay);
}

function playSystemSound(soundName) {
  const platform = process.platform;
  
  // Try system sounds based on platform
  if (platform === 'darwin') {
    const sounds = {
      applause: '/System/Library/Sounds/Glass.aiff',
      rimshot: '/System/Library/Sounds/Ping.aiff',
      crickets: '/System/Library/Sounds/Morse.aiff',
      fail: '/System/Library/Sounds/Basso.aiff',
      wow: '/System/Library/Sounds/Hero.aiff'
    };
    exec(`afplay "${sounds[soundName] || '/System/Library/Sounds/Ping.aiff'}"`);
  } else if (platform === 'linux') {
    // Use beep patterns on Linux
    const patterns = {
      applause: 'beep -f 1000 -n -f 1200 -n -f 1400',
      rimshot: 'beep -f 800 -l 100 -n -f 600 -l 200',
      crickets: 'beep -f 2000 -l 50 -n -f 2200 -l 50 -n -f 2000 -l 50',
      fail: 'beep -f 300 -l 500',
      wow: 'beep -f 500 -n -f 700 -n -f 900'
    };
    exec(patterns[soundName] || 'beep');
  } else {
    // Fallback to console beep
    console.log(`Playing: ${soundName}`);
    sounds[soundName] ? sounds[soundName]() : beep(1, 100);
  }
}

const soundName = process.argv[2];

if (!soundName || !sounds[soundName]) {
  console.log('🎵 BOOP - Simple Soundboard CLI');
  console.log('');
  console.log('Usage: node index.js <sound>');
  console.log('');
  console.log('Available sounds:');
  console.log('  applause  - Applause!');
  console.log('  rimshot   - Ba-dum-tss!');
  console.log('  crickets  - Chirp chirp...');
  console.log('  fail      - Sad trombone');
  console.log('  wow       - Wow!');
  process.exit(1);
}

console.log(`🔊 Playing: ${soundName}`);
playSystemSound(soundName);
