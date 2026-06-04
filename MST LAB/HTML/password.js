function validateCredentials() {
    var username = document.querySelector('input[placeholder="User Name"]').value;
    var password = document.querySelector('input[placeholder="password"]').value;

    if (username === password) {
        document.querySelector('.login').style.display = 'block';
    } else {
        document.querySelector('.login').style.display = 'none';
    }
}

            