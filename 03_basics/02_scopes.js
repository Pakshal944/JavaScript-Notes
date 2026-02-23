let a = 300
if(true){
    let a = 400
    const b = 500
    //console.log("INNER: ",a);
}
//console.log(a);


function one(){
    const username = "Pakshal"

    function two(){
        const website = "Youtube"
        //console.log(username);
    }
    //console.log(website);

    two()
    
}
one()


if(true){
    const username = "Pakshal"
    if(username === "Pakshal"){
        const website = "Youtube"
        //console.log(username + website);
        
    }
    //console.log(website);
    
}
//console.log(username);


//*********************************Intresting************************

function addone(num){
    return num + 1;
}

addone(5)

const addtwo = function(num){
    return num + 2;
}
addtwo(5)