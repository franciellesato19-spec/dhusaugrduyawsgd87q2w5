const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

let logs = [];

app.post('/generate', (req, res) => {
  const { user, brainrots } = req.body;

  const log = `${user} gerou script com ${brainrots.length} brainrots`;
  logs.unshift(log);

  io.emit('newLog', log);

  res.json({
    script: `-- Auto Vn7\n-- User: ${user}\n-- Brainrots: ${brainrots.length}`
  });
});

io.on('connection', (socket) => {
  socket.emit('initLogs', logs);
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log("Rodando na porta " + PORT);
});
