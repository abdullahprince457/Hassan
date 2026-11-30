console.log("User authentication")

//user input

const username = "Abdullah"
const password = "1234"
const correctUsername = "Abdullah"
const correctPassword = "1234"

{
    // typeChecking
    const usernameValid = typeof username === "string"
    const passwordValid = typeof password === "string"

    // stricly equailty 

    const validUsername = username === correctUsername
    const validPassword = password === correctPassword

    //Loose equlity Demo

    console.log ("loose Equality" , password == correctPassword)
    console.log ("strict Equality" , password === correctPassword)

    //Logical Operater 

    const isAuthenticated =
    usernameValid && 
    passwordValid &&
    validUsername && 
    validPassword;

    if (isAuthenticated){
        console.log("login Successfull")
    }else{
        console.log("failed")
    }
}

console.log(1234 == "1234") //true
console.log(1234 === "1234") //false

function validateInput(value , expectedType  ){
    if(typeof value !== expectedType){
        return "Rejected : Incorrect data "

    }
    return "Accepted data type "
}
console.log(validateInput("Abdullah" , "string"))
console.log(validateInput(1234 , "string"))