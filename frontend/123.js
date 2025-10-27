const LOGOUT_URL = 'http://localhost:8000/auth/logout/';
const BASE_URL = "http://localhost:8000/games";
const PUB_URL = "http://localhost:8000/publishers";
const DEFAULT_IMG = "images/default.jpg";

const handleLogout = () => {
    const refreshToken = getRefreshToken(); 
    const accessToken = getAccessToken();

    $.ajax({
        url: LOGOUT_URL,
        type: 'POST',
        contentType: 'application/json',
        headers: {
             'Authorization': 'Bearer ' + accessToken
        },
        data: JSON.stringify({ refresh: refreshToken }),

        complete: function() {
            removeTokensAndUser();
            alert("Ви успішно вийшли!");
            window.location.href = 'index.html';
        }
    });
};

const updateHeader = () => {
    const loggedIn = isAuthenticated();
    const username = getUsername();
    const $loginLink = $('#loginLink');
    const $registerLink = $('#registerLink');
    const $logoutBtn = $('#logoutButton');
    const $userNameDisplay = $('#userNameDisplay');

    if (loggedIn) {
        $loginLink.hide();
        $registerLink.hide();
        
        $logoutBtn.show().off('click').on('click', handleLogout);
        $userNameDisplay.text(username).show();
    } else {
        $loginLink.show();
        $registerLink.show();
        
        $logoutBtn.hide();
        $userNameDisplay.hide();
    }
};


$(document).ready(function() {
    updateHeader();
    $.get(`${BASE_URL}/`, function(data) {
        $("#gamesList").empty();
        data.forEach(game => {
            const card = $(`
                <div class="game-card">
                    <img src="${DEFAULT_IMG}" alt="${game.name}">
                    <div class="game-name">${game.name}</div>
                </div>
            `);

            card.click(function() {
                $("#modalBody").html(`
                    <h3>${game.name}</h3>
                    <p><strong>Genre:</strong> ${game.genre}</p>
                    <p><strong>Players:</strong> ${game.players}</p>
                    <p><strong>Durability:</strong> ${game.duration}</p>
                    <p><strong>Price:</strong> ₴${game.price}</p>
                    <p><strong>Description:</strong> ${game.description}</p>
                    <p><strong>Publisher:</strong> ${game.publisher}</p>
                `);
                $("#gameModal").fadeIn();
            });

            $("#gamesList").append(card);
        });
    });
    $.get(PUB_URL, function(data) {
        $("#publishersList").empty();
        data.forEach(pub => {
            const card = $(`
                <div class="publisher-card">
                    <div class="publisher-name">${pub.name}</div>
                </div>
            `);

            card.click(function() {
                $("#modalBody").html(`
                    <h3>${pub.name}</h3>
                    <p><strong>Country:</strong> ${pub.country}</p>
                    <p><strong>Year of Foundation:</strong> ${pub.founded}</p>
                `);
                $("#gameModal").fadeIn();
            });

            $("#publishersList").append(card);
        });
    });
    $("#toggleGames").click(function() {
        $("#gamesList").slideToggle();
        $(this).text(function(i, old) {
            return old.includes("▼") ? "🎲 Board Games ▲" : "🎲 Board Games ▼";
        });
    });

    $("#togglePublishers").click(function() {
        $("#publishersList").slideToggle();
        $(this).text(function(i, old) {
            return old.includes("▼") ? "📚 Publishers ▲" : "📚 Publishers ▼";
        });
    });

    $(".close").click(function() {
        $("#gameModal").fadeOut();
    });

    $(window).click(function(e) {
        if ($(e.target).is("#gameModal")) {
            $("#gameModal").fadeOut();
        }
    });
});