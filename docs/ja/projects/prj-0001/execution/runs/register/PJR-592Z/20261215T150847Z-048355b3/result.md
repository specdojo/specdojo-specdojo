---
specdojo:
  id: prj-0001:xer-pjr-592z-20261215t150847z-048355b3
  type: exec-result
  task_id: PJR-592Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-592Z/20261215T150847Z-048355b3/plan.md
  started_at: "2026-12-15T15:08:54.445Z"
  completed_at: "2026-12-15T15:15:22.528Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-592Z の 3 回目の完了条件に対応した。cli の sample 6 文書（nfr-availability、nfr-integrity、nfr-performance、nfr-security-safety、opr-backup-restore、opr-incident）と opd-index-sample の復元後の転記の文を直し、紙の控えの開始条件、復旧時点の判定、RTO・RPO の起点・終点・証跡、復元後の権限の確認、前日の締めまで戻せないときの `PO` への分岐を揃えた。要件の基準の値と `_UNDECIDED_` の値は変えていない。指摘ごとの直した箇所は個票の対応結果に表で書いた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opd-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-backup-restore-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-incident-sample.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。運用・検証の章の比率の指標が残ることは、3 回目の未達にしない（個票の完了条件）。
- `PO` の確認が要る業務の判断（`_ASSUMPTION_`）: (1) 紙の控えは記録できないと気付いた直後から書き、転記と照合はその全件を対象とする。30 分後の切替は、紙を正式な記録にしてシステムへの記録を止める判断とする。(2) 切替の前に再開したときは、`PO` の決定を待たず `OPS` の確認でシステムの記録へ戻す。(3) 復元で失う障害前の当日の取引は戻さず、許容する損失とする。(4) 前日の締めまで戻せないときは、古い世代へ戻すか、戻さず紙で営業を続けるかを `PO` がその都度決める。古い世代へ戻した場合の RPO は未達と記録する。(5) 日次締めを翌朝へ持ち越し、完了した締めの記録がない世代も同じ分岐で扱い、月次の演習は翌週の休業日に回す。
- 今回の範囲外の `opr-sample` に以前の扱いが残っている。「障害対応手順」の P1 の一次対応（30 分後に紙へ切り替える）と、「バックアップ確認・リストア手順」の復元（日次締め記録からも当日分を転記する）の 2 か所で、別の項目で揃えるかを決める。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-592Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-592Z` | `cli`      | `feature/kata-grade-1215` | `exec/prj-0001-PJR-592Z` | merged    | not applicable | `d56761424b3e0596e80ac3af7d57f1b9138774ac` | 2026-12-15T15:15:55.223Z |
| `prj-0001:PJR-592Z` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-592Z` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T15:15:55.223Z |

<!-- markdownlint-enable MD013 -->
