import express from "express"
import child_process from "child_process"

const router = express.Router();

router.post("/download",async (req,res)=>{
    try{
        const {url} = req.body;
        const audioStreams = child_process.spawn("./yt-dlp.exe",["--js-runtimes","node","-f","ba","-o-",url]);
        audioStreams.stdout.pipe(res);
    }catch(err){
        console.log(err.message)
    }

})

export const serviceAPI = router;