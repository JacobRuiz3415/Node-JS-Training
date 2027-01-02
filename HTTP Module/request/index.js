const https = require("https");
const fs = require("fs");
const { hostname } = require("os");

const options = {
    hostname: "en.wikipedia.org",
    port: 443,
    path: "/wiki/cher",
    method: "GET"
};

const request = https.request(options, res => {
    let responseBody = "";
    res.setEncoding("UTF-8");
    res.on("data", (chunk) => {
        console.log("---chunk", chunk.length);
        responseBody += chunk;
    });
});

request.end();