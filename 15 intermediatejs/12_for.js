var output = [];

function fizzbuzz(){
    for(var n = 1; n <= 100; n++){
        if(n%3==0 && n%5==0)
            output.push("fizzbuzz");
        else if(n%3==0)
            output.push("fizz");
        else if(n%5==0)
            output.push("buzz");
        else
            output.push(n);
        
    }
    
    console.log(output);
}