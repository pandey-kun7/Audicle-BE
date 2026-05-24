// import child_process from "child_process"
// import readline from "readline"
// import fs from "fs"

// const writeInFile = fs.createWriteStream("./a1udio.webm")

// function test(url){
//     const ls = child_process.spawn("./yt-dlp.exe",["--js-runtimes","node","-f","ba","-o-",url]);


//     ls.stdout.on("data",(data)=>{
//         console.log(data)
//     })
    
//     ls.stdout.pipe(writeInFile);
    
//     ls.stderr.on("error",(err)=>{
//         fs.writeFile("./.txt",err.message);
//     })
// }

// const r1 = readline.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })

// r1.question("Enter the url: ",(url)=>{
//     test(url);
//     r1.close()
//     // writeInFile.close()
// })

/*
https://www.youtube.com/watch?v=esS2W3jodHM
*/
import express from "express"
import cors from "cors"
import { serviceAPI } from "./api.js";
import { baseAPI } from "./baseAPI.js";

const app = express();

app.use(cors({origin:"*"}))
app.use(express.urlencoded({extended:false}));
app.use(express.json());

app.use("/api",serviceAPI);
app.use("/",baseAPI)

app.listen(8000,()=>{
    console.log("Server running")
})

