import express from 'express';
import Groq from 'groq-sdk';
import fs from 'fs';

const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main() {
  const transcription = await groq.audio.transcriptions.create({
    file: fs.createReadStream("jackhammer.wav"),
    model: "whisper-large-v3-turbo",
    response_format: "json",
    language: "en",
    temperature: 0.0,
  });
  console.log('Transcription text:', transcription.text);
  const raw_text = transcription.text;
  const cleanup = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    reasoning_effort: "low",
    reasoning_format: "hidden",
    temperature: 0,
    messages: [
      {
        role: "system",
        content:
          "Clean speech-to-text transcripts: remove filler words (um, uh, like, you know), resolve self-corrections, and fix punctuation/capitalization. Keep the speaker's exact vocabulary—never swap synonyms or rephrase valid sentences. Output only the final text.",
      },
      { role: "user", content: raw_text },
    ],
  });

  console.log("Clean:", cleanup.choices[0].message.content);
  console.log("details", cleanup)
}
main();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});