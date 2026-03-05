# 🎵 BOOP - Simple Soundboard CLI

A minimal soundboard CLI that plays sound effects from your terminal.

## Install

```bash
cd /home/money/.openclaw/playalegion/workspace/builds/2026-03-05-project6
npm install
```

Or install globally:

```bash
npm link
```

## Usage

```bash
# Direct node
node index.js applause
node index.js rimshot
node index.js crickets
node index.js fail
node index.js wow

# If installed globally
boop applause
boop rimshot
```

## Available Sounds

| Sound | Description |
|-------|-------------|
| `applause` | Applause effect |
| `rimshot` | Ba-dum-tss! |
| `crickets` | Awkward silence |
| `fail` | Sad trombone |
| `wow` | Amazement! |

## Platform Support

- **macOS**: Uses built-in system sounds via `afplay`
- **Linux**: Uses `beep` command (install with `sudo apt install beep`)
- **Windows/Other**: Falls back to console beep

## License

MIT
