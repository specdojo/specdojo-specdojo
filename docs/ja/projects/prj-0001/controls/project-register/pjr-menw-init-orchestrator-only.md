---
specdojo:
  id: prj-0001:pjr-menw-init-orchestrator-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:00:37Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: cli:lint-ts, cli:test-integration, cli:test-unit"
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EVNR
    - PJR-EW25
---

# PJR-MENW init を、オーケストレーターの設定だけを聞く形にする

## 1. 概要

対話の init で聞くことをオーケストレーターの provider とニックネームに絞り、残りは起動後に会話で決める形にする。今のオプションによる一括の設定は残す。範囲は decision に従う。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。

## 3. 完了条件

- PJR-EVNR の決定（3-A）に従い、対話の `specdojo init` で聞くことを、オーケストレーターの provider と人のニックネームの 2 つだけにする。
- 対話の `init` は project を作らない。`.specdojo/specdojo.config.json` は `projects` を空にして作り、ニックネームは PJR-EW25 で足した手元の設定の `user.nickname` に書く（名簿はまだ無いため、この時だけ名簿との照合を省く）。provider の雛形（オーケストレーターの本文・skill）を配る。最後に、オーケストレーターの起動のコマンドと、起動すると `orchestrator brief` の段階 0 から設定を進めることを示す。
- 今のオプション（`--yes`・`--project`・`--name`・`--provider`・`--exec`・`--catalog`・`--devcontainer`・`--lefthook` など）による一括の設定は残す。`--project` か `--yes` を付けたときは、今までどおり project・登録簿・名簿を作る。既存の利用者が同じオプションで流したときの生成物は変えない（既存のテストを通す）。
- オーケストレーターが段階 0 で project を作るのに使うコマンドが無ければ足す（例: `config init --project <id> --name <name> --nickname <nickname>`。今あるコマンドで足りるならそれを使い、対応結果に書く）。人の名簿への登録は、手元の設定の `user.nickname` を使う。
- クイックスタートガイドとコマンドリファレンスの `init` の説明を、2 問の対話と、起動後にオーケストレーターが設定を進める流れに直す。
- 対話の 2 問の単体テストと、空のディレクトリでの `init`（対話・`--yes`・`--project` の 3 通り）の結合テストを足す。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
