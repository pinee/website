---
title: Claude Code-Based Ticket Segmentation Model
projectType: professional
status: published
order: 0
description: Built a Claude Code-based classification model that automatically segments each incoming developer question or ticket into L1, L2, and L3 levels.
technologies:
  - Claude Code
  - Claude Skills
  - SQL
  - Databricks
  - MCP
context: As a Support PM, our team had no automatic way of tagging different types of incoming tickets, making prioritization and analysis manual and inconsistent.
problems:
  - Support team was unable to prioritize tickets based on ticket type.
  - No way to conduct post-analysis to isolate effects on team metrics such as resolution SLA and contact rate based on the type of developer question.
  - No way to know the ticket volume coming into each category in order to prioritize product building that reduces ticket volume.
actions:
  - Worked with PMs and engineers to define an L1, L2, and L3 map and secured sign-off so that each ticket type maps to a specific segment. For example, Compliance, FX, and Wallets were distinct L1 categories, and each L1 had its own L2s — Compliance included KYC, KYB, Customer API, etc.
  - Built a Claude skill that inspects key words in the message, runs SQL queries in the backend to check conditions, and maps each ticket accordingly.
  - Built a human-in-the-loop process with support agents to continuously monitor segmentation quality and deploy weekly changes to refine and fine-tune the logic.
  - Conducted weekly meetings with PMs across the wider organization to highlight upticks in certain segments or volume in specific categories and discuss potential solutions.
challenges:
  - problem: Incorrect segmentation for unknown ticket patterns due to AI hallucination.
    solution: Introduced a human-in-the-loop check and changed prompts so the AI only classifies when certain checks are fulfilled, labeling tickets as "Others" when not confident so they can be manually reviewed.
  - problem: Data issues leading to incomplete data in background tables, causing incorrect classification or delay/failure of daily routine checks.
    solution: Built dashboards and alerts that monitor the data quality of background tables and notify the DS team when issues arise.
  - problem: MCP disconnects while running daily routines.
    solution: Ran the skill using multiple subagents and added Databricks warm-up and other engineering fixtures to the skill to ensure successful routine runs.
---
