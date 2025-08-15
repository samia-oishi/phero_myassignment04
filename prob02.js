function  onlyCharacter( str ) {
          if(typeof str=="string"){
            let removeSp= str.split(" ").join("");
            let result= removeSp.toUpperCase();
            return result;
        }else{
            return "Invalid";
          }
}
console.log(onlyCharacter("Serv er : : Do wn"));

