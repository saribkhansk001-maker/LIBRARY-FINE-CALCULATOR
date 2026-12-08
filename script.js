
var days = +prompt("Enter overdue days");

var fine = days * 10;

if (days > 7) {

    var member = prompt("Are you a premium member?");

    if (member == "yes") {
        fine = fine / 2;
        alert("Your fine is Rs. " + fine);
    }
    else {
        alert("Your fine is Rs. " + fine);
    }

}
else {
    alert("No fine");
}






// Agar book 7 din se zyada late hai, to check karo:
//o Agar user premium member hai, to fine 50% kam karo.
//o Agar user non-member hai, to full fine apply karo.
// Agar book 7 din ya kam late hai, to "No fine" dikhaye