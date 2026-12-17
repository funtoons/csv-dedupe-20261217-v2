# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/funtoons/csv-dedupe-20261217-v2/rank.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/funtoons/csv-dedupe-20261217-v2/reward.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the [make.fun competition](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).
`main.ts` writes a short Node program (`main.mjs`, 976 characters) to
`/output/entry.txt`. That program deduplicates CSV rows in one read, one
pass, and one write: header once unchanged, exact duplicate data rows
removed keeping the first occurrence in original order, rows compared as
whole lines, one trailing empty line ignored, every output line ending
in a newline.

Run: `node main.ts`
