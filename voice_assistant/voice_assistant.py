#!/usr/bin/env python3
"""
Voice Assistant with Hotkey Activation
- Press configured hotkey to start recording
- Press again to stop recording and process
- Uses OpenAI Whisper for transcription
- Uses OpenAI GPT for response
- Uses OpenAI TTS for audio response
- Opens response in browser
"""

import os
import sys
import json
import wave
import threading
import tempfile
import webbrowser
from datetime import datetime
from pathlib import Path

try:
    import sounddevice as sd
    import numpy as np
    from pynput import keyboard
    from openai import OpenAI
except ImportError as e:
    print(f"Missing dependency: {e}")
    print("Please install dependencies: pip install -r requirements.txt")
    sys.exit(1)

# Configuration
CONFIG_FILE = Path(__file__).parent / "config.json"
RESPONSE_DIR = Path(__file__).parent / "responses"
RESPONSE_TEMPLATE = Path(__file__).parent / "response_template.html"

# Default configuration
DEFAULT_CONFIG = {
    "hotkey": "<ctrl>+<shift>+v",  # Default hotkey
    "sample_rate": 16000,
    "channels": 1,
    "openai_model": "gpt-4o",
    "whisper_model": "whisper-1",
    "tts_model": "tts-1",
    "tts_voice": "alloy",
    "auto_play_audio": True,
    "open_response_page": True
}


class VoiceAssistant:
    def __init__(self):
        self.config = self.load_config()
        self.client = self.init_openai_client()
        self.is_recording = False
        self.audio_data = []
        self.stream = None
        self.recording_thread = None

        # Ensure response directory exists
        RESPONSE_DIR.mkdir(exist_ok=True)

        print("=" * 50)
        print("Voice Assistant initialized!")
        print(f"Hotkey: {self.config['hotkey']}")
        print("Press hotkey to start/stop recording")
        print("Press Ctrl+C to exit")
        print("=" * 50)

    def load_config(self) -> dict:
        """Load configuration from file or create default."""
        if CONFIG_FILE.exists():
            with open(CONFIG_FILE, 'r') as f:
                config = json.load(f)
                # Merge with defaults for any missing keys
                return {**DEFAULT_CONFIG, **config}
        else:
            # Create default config file
            with open(CONFIG_FILE, 'w') as f:
                json.dump(DEFAULT_CONFIG, f, indent=2)
            print(f"Created default config at {CONFIG_FILE}")
            return DEFAULT_CONFIG.copy()

    def init_openai_client(self) -> OpenAI:
        """Initialize OpenAI client."""
        api_key = os.environ.get("OPENAI_API_KEY")
        if not api_key:
            # Check config file
            api_key = self.config.get("openai_api_key")

        if not api_key:
            print("\nError: OpenAI API key not found!")
            print("Set it via environment variable: export OPENAI_API_KEY='your-key'")
            print(f"Or add 'openai_api_key' to {CONFIG_FILE}")
            sys.exit(1)

        return OpenAI(api_key=api_key)

    def audio_callback(self, indata, frames, time, status):
        """Callback for audio recording."""
        if status:
            print(f"Audio status: {status}")
        if self.is_recording:
            self.audio_data.append(indata.copy())

    def start_recording(self):
        """Start recording audio from microphone."""
        if self.is_recording:
            return

        self.is_recording = True
        self.audio_data = []

        print("\n[RECORDING] Speak now...")

        self.stream = sd.InputStream(
            samplerate=self.config["sample_rate"],
            channels=self.config["channels"],
            dtype=np.int16,
            callback=self.audio_callback
        )
        self.stream.start()

    def stop_recording(self) -> str:
        """Stop recording and save audio to file."""
        if not self.is_recording:
            return None

        self.is_recording = False
        print("[STOPPED] Processing...")

        if self.stream:
            self.stream.stop()
            self.stream.close()
            self.stream = None

        if not self.audio_data:
            print("No audio recorded!")
            return None

        # Combine all audio chunks
        audio_array = np.concatenate(self.audio_data, axis=0)

        # Save to temporary WAV file
        temp_file = tempfile.NamedTemporaryFile(suffix=".wav", delete=False)
        with wave.open(temp_file.name, 'wb') as wf:
            wf.setnchannels(self.config["channels"])
            wf.setsampwidth(2)  # 16-bit audio
            wf.setframerate(self.config["sample_rate"])
            wf.writeframes(audio_array.tobytes())

        return temp_file.name

    def transcribe_audio(self, audio_path: str) -> str:
        """Transcribe audio using OpenAI Whisper."""
        print("[TRANSCRIBING] Using Whisper...")

        try:
            with open(audio_path, "rb") as audio_file:
                transcript = self.client.audio.transcriptions.create(
                    model=self.config["whisper_model"],
                    file=audio_file,
                    response_format="text"
                )
            return transcript
        except Exception as e:
            print(f"Transcription error: {e}")
            return None
        finally:
            # Clean up temp file
            os.unlink(audio_path)

    def get_ai_response(self, prompt: str) -> str:
        """Get response from OpenAI GPT."""
        print("[THINKING] Getting AI response...")

        try:
            response = self.client.chat.completions.create(
                model=self.config["openai_model"],
                messages=[
                    {
                        "role": "system",
                        "content": "You are a helpful voice assistant. Keep responses concise and conversational since they will be spoken aloud."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                max_tokens=500
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"AI response error: {e}")
            return None

    def text_to_speech(self, text: str) -> str:
        """Convert text to speech using OpenAI TTS."""
        print("[SPEAKING] Generating audio response...")

        try:
            response = self.client.audio.speech.create(
                model=self.config["tts_model"],
                voice=self.config["tts_voice"],
                input=text
            )

            # Save audio response
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            audio_path = RESPONSE_DIR / f"response_{timestamp}.mp3"
            response.stream_to_file(str(audio_path))

            return str(audio_path)
        except Exception as e:
            print(f"TTS error: {e}")
            return None

    def play_audio(self, audio_path: str):
        """Play audio file."""
        try:
            import subprocess
            # Cross-platform audio playback
            if sys.platform == "darwin":  # macOS
                subprocess.Popen(["afplay", audio_path])
            elif sys.platform == "win32":  # Windows
                os.startfile(audio_path)
            else:  # Linux
                subprocess.Popen(["aplay", audio_path],
                               stdout=subprocess.DEVNULL,
                               stderr=subprocess.DEVNULL)
        except Exception as e:
            print(f"Could not play audio: {e}")

    def create_response_page(self, prompt: str, response: str, audio_path: str = None) -> str:
        """Create HTML response page."""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        html_path = RESPONSE_DIR / f"response_{timestamp}.html"

        # Read template or use default
        if RESPONSE_TEMPLATE.exists():
            with open(RESPONSE_TEMPLATE, 'r') as f:
                template = f.read()
        else:
            template = self.get_default_template()

        # Fill in template
        audio_html = ""
        if audio_path:
            audio_html = f'''
            <div class="audio-player">
                <h3>Audio Response</h3>
                <audio controls autoplay>
                    <source src="{audio_path}" type="audio/mpeg">
                    Your browser does not support audio playback.
                </audio>
            </div>
            '''

        html_content = template.replace("{{PROMPT}}", prompt or "")
        html_content = html_content.replace("{{RESPONSE}}", response or "")
        html_content = html_content.replace("{{AUDIO_PLAYER}}", audio_html)
        html_content = html_content.replace("{{TIMESTAMP}}", datetime.now().strftime("%Y-%m-%d %H:%M:%S"))

        with open(html_path, 'w') as f:
            f.write(html_content)

        return str(html_path)

    def get_default_template(self) -> str:
        """Return default HTML template."""
        return '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Voice Assistant Response</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
            min-height: 100vh;
            color: #e0e0e0;
            padding: 40px 20px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
        h1 {
            text-align: center;
            color: #00d4ff;
            margin-bottom: 40px;
            font-size: 2.5rem;
            text-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
        }
        .card {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 30px;
            margin-bottom: 30px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
        }
        .card h2 {
            color: #00d4ff;
            margin-bottom: 15px;
            font-size: 1.2rem;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        .prompt {
            background: rgba(0, 212, 255, 0.1);
            border-left: 4px solid #00d4ff;
            padding: 20px;
            border-radius: 0 8px 8px 0;
            font-style: italic;
        }
        .response {
            line-height: 1.8;
            font-size: 1.1rem;
        }
        .audio-player {
            margin-top: 20px;
        }
        .audio-player h3 {
            color: #00d4ff;
            margin-bottom: 15px;
            font-size: 1rem;
        }
        audio {
            width: 100%;
            border-radius: 8px;
        }
        .timestamp {
            text-align: center;
            color: rgba(255, 255, 255, 0.4);
            font-size: 0.85rem;
            margin-top: 30px;
        }
        .icon {
            font-size: 3rem;
            text-align: center;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Voice Assistant</h1>

        <div class="card">
            <div class="icon">🎤</div>
            <h2>Your Question</h2>
            <div class="prompt">{{PROMPT}}</div>
        </div>

        <div class="card">
            <div class="icon">🤖</div>
            <h2>AI Response</h2>
            <div class="response">{{RESPONSE}}</div>
            {{AUDIO_PLAYER}}
        </div>

        <div class="timestamp">Generated at {{TIMESTAMP}}</div>
    </div>
</body>
</html>'''

    def process_voice_command(self):
        """Process recorded voice command."""
        # Stop recording and get audio file
        audio_path = self.stop_recording()
        if not audio_path:
            return

        # Transcribe audio
        prompt = self.transcribe_audio(audio_path)
        if not prompt:
            print("Failed to transcribe audio")
            return

        print(f"\n[YOU SAID]: {prompt}")

        # Get AI response
        response = self.get_ai_response(prompt)
        if not response:
            print("Failed to get AI response")
            return

        print(f"\n[AI RESPONSE]: {response}")

        # Generate audio response
        audio_response_path = None
        if self.config.get("auto_play_audio", True):
            audio_response_path = self.text_to_speech(response)
            if audio_response_path:
                self.play_audio(audio_response_path)

        # Create and open response page
        if self.config.get("open_response_page", True):
            page_path = self.create_response_page(prompt, response, audio_response_path)
            print(f"\n[RESPONSE PAGE]: {page_path}")
            webbrowser.open(f"file://{page_path}")

        print("\n" + "=" * 50)
        print("Ready for next command. Press hotkey to record.")
        print("=" * 50)

    def on_hotkey(self):
        """Handle hotkey press."""
        if self.is_recording:
            # Stop recording and process
            threading.Thread(target=self.process_voice_command, daemon=True).start()
        else:
            # Start recording
            self.start_recording()

    def parse_hotkey(self, hotkey_str: str):
        """Parse hotkey string into pynput format."""
        # Convert string format to pynput KeyCode combination
        parts = hotkey_str.lower().split('+')
        keys = []

        for part in parts:
            part = part.strip()
            if part.startswith('<') and part.endswith('>'):
                # Special key
                key_name = part[1:-1]
                if key_name == 'ctrl':
                    keys.append(keyboard.Key.ctrl)
                elif key_name == 'shift':
                    keys.append(keyboard.Key.shift)
                elif key_name == 'alt':
                    keys.append(keyboard.Key.alt)
                elif key_name == 'cmd':
                    keys.append(keyboard.Key.cmd)
                else:
                    keys.append(keyboard.Key[key_name])
            else:
                # Regular key
                keys.append(keyboard.KeyCode.from_char(part))

        return keys

    def run(self):
        """Run the voice assistant."""
        hotkey = self.parse_hotkey(self.config["hotkey"])
        current_keys = set()

        def on_press(key):
            current_keys.add(key)
            if all(k in current_keys for k in hotkey):
                self.on_hotkey()

        def on_release(key):
            try:
                current_keys.discard(key)
            except KeyError:
                pass

        # Start keyboard listener
        with keyboard.Listener(on_press=on_press, on_release=on_release) as listener:
            try:
                listener.join()
            except KeyboardInterrupt:
                print("\nExiting Voice Assistant...")


def main():
    """Main entry point."""
    assistant = VoiceAssistant()
    assistant.run()


if __name__ == "__main__":
    main()
