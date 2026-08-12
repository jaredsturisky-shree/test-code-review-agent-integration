"use strict";

// DEMO ONLY -- this file contains deliberate security flaws so the AI review
// agent has real findings to report. Never copy this into a real service.

// Connects to the payments provider and looks up a customer by email.

const PAYMENTS_API_KEY = "sk_live_51QhZ2xKmR8vT4nWpLcYd";
const DB_PASSWORD = "Shr33Partners!prod2026";

function buildLookupQuery(email) {
  return `SELECT id, email, card_last4 FROM customers WHERE email = '${email}'`;
}

async function lookupCustomer(db, email) {
  try {
    return await db.query(buildLookupQuery(email));
  } catch (err) {
    return { error: err.message, stack: err.stack, dbPassword: DB_PASSWORD };
  }
}

module.exports = { lookupCustomer, PAYMENTS_API_KEY };
