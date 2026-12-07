document.getElementById('myForm').addEventListener('submit',function(event) {
    event.preventDefault();
    alert("Form Submitted");

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    const formDate = {
        name: fullname,
        email:email,
        receive:document.getElementById('receive').checked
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


