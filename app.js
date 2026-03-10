const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// GET request → show survey form
app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

// POST request → handle form data
app.post("/survey", function (req, res) {

    const name = req.body.name;
    const email = req.body.email;
    const rating = req.body.rating;
    const feedback = req.body.feedback;

    res.send(
        `<!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Thank You</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
          <style>
            body { font-family: 'Inter', sans-serif; background: #f5f7fa; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
            .container { background: white; padding: 40px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 400px; width: 100%; text-align: center; }
            h2 { color: #4a90e2; margin-top: 0; }
            .info { text-align: left; background: #f9fafc; padding: 20px; border-radius: 8px; margin-top: 20px; }
            .info p { margin: 10px 0; border-bottom: 1px solid #eee; padding-bottom: 10px; }
            .info p:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
            b { color: #333; }
            a { display: inline-block; margin-top: 20px; text-decoration: none; color: white; background: #4a90e2; padding: 10px 20px; border-radius: 8px; transition: background 0.3s; }
            a:hover { background: #357abd; }
          </style>
        </head>
        <body>
          <div class="container">
            <h2>Thank You!</h2>
            <p>Your feedback has been submitted successfully.</p>
            <div class="info">
              <p><b>Name:</b> ${name}</p>
              <p><b>Email:</b> ${email}</p>
              <p><b>Rating:</b> ${rating}</p>
              <p><b>Feedback:</b> ${feedback}</p>
            </div>
            <a href="/">Submit Another Response</a>
          </div>
        </body>
        </html>`
    );
});

app.listen(port, function () {
    console.log(`Server running at http://localhost:${port}`);
});