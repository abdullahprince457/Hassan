    //var hoisting
    console.log(a)
    var a = "Abdullah"

    // let hoisting called TDZ

    console.log(b)
    let b = "Abdullah"

    // cosnt TDZ

    console.log(c)
    const c = "Abdullah"

    //Global Scope
    var d = "Abdullah"
    console.log(d)

    // Block Scope

    let e = "Abdullah"
    console.log(e)

    // function Scope 

    function test (){
        var f = 10 * 10
        console.log(f)
    }

    //implicit conversion 
    console.log(5 + "2")

    //numeric conversion
    console.log(5-2)

    //Loose Equlity
    console.log( 5== "5")

    //strict Equality
    console.log(5 === "5") 

    //Operation Procedure
    console.log(2+4*6)

    // parenthesis
    console.log((2+4)*6)

    //Boolean Conversion
    console.log(true + 5)

    // Scope Differences
    var x = 10
    let z = 10
    console.log(x)
    console.log(z)


