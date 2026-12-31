---
specdojo:
  id: prj-0001:xer-t-full-docs-7qnw-20261231t200241z-cc659ace
  type: exec-result
  task_id: T-FULL-DOCS-7QNW
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-7QNW/20261231T200241Z-cc659ace/plan.md
  started_at: "2026-12-31T20:02:54.714Z"
  completed_at: "2026-12-31T20:10:59.617Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md
---

# Edit Result

## 1. 実施内容

- `nfr-security-safety.md` の採点の指摘 13 件（F001〜F013）を扱い、12 件を反映した。F001・F011 の例外の失効日は `PO` の決定が要るため日付を作らず、`_UNDECIDED_` と決まるまでの扱いを書いて申し送る。
- 本文は約 12,900 字から約 12,150 字になった（sample の約 2.43 倍）。大きさの指標の major の上限は下回ったが、minor の上限（1.5 倍）は超えている。
- executor の prettier と markdownlint、および runner が実行して適用した検査はすべて passed。適用条件に当たらない検査は `not_applicable`。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`: 採点の指摘を反映した。守るものの表の統合、守らない範囲の行の統合、横断ルールと設計への参照への置き換え、解消済みの例外の表の文への集約、導線の行の削除と集約で、重複と分量を減らした。例外 `nfr-sec-ex-001` の失効日は `_UNDECIDED_` とし、決まるまでは期限の内の例外として扱わず `SAC-SEC-04` を不合格のまま示すと書いた。リリース後の件数の数え方は `_ASSUMPTION_` で仮置きした。公表済みの脆弱性への対応は対象外とし、`SECURITY.md` と `opr-index` へ委譲した。

## 3. 申し送り

- 判断が要る指摘（F001・F011）: 例外 `nfr-sec-ex-001` の失効日を `PO` が決める必要がある。2027-01-19 は PJR-MTKX の期日で失効日ではないため、日付を作らず `_UNDECIDED_` とした。決まるまでは `cbt-policy` の記載に合わせ、期限の内にある例外として扱わず `SAC-SEC-04` を不合格のまま示すと書いた。PJR-MTKX の「利用者に決めてもらうこと」の 4 は、期限を見直しの条件に替える案を勧めているが、rulebook は期限切れを期限の欄から判別できることを求めるため、日付か版が要る。
- `PO`・`QE` の確認が要る仮置き（F010）: リリース後の件数は、違反と確かめられた時点で数えてその版を fail に直し、直した版は測り直して前の版の件数を引き継がない、という扱いを `_ASSUMPTION_` で置いた。採るなら目印を外す。
- F003 の扱い: 公表済みの脆弱性への対応は、PJR-K34B の守りの 4 種類に当たらないため対象外とし、`SECURITY.md` と `opr-index` へ委譲した。修正期限を要件として置きたい場合は `PO` の決定が要る。
- F008 の残り: 本文は sample の約 2.43 倍で、minor の上限 1.5 倍を超えている。守るものの表の統合、守らない範囲の行の統合、横断ルールと設計への参照への置き換え、解消済みの例外の表の文への集約、導線の行（PJR-C1BV・PJR-KBH3・`sysd-agent-settings`・`SECURITY.md`）の削除と集約で減らした。PJR-KBH3 と `SECURITY.md` は本文に参照が残り、PJR-C1BV は PJR-K34B からたどれる。残りは主に要件 18 件、測定方法、脅威、主体ごとの権限である。
- 例外 `nfr-sec-ex-001` の代替統制で「予定」としている PJR-JGP0 と PJR-B229 は、登録簿では 2026-12-29 に done である。PJR-B229 は承認済みの例外の文のため変えず、入れる版が決まったら「今」へ移すとしているので、本文は変えていない。移すかを `PO` が判断する。
- ほかの文書の古い記述（変えていない）: `sac-security-safety`・`nfr-index` は `cbt-contracts` を未作成とし、`sysd-execution-security`・`nfr-index` は `opr-incident-response` も未作成としているが、どちらも作成済みである。`cbt-policy` と `cbt-contracts` の `nfr-sec-004` の期限の未決の行は、失効日が決まったときに合わせて直す。
- 型の気づき: `specdojo:nfr-security-safety-sample` は約 5,000 字で、脅威と主体が少ない小さな業務システムを題材にする。要件が 18 件で脅威 ID と受け持ちの分担を持つ題材では、必須の表だけで大きさの指標の minor の上限（1.5 倍）を超えやすい。直し方の案: 要件の件数に応じて上限を読み替えるか、要件の多い題材での測定方法の表のまとめ方（共通の判定時期と検証先を表の外に書いてよいか）を `specdojo:nfr-security-safety-rulebook` の「測定・検証方法」に書く。
- 型の気づき: `specdojo:nfr-security-safety-rulebook` の「例外運用」は、失効日がまだ決まらない例外の書き方（`_UNDECIDED_` を置けるか、決まるまで有効とみなすか）を定めていない。直し方の案: 期限が未決の例外は有効と扱わず、決める役割と判断の時機を書く、と足す。
- 作業用に作った project の `tmp/build.py` は、実行も削除も承認が要るため残っている。使っておらず commit の対象外なので、消してよい。
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更は cli リポジトリの docs/ja/product の下だけで、docs/ja/projects の下の成果物を変更していないため）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（個票・plan・result）を変更していないため）

## 4. 進め方と型の適用

指摘を、成果物の本文を直す形で解消した。F001・F011 は失効日の決定が要るため、日付を推測で作らず `_UNDECIDED_` を残した。F010 のリリース後の件数の扱いは `_ASSUMPTION_` の仮置きとし、`PO`・`QE` の確認を求める。F003 は、公表済みの脆弱性への対応が `PJR-K34B` の守りの 4 種類に当たらないとして対象外にし、委譲先を示した。分量の指摘（F005〜F008）は、統合・参照への置き換え・削除で対応した。型の気づきは 2 件あり、型は変えずに申し送りに記載している。
