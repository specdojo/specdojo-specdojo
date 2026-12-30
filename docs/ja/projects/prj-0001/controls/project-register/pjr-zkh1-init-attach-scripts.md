---
specdojo:
  id: prj-0001:pjr-zkh1-init-attach-scripts
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T14:39:41Z"
  due_on: null
  completed_at: "2026-12-30T15:02:55Z"
  conclusion: Claude Code を選んだ init と config scaffold が、attach の起動 script も足すようにした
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
| 1   | script を足し、読む処理とテストを直す | DEV  | done | -    |
| 2   | ガイドとリファレンスに書く            | DEV  | done | -    |

## 5. 対応結果

### 5.1. 実施内容

- Claude Code を選んだ `init` と `config scaffold --provider claude` が、`orch:opus:attach`・`orch:sonnet:attach` を足すようにした（`cli:src/shared/provider-scaffold.ts`）。対応する `launch` の script との違いは `attach` だけである。足りないものだけを足し、同じ名前の script は上書きしない。
- `doctor` が `orchestrator attach` の script からも provider を読むようにした（`cli:src/doctor/doctor.ts`）。`init` が案内する起動の方法は `orch:opus` のままで変えていない。
- ほかの provider の `attach` は、実機での確かめが残っているため足していない（PJR-DKMN）。
- 自動テストを足した（`cli:tests/src/shared/provider-scaffold.test.ts`・`cli:tests/src/init/init.test.ts`・`cli:tests/src/doctor/doctor.test.ts`）。実行は親の検証に任せる。
- 日本語と英語のオーケストレーター運用ガイド・クイックスタート・コマンドリファレンス（導入と設定）に書いた。あわせて exec設定ガイドと [[sysd-orchestrator-agent-settings]] の記述を実装にそろえ、英訳の `source_hash` を更新した。

### 5.2. CHANGELOG に書く事項

- 追加: Claude Code を選んだ `init` と `config scaffold --provider claude` が、`orchestrator attach`（experimental）で起動する npm script `orch:opus:attach`・`orch:sonnet:attach` を足します。導入済みのリポジトリは、`config scaffold --provider claude` を流し直すと足りない script だけが追加されます。

### 5.3. 残課題

-

### 5.4. オーケストレーターの確かめ（2026-12-31）

- 親の検証は 12 件とも通った。
- 新しいリポジトリの `init --yes --provider claude` で 4 つの script が足され、最後の案内は `orch:opus` のままだった。
- 同じ名前の script がある `package.json` では、`config scaffold --provider claude` が足りない 2 つだけを足し、既存の 2 つを保った。
- `npm run orch:opus:attach` は、代役の `claude` へ `launch` と同じ引数を渡して起動した。本物の Claude Code で、この script からの通知は確かめていない。
- 変更履歴の文案は、0.23.3 のリリースの準備で `cli:CHANGELOG.md` に入れる。

## 6. 関連ドキュメント

- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[sysd-orchestrator-agent-settings|SpecDojo オーケストレーターエージェント設定]]
