// var student = {
//     id:101,
//     name:"deepika",
//     marks:90,
// }
// console.log(typeof(student)); 
// console.log(student);

// var student = {
//     id:101,
//     name:"deepika",
//     marks:90,
// }
// console.log(student.id); 
// console.log(student['name']);
// console.log(student['marks']);

// var student = {
    
// }
// console.log(student);
// student.id=101;
// student.name="rashmika"; 
// console.log(student);


// var student = {
//     id:101,
//     name:"rashmika",
//     marks:99,
//     address:"chennai"
// }
// console.log(student);
// for(y in student){
//     console.log(y );
//     console.log(student[y]);
// }

// var students=[
//     {id:101,name:"deepika",marks:78},
//     {id:102,name:"rashmika",marks:98},
//     {id:104,name:"kattapa",marks:48}
// ];

// console.log(students);
// console.log(students[0]);
// console.log(students[0].name);
// console.log(students[2]['name']);

// for(var student of students){
//     console.log(typeof (student))
//     console.log("id is"+student.id+"name is"+student.name)

// }
// console.log(typeof(students))


// var student ={
//     id:101,
//     marks:[34,55,66,77],
//     name:'abc'
// }
// console.log(student)
// console.log(student.marks[0])
// console.log(student.marks[1])

// var student={
//     id:101,
//     name:'abc',
//     display:function(){
//         console.log("display called");
//     }
// }
// console.log(student);
// student.display();

// var student={
//     id:101,
//     name:'abc',
//     display:function(){
//         console.log("display called");
//         console.log(this.id);
//         console.log(this.name);
//     }
    
//     }
//     console.log(student);
//     student.display();

// function show(){
//     console.log("display called");
//     console.log(this.id);
//     console.log(this.name);
// }
// var student={
//     id:101,
//     name:'abc',
//     display:show
    
//     }
//     console.log(student);
//     student.display();


// var student={
//     id:101,
//     name:'abc',
//     display()
//     {
//         console.log("display called");
//         console.log(this.id);
//         console.log(this.name);
    
//     }
// }
//     console.log(student);
//     student.display();


// var student={
//     id:101,
//     name:'abc',
//     display()
//     {
//         console.log("display called");
//         console.log(this.id);
//         console.log(this.name);
    
//     }
// }
//     console.log(student);
//     student.display();


// var student={
//     id:101,
//     name:'abc',
//     display:()=>
//     {
//         console.log("display called");
//         console.log(student.id);
        
//     }
// }
//     console.log(student);
//     student.display();

// var movies=[
//     {name:'bahubali',isWatched:true,isHit:true},
//     {name:'pushpa',isWatched:false,isHit:false}
//     ];

//     movies.forEach(function(movie){
//         result="I"
//         if(movie.isWatched){
//             result= result+'watched'
//         }
//         else{
//            result= result+'have not seen'
//         }
//         result= result+movie.name+' and movie is';
//         if(movie.isHit){
//             result= result+'hit..........'
//         }
//         else{
//             result= result+("flop.......")
//         }
//         console.log(result);
//     })
