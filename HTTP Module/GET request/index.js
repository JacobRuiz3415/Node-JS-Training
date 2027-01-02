const https = require("https");
const fs = require("fs");
//const { hostname } = require("os");


const url = "https://en.wikipedia.org/wiki/Cher";

/*
const options = {
    hostname: "en.wikipedia.org",
    port: 443,
    path: "/wiki/Dog",
    method: "GET"
};
*/

const request = https.get(url, (res) => {
    let download = fs.createWriteStream("cher.html");
    console.log("Response started!");
    res.pipe(download);
    res.on("end", () => {
        console.log("Response finished");
    });
});

request.end();
