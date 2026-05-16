
function validate() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class","alert");


    if(user=="" && email=="" && password=="" && confirm==""){
         result.innerHTML ="Enter Data in form";
         return false;
    } else if(user.length <5 ||user.length >15){
        result.innerHTML ="Enter 5-15 caracter in User name ";
         return false;
    } else if (email.indexOf("@",3)== -1 ||email.indexOf(".com")== -1){
      result.innerHTML="Enter valid Email";
      return false;
    } else if(password.length<8){
        result.innerHTML="Enter 8 caracter in password";
        return false;
    } else if (password !=confirm){
        result.innerHTML="matched password";
        return false;
    }

}























