import express from "express"
import cors from 'cors';
import { AnalyseController } from "./Analyse/AnalyseController.js";


const app = express();


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());


app.post('/chat' , AnalyseController);

app.listen(3000 , () => {
    console.log("Server is running at 3000");
})

