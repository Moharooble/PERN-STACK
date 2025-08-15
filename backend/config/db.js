import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const { PGHOST, PGUSER, PGPASSWORD, PGDATABASE } = process.env;

export const sql = neon(
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`,
);

// psql 'postgresql://neondb_owner:npg_1urenxDXH0Ao@ep-jolly-paper-a2ovz99z-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
