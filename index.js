function validateFrom(){
    let username = document.forms["checkout"]["name"].value;

    document.forms["checkout"]["name"].value = username.trim();

    if(username.trim()==""){
        alert("What's your name? Please enter.")
        return false;
    }
}