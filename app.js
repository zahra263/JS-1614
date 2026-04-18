// 1 Empty array (Literal notation) //
let studentNames1 = [];

// 2 Empty array (Object notation) //
let studentNames2 = new Array();

// 3 Strings array //
let fruits = ["Apple", "Banana", "Mango", "Orange"];

// 4 Numbers array //
let numbers = [10, 20, 30, 40, 50];

// 5 Boolean array //
let flags = [true, false, true, false];

// 6 Mixed array //
let mixedArray = ["Fatima", 20, true, "Student"];

// 7 Qualifications array //
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.writeln(`<h1> Qualification </h1> <br><br>
    1) ${qualifications[0]}
    2) ${qualifications[2]}
    3) ${qualifications[3]}
    4) ${qualifications[4]}
    5) ${qualifications[5]}
    6) ${qualifications[6]}
    7) ${qualifications[7]}
    8) ${qualifications[8]}`);

    // P8 //
    let nameofstudents = ['Micheal' , 'John' , 'Tony'];
    let numofstudents = [320, 230 , 480];
    document.writeln(`Score of ${nameofstudents[0]} is ${numofstudents[0]} percentage: 64% <br>
        Score of ${nameofstudents[1]} is ${numofstudents[1]}. percentage: 46% <br>
        Score of ${numofstudents[2]} is ${numofstudents[2]}. percentage: 96%
        `)
        // P9 //
        let colors = ['Red', 'Green', 'Yellow',];
        document.writeln(`${colors} <br>`);
        //a 
        let usercoloer = prompt('Which color do you add at the start?');
        colors.unshift(usercoloer);
        document.write(usercoloer);
        // b 
        let usercoloerend = prompt('Which color do you add at the end?')
        colors.push (usercoloerend);
        document.write(usercoloerend);
        // c
        colors.unshift('Aqua' , 'Navyblue',);
        document.writeln(` ${colors} <br> `);
        // d
        colors.shift();
        document.writeln(` ${colors} <br>`);
        //e 
        colors.pop();
        document.writeln(`${colors} <br>`);


    