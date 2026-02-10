document.getElementById("Login_Container").addEventListener("submit",(e)=>{
    e.preventDefault();
    let email = document.getElementById("email").value
    let Error_mail = document.getElementById("Error_mail")
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        // alert("Please enter a valid email address")
        Error_mail.innerText = "Please enter the valid email address"
        return
    }
    let password = document.getElementById("password").value
    // console.log(email,password);
    let passwordPattern = /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/;
    if(!passwordPattern.test(password)){
        Error_Password.innerText = "Password not strong enough."
        return
    }
    let Logindata = JSON.parse(localStorage.getItem("userData"))
    //  console.log(Logindata);
    if(email == Logindata.email && password == Logindata.password){
        alert("Login Successful!!!!")
        window.location.href = "./index.html"
    }
    else{
        alert("Inavalid Credentials!!!!")
    }
})