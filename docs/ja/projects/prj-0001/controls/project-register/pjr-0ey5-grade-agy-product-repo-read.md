---
specdojo:
  id: prj-0001:pjr-0ey5-grade-agy-product-repo-read
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-16T15:58:49Z"
  completed_at: "2026-12-17T22:04:56Z"
  conclusion: 宣言したリポジトリを agy に読み取り専用で渡し、cli の develop へ取り込んだ（229b5ad）。
  derived_from:
    - PJR-C5HG
---

# PJR-0EY5 grade run で agy が製品のリポジトリの文書を読めず採点が止まる

## 1. 課題内容

grade run の評価者に agy を指定し、隣の製品のリポジトリの文書を採点すると、read_file の許可がなく拒まれて止まる。agent launch は、作業フォルダーと環境変数で渡されたリポジトリの分だけ許可を足すため、grade run がこれを渡していない疑いがある

## 2. 入力

- 2026-12-17 の run doc-std-pilot-1217（carbon-review-executor）で、standard-authoring-standard の採点が「a tool required the `read_file` permission」で拒まれ、0 件で終わった
- 許可の範囲を広げる変更のため、夜間の自律の作業では直していない。採点は Claude、手直しは agy の担当に替えて進める
- 案: 製品のリポジトリを読み取りだけの参照として渡す。書き込みは拒む

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 影響範囲

| 観点         | 影響                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `grade run` の評価者に agy を使い、宣言したプロダクトリポジトリの文書を採点する場合。ほかの provider には影響しない |
| スケジュール | 0.19.0 に含める                                                                                                     |
| コスト       | 中くらい。agy の起動の引数を 1 つ足し、採点の起動から渡す                                                           |
| 品質         | 採点が 0 件で終わる。別の評価者を指定すれば採点できる                                                               |
| 関係者       | プロジェクトとプロダクトのリポジトリを分け、agy で採点する利用者                                                    |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 2026-12-18 にコードで確認。`src/exec/agent-read-roots.ts` の `agentReadOnlyRootArguments` が、agy には読み取り専用で渡す引数がないとして何も渡さない。対話用の起動（`src/orchestrator/launch.ts`）は、`antigravity-session.ts` の `referenceRoots` で読み取りだけを許している |
| 対応策   | 採点の起動でも `referenceRoots` を使う。agy の起動の入口（`specdojo agent launch`）に読み取り専用の参照を受け取る引数を足し、`agentReadOnlyRootArguments` の agy の分岐から渡す                                                                                               |
| 依存事項 | agent が読める範囲を広げる変更のため、利用者の承認を得てから実行する。広がるのは、`repos` で宣言したリポジトリの読み取りだけである                                                                                                                                            |
| 完了条件 | 下の「完了条件」                                                                                                                                                                                                                                                              |

### 4.1. 完了条件

- `grade run` の評価者に agy を指定したとき、`repos` で宣言したリポジトリの文書を読める。渡すのは `gradeAgentReadRoots` が返す範囲だけで、宣言していない場所は渡さない。
- 渡した場所への書き込みは拒む。`.env`・`secrets/`・鍵などの読み取りの禁止は、今の `referenceRoots` の扱いと同じにかかる。
- 宣言していない場所を引数で渡したときは、起動せずエラーで止まる。
- edit・report・review の実行の許可と、ほかの provider の起動の引数は変えない。
- 読み取りの許可・書き込みの禁止・秘密のファイルの禁止・宣言していない場所の拒否のテストがある。
- コマンドリファレンスの説明を実装に合わせる。`CHANGELOG.md`・依存・`package.json`・保護された設定は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 実際の agy での採点は、オーケストレーターが 1 文書で確かめる。

## 5. 対応結果

`grade run` が `gradeAgentReadRoots` の範囲を agy にも読み取り専用で渡すようにした。

- `cli:src/commands/agent.ts`・`cli:src/agent/agent.ts`: `agent launch` に `--reference-dir <path>`（繰り返し可）と、照合先を決める `--project <project-id>` を足した。対象 project の `gradeAgentReadRoots` に無い場所があれば、agy を起動せず終了コード 1 で止まる。許した場所は既存の `referenceRoots` へ渡すため、書き込みと秘密のファイルの禁止は対話用の起動と同じになる。
- `cli:src/exec/agent-read-roots.ts`・`cli:src/exec/agent-plan.ts`: agy の起動コマンドの `agent launch` の直後に上の引数を入れる。ほかの provider の引数は変えていない。
- テスト: 読み取りの許可・書き込みの禁止・秘密のファイルの禁止と、宣言していない場所（別 project のリポジトリ、宣言したリポジトリの下位・親、無い場所）の拒否を足した。
- 文書: コマンドリファレンス、exec設定ガイド、Antigravity CLI エージェント設定の説明を合わせた。

### 5.1. 制約

- `agy` を直接呼ぶ独自の起動コマンドには渡さない。引数を受け取る入口が無いためで、動作は今までと同じである。
- 評価者に `mode: edit` の member を指定した場合、`write_file` は拒むが、edit の役割が許す `command(*)` 経由の書き込みは止めきれない。評価には `mode: review` の member を使う。

### 5.2. 確認結果

- 型検査・lint・単体テスト・統合テストは親の検証で行う。
- 実際の agy での採点は、オーケストレーターが統合の後に 1 文書で確かめる。`specdojo` は PATH から起動されるため、この変更を含む版で行う。

### 5.3. CHANGELOG に書く事項

- 修正: `grade run` の評価者に Antigravity（`agy`）を指定したとき、`repos` で宣言したリポジトリの文書を読めずに評価が止まる問題を直した。宣言したリポジトリだけを読み取り専用で渡す。
- 追加: `agent launch` に `--reference-dir <path>` と `--project <project-id>` を追加した。宣言していない場所を渡すと、起動せずエラーで止まる。

## 6. 関連ドキュメント

- [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
