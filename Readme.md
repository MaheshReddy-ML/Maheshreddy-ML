# Mahesh Reddy

I build and evaluate small language-model systems. My current work focuses on how to test context policies, inspect model behavior across checkpoints, and run local inference.

[Portfolio and research](https://maheshreddyml.netlify.app) · [LinkedIn](https://www.linkedin.com/in/maheshreddy04) · [All repositories](https://github.com/MaheshReddy-ML?tab=repositories)

## Start here

| Project | What you can try |
| --- | --- |
| [Tensor Harness Lab](https://github.com/MaheshReddy-ML/tensor-harness-lab) | Run a no-model-download demo that tests an intervention and records why it was accepted or rejected. |
| [TraceAI](https://github.com/MaheshReddy-ML/TraceAI) | Replay a synthetic checkpoint study and open the evidence behind individual scores. |
| [Nova](https://github.com/MaheshReddy-ML/Nova) | Explore a voice-first research agent with a ledger of fetched sources. |
| [Emora](https://github.com/MaheshReddy-ML/AI-Companion) | Inspect a FastAPI application for local model inference, conversation memory and streaming voice. |
| [myMLlib](https://github.com/MaheshReddy-ML/myMLlib) | Fit a NumPy regression model and trace the gradient update in the source. |

## What I’m investigating

When does a smaller context actually help? In a held-out study, the optimized harness used 64.0% fewer input tokens than bounded model-driven execution. Exact matches fell from 35 to 21 out of 384 item–model observations. The tested weight edit tied the original model in the separate locked comparison. [Results and reproducibility notes](https://github.com/MaheshReddy-ML/tensor-harness-lab/tree/main/research)

If you try a project, reproducible bug reports and concrete questions are welcome in its issue tracker. [Earlier profile](https://github.com/MaheshReddy-ML/Maheshreddy-ML/blob/04ab6c92a207d082e3cc30aa46b3c5d5967e831e/Readme.md)

## Portfolio development

The portfolio is a React and Vite app hosted on Netlify. The site chapters live in `src/pages/`, with project and publication content in `src/data.ts` and the earlier study evidence in `src/data/studies.ts`.

Use Node.js 22.22 or later and pnpm 10.18.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm test
pnpm build
```

Netlify publishes `dist/`. Legacy routes are mapped in `public/_redirects` and in the router for local previews.

### Contact notifications

Enable form detection for the Netlify project before deploying. Netlify stores verified submissions and invokes `netlify/functions/submission-created.mts` to send the branded notification to `maheshreddygit@gmail.com`. The notification’s **Reply** action addresses the visitor.

Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Netlify’s Functions environment. The sender address must belong to a domain verified in Resend. Keep the built-in Netlify notification enabled while checking the first branded delivery, then turn it off if you want one email per submission. The Vite preview does not process submissions.

[Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) · [Netlify event functions](https://docs.netlify.com/build/functions/trigger-on-events/) · [Resend sending domains](https://resend.com/docs/dashboard/domains/introduction)
