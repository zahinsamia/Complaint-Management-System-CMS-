import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Complaint from './src/models/Complaint.js'; 

dotenv.config();

const sampleComplaints = [
  // --- SUPPORT CATEGORY ---
  { customerName: "Alice Smith", customerEmail: "alice@example.com", subject: "Internet Down", category: "Support", priority: "High", status: "Open", description: "Fiber optic line seems cut outside." },
  { customerName: "Kevin Hart", customerEmail: "kevin@comedy.com", subject: "Slow Website", category: "Support", priority: "Medium", status: "Open", description: "Dashboard takes 10 seconds to load." },
  { customerName: "Nina Simone", customerEmail: "nina@jazz.com", subject: "Bad Audio", category: "Support", priority: "Medium", status: "In Progress", description: "Static noise during high-fidelity playback." },
  { customerName: "Tony Stark", customerEmail: "tony@stark.com", subject: "AI Glitch", category: "Support", priority: "High", status: "Resolved", description: "The Jarvis module isn't responding to voice." },

  // --- BILLING CATEGORY ---
  { customerName: "Bob Jones", customerEmail: "bob@test.com", subject: "Double Billing", category: "Billing", priority: "Medium", status: "In Progress", description: "Charged twice for the November subscription." },
  { customerName: "George Miller", customerEmail: "george@madmax.com", subject: "Subscription Cancel", category: "Billing", priority: "Low", status: "Open", description: "Tried to cancel but the button is greyed out." },
  { customerName: "Mike Tyson", customerEmail: "mike@iron.com", subject: "Payment Failed", category: "Billing", priority: "High", status: "Open", description: "Card declined even though balance is sufficient." },
  { customerName: "Quinn Fabray", customerEmail: "quinn@glee.com", subject: "Promotion Code", category: "Billing", priority: "Low", status: "Resolved", description: "Discount code didn't apply at checkout." },

  // --- PRODUCT CATEGORY ---
  { customerName: "Charlie Brown", customerEmail: "charlie@peanuts.com", subject: "Product Damaged", category: "Product", priority: "High", status: "Open", description: "The box arrived crushed and the item is bent." },
  { customerName: "Hannah Abbott", customerEmail: "hannah@hogwarts.com", subject: "Wrong Size Sent", category: "Product", priority: "Medium", status: "Resolved", description: "Received Large instead of Small." },
  { customerName: "Oscar Isaac", customerEmail: "oscar@dune.com", subject: "Damaged Screen", category: "Product", priority: "High", status: "Open", description: "Phone screen arrived with a hairline crack." },

  // --- DELIVERY CATEGORY ---
  { customerName: "Ethan Hunt", customerEmail: "ethan@impossible.com", subject: "Late Delivery", category: "Delivery", priority: "Medium", status: "Open", description: "Package is 3 days overdue without update." },
  { customerName: "Ian Wright", customerEmail: "ian@football.com", subject: "Missing Item", category: "Delivery", priority: "High", status: "Open", description: "One item missing from the sealed order." },
  { customerName: "Laura Croft", customerEmail: "laura@tomb.com", subject: "Address Change", category: "Delivery", priority: "Low", status: "Resolved", description: "Updated delivery address mid-transit." },
  { customerName: "Peter Parker", customerEmail: "peter@dailybugle.com", subject: "Package Stolen", category: "Delivery", priority: "High", status: "Open", description: "Tracking says delivered but porch is empty." },

  // --- ACCOUNT CATEGORY ---
  { customerName: "Diana Prince", customerEmail: "diana@wonder.com", subject: "Login Issue", category: "Account", priority: "Low", status: "Resolved", description: "Verification email never arrived." },
  { customerName: "Steve Rogers", customerEmail: "steve@avengers.com", subject: "Account Lockout", category: "Account", priority: "Medium", status: "Open", description: "Account locked after 3 failed attempts." },
  { customerName: "Bruce Wayne", customerEmail: "bruce@wayne.com", subject: "Security Breach", category: "Account", priority: "High", status: "In Progress", description: "Received a login alert from an unknown device." },

  // --- REFUND CATEGORY ---
  { customerName: "Fiona Gallagher", customerEmail: "fiona@southside.com", subject: "Refund Status", category: "Refund", priority: "High", status: "In Progress", description: "Waiting for refund for over a week now." },
  { customerName: "Julia Roberts", customerEmail: "julia@pretty.com", subject: "Refund Request", category: "Refund", priority: "Low", status: "In Progress", description: "Returning the item as it didn't fit." },
  { customerName: "Wanda Maximoff", customerEmail: "wanda@vision.com", subject: "Partial Refund", category: "Refund", priority: "Medium", status: "Open", description: "Only received half of the expected refund." },

  // --- MIXED ADDITIONS ---
  { customerName: "Thor Odinson", customerEmail: "thor@asgard.com", subject: "Hammer Repair", category: "Support", priority: "High", status: "Open", description: "The handle is coming loose." },
  { customerName: "Loki Laufeyson", customerEmail: "loki@tva.com", subject: "Wrong Invoice", category: "Billing", priority: "Low", status: "Open", description: "I was billed for a timeline I didn't visit." },
  { customerName: "Natasha Romanoff", customerEmail: "nat@widow.com", subject: "Late Arrival", category: "Delivery", priority: "Medium", status: "In Progress", description: "Stealth shipment was detected and delayed." },
  { customerName: "Sam Wilson", customerEmail: "sam@wings.com", subject: "Broken Parts", category: "Product", priority: "Medium", status: "Resolved", description: "The wing stabilizer was snapped in the box." }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");
    
    await Complaint.deleteMany({}); 
    await Complaint.insertMany(sampleComplaints);
    
    console.log(`Successfully seeded ${sampleComplaints.length} complaints!`);
    process.exit();
  } catch (err) {
    console.error("Error seeding database:", err.message);
    process.exit(1);
  }
};

seedDB();