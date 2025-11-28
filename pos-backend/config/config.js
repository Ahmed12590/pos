require("dotenv").config();

// Validate critical environment variables
if (!process.env.JWT_SECRET) {
    console.error("❌ ERROR: JWT_SECRET environment variable is not set!");
    console.error("Please create a .env file in the backend directory with JWT_SECRET");
    process.exit(1);
}

const config = Object.freeze({
    port: process.env.PORT || 5000,
    databaseURI: process.env.MONGODB_URI || "mongodb://localhost:27017/pos-db",
    nodeEnv : process.env.NODE_ENV || "development",
    accessTokenSecret: process.env.JWT_SECRET,
    razorpayKeyId: process.env.RAZORPAY_KEY_ID,
    razorpaySecretKey: process.env.RAZORPAY_KEY_SECRET,
    razorpyWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET
});

module.exports = config;
