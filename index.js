const express=require('express');
const app=express();

const URL=require('./Models/url');
const { connectToMongoDB }=require('./Config/connection')
const urlRoute=require('./Routes/url')
const PORT=8000;
connectToMongoDB("mongodb://127.0.0.1:27017/url-shortner").then(()=>console.log("MongoDB connected"));

app.use(express.json());
app.use('/url',urlRoute);

app.get('/:shortId', async(req,res)=>{
    const shortId=req.params.shortId;
    const entity=await URL.findOneAndUpdate({
        shortId
    })
    // {$push:{
    //     visitHistory: {
    //         timestamps: Date.now()
    //     }
    // }});
    res.redirect(entity.redirectURL);

})

app.delete('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const deleted = await URL.findOneAndDelete({ shortId });
    res.json({ msg: "URL deleted" });
});
app.get('/api/urlshort',(req,res)=>{
    res.send("Welcome baby!");
})

app.listen(PORT,()=> console.log(`Server started at PORT: ${PORT}`));

