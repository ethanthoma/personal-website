package internal

type ResearchEntry struct {
	Title   string
	Meta    string
	Summary string
	URL     string
}

var Research = []ResearchEntry{
	{
		Title:   "Flexure",
		Meta:    "Matter State · 2026",
		Summary: "Multilevel equivariant graph optimizer for cloth and soft-body simulation. Lower error than NeDO across all five scenes with 84% fewer parameters (18.1k vs 113.6k).",
		URL:     "https://matterstateresearch.com/flexure",
	},
	{
		Title:   "Decern",
		Meta:    "Matter State · 2026",
		Summary: "Discriminative model for typed decisions with documented methods, evaluation, and limitations.",
		URL:     "https://matterstateresearch.com/decern",
	},
	{
		Title:   "Amortized Planning Needs an Inner Rollout Loop",
		Meta:    "TMLR (submitted) · 2026",
		Summary: "Recurrent PointMaze planner improves from 1% to 64% solve rate with rollout feedback (84% with separate weights per pass, 1% without rollouts).",
	},
	{
		Title:   "Structured Representations for Inspectable AI",
		Meta:    "MSc thesis · 2026",
		Summary: "Dynamic Compute Tree Modeling cut validation loss by 20.7% vs GPT-2 across three seeds, and knowledge graphs lifted GitHub issue macro F1 by 33.6% (0.356 to 0.476).",
	},
}
