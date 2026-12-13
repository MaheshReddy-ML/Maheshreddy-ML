[![Mahesh Reddy · మహేష్ రెడ్డి — AI Researcher and Engineer](docs/profile/signal.svg)](https://maheshreddyml.netlify.app/)

<p align="center">
  <strong><a href="https://maheshreddyml.netlify.app/">Portfolio</a> &nbsp;·&nbsp;
  <a href="https://maheshreddyml.netlify.app/lab">Lab</a> &nbsp;·&nbsp;
  <a href="https://maheshreddyml.netlify.app/research">Papers</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/maheshreddy04">LinkedIn</a> &nbsp;·&nbsp;
  <a href="mailto:maheshreddygit@gmail.com">Email</a></strong>
</p>

I’m Mahesh, an AI research intern at **GYT Workz** and a student at **Parul University**. I build voice agents and study what small language models forget when you give them less context.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MaheshReddy-ML/Maheshreddy-ML/output/github-contribution-grid-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/MaheshReddy-ML/Maheshreddy-ML/output/github-contribution-grid-snake.svg" />
  <img width="100%" alt="A snake eats its way through my GitHub contribution calendar" src="https://raw.githubusercontent.com/MaheshReddy-ML/Maheshreddy-ML/output/github-contribution-grid-snake.svg" />
</picture>

## How much context can a model lose?

In [**Tensor Harness Lab**](https://github.com/MaheshReddy-ML/tensor-harness-lab), I ran the same 192 questions through two Qwen models. One policy cut input tokens by **29%**, but exact answers fell from **43 to 21** across 384 trials. Switching back to the base instructions brought the score to **38** at nearly the same token cost.

The tool lets you replay those comparisons, inspect missing evidence and test a weight edit against matched controls.

[Explore the case study](https://maheshreddyml.netlify.app/lab/tensor-harness-lab) · [Read the results](https://github.com/MaheshReddy-ML/tensor-harness-lab#measured-results) · [Try the offline demo](https://github.com/MaheshReddy-ML/tensor-harness-lab#quick-start)

## What I build

### [Nova](https://github.com/MaheshReddy-ML/Nova) · Voice research agent

Ask Nova to research a business, inspect the pages it actually read, then review a website concept and an email draft. You decide when to send it. [See the workflow](https://maheshreddyml.netlify.app/lab/nova)

### [TraceAI](https://github.com/MaheshReddy-ML/TraceAI) · Model evaluation

When a model starts getting a question wrong, TraceAI helps pinpoint the checkpoint where its answer changed. Each score links back to the raw response and the rule that scored it. [Read the preprint](https://doi.org/10.5281/zenodo.23242215)

### [Emora](https://github.com/MaheshReddy-ML/AI-Companion) · Local AI companion

Emora runs Qwen3 on Apple Silicon, speaks through an animated avatar and lets you review or delete what it remembers. [Read the paper](https://doi.org/10.5281/zenodo.22267180)

### [MiniGPT](https://github.com/MaheshReddy-ML/MiniGPT-Emotional-Support) · From scratch

I wrote a GPT-style transformer in PyTorch, built a 16k-token BPE vocabulary and trained it on 52,137 dialogue pairs. [Inside the model](https://maheshreddyml.netlify.app/lab/minigpt)

<details>
<summary><strong>More projects in voice, vision and applied ML</strong></summary>

- [Jarvis](https://github.com/MaheshReddy-ML/Jarvis) runs a local voice assistant from the terminal. [SentinelAI](https://github.com/MaheshReddy-ML/SentinelAI) separates language understanding from rule-based decisions.
- [SignFormer](https://github.com/MaheshReddy-ML/Sign_language_detection) recognises signed letters from a webcam. [F1 Pit](https://github.com/MaheshReddy-ML/F1-Pit) predicts pit stops on the next lap.
- [Customer Intelligence](https://github.com/MaheshReddy-ML/customer-intelligence-system) groups shoppers by purchasing patterns. [Risk Portal](https://github.com/MaheshReddy-ML/Student-Performance-Risk-Portal) explores factors associated with academic risk.
- [Word2Vec chatbot](https://github.com/MaheshReddy-ML/lstm-chatbot-word2vec), [Shakespeare generator](https://github.com/MaheshReddy-ML/shakespeare-text-generator-lstm) and [EmailFilterAI](https://github.com/MaheshReddy-ML/EmailFilterAI) cover dialogue, generation and classification.
- [myMLlib](https://github.com/MaheshReddy-ML/myMLlib), [Hyderabad rents](https://github.com/MaheshReddy-ML/Hyderabad_House_Rent_Predictor) and [feature scaling](https://github.com/MaheshReddy-ML/Breast-Cancer-Detection) trace my path from manual gradient descent to neural networks.

</details>

## Open source

During GirlScript Summer of Code 2026, I contributed a [training pipeline for AegisAI](https://github.com/SdSarthak/AegisAI/pull/338) and a [preprocessing module for Disease Prediction](https://github.com/aliviahossain/Disease-prediction/pull/246).

Working on local models or voice interfaces? [Write to me](mailto:maheshreddygit@gmail.com) or [browse my repositories](https://maheshreddyml.netlify.app/repositories).
