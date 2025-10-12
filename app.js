//sync code example
// console.log("starting app...");
// setTimeout(() => {
//        console.log("app is running...");
// }, 2000);
// console.log("closing app...");

//async code example
console.log("starting app...");
//callback hell example
// getUserData(1 , (data) => {
//       getUserCourses(data.name , (courses) => {
//              console.log(courses);
//       });
// });
// using promises
// getUserData(1)
//        .then((data) => {return getUserCourses(data.name);})
//        .then((courses) => {console.log(courses);})
//        .catch((error) => {console.error(error);});

const result = Promise.allSettled([getUserData(1), getUserCourses("Mohamed")]);
result.then((values) => {console.log(values);});
       //async await example
// async function displayUserCourses() {
//        const data = await getUserData(1);
//        const courses = await getUserCourses(data.name);
//        console.log(courses);
// }
// displayUserCourses();
console.log("closing app...");

// callback function
// function getUserData(userId, callback) {
//        setTimeout(() => {
//               console.log("app is running...");
//               callback({ id: userId, name: "Mohamed" });
//        }, 2000);
// }
// function getUserCourses(userName, callback) {
//        setTimeout(() => {
//               callback([{ id: 1, title: "C#" }, { id: 2, title: "Nodejs" }]);
//        }, 2000);
// }

//promise example
function getUserData(userId) {
       return new Promise((resolve, reject) => {
              setTimeout(() => {
                     console.log("app is running...");
                     resolve({ id: userId, name: "Mohamed" });
              }, 2000);     
       });
}
function getUserCourses(userName) {
       return new Promise((resolve, reject) => {
              setTimeout(() => {
                     resolve([{ id: 1, title: "C#" }, { id: 2, title: "Nodejs" }]);
              }, 2000);
       });
}