import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import productRoutes from "./routes/productRoutes.js";
import { sql } from "./config/db.js";
import { aj } from "./lib/arcjet.js";




dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Initialize Arcjet middleware
// app.use(aj.middleware());

app.use(async (req, res, next) => {
  try {
    const decision = await aj.protect(req, {
      requested:1,

    })
    if(decision.isDenied()){
      if(decision.reason.isRateLimit()){
        res.status(429).json({ error: "too many requenst" });
      }else if(decision.reason.isBot()){
        res.status(403).json({  error: "bot detected" });

    }else{
      res.status({error: "forbidden"});
    }
    return;
    }

    // check if the request is from a spoofed bot
    if(decision.results.some(result => result.reason.isBot() && result.reason.isSpoofed())){
        res.status(403).json({ error: "Spoofed bot detected" });
        return;
    } 

    next();

  } catch (error) {
    console.error("Arcjet middleware error:", error);
    res.status(500).json({ success: false, message: "Arcjet middleware error" });
  }
})



app.use("/api/products", productRoutes);

async function initDB() {
  try {
    await sql`
    CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    image VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIFMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running on port" + PORT);
  });
});
