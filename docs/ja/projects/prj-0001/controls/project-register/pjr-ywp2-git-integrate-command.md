---
specdojo:
  id: prj-0001:pjr-ywp2-git-integrate-command
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:35:35Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-unit"
  commit_type: feat
  commit_scope: git
---

# PJR-YWP2 作業ブランチを、決まった題名で手元の統合先へ取り込むコマンドを足す

## 1. 概要

題名の形・--no-ff・取り込んだ後の組み立てを、手で書かずに行えるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: `specdojo git` の `merge --no-ff -F <file>` を手で打ち、題名の形を間違えると commit の検査で落ちて、取り込みの途中の状態が残る。途中の状態は、動いている run の統合を止める

## 3. 完了条件

- ブランチを渡すと、統合先へ `--no-ff` で取り込み、題名を決まった形で付ける（案: `specdojo git integrate <ブランチ>`）。本文を足せる。
- 始める前に、作業ツリーが clean か、統合先のブランチにいるか、動いている run の統合と重ならないかを確かめる。
- 衝突や hook の失敗で止まったときは、始める前の状態に戻し、原因を示す。
- 組み立て（build）の設定があるリポジトリでは、取り込んだ後に組み立て直すかを選べる。
- `main` への取り込みと、送信はしない。履歴を書き換えない。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。
- 作業ツリーの外からブランチを進める操作（`git fetch . <元>:<先>`・`git branch -f` など）は、ほかの run の agent が動いていると、その run を `agent-git-state-write`（`cli:branches`）で止める。取り込みは統合先の作業ツリーでの merge で行い、この形の更新を使わない。ほかの run の agent が動いている間に取り込んでも、その run が止まらないことを、テストで確かめてある（2026-12-28 に、`git fetch` で進めたため PJR-1QEZ が止まった）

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
