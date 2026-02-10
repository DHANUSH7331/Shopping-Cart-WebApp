document.getElementById("Form_Container").addEventListener("submit",function(e){
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value; 

    let Error_mail = document.getElementById("Error_mail")
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        // alert("Please enter a valid email address")
        Error_mail.innerText = "Please enter the valid email address"
        return
    }
    let password = document.getElementById("password").value;
    let passwordPattern = /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/;
    if(!passwordPattern.test(password)){
        Error_Password.innerText = "Password not strong enough."
        return
    }
    let mobile = document.getElementById("mobile").value;
    // console.log(name);
    // console.log(email);
    // console.log(password);
    // console.log(mobile);

    let userData ={
        name:name,
        email:email,
        password:password,
        mobile:mobile
    }
    localStorage.setItem("userData",JSON.stringify(userData))
    alert("Registration Successful!!!!")
    window.location.href="./Login.html"
})