
const express = require("express");
const app = express();
const PORT=3000
app.use(express.json());

const { runplayright } = require("./scrappercode/playwright");

app.post("/playwright.js", async (req, res) => {
    const location = {
        latitude: 28.6139,
        longitude: 77.2090
    };

    try {
        const playwriteData = await runplayright(location);

        res.status(200).json({
            success: true,
            data: playwriteData
        });

    } catch(error){
    console.error(error);
    res.status(500).json({
        error: error.message,
        stack: error.stack
    });
    }
});

app.listen(PORT,()=>{
    console.log(`the server is running on ${PORT}`)
});