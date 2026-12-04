import express from 'express';
import Groq from 'groq-sdk';


const app = express();
console.log('GROQ_API_KEY:', process.env.GROQ_API_KEY);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});