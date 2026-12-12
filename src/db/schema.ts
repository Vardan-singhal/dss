import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  enquiryType: varchar("enquiry_type", { length: 20 }).notNull(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  companyName: varchar("company_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  productCategory: varchar("product_category", { length: 80 }).notNull(),
  productModel: varchar("product_model", { length: 80 }),
  quantity: varchar("quantity", { length: 60 }).notNull(),
  requirement: text("requirement").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
