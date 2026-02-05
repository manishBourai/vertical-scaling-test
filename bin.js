import cluster from "cluster"
import os from "os"
import app from "./index.js"

if (cluster.isPrimary){
    const cpuLength= os.cpus().length
    for (let index = 0; index < cpuLength; index++) {
        cluster.fork()
    }
}else{
app.listen(3000,()=>{
    console.log("server Running ");
    
})}