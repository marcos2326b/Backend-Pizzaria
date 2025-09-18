import express, { Request, Response, NextFunction } from "express";
import 'express-async-errors'
import {router} from './routes'
import cors from 'cors'
import fileUpload from "express-fileupload";

const app = express();
app.use(express.json())
app.use(cors())
app.use(fileUpload({
    limits:{fileSize:50 * 1024 * 1024} //maximo de 50mb
}))
app.use(router);

// criando rota statica para o frontend poder acessar a foto
// app.use(
//     '/files',
//     express.static(path.resolve(__dirname,"..","tmp"))
// )

app.use((err:Error,request:Request,res:Response,next:NextFunction)=>{
    if(err instanceof Error){
        //se uma instancia for do tipo error
        return res.status(400).json({
            error:err.message
        })
    }

    return res.status(500).json({
        status:'error',
        message:'internal server error'
    })
})

app.listen(process.env.PORT,()=> console.log("Servidor online!!!!!!"))