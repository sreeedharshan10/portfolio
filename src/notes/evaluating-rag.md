---
title: Evaluating a RAG system before your users do
date: 2026-11-19
summary: Split the problem in two, retrieval and generation, and build a small labelled set before you tune anything.
draft: true
---

A retrieval-augmented generation (RAG) demo can look excellent on the five questions you tried while building it. Real users ask the sixth question. Evaluation is how you find out what happens then, before they do.

[Add the context: what kind of RAG system you built or are building, and for whom.]

## Split the problem in two

When an answer is wrong, there are two very different causes:

1. **Retrieval failed:** the right passage was never handed to the model.
2. **Generation failed:** the right passage was there, but the model ignored it, misread it, or added things that were not in it.

Measuring them separately tells you where to spend effort. Tuning prompts will not fix a retriever that never finds the right document.

## Start with a small golden set

Before tuning anything, write down 30 to 50 real questions with:

- the expected answer, in a sentence or two
- the document (or chunk) that contains it

Thirty good examples beat three hundred synthetic ones you never read.

## Retrieval metrics

For each question, check whether the labelled chunk appears in the top *k* results.

```python
def hit_rate_at_k(results: dict[str, list[str]], gold: dict[str, str], k: int = 5) -> float:
    """Share of questions whose gold chunk is in the top-k retrieved chunks."""
    hits = sum(1 for q, chunk in gold.items() if chunk in results[q][:k])
    return hits / len(gold)
```

Hit rate at 5 is easy to explain and quickly shows the effect of chunk size, embedding model or hybrid search changes.

## Generation checks

For answers, I look at three things:

- **Correct:** does it match the expected answer?
- **Grounded:** is every claim supported by the retrieved text?
- **Honest when unsure:** does it say "I don't know" when the context does not contain the answer?

An LLM can grade these against your golden set, but spot-check its grades by hand. A judge you have not checked is just another model you are trusting blindly.

## Make it a habit

Run the evaluation on every meaningful change (new chunking, new prompt, new model) and keep the scores in a table. The value is not one number; it is seeing which change moved which metric.

[Add what surprised you most when you first evaluated a RAG system.]
