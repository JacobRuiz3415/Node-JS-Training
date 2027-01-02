const https = require("https");
const fs = require("fs");
//const { hostname } = require("os");

const options = {
    hostname: "en.wikipedia.org",
    port: 443,
    path: "/wiki/Dog",
    method: "GET"
};

const request = https.request(options, (res) => {
    let responseBody = "";
    res.setEncoding("UTF-8");
    res.on("data", (chunk) => {
        console.log("---chunk", chunk.length);
        responseBody += chunk;
    });
    res.on("end", () => {
        fs.writeFile("cher.html", responseBody, (err) => {
        if (err) {
            throw err;
        }
        console.log("file downloaded");
        });
    });
});
request.end();