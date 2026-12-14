const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Server works");
});

server.listen(5001, "127.0.0.1", () => {
  console.log("Test server running on port 5001");
});
