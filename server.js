const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;


/*
====================================================
MARKET DATA
====================================================

For now this is our simulated ESX data source.

Later this could come from:

ESX API
   ↓
WCIB backend
   ↓
our website
*/

const marketData = {

    market: "ESX",

    status: "OPEN",

    updatedAt:
        new Date().toISOString(),

    securities: [

        {
            symbol: "WGBX",
            name: "Wegagen Bank S.C.",
            lastPrice: 1366.28,
            change: 9.00
        },

        {
            symbol: "AWAB",
            name: "Awash Bank S.C.",
            lastPrice: 2457.37,
            change: 1.62
        },

        {
            symbol: "ABAYB",
            name: "Abay Bank S.C.",
            lastPrice: 1325.00,
            change: 0.04
        },

        {
            symbol: "GDAB",
            name: "Gadaa Bank S.C.",
            lastPrice: 1294.38,
            change: -1.12
        },

        {
            symbol: "TELE",
            name: "Ethio Telecom S.C.",
            lastPrice: 438.61,
            change: -2.47
        },

        {
            symbol: "BOAX",
            name: "Bank of Abyssinia S.C.",
            lastPrice: 1716.05,
            change: -0.31
        },

        {
            symbol: "IBMM",
            name: "IBMM",
            lastPrice: 16.3724,
            change: 25.94
        }

    ]

};


/*
====================================================
API ENDPOINT
====================================================
*/

app.get(
    "/api/market",
    (req, res) => {

        /*
        Update timestamp every time
        the API is requested.
        */

        marketData.updatedAt =
            new Date().toISOString();


        res.json(marketData);

    }
);


/*
====================================================
SERVE WEBSITE
====================================================
*/

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);


/*
====================================================
START SERVER
====================================================
*/

app.listen(
    PORT,
    () => {

        console.log(
            `WCIB server running at http://localhost:${PORT}`
        );

        console.log(
            `Market API: http://localhost:${PORT}/api/market`
        );

    }
);