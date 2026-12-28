---
specdojo:
  id: prj-0001:pjr-1qez-register-batch-section-update
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:36:24Z"
  due_on: null
  block_reason: "agent exited with non-zero code: agent-git-state-write: Git state changes detected; fields=cli:branches; agent must leave commits and repository configuration changes to the parent runner"
  commit_type: feat
  commit_scope: register
---

# PJR-1QEZ 個票の複数の章と作業内容の表を、1 回の commit で更新できるようにする

## 1. 概要

章ごと・行ごとに commit が増えるため、まとめて更新し、close でも表を完了にできるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: 章ごと・表の行ごとに `register update --commit` を打っている。3 行の表を完了にするだけで、登録簿の commit が 3 件増える。PJR-5WRB では、章 1 件と表 3 行で 4 件になった
- `register add` は、`--section` と `--section-file` の組を繰り返せる。`register update` の `--batch` は、複数の項目を扱う

## 3. 完了条件

- `register update` で、複数の章の置き換え・追記と、作業内容の表の複数の行の更新を、1 回のコマンドと 1 件の commit でできる。
- `register close` で、残っている作業内容の行をまとめて完了にできる（案: `--complete-work`）。確かめずに付けることを防ぐため、既定は今までどおり、開いた行があれば止まる。
- 一部の章か行が見つからないときは、何も変えずに止まる。
- 今までのコマンドの書き方が、そのまま動く。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
