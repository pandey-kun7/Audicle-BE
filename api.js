import express from "express"
import child_process from "child_process"
import fs from "fs"

const router = express.Router();

router.post("/download", async (req, res) => {
    try {
        // fs.writeFileSync("./hello.txt",String(req))
        const { url } = req.body;
        console.log(url);
        const audioStreams = child_process.spawn("./yt-dlp.exe", ["--js-runtimes", "node", "-f", "ba", "-o-", url]);
        res.setHeader("Content-Type", "audio/webm");
        res.setHeader(
            "Content-Disposition",
            'attachment; filename="audio.webm"'
        );
        audioStreams.stdout.pipe(res);

        audioStreams.stderr.on("data", (data) => {
            console.log(data.toString());
        });

        audioStreams.on("close", (code) => {
            console.log("yt-dlp exited:", code);
            res.end();
        });
    } catch (err) {
        console.log(err.message)
        if (!res.headersSent) {
            res.status(500).send("Server Error");
        }
    }

})

export const serviceAPI = router;