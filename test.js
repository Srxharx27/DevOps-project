const greet=require('./app');

if(greet()==="Hello from DevOps!"){
    console.log("test passed");
    Process.exit(0);
}else{
    console.log("test failed");
    Process.exit(1)
}