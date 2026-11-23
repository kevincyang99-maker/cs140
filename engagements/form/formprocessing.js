document.getElementById('myForm').addEventListener('submit',function(event) {
    event.preventDefault();
    alert("Form Submitted");

    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const age = document.getElementById('bdate').value;

    if (!fullname || !email){
        alert("You need a name and email");
        return;
    }

    if (!age || age<18){
        alert("You need to be 18!");
    }

    const formDate = {
        name: fullname,
        email:email,
        password: password,
        remember:document.getElementById('remember').checked,
        state:document.getElementById('state').value,
        birthday:document.getElementById('bdate').value,
        age: document.getElementById('age').value
    }
    console.log(formDate);
    const xhr = new XMLHttpRequest();
    xhr.open("GET","submit.json",true);
    xhr.setRequestHeader("Content-Type","application/json;charset=UTF-8")
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            message = document.getElementById('message');
            const response = JSON.parse(xhr.responseText);
            message.textContent = reason.message;
            form = document.getElementById('myform');
            form.reset();
        } else if (xhr.readyState === 4) {
            alert('Error submitting form.');                    }
    }
})