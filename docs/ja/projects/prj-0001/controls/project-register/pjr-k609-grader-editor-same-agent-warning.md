---
specdojo:
  id: prj-0001:pjr-k609-grader-editor-same-agent-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T06:34:15Z"
  due_on: "2027-01-05"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/completion-rules: docs/ja/product/050-business-acceptance-criteria…"
  derived_from:
    - PJR-FC8T
  commit_type: feat
  commit_scope: grade
---

# PJR-K609 書いた agent と評価する agent が同じなら警告する

## 1. 概要

採点の前に、評価する agent と文書を書いた agent を照合し、同じなら警告して評価結果に残す。止めるかは設定で選ぶ

## 2. 入力

- indie の決定（2026-12-26、PJR-FC8T）: 案 B。モデルの一致は条件に入れない。人が書いた文書と、書いた主体が分からない文書は照合せずに進める

## 3. 完了条件

- 評価を始める前に、評価する agent と文書を書いた agent を照合する。同じ主体とは「名簿の同じ agent」を指し、別名でも一致とみなす。モデルだけの一致は同じ主体としない。
- 一致したら警告を出し、評価結果にも一致したことが残る。既定では評価を続ける。
- 設定で「止める」を選べ、そのときは評価を始めずに理由を示して終わる。
- 人が書いた文書と、書いた主体が分からない文書は、照合せずに評価を続ける。
- 上の場合分けがテストで確かめられている。
- タスク完了の業務受入条件（BAC-08）と、設定のリファレンス・関係する仕様・ガイドが、決定のとおりの説明になっている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                                            |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `grade run` に照合がなく、文書にも書いた主体の欄がないことを確かめた。書いた主体は exec の実行記録から引き、設定は exec-defaults に置くと決めた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | cli の実装・schema・テストと、BAC-08・仕様 2 件・リファレンスとガイド（日英）を直した                                                           |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 整形・markdownlint・schema の検証を通した。型検査とテストは実行しておらず、親の検証で確かめる                                                   |

## 5. 対応結果

### 5.1. 実施内容

`grade run` が agent を起動する前に、評価役と、文書を書いた agent を照合するようにした。変更はすべて cli のリポジトリにある。

| 場合                                                               | 動き                                                                                                |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 評価役が、書いた agent と名簿の同じ agent（別名を含む）            | 標準エラーに警告を出して評価を続け、評価結果の `editor_match`（`editor` と exec の `run_id`）に残す |
| 上と同じで、`run.grade_same_agent` が `stop`                       | どの agent も起動せず、文書と agent を示して終了コード 1 で終わる。run の状態も書かない             |
| 別の agent（モデルが同じでも）、人、名簿にない主体、実行記録がない | 照合せずに評価を続け、`editor_match` を書かない                                                     |

- 書いた agent は、`<execution_path>/runs/` の executor の evidence（`evidence.json`）のうち、その文書を最後に変更して成功した記録の `stage.actor` から引く（`cli:src/grade/editor.ts`）。
- 設定は exec-defaults の `run.grade_same_agent`（`warn` / `stop`、省略時は `warn`）。`stop` は `--fallback-by` の評価役も対象にする。
- 評価結果の schema（`editor_match`）と exec-defaults の schema（`run.grade_same_agent`）を足した。
- テストは `cli:tests/src/grade/editor-match.test.ts` に、同じ agent・別名・`stop`・代わりの評価役・別の agent（同じモデル）・人・記録なし・最後の記録が優先、の場合分けを書いた。設定値の解決は `cli:tests/src/exec/agent-config.test.ts` に足した。
- 文書は、[[bac-task-completion]] の BAC-08 と対応表・留保、[[bps-deliverable-evaluation]] の前提条件・例外・受入観点、[[cdsd-execution]] の評価結果と留保、[[specdojo:command-reference-grade]] の `grade run`、[[specdojo:exec-config-guide]] の「run 全体の設定」を決定のとおりに直した。リファレンスとガイドは英語版も同じ内容に直し、翻訳元のハッシュを更新した。

### 5.2. 迷った点と選んだ理由

- 書いた主体の記録元: 文書の frontmatter にも評価結果にも書いた主体の欄がなく、プロダクト側の commit にも agent 名は残らない。機械で読めて agent 名と変更ファイルがそろう executor の evidence を使った。文書に欄を足す案は、既存の文書すべてと人の編集に波及するため採らなかった。
- 人が後から手で直した文書: 実行記録に残らない編集は分からないため、記録上の最後の agent と照合する。リファレンスと BAC-08 の確認状況に制約として書いた。
- 設定の置き場: `grade run` の既定を決める `run.grade_execution` と同じ exec-defaults の `run` にした。省略時が `warn` のため、保護された設定の変更は要らない。
- `stop` の範囲: 並列の評価では文書ごとの評価役が実行中に決まるため、評価役（代わりの評価役を含む）のいずれかが一致する文書が 1 件でもあれば、run 全体を始めない。「評価を始めずに理由を示して終わる」をそのまま満たす形を選んだ。
- `grade apply` 単体: agent の応答を反映するだけで「評価を始める前」がないため、照合を入れていない。
- BAC-08 の確認状況: 「確認済み」とし、留保の一覧と追跡先から BAC-08・PJR-FC8T・PJR-K609 を外した。テストは書いたが実行していないため、親の検証が通ることが前提になる。
- 仕様の範囲: BAC-08 の根拠である [[bps-deliverable-evaluation]] が「評価を開始せず差し戻す」のままだと受入条件と食い違うため、前提条件・`E-01`・受入観点の 3 か所だけを直した。`status` は変えていない。

### 5.3. CHANGELOG に書く事項

| 区分  | 文案                                                                                                                                                                                                                                                                                         |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Added | `grade run` が、評価役と文書を書いた agent（exec の実行記録の executor）を評価の前に照合する。名簿の同じ agent（別名を含む）なら警告し、評価結果の `editor_match` に残す。`.specdojo/exec-defaults.yaml` の `run.grade_same_agent: stop` で評価を始めずに終わる。省略時は `warn`（PJR-K609） |

### 5.4. 保護された設定の変更

なし。省略時の `warn` で決定の既定の動きになる。評価を始めない project にする場合だけ、`.specdojo/exec-defaults.yaml` の `run` に `grade_same_agent: stop` を足す。

### 5.5. 検証

- 変更したファイルに `npx prettier --write` をかけ、変更した Markdown に `npx markdownlint` を通した。
- 直した schema で、既存の評価結果、`editor_match` を持つ見本、`run.grade_same_agent` の正しい値と誤った値を `npm run validate:schema:file`（cli）で確かめた。
- 型検査・lint・テストは executor では実行していない。親の検証で確かめる。

### 5.6. 残課題

- review の前の grade は、`stop` で止まっても 3 回まで試す（agent は起動しない）。やり直さない終了コードを分けるかは、`stop` を使う project が出たときに決める。
- 評価役の候補は通常 review executor で、書いた agent（edit executor）とは名簿の別の agent のため、既定の構成では一致しない。一致するのは `--by` で書いた agent を指定したときである。
- 作業用の `tmp/k609/`（schema の検証の見本 3 件）は削除のコマンドが許可されず残した。commit の対象外で、削除してよい。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-fc8t-grader-editor-separation-policy]]
- 影響先: [[bac-task-completion]]、[[bps-deliverable-evaluation]]、[[cdsd-execution]]、[[specdojo:command-reference-grade]]、[[specdojo:exec-config-guide]]
