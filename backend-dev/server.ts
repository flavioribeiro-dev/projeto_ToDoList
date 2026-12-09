import Express from "express";

const server = Express();

server.get("/", (req, res) => {
    res.send("página inicial");
})

server.listen(3000, () => {
    console.log("Servidor rodando");
})