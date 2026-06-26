import { pgTable, serial, text, timestamp, pgEnum, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const ticketTypeEnum = pgEnum("ticket_type", [
  "report_user",
  "ban_appeal",
  "character_death_appeal",
  "permadeath_request",
]);

export const ticketStatusEnum = pgEnum("ticket_status", [
  "pending",
  "awaiting_user_response",
  "under_investigation",
  "accepted",
  "denied",
  "resolved",
  "closed",
]);

export const ticketsTable = pgTable("tickets", {
  id: serial("id").primaryKey(),
  ticketCode: text("ticket_code").notNull().unique(),
  type: ticketTypeEnum("type").notNull(),
  status: ticketStatusEnum("status").notNull().default("pending"),
  robloxUsername: text("roblox_username").notNull(),
  discordUsername: text("discord_username").notNull(),
  discordUserId: text("discord_user_id"),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  reason: text("reason").notNull(),
  additionalInfo: text("additional_info"),
  evidenceUrls: text("evidence_urls").array().notNull().default([]),
  assignedTo: text("assigned_to"),
  assignedStaffName: text("assigned_staff_name"),
  tags: text("tags").array().notNull().default([]),
  submittedById: integer("submitted_by_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const ticketMessagesTable = pgTable("ticket_messages", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id").notNull(),
  content: text("content").notNull(),
  isStaff: text("is_staff").notNull().default("false"),
  senderName: text("sender_name").notNull(),
  senderAvatar: text("sender_avatar"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const ticketTimelineTable = pgTable("ticket_timeline", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id").notNull(),
  event: text("event").notNull(),
  description: text("description").notNull(),
  actorName: text("actor_name"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const ticketNotesTable = pgTable("ticket_notes", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id").notNull(),
  content: text("content").notNull(),
  authorName: text("author_name").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTicketSchema = createInsertSchema(ticketsTable).omit({ id: true, ticketCode: true, createdAt: true, updatedAt: true });
export type InsertTicket = z.infer<typeof insertTicketSchema>;
export type Ticket = typeof ticketsTable.$inferSelect;

export const insertTicketMessageSchema = createInsertSchema(ticketMessagesTable).omit({ id: true, createdAt: true });
export type InsertTicketMessage = z.infer<typeof insertTicketMessageSchema>;
export type TicketMessage = typeof ticketMessagesTable.$inferSelect;
