import { createServer } from "node:http";

let port = process.env.PORT ?? 3000;

const server = createServer((req, res) => {
  res.write(
    `<h1> Assalamualaikum, Dunia !!!, ini materi docker VOLUME INSTRUCTION \n berjalan di port ${port} </h1>`,
  );
  res.end();
});

server.listen(port, () => {
  console.log(
    `bismillah server berjalan di port ${port} \n ini materi volume instruction `,
  );
});
