

# GitHub & LeetCode Profile Integration

## Overview
Add two new sections to the portfolio — a **GitHub Stats** section and a **LeetCode Stats** section — that fetch real profile data and display contribution heatmaps, stats, and contest info.

## Data Sources

**GitHub** (username: `PranavTamada`)
- Profile stats via `https://api.github.com/users/PranavTamada` (repos, followers, etc.)
- Contribution heatmap via `https://github-contributions-api.jogruber.de/v4/PranavTamada` (free, no auth needed)

**LeetCode** (username: `pranav_leet-5`)
- User profile & solved problems via LeetCode GraphQL endpoint
- Contest rating & history
- Submission calendar heatmap
- Since LeetCode has CORS restrictions, we'll use a public proxy: `https://leetcode-stats-api.herokuapp.com/pranav_leet-5` or build a simple CORS-friendly fetch via `alfa-leetcode-api` (`https://alfa-leetcode-api.onrender.com`)

## New Components

### 1. `GitHubSection.tsx`
- **Profile card**: Avatar, bio, public repos count, followers, following
- **Contribution heatmap**: Custom SVG/CSS grid showing daily contributions for the past year, color-coded with the portfolio's neon green palette
- **Stats row**: Total contributions, longest streak, current streak
- Link to full GitHub profile

### 2. `LeetCodeSection.tsx`
- **Solved problems donut/ring chart**: Easy/Medium/Hard breakdown with counts
- **Contest rating card**: Current rating, max rating, global ranking
- **Submission heatmap**: Calendar grid of submissions over the past year
- **Recent contest history**: Mini chart or list of recent contest ratings
- Link to full LeetCode profile

### 3. `ContributionHeatmap.tsx` (shared)
- Reusable calendar heatmap component used by both sections
- CSS grid layout, 52 columns (weeks) x 7 rows (days)
- Color intensity mapped to contribution count using portfolio accent colors

## Technical Details

- **Custom hooks**: `useGitHubStats.ts` and `useLeetCodeStats.ts` with `fetch` + `useState`/`useEffect`, loading/error states
- **LeetCode CORS workaround**: Use `https://alfa-leetcode-api.onrender.com/{username}` endpoints which are CORS-friendly:
  - `/pranav_leet-5` — profile + solved counts
  - `/pranav_leet-5/contest` — contest rating & history
  - `/pranav_leet-5/calendar` — submission calendar
- **Charts**: Build lightweight custom SVG charts (donut for problem breakdown, line for contest rating) — no extra dependencies needed
- **Styling**: Glassmorphism cards matching existing design, scroll animations via existing `useScrollAnimation` hook
- **Error handling**: Graceful fallback UI if APIs are unreachable

## File Changes

| Action | File |
|--------|------|
| Create | `src/hooks/useGitHubStats.ts` |
| Create | `src/hooks/useLeetCodeStats.ts` |
| Create | `src/components/GitHubSection.tsx` |
| Create | `src/components/LeetCodeSection.tsx` |
| Create | `src/components/ContributionHeatmap.tsx` |
| Edit | `src/pages/Index.tsx` — add both sections after Projects |

## Section Placement

The sections will appear between **Projects** and **Certifications**, ordered as:
1. GitHub Stats
2. LeetCode Stats

