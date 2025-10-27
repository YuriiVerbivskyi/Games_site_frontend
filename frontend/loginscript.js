$(document).ready(function () {
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();

        const username = $('#username').val();
        const password = $('#password').val();

        $.ajax({
            url: 'http://localhost:8000/auth/token/',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ username, password })
        }).done(function (data) {
            localStorage.setItem('access_token', data.access);
            localStorage.setItem('refresh_token', data.refresh);
            localStorage.setItem('username', data.username || username);

            $('#login-status').text('Success');
            const redirectUrl = localStorage.getItem('redirect_after_login') || 'index.html';
            localStorage.removeItem('redirect_after_login');

            setTimeout(() => window.location.href = redirectUrl, 1000);

        }).fail(function (xhr) {
            let errMsg = 'Login error! Check your username and password.';
            try {
                const resp = JSON.parse(xhr.responseText);
                if (resp.detail) {
                     errMsg = resp.detail;
                } else {
                     errMsg = JSON.stringify(resp);
                }
            } catch (e) {}
            $('#login-status').text(errMsg);
        });
    });
});