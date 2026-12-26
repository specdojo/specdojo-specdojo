---
specdojo:
  id: prj-0001:pjr-26kj-devcontainer-recommended-cli-tools
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T08:39:53Z"
  due_on: "2027-01-05"
  commit_type: feat
  commit_scope: devcontainer
---

# PJR-26KJ fd・fzf・yq・shellcheck・shfmt を devcontainer の recommended に移す

## 1. 概要

full だけに入る fd・fzf・yq・shellcheck・shfmt を recommended にも入れ、full は Slidev・Ollama・cron を足す構成にする。update が shellcheck の有無で full と判定する処理も直す

## 2. 入力

- 利用者の提案と承認（2026-12-26）: recommended にも fd・fzf・yq・shellcheck・shfmt を入れる
- 確認（2026-12-26）: 5 つの容量は合わせて約 50 MB で、約 40 MB は shellcheck。yq の Debian の package は jq に依存する。ripgrep は Emacs の設定を通して recommended にすでに入る
- 直す箇所: src/devcontainer/scaffold.ts の full の apt の一覧と fd のリンク、src/update/generated-drift.ts の preset の判定（shellcheck があれば full とする）
- 既存の recommended の環境を full と誤って判定しないことを確かめる。既存の利用者には devcontainer.json の更新の差分が出る
- コマンドリファレンスの preset の表と英語版も合わせる。担当と期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: indie が承認済み。PJR-KYX0 と同じ場所に触れるため、その後に行う

## 3. 完了条件

- `recommended` に fd・fzf・yq・shellcheck・shfmt が入り、`fd` の名前で起動できる。`full` は、それに Slidev・Ollama・cron を足した構成になる。
- `minimal` の中身は変わらない。
- `update` の preset の判定が、shellcheck の有無に頼らない。前の版で作った `minimal`・`recommended`・`full` と、新しい版で作ったものを、どれも正しく判定するテストがある。
- 既存の `recommended` の利用者に出る更新の差分と、取り込み方が、変更履歴の文案に書いてある。
- コマンドリファレンスの preset の表と、preset の中身に触れるガイドが、日英で合っている。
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

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
