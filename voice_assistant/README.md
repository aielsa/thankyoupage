# Voice Assistant with Hotkey Activation

A Python-based voice assistant that uses a keyboard hotkey to toggle microphone recording. Your voice is transcribed using OpenAI Whisper and processed by GPT, with optional audio response and a web page display.

## Features

- **Hotkey Toggle**: Press `Ctrl+Shift+V` (configurable) to start/stop recording
- **Speech-to-Text**: Uses OpenAI Whisper for accurate transcription
- **AI Response**: Powered by GPT-4o (configurable)
- **Text-to-Speech**: Optional audio response using OpenAI TTS
- **Response Page**: Opens a styled HTML page with your conversation

## Installation

### 1. Install Python Dependencies

```bash
cd voice_assistant
pip install -r requirements.txt
```

### 2. Set Your OpenAI API Key

**Option A: Environment Variable (Recommended)**
```bash
# Linux/macOS
export OPENAI_API_KEY='your-api-key-here'

# Windows
set OPENAI_API_KEY=your-api-key-here
```

**Option B: Config File**
Add to `config.json`:
```json
{
  "openai_api_key": "your-api-key-here"
}
```

### 3. Audio Requirements (Linux)

On Linux, you may need to install PortAudio:
```bash
# Ubuntu/Debian
sudo apt-get install portaudio19-dev

# Fedora
sudo dnf install portaudio-devel

# Arch
sudo pacman -S portaudio
```

## Usage

### Start the Voice Assistant

```bash
python voice_assistant.py
```

### Using the Assistant

1. **Press `Ctrl+Shift+V`** to start recording
2. **Speak your question** clearly into the microphone
3. **Press `Ctrl+Shift+V` again** to stop recording
4. Wait for processing:
   - Audio is transcribed via Whisper
   - Response is generated via GPT
   - Audio response plays (if enabled)
   - Response page opens in browser
5. **Press `Ctrl+C`** to exit the assistant

## Configuration

Edit `config.json` to customize:

```json
{
  "hotkey": "<ctrl>+<shift>+v",    // Keyboard shortcut
  "sample_rate": 16000,             // Audio sample rate
  "channels": 1,                    // Mono audio
  "openai_model": "gpt-4o",         // Chat model
  "whisper_model": "whisper-1",     // Transcription model
  "tts_model": "tts-1",             // Text-to-speech model
  "tts_voice": "alloy",             // Voice: alloy, echo, fable, onyx, nova, shimmer
  "auto_play_audio": true,          // Play audio response
  "open_response_page": true        // Open HTML response
}
```

### Available Hotkey Modifiers

- `<ctrl>` - Control key
- `<shift>` - Shift key
- `<alt>` - Alt key
- `<cmd>` - Command key (macOS)

### Available TTS Voices

- `alloy` - Neutral, balanced
- `echo` - Warm, conversational
- `fable` - British, storytelling
- `onyx` - Deep, authoritative
- `nova` - Friendly, upbeat
- `shimmer` - Soft, expressive

## File Structure

```
voice_assistant/
├── voice_assistant.py      # Main script
├── requirements.txt        # Python dependencies
├── config.json            # Configuration
├── response_template.html # HTML template
├── responses/             # Generated response files
│   ├── response_*.html    # HTML responses
│   └── response_*.mp3     # Audio responses
└── README.md              # This file
```

## Troubleshooting

### "No audio recorded"
- Check your microphone is connected and working
- Check system audio input settings
- Try increasing the recording duration

### "Transcription error"
- Verify your OpenAI API key is valid
- Check you have credits in your OpenAI account
- Ensure the audio file was created properly

### "Permission denied" (Linux)
- Add yourself to the `audio` group: `sudo usermod -aG audio $USER`
- Log out and back in

### Hotkey not working
- Try running with sudo (Linux)
- Check for conflicting system shortcuts
- Try a different hotkey combination

## API Costs

This uses OpenAI's paid APIs:
- **Whisper**: ~$0.006 per minute of audio
- **GPT-4o**: ~$0.01-0.03 per request
- **TTS**: ~$0.015 per 1000 characters

For lower costs, change `openai_model` to `gpt-4o-mini` in config.

## License

MIT License - Feel free to modify and use as needed.
