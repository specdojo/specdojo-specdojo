---
specdojo:
  id: prj-0001:pjr-zkh1-init-attach-scripts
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
  registered_at: "2026-12-30T14:39:41Z"
  due_on: null
---

# PJR-ZKH1 init が、Claude Code の attach の起動 script も package.json に足す

## 1. 概要

登録簿の依頼を会話に知らせる attach の script が無く、使えることに気づけないため

## 2. 入力

- 2026-12-30 に indie が、init で作ったプロジェクトに orch:opus:attach が無いことを指摘し、Claude Code の 2 つだけを 0.23.3 で足す案を承認した
- script の正本は cli:src/shared/provider-scaffold.ts の `ORCHESTRATOR_NPM_SCRIPTS`。attach は experimental で、node-pty は任意の依存である
- Codex・OpenCode などの attach は、実機での確かめが PJR-DKMN に残っているため、今回は足さない

## 3. 完了条件

- Claude Code を選んだ `init` と `config scaffold --provider claude` が、`orch:opus:attach` と `orch:sonnet:attach` を利用リポジトリの npm script に足す。中身は、対応する `orch:opus`・`orch:sonnet` の `launch` を `attach` に替えたもので、渡す設定は同じである
- 導入済みのリポジトリでは、流し直すと足りない script だけが足される。同じ名前の script がある場合は上書きしない
- ほかの provider の script は増やさない。理由（実機での確かめが残っていること）を対応結果に書いている
- `init` が最後に案内する起動の方法は、今までどおり `orch:opus` である
- 日本語と英語の、オーケストレーターの運用ガイドとクイックスタート、コマンドリファレンスに、script の一覧と、`attach` が試験的な機能であること、`launch` との違いを書いている
- `doctor` など、`orch:` の script を読む処理が、新しい名前でも正しく動くことを確かめている
- 上の動きを自動テストで確かめている。検査とテストの全体は親の検証で確かめる
- 「CHANGELOG に書く事項」に区分と文案を書いている

## 4. 作業内容

| No  | 作業                                  | 担当 | 状態 | メモ |
| --- | ------------------------------------- | ---- | ---- | ---- |
| 1   | script を足し、読む処理とテストを直す | DEV  | open | -    |
| 2   | ガイドとリファレンスに書く            | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
