#!/usr/bin/env node

const { Command } = require("commander");
const {
  seedListings,
  deleteAllListings,
} = require("../index.js");

const program = new Command();

program
  .name("listing-data-cli")
  .description("CLI tool for managing product listing data")
  .version("1.0.0");

program
  .command("seedListings")
  .description("Seed all listings into MongoDB")
  .action(() => seedListings());

program
  .command("deleteAllListings")
  .description("Delete all listings from MongoDB")
  .action(() => deleteAllListings());

program.parse(process.argv);