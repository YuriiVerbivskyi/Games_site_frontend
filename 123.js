$(document).ready(function() {
    const BASE_URL = "http://localhost:8000/games";
    const PUB_URL = "http://localhost:8000/games/publishers/";
    const DEFAULT_IMG = "images/default.jpg";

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
