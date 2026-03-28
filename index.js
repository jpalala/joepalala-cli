#!/usr/bin/env node

// Simple CLI greeting
const args = process.argv.slice(2);
const name = args[0] || "World";

if (name.toLowerCase() === "joe") {
    console.log("📱 If contacting Joe, please message him on social media.");
} else {
    console.log(`👋 Hello, ${name}! Welcome to your CLI tool.`);
}