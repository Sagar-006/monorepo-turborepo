import express from 'express';

const app = express();

app.post("/signup", (req,res) => {      
    res.json({
        message:"signup endpoint"
    })

})

app.post("signin",(req,res) => {
    res.json({
        message:"signin endpoint"
    })
})

app.get("/chat",(req,res) => {
    res.json({
        message:"get chat route"
    })
});

app.post("/logout",(req,res)=> {
    res.json({
        message:"go on logout route"
    })
})
app.listen(4000);