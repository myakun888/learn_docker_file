import { createServer } from "node:http";

let port = 3000;
const server = createServer((req, res) => {
  res.write("<h1> Assalamualaikum, Dunia !!!</h1>");
  res.end();
});

server.listen(port, () => {
  console.log(`bismillah server berjalan di port ${port} `);
});
