// const axios = require("axios")

// const CHAPA_URL = process.env.CHAPA_URL || "https://api.chapa.co/v1/transaction/initialize"
// const CHAPA_AUTH = process.env.CHAPA_AUTH // || register to chapa and get the key

// const initializePayment = async (req, res) => {

//     const config = {
//         headers: {
//             Authorization: CHAPA_AUTH
//         }
//     }

//     // chapa redirect you to this url when payment is successful
//     const CALLBACK_URL = "http://localhost:3000"

//     // a unique reference given to every transaction
//     const TEXT_REF = "tx-myecommerce12345-" + Date.now()

//     // form data
//     const data = {
//         amount: req.body.amount, 
//         currency: 'ETB',
//         email: 'ato@ekele.com',
//         first_name: 'Ato',
//         last_name: 'Ekele',
//         tx_ref: TEXT_REF,
//         callback_url: CALLBACK_URL
//     }

//     // post request to chapa
//     await axios.post(CHAPA_URL, data, config)
//         .then((response) => {
//             res.send(response.data.data.checkout_url)
//             console.log(response.data)
//         })
//         .catch((err) => console.log(err))

//         /* res.json({res: "message", url: CALLBACK_URL}) */
// }

// const verifyPayment = async (req, res) => {
//         await axios.get("https://api.chapa.co/v1/transaction/verify/" + req.params.id, config)
//             .then((response) => {
//                 console.log(response)
//                 res.json({message: response})
//             }) 
//             .catch((err) => {
//                 console.log("Payment can't be verfied", err)
//                 res.json({error: err})
//             })

//             res.json({message: "response", param: req.params.id})
// }

// module.exports = { initializePayment, verifyPayment }

const axios = require("axios");

const CHAPA_URL = process.env.CHAPA_URL || "https://api.chapa.co/v1/transaction/initialize";
const CHAPA_SECRET_KEY = process.env.CHAPA_SECRET_KEY; // from .env

// Initialize Payment
const initializePayment = async (req, res) => {
    try {
        const config = {
            headers: {
                Authorization: `Bearer ${CHAPA_SECRET_KEY}`,
                "Content-Type": "application/json"
            }
        };

        const CALLBACK_URL = "http://localhost:3000/payment-success";
        const TEXT_REF = "tx-myecommerce12345-" + Date.now();

        const data = {
            amount: req.body.amount,
            currency: "ETB",
            email: req.body.email,
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            tx_ref: TEXT_REF,
            callback_url: CALLBACK_URL
        };

        const response = await axios.post(CHAPA_URL, data, config);
        res.json({ checkout_url: response.data.data.checkout_url });
        console.log(response.data);
    } catch (err) {
        console.error("Payment initialization error:", err.response?.data || err.message);
        res.status(500).json({ error: "Payment initialization failed" });
    }
};

// Verify Payment
const verifyPayment = async (req, res) => {
    try {
        const config = {
            headers: {
                Authorization: `Bearer ${CHAPA_SECRET_KEY}`
            }
        };

        const response = await axios.get(
            `https://api.chapa.co/v1/transaction/verify/${req.params.id}`,
            config
        );

        res.json({ status: response.data.status, data: response.data.data });
        console.log(response.data);
    } catch (err) {
        console.error("Payment verification error:", err.response?.data || err.message);
        res.status(500).json({ error: "Payment verification failed" });
    }
};

module.exports = { initializePayment, verifyPayment };
