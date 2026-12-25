---
specdojo:
  id: prj-0001:pjr-94x6-agent-protected-paths-gap
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T21:58:49Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-94X6 hook のスクリプトと agent への指示の正本を、保護の一覧に加える

## 1. 概要

agent が書き換えると hook や後の agent の動きが変わるファイルが保護の一覧に無いため、判定に加える

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- E5GJ の F-03・F-04: `lefthook.yml` が呼ぶ `tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`、`.github/instructions/`、`.github/copilot-instructions.md`、`opencode.json`、`.npmrc`、`.remarkrc.yaml`、`.gitattributes`、`.devcontainer/` は、`isAgentProtectedConfigPath`（`src/exec/agent-protected-config.ts`）が false を返す（オーケストレーターが確かめた）
- E5GJ の F-05・F-11: `node_modules/.bin` と `@specdojo/*`、`.claude/settings.local.json` の扱いも穴として挙がっている

## 3. 完了条件

- F-03・F-04 に挙げたファイルを、agent が変えたら統合の前に止める。`.specdojo/<provider>/` のオーケストレーターの指示書も対象に入っていることを確かめる。
- F-05・F-11 は、誤検知で正しい run を止めないかを確かめ、直すか見送るかを理由とともに対応結果に書く。
- 今ある repository の task（`tools/` やテンプレートを正しく直すもの）が必要以上に止まらない範囲にする。プロダクトのリポジトリの `templates/` の下は対象にしない。
- provider ごとの権限の設定（配布するテンプレート）に同じ場所の拒否が要るかを確かめ、要るなら案を対応結果に書く。
- 判定と統合前の停止のテストがあり、仕様と利用者向けの文書の一覧が実装と合う。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]
