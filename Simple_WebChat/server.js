// const ws = require("ws")
// const HOST = "127.0.0.1"
// const PORT = 8765


// const wss = new ws.WebSocketServer({ host: HOST, port: PORT })

// wss.on('connection', (ws) => {
//     console.log("Client connected! ")

//     ws.on('message', (message)=> {
//         console.log(`Received: ${message}`)

//         ws.send(`Messages: ${message}`)
//     })

//     ws.on('close', ()=> {
//         console.log('Client disconnected')
//     })
// })

// wss.on('listening', () => { console.log("Server is listening...") })

const ws = require("ws");
const http = require("http");
const fs = require("fs");
const path = require("path");

const HOST = "0.0.0.0";
const PORT = 8765;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        fs.readFile(path.join(__dirname, "index.html"), (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error loading index.html");
            }
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }
});

const wss = new ws.WebSocketServer({ server });

wss.on('connection', (ws) => {
    console.log("Client connected!");

   ws.on('message', (message) => {
    console.log(`Received: ${message}`);
    wss.clients.forEach((client) => {
        if (client.readyState === ws.OPEN) {
            client.send(`User: ${message}`);
        }
    });
});

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

// 3. Start the combined server
server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}/`);
});
