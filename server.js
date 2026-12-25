
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Student Contact Form</title>
        <style>
            body {
                font-family: Arial;
                background: #f2f2f2;
                padding: 40px;
            }
            .container {
                background: white;
                max-width: 400px;
                margin: auto;
                padding: 25px;
                border-radius: 10px;
            }
            input, textarea, button {
                width: 100%;
                padding: 10px;
                margin: 10px 0;
                box-sizing: border-box;
            }
            button {
                background: blue;
                color: white;
                border: none;
                cursor: pointer;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>Student Contact Form</h2>

            <form id="myForm">
                <input name="name"
                    placeholder="Enter Name" required>

                <input name="email" type="email"
                    placeholder="Enter Email" required>

                <textarea name="message"
                    placeholder="Enter Message" required></textarea>

                <button type="submit">Submit</button>
            </form>

            <p id="result"></p>
        </div>

        <script>
            document.getElementById("myForm")
            .addEventListener("submit", async function(e) {
                e.preventDefault();

                const formData = Object.fromEntries(
                    new FormData(this).entries()
                );

                try {
                    const response = await fetch("/submit", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formData)
                    });

                    const data = await response.json();

                    document.getElementById("result").textContent =
                        data.message || data.error;

                } catch (error) {
                    document.getElementById("result").textContent =
                        "Something went wrong!";
                }
            });
        </script>
    </body>
    </html>
    `);
});

app.post("/submit", async (req, res) => {
    try {
        const response = await fetch(
            "http://backend:5000/submit",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({
            error: "Cannot connect to Flask backend"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend running on port ${PORT}`);
});
