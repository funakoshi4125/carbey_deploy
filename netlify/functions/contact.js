const fetch = require("node-fetch");

exports.handler = async (event, context) => {
    try {
        const data = JSON.parse(event.body);

        // Send to Apps Script
        const payload = { ...data, token: "MY_SECRET_KEY" };
        const res = await fetch("https://script.google.com/macros/s/AKfycbzsGrMlRxZLqQUBQyZOtzxYSt5isC5QAP8TRGRzeHnTKaZ6zYW9DxtcUro6DVy8-iHFWw/exec", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const text = await res.text();
        let responseData;
        try {
            responseData = JSON.parse(text);
        } catch {
            responseData = { error: "Invalid JSON from Apps Script", raw: text };
        }

        if (!res.ok) {
            return { statusCode: res.status, body: JSON.stringify(responseData) };
        }

        return { statusCode: 200, body: JSON.stringify(responseData) };
    } catch (err) {
        console.error("Netlify function error:", err);
        return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
    }
};
