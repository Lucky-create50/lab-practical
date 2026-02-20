let fs=require('fs');
let http=require('http');
let path=__dirname+'/a.txt';
let server=http.createServer((req,res)=>{
    let data=new Data() +" "+ res.method;

    fs.appendFile(path,data,(err)=>{
        if(err){
            console.log(err);
        }
        else{
            console.log('Data append successfully');
        }
    });
});
server.listen(3000,()=>{
    console.log('Server is running on port 3000');
});