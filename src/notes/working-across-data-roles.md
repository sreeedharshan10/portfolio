---
title: Notes on working across data engineering, data science and AI
date: 2026-11-10
summary: What changes, and what stays the same, when you move between building pipelines, building models and building AI products.
draft: true
---

I work across three roles that are often treated as separate careers: data engineer, data scientist and AI engineer. These are notes on what carries over between them and what has to be learned fresh.

[Add one or two sentences on how you came to work across all three.]

## What carries over

**Caring about the data first.** Every role eventually comes back to the same question: is the input right? Pipelines, models and LLM apps all fail quietly when the data underneath them drifts.

**Writing code other people can run.** Version control, tests, reviews and clear READMEs matter just as much in a notebook-heavy data science project as in a production service.

**Explaining trade-offs.** Whether it is batch versus streaming, a simple model versus a complex one, or a larger LLM versus a cheaper one, the job is often to lay out the options and their costs clearly.

## What each role adds

- **Data engineering** teaches reliability: idempotent jobs, schemas, monitoring, and thinking about what happens at 3 a.m. when something breaks.
- **Data science** teaches scepticism: baselines, validation, and asking whether a result would survive a different sample.
- **AI engineering** teaches product thinking under uncertainty: evaluation sets, guardrails, latency and cost, and designing for answers that are sometimes wrong.

## What I am learning now

[List what you are currently learning and why, e.g. agents, streaming ML, data contracts.]

## Advice I would give

[Write the advice you would give someone who wants to grow across these roles.]
