import express from "express"
import child_process from "child_process"

const router = express.Router();

router.get("/",async (req,res)=>{
    res.send(
        `<html>
            <head>
                <title>Server</title>
            </head>
            <body>
                Server is running....
            </body>
        </html>`
    )
})

export const baseAPI = router;