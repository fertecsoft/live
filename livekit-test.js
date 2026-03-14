import express from 'express';
import { AccessToken } from 'livekit-server-sdk';

const app = express();
app.use(express.json());

// Variáveis do LiveKit (você também pode definir no Coolify como env vars)
const API_KEY = process.env.LIVEKIT_API_KEY || 'livekit123';
const API_SECRET = process.env.LIVEKIT_API_SECRET || '1q2w3e4r5t6y7u8i9o0p!@#$%¨&*()';
const LIVEKIT_HOST = process.env.LIVEKIT_HOST || 'http://181.191.208.124:7880';

// Rota para gerar token
app.post('/generate-token', (req, res) => {
  const { roomName, identity } = req.body;

  if (!roomName || !identity) {
    return res.status(400).json({ error: 'roomName e identity são obrigatórios' });
  }

  const token = new AccessToken(API_KEY, API_SECRET, { identity })
    .addGrant({ roomJoin: true, room: roomName })
    .toJwt();

  res.json({ token, url: LIVEKIT_HOST, roomName, identity });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Token server rodando na porta ${PORT}`));