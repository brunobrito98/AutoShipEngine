import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const quoteRequestSchema = z.object({
  pickupZip: z.string().min(5, "Valid ZIP code required"),
  deliveryZip: z.string().min(5, "Valid ZIP code required"),
  vehicleType: z.enum(["sedan", "suv", "truck", "luxury"]),
  transportType: z.enum(["open", "enclosed"]),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone number required"),
  pickupDate: z.string().optional(),
  message: z.string().optional(),
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
