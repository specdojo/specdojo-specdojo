---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-zqkf-20261217t050801z-8c6309ef
  type: exec-result
  task_id: T-DOC-GRADE-1216-ZQKF
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-ZQKF/20261217T050801Z-8c6309ef/plan.md
  started_at: "2026-12-17T05:08:14.500Z"
  completed_at: "2026-12-17T11:23:08.435Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/routine-operation-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。次のコマンドを、開始時と判定直前の 2 回実行しました。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/routine-operation-guide.md --changed-only`: 2 回とも出力なし - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/routine-operation-guide.md --dependency-changed`: 2 回とも出力なし - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/routine-operation-guide.md --incomplete`: 出力なし（評価パイプラインは完了） - `sha256sum ../cli/docs/ja/specdojo/guides/routine-operation-guide.md`: `1a70dea8603aaae450926fe66157e2abf5ee853f5d34272522f5bdc0b795b0f5` で、評価結果の `content_hash` と一致 grade の `verdict` は `pass`、`score` は 92 です。finding は blocker 0 件、major 0 件、minor 10 件、note 1 件です。

## 2. 判断根拠

- 完了条件は DC-001 だけを満たし、DC-002・DC-003・DC-004 は未充足です。grade の `verdict` は `pass` ですが、残る finding に完了条件へ直結するものがあるため、`incomplete` と判断しました。
- DC-002 は、F001・F009 と、完了条件の finding である F006 により未充足です。dashboard の設定例に `lease: false` がなく、配列 action の要素の説明が受け付ける `kind` と合いません。
- DC-003 は、F005 と F007 により未充足です。例と表にある Job が配布物に含まれず、用意の仕方も書かれていません。
- DC-004 は、F003・F004・F008 により未充足です。報告の公開と実行履歴の保存先などの説明が [[specdojo:command-reference]] の `routine` と重複しています。
- 前段の edit タスクは `T-DOC-GRADE-1216-RD7W` です。導入済みの旧版との差分で、前回の指摘 22 件のうち前回の F009 を除く 21 件に当たる変更を確認しました。
- cron の抜粋、grade の 3 routine の設定、定義の項目表、busy skip の扱いは実物と一致しました。差分の範囲では、決まりの意味の変更は見つかりませんでした。削った説明の主なものは、[[specdojo:command-reference]] と `job-definition-standard` に残っています。
- 直し漏れは、いずれも今回の採点で出た指摘です。前段の plan にあった指示を落としたものではありません。誤検出はありません。
- この review では成果物を変更していません。親 runner の検査は、実行されたもの（`npm run lint:md:changed`、`npm run lint:fm:changed`、`npm run validate:schema`）がすべて成功し、ほかは変更の種類により非適用でした。
- 確認できなかった範囲は次のとおりです。いずれも `verdict` には影響しません。 - cli リポジトリの Git 履歴と作業ツリーの状態（`git -C` に承認が必要なため、cli 側の対象外の変更の混入は未確認） - 比較に使った `node_modules/specdojo` の版が、edit の直前の版と同一かどうか - 参照先の全文の突き合わせ（該当語の検索のみ）

## 3. 未充足事項・改善指示

- 直し漏れ（F001・F006、DC-002）: `rtn-dashboard-refresh` の設定例の `policy` に `lease: false` を加えます。実際の routine 定義は `lease: false` です。
- 直し漏れ（F009・F006、DC-002）: 「複数 action の順次実行」の「各要素は `kind: job` と参照する Job、入力を持ちます」を、`job` と `specdojo` の両方を受け付ける説明に直します。`routine.schema.yaml` は配列でも両方を受け付けます。
- 直し漏れ（F005・F007、DC-003）: 例と表にある Job は配布物に含まれず、利用者が `jobs_path` に定義する必要があることと、作り方の参照先を書きます。
- 直し漏れ（F003・F008、DC-004）: 「lease と記録の公開」は、lease を `false` にする判断と 1 日 1 回の呼び出しだけを残し、ほかは [[specdojo:command-reference]] の `routine` への参照にします。
- 直し漏れ（F004・F008、DC-004）: 実行履歴の項目、保存先の規則、旧 `generated/` からのコピー、失敗記録の説明は、片方を正本にします。[[specdojo:command-reference]] の `routine` への参照にまとめる案を勧めます。
- 直し漏れ（F010、単独では完了を妨げない）: busy skip の段落を、設定ごとの扱いを示す表か箇条書きに分けます。
- 直し漏れ（F011、単独では完了を妨げない）: waiting Run を手動で統合する手順に、worktree の撤去前に `runs/job/` の記録を写す手順か、失われる記録と重複実行防止・checkpoint への影響を書きます。記録を失う手順のため、次の直しに含めることを勧めます。
- 判断が要る（F002）: [[specdojo:command-reference]] の `job` にある「`--worktree` との併用は未対応」が、実装（`src/exec/run/job.ts`）と食い違います。本書の側は直しません。[[specdojo:command-reference]] を別タスクで直すかを決めます。
- 判断が要る（前回の F009）: grade の定期評価を (A) 別のガイドへ分けるか、(B) 本書に残すかを決めます。今回の採点では `vp-arc-single-responsibility` が満点で、この指摘は再掲されていないため、(B) を勧めます。
- 修正後に対象文書を再採点し、DC-002・DC-003・DC-004 の充足を確認します。

## 4. approach に応じた確認

`approach` は fully-guided です。前段の edit で磨き込みが行われたことを、旧版との差分で確認しました。rulebook・recipe・sample の `_MISSING_` の扱いは、`T-DOC-GRADE-1216-RD7W` の result に記録されています。この review では成果物を再評価せず、評価結果の finding を事実として完了条件と照合しました。

## 5. decision

- verdict: incomplete
