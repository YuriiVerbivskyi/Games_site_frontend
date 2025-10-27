$(document).ready(function () {
    $('#registerForm').on('submit', function (e) {
        e.preventDefault();

        const username = $('#username').val();
        const first_name = $('#first_name').val();
        const last_name = $('#last_name').val();
        const email = $('#email').val();
        const password = $('#password').val();
        const password2 = $('#password2').val();

        if (password !== password2) {
            $('#register-status').text('Passwords don`t match');
            return;
        }

        $.ajax({
            url: 'http://localhost:8000/auth/register/',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({
                username: username,
                first_name: first_name,
                last_name: last_name,
                email: email,
                password: password,
                password_check: password2
            })
        }).done(function () {
            $('#register-status').text('Success');
            setTimeout(() => window.location.href = 'login.html', 1000);
        }).fail(function (xhr) {
            let errMsg = 'register error';
            try {
                const resp = JSON.parse(xhr.responseText);
                errMsg = JSON.stringify(resp);
            } catch (e) {}
            $('#register-status').text(errMsg);
        });
    });
});
