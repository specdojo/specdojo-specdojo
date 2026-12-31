---
specdojo:
  id: prj-0001:xer-t-full-docs-0bt3-20261231t222141z-0a49bf73
  type: exec-result
  task_id: T-FULL-DOCS-0BT3
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-0BT3/20261231T222141Z-0a49bf73/plan.md
  started_at: "2026-12-31T22:21:54.318Z"
  completed_at: "2026-12-31T22:31:04.945Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/030-architecture/020-infrastructure/tsd-specdojo-cli.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-specdojo-cli.md` の採点の指摘 F001〜F008 を直した。変更したファイルはこの 1 件だけ。
- F004 のうち、`test:docs` が `check:fast` に含まれないという指摘は採らなかった。vitest の設定では `test:docs` は `npm test` の対象の一部であるため、誤りと判断した。
- F003 は PJR-7QX9 の決定に基づき `ISSUE-01` を削除した。F008 は PJR-V01A の記録を根拠に `_ASSUMPTION_` を外し、単独の環境の `_TODO_` は担当と時点の記載に替えた。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-specdojo-cli.md`: 採点の指摘 F001〜F008 を直した。`ISSUE-01` は削除して「採用値の根拠と見直し条件」に決定への参照を置き、`ISSUE-02`・`ISSUE-03` の番号は変えていない。`_ASSUMPTION_` を外し、`_TODO_` は担当と時点の記載に替えた。

## 3. 申し送り

- 参照した文書: 対象成果物、rulebook・recipe・sample、package.json、prj-overview、採点の記録。指摘の照合のため、tsd-index、packages/docs-lint の package.json と package-lock.json および bin、tools/run-checks-parallel.mjs、vitest の設定、publish-specdojo.yml、CONTRIBUTING.md、PJR-7QX9・PJR-GVMG・PJR-481X・PJR-V01A も読み取りだけで参照した。`depends_on` の cpd-specdojo-cli は、今回の指摘に関わらないため読んでいない。
- 削除の根拠: ISSUE-01 は、選定理由を後から残すのは主な技術だけと決まったと PJR-7QX9 の「背景」にあるため、未決事項から外し「採用値の根拠と見直し条件」に決定への参照を置いた。ISSUE-02・ISSUE-03 の番号は変えていない。
- 確認が要る割り当て: 承認を求める前の確認を DEV、公開直後の確認を maintainer、ISSUE-03 の CI 時間の増分の上限を QE の担当とし、課題の起票の契機を本書の承認を求めるときまでとした。指摘に応じて本書で置いた案のため、承認のときに PO が確かめる。
- 未実施の確認: npm ls --omit=dev --depth=0 と npm start -- --version は、executor の権限で拒否されて流せなかった。npm run check:fast、npm pack --dry-run、単独の環境での構築の通しとあわせて、DEV が本書の承認を求める前に流し、「動作確認一覧」の実施状況の表へ記録する。
- 依存の範囲の差: markdownlint-cli はルートの package.json が ^0.50.1、packages/docs-lint/package.json が ^0.50.0 で、本書の「同じ依存は同じ範囲にする」とずれている。package.json は保護された設定のため変えていない。案は docs-lint 側を ^0.50.1 にそろえること。
- tsd-index との対応: tsd-index は markdownlint-cli の版の正本を CLI（ルートの package.json）とするが、実行体は packages/docs-lint の依存を先に使う。tsd-index の正本の表記を lint に直す案を申し送る（ほかの文書のため変えていない）。
- 型の気づき: なし

## 4. 進め方と型の適用

fully-guided の磨き込みとして、対象成果物、rulebook・recipe・sample、`package.json`、`prj-overview`、採点の記録を参照した。指摘の照合のため、次も読み取りだけで参照した: `tsd-index`、`packages/docs-lint` の `package.json`・`package-lock.json`・`bin`、`tools/run-checks-parallel.mjs`、vitest の設定、`publish-specdojo.yml`、`CONTRIBUTING.md`、PJR-7QX9・PJR-GVMG・PJR-481X・PJR-V01A。`depends_on` の `cpd-specdojo-cli` は、今回の指摘に関わらないため読んでいない。指摘は照合のうえで直し、F004 の `test:docs` に関する部分は誤りと判断して採らなかった。`ISSUE-01` は、選定理由を後から残すのは主な技術だけと決まったと PJR-7QX9 の背景にあるため、未決事項から削除した。
