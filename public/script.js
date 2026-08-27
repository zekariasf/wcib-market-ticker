/*
====================================================
WCIB MARKET DATA APPLICATION
====================================================
*/


const tickerTrack =
    document.getElementById(
        "ticker-track"
    );


const marketGrid =
    document.getElementById(
        "market-grid"
    );


const marketStatus =
    document.getElementById(
        "market-status"
    );


/*
====================================================
GET MARKET DATA FROM API
====================================================
*/

async function getMarketData() {

    try {

        console.log(
            "Requesting market data..."
        );


        const response =
            await fetch(
                "/api/market"
            );


        if (!response.ok) {

            throw new Error(
                `HTTP ${response.status}`
            );

        }


        const data =
            await response.json();


        console.log(
            "API response:",
            data
        );


        /*
        Display data.
        */

        buildTicker(
            data.securities
        );


        buildMarketCards(
            data.securities
        );


        updateMarketStatus(
            data
        );


    }

    catch (error) {

        console.error(
            "Market API error:",
            error
        );


        tickerTrack.innerHTML = `

            <div class="ticker-item">

                Market data unavailable

            </div>

        `;


        marketStatus.textContent =
            "Unable to connect to market data.";

    }

}


/*
====================================================
CREATE TICKER ITEM
====================================================
*/

function createTickerItem(stock) {

    const item =
        document.createElement(
            "div"
        );


    item.classList.add(
        "ticker-item"
    );


    const isPositive =
        stock.change >= 0;


    const directionClass =
        isPositive
            ? "positive"
            : "negative";


    const arrow =
        isPositive
            ? "▲"
            : "▼";


    item.innerHTML = `

        <span class="ticker-symbol">

            ${stock.symbol}

        </span>


        <span class="ticker-name">

            ${stock.name}

        </span>


        <span class="ticker-price">

            ${formatPrice(
                stock.lastPrice
            )}

        </span>


        <span
            class="ticker-change
            ${directionClass}"
        >

            ${arrow}

            ${Math.abs(
                stock.change
            ).toFixed(2)}%

        </span>

    `;


    return item;
}


/*
====================================================
BUILD TICKER
====================================================
*/

function buildTicker(
    securities
) {

    tickerTrack.innerHTML =
        "";


    /*
    First copy.
    */

    securities.forEach(
        stock => {

            tickerTrack.appendChild(
                createTickerItem(
                    stock
                )
            );

        }
    );


    /*
    Second copy.

    Required for the infinite
    scrolling effect.
    */

    securities.forEach(
        stock => {

            tickerTrack.appendChild(
                createTickerItem(
                    stock
                )
            );

        }
    );

}


/*
====================================================
BUILD MARKET CARDS
====================================================
*/

function buildMarketCards(
    securities
) {

    marketGrid.innerHTML =
        "";


    securities.forEach(
        stock => {

            const card =
                document.createElement(
                    "div"
                );


            card.classList.add(
                "market-card"
            );


            const isPositive =
                stock.change >= 0;


            const directionClass =
                isPositive
                    ? "positive"
                    : "negative";


            const arrow =
                isPositive
                    ? "▲"
                    : "▼";


            card.innerHTML = `

                <div class="market-card-top">

                    <div>

                        <div class="market-symbol">

                            ${stock.symbol}

                        </div>

                        <div class="market-name">

                            ${stock.name}

                        </div>

                    </div>

                </div>


                <div class="market-price">

                    ${formatPrice(
                        stock.lastPrice
                    )}

                </div>


                <div
                    class="market-change
                    ${directionClass}"
                >

                    ${arrow}

                    ${Math.abs(
                        stock.change
                    ).toFixed(2)}%

                </div>

            `;


            marketGrid.appendChild(
                card
            );

        }
    );

}


/*
====================================================
MARKET STATUS
====================================================
*/

function updateMarketStatus(
    data
) {

    const status =
        data.status ||
        "UNKNOWN";


    const updated =
        data.updatedAt ||
        "";


    const date =
        new Date(
            updated
        );


    marketStatus.textContent =
        `Market: ${status} | Last update: ${date.toLocaleTimeString()}`;

}


/*
====================================================
FORMAT PRICE
====================================================
*/

function formatPrice(
    price
) {

    return Number(
        price
    ).toLocaleString(
        undefined,
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 4
        }
    );

}


/*
====================================================
INITIAL LOAD
====================================================
*/

getMarketData();