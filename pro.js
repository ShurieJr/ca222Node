
// Promise.all([getData(),getData2()])
//        .then((result)=>{
//               console.log(result);
//        });

// Promise.allSettled([getData(),getData2()])
//        .then((result)=>{
//               console.log(result);
//        });
Promise.race([getData(),getData2()])
       .then((result)=>{
              console.log(result);
       });


function getData(){
       return new Promise((resolve,reject)=>{
              setTimeout(() => {
                     resolve( "async operation 1");
                    // reject(new Error("failed"));
              }, 2000);      
        });
       
}
function getData2(){
       return new Promise((resolve,reject)=>{
              setTimeout(() => {
                     resolve( "async operation 2");
              }, 2000);      
        });
       
}

