# Chat proxy

Keeps the Groq API key on the server. Run once, from this folder:

1. Revoke the old key and create a new one at https://console.groq.com/keys
2. `npx wrangler login`
3. `npx wrangler deploy`
4. `npx wrangler secret put GROQ_API_KEYS` and paste the new key when prompted
   (several keys can be given, separated by commas).
5. In GitHub: Settings > Secrets and variables > Actions > Variables, add
   `VITE_CHAT_API_URL` with the worker URL printed by step 3.
6. Re-run the "Deploy to GitHub Pages" workflow.

For local development, put `VITE_CHAT_API_URL=<worker URL>` in `.env`.

Without a worker URL, or when the worker is unreachable, the chatbot answers
from `src/lib/localAnswer.js`. Keep that file in step with `userProfile.js`.
