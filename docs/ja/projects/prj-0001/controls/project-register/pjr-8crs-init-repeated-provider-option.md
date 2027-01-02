---
specdojo:
  id: prj-0001:pjr-8crs-init-repeated-provider-option
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T12:14:52Z"
  completed_at: "2027-01-02T12:57:19Z"
  conclusion: --provider を繰り返して書いたとき、複数を受け取るコマンドはすべて使い、1 つだけのコマンドは何もせずに止まって書き方を示すようにした
---

# PJR-8CRS init の --provider を 2 回書いたとき、最後の 1 つだけが黙って使われるのを直す

## 1. 概要

--provider claude --provider codex と書くと、エラーも出ずに codex だけが使われる。カンマ区切りと同じに扱うか、書き方を示して止める

## 2. 入力

- 確かめた事実（cli の develop `1658529a`、2027-01-02）: `init --yes --provider claude --provider codex` は終了コード 0 で、起動の script は codex の分だけが足された。`--provider claude,codex` では両方が足された

## 3. 完了条件

- `init` と `config scaffold` の `--provider` を繰り返して書いたとき、書いた provider がすべて使われるか、何も書かずに止まって正しい書き方を示す。どちらにしたかと理由を対応結果に書いてある。
- 1 つの provider だけを受け取るコマンドでは、2 つ目以降を黙って捨てない。
- カンマ区切りと 1 つだけの指定の動きは変わらない。
- テストで確かめ、コマンドリファレンス（日本語・英語）と `CHANGELOG.md` に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ                                                                                            |
| --- | ---------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | 指定の受け取り方を直す | DEV  | done | 実装・テスト・コマンドリファレンス・`CHANGELOG.md` を更新した。テストの実行は親の検証で確かめる |

## 5. 対応結果

原因は、引数を読むライブラリ（commander）が、値を取るオプションの繰り返しを最後の値で上書きすることだった。受け取り方を `cli:src/shared/provider-option.ts` にまとめ、コマンドが受け取れる数で 2 つに分けた。

| コマンド                                                                                                       | 繰り返したときの動き                                         | 理由                                                                                                     |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `init`・`devcontainer scaffold`                                                                                | カンマ区切りと同じに扱い、すべて使う（重複は 1 つにする）    | もともと複数を受け取り、書いた意図が 1 通りに決まるため                                                  |
| `config scaffold`・`orchestrator launch`・`orchestrator attach`・`agent launch`・`exec scaffold`（廃止の案内） | 何もせずに終了コード 1 で止まり、provider ごとに流すよう示す | 1 つだけを受け取り、カンマ区切りも使えないため。`config scaffold` は途中まで書いて失敗する形も避けられる |

- `init` で `none` と provider 名を一緒に書いたときは、`none,codex` と同じく、何も書かずに終了コード 1 で止まる。
- カンマ区切りと 1 つだけの指定は、値をそのまま渡すため変わらない。
- テストは `cli:tests/src/shared/provider-option.test.ts` に足した。executor は `npm run build` の成功までを確かめ、テストは流していない（親の検証で確かめる）。
- 文書は、コマンドリファレンス（日本語・英語）の setup・orchestrator・exec と `CHANGELOG.md` を更新した。
- 残課題: `devcontainer scaffold` の `--editor` も、繰り返すと最後の 1 つだけが使われる。対象外のため直していない。直すかどうかは別の項目で決める。

### 確かめ（specdojo-orchestrator、2027-01-02）

差分を読み、使い捨ての場所で実物を動かした。

- `init --yes --provider claude --provider codex` は終了コード 0 で、両方の起動 script が入った。`claude,codex` との違いは、フォルダ名から決まる `worktree_base` だけだった。
- `init --provider codex` では codex の分だけが入った。
- `config scaffold` と `orchestrator launch` に 2 つ書くと、終了コード 1 で止まり、provider ごとに流すよう示した。
- 全テスト・型検査・lint に合格した。

`orchestrator attach`・`agent launch`・`devcontainer scaffold` はテストだけで、実物では動かしていない。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup]]
- [[specdojo:command-reference-orchestrator]]
- [[specdojo:command-reference-exec]]
