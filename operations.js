
console.log("starting.....")
 //callback hell
// getData((data)=>{
//    getCourses(data.name , (courses)=>{
//             console.log(courses);                
//         })
//  }); 

// getData()
// .then((data)=>{ return getCourses(data.name)})
// .then((courses)=>{  console.log(courses);})
// .catch((error)=>{  console.log(error);})


//asyn/await
async function display(){
       try{
              const data = await getData();
              const courses = await getCourses(data.name);
              console.log(courses);
       }
       catch(error){
              console.log(error);
       }     
}
//display();

console.log("Ending......")

//promises
function getData(){
       return new Promise((resolve,reject)=>{
              setTimeout(() => {
                     resolve( {id:1 , name:"Mohamed"});
              }, 2000);      
        });
       
}
function getCourses(name){
       return new Promise((resolve,reject)=>{
       setTimeout(() =>{
       resolve(["Nodejs" , "C++" , "PHP"]);
       //reject(new Error("something failed!"));
  }, 2000);
});
}

//asyn.....
//callback


//promises

//1. promise.all


//2. promise.allSettled
//3.promise.race


//asyn/await