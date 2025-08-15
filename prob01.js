function totalFine(fare) {
    if(fare>0 && typeof fare=="number"){
        var total = fare + (fare*20/100) + 30;
        return total;
    }
    else{
        return "Invalid";
    }
}
console.log(totalFine("200"));
