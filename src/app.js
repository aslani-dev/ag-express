import express from "express";
import cors from "cors";
import { tickets } from "./data/tickets.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/api/tickets", (req, res) => {
  res.json(tickets);
});
app.post("/api/tickets", (req, res) => {
  const data = req.body;
  console.log("im in create ticket: ");

  const newTicket = {
    ...data,
    id: Math.random().toString(36).substr(2, 9), // unique-ish ID
    createdAt: new Date().toISOString(),
  };

  tickets.push(newTicket);

  return res.status(201).json({ ticket: newTicket });
});

app.delete("/api/tickets/:id", (req, res) => {
  const id = req.params.id;

  const ticketIndex = tickets.findIndex((ticket) => ticket.id == id);

  if (ticketIndex === -1) {
    return res.status(404).json({
      error: true,
      message: `Ticket with ID ${id} not found`,
    });
  }

  const deletedTicket = tickets.splice(ticketIndex, 1)[0];

  res.json(deletedTicket);
});

app.patch("/api/tickets/:id", (req, res) => {
  const id = req.params?.id;
  const data = req.body;

  const ticketIndex = tickets.findIndex((ticket) => ticket.id == id);

  if (ticketIndex === -1) {
    return res.status(404).json({ message: "Ticket not found" });
  }

  tickets[ticketIndex] = { ...tickets[ticketIndex], ...data };
  res.json(tickets[ticketIndex]);
});

export default app;
