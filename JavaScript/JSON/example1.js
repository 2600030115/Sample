let student={
 name:"Ravi", 
 age:20, 
 marks:85
};

let jsonData = JSON.stringify(student);
console.log(typeof student);
console.log(jsonData);
console.log(typeof student);

let parsedData=JSON.parse(jsonData);
console.log(parsedData);
console.log(typeof parsedData);