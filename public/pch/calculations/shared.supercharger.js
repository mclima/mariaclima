/*
shared super charher functions - July 2022 -markm
added 'hours' case to supercharger_timer - November 2022 - markm and maria
added supercharger_dateTimer - November 2022 - maria
*/

function supercharger_timer(inClass,inStrDate){
    var futureDate = new Date(inStrDate);
    var Difference_In_Days = supercharger_calculate_Difference_In_Days(futureDate);
  
    var strTime = "weeks"
    if(Difference_In_Days < 14) strTime = "days"
    if(Difference_In_Days < 1) strTime = "hours";

    var eles = document.querySelectorAll(inClass)

    for (var i = 0; i < eles.length; ++i) {
        eles[i].innerHTML= strTime;
    }

}

function supercharger_dateTimer(inClass,inStrDate){
    //supercharger_dateTimer(['sc1-dateTimer', 'contestVarShortStandard'],document.querySelector(".sc1-awardDate").innerHTML);
    var futureDate = new Date(inStrDate);
    var Difference_In_Days = supercharger_calculate_Difference_In_Days(futureDate);
    //date after 14 days considers only contestVarShortStandard and contestVarShortStringOrdinal
    //used date functions from global.js
    var strTime = inClass[1] === "contestVarShortStandard" ? "on " + (futureDate.getMonth() + 1) + "/" + futureDate.getDate() : "on " + contest_getMonthString(futureDate.getMonth()) + " " + contest_getGetOrdinal(futureDate.getDate());
    if(Difference_In_Days < 15) strTime = "next " + contest_getDayString(futureDate.getDay());
    if(Difference_In_Days < 8) strTime = "this " + contest_getDayString(futureDate.getDay());
    if(Difference_In_Days < 2) strTime = "tomorrow";
    if(Difference_In_Days < 1) strTime = "tonight";
    if(Difference_In_Days < 0) strTime = "...";

    var eles = document.querySelectorAll('.' + inClass[0])
    
    for (var i = 0; i < eles.length; ++i) {
        eles[i].innerHTML= strTime;
    }
}

function supercharger_calculate_Difference_In_Days (futureDate) {  
    var now = new Date(SERVER_DATE);   
    var Difference_In_Time = futureDate.getTime() - now.getTime();
  
    // To calculate the no. of days between two dates
    return Difference_In_Time / (1000 * 3600 * 24);
}