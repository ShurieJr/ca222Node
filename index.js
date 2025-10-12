console.log("starting app...");
// getUserData(1 ,(data)=>{
//                getUserCourses(data.username , (courses)=>{
//                      console.log(courses);
//                })
//               });
// getUserData(1)
// .then((data) => { return getUserCourses(data.username)} )
// .then((courses)=> {
//   console.log(courses)
// })
// .catch((error) => {
//   console.log(error);
// })

// async function displayData(){
//        try{
//               const data =await getUserData(1);
//               const courses =await getUserCourses(data.username);
//               console.log(courses);
//        } 
//        catch(error){
//               console.log(error);
//        }
//       }
// displayData();
Promise.race([getUserData(1) , getUserCourses()])
.then((result) => {
  console.log(result);
})

console.log("closing the app...")

//function with callback
function getUserData(id ){
       return new Promise((resolve, reject)=>{
              setTimeout(()=>{
                     console.log("app is running...");
                     resolve({id:id , username: "mohamed"});
                   }, 2000)                    
          })
}
function getUserCourses(username ){
       return new Promise((resolve, reject)=>{
       setTimeout(()=>{
              resolve(["c++" , "nodejs"]);
            }, 2000)
       })
}