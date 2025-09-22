import { stripe } from "../lib/stripe.js";

export const createCheckoutSession = async (req, res) => {
    try {
        const products = req.body.products;

        if (!Array.isArray(products) || products.length === 0) {
            return res.status(400).json({ error: "Products are required" });
        }

        const lineItems = products.map((product) => ({
            price_data: {
                currency: "usd",
                product_data: {
                    name: product.title,
                    images: [product.image],
                },
                unit_amount: Math.round(product.price * 100), // price in cents
            },
            quantity: product.quantity || 1,
        }));

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: "http://localhost:5173/success",
            cancel_url: "http://localhost:5173/cancel",

        });

        res.json({ id: session.id });
    } catch (error) {
        console.error("Checkout error:", error);
        res.status(500).json({ error: error.message });
    }
};
