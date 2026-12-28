# Retail order replay

Run the [interactive report](https://bharadwaj204.github.io/projects/commerce/#retail) or reproduce it locally. This companion exercise uses only Python 3 and SQLite. It runs independently of the original e-commerce dashboard. No accounts, customer files, network connections or additional packages are needed.

From the repository root, run

```sh
python retail/pipeline.py --check
```

The generator creates a CSV in memory. A deterministic six-month workload covers three regions. A composite key identifies each line of an order. The pipeline rejects negative quantities, unknown regions and conflicting lines. It sums integer paise per order before aggregating monthly totals.

* The input has 3,003 lines, including one exact repeat and two invalid rows.
* The first load accepts 3,000 lines across 1,200 fictional orders.
* The second load inserts zero rows. Repeated line IDs leave the report unchanged.
* The check also reconciles the 18 region and month totals against the underlying sales lines and compares the result with the checked-in report.

Run `python retail/pipeline.py` without the check flag to regenerate `src/retail.json`. Rebuild the website with `npm run release`. The browser filters the resulting snapshot. The in-memory database does not persist between runs. This test covers a sequential replay in one process. It does not measure concurrent writes or warehouse throughput.
