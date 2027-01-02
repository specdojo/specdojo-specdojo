---
specdojo:
  id: prj-0001:pjr-sqc0-coordinator-docs-dev
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T08:55:17Z"
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
  depends_on:
    - PJR-YJH8
---

# PJR-SQC0 統括の文書サイトの dev で、管理する全 project とプロダクトの文書を表示する

## 1. 概要

統括の project で docs:dev を流すと、coordinator.manages の project の文書と、それぞれの repos のプロダクト文書をまとめて表示し、編集をその場で反映する

## 2. 入力

- indie の依頼（2027-01-02）: 統括で `npm run docs:dev` を流すと、管理するすべての個別の project とプロダクトの文書を表示でき、編集がその場で反映されるようにする。0.24.0 に入れる
- specdojo-orchestrator が決めた前提: 表示するのは `dev` だけで、公開用の `build` には含めない（公開しないリポジトリの文書が公開物に混ざるのを防ぐため）
- `docs:dev` の script は、今は配る雛形に無い。統括の導入（`config scaffold --coordinator`）は、利用者のリポジトリの npm の設定に起動用の script を足す。この項目はこのリポジトリ（specdojo-specdojo）の npm の設定を変えない
- 個別の project は、別のリポジトリにある場合と、同じリポジトリの別の作業ツリー（統合ブランチ）にある場合がある。後者の文書は、統括の作業ツリーからは見えない
- PJR-YJH8 が足した `packages/docs-site/.vitepress/staging-sources.ts` の `sources` に、元と写し先の組を足すと、監視・写し・図の作り直しを使える。左のメニューと `[[id]]` の索引を起動中に最新にする件は、後続の PJR-3124 で行う

## 3. 完了条件

- `coordinator.manages` のある project のリポジトリで `dev` を流すと、統括の文書に加えて、管理するすべての project の文書と、各 project の `repos` のプロダクト文書が表示される。サイドバーかメニューで、どの project・どのプロダクトの文書かが分かり、行き来できる。
- 別のリポジトリの project と、同じリポジトリの別の作業ツリーにある project の両方を読める。同じリポジトリの project は、その統合ブランチの作業ツリーから読む。見つからないときは、その project だけを除いて理由を示し、ほかは表示する。
- 別々のリポジトリに同じ ID の project や同じ名前のプロダクトがあっても、混ざらず両方を表示する。同じプロダクトを複数の project が使うときは 1 つだけ表示する。
- どの文書の編集・追加・削除も、起動し直さずに表示へ反映される（前の項目の仕組みを使う）。
- 文書どうしの wikilink は、書いた文書の project から見て正しい文書へつながる。手元に表示している文書は、外の URL でなく画面の中のページへつながる。
- 公開用の `build` の結果に、管理する project の文書も、その名前・パスも入らない。テストで確かめている。
- 管理する側のリポジトリに何も書き込まない。実行の記録・`trash/`・ロック・認証情報のファイルを写さない。リポジトリの外を指す symlink をたどって写さない。
- 統括の宣言が無い project では、`dev` と `build` の今の動きが変わらない。統括でも、管理する project を表示しない指定ができる。
- 統括の導入で `npm run docs:dev` を用意できる。文書サイトの package が入っていないときと、すでに `docs:dev` があるときの扱いを決め、既存の script を上書きしない。
- 文書の多い構成（数千件）での起動の時間とメモリの目安を測り、対応結果に書いてある。
- 統括のガイド・設定リファレンスなどの説明（日本語・英語）と `CHANGELOG.md` に書いてある。Dev Container では管理するリポジトリが見えている必要があることも書いてある。公開しないリポジトリの名前や内容を書かない。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ |
| --- | --------------------------------------------- | ---- | ---- | ---- |
| 1   | 管理する project とプロダクトの文書を取り込む | DEV  | open | -    |
| 2   | メニュー・リンク・公開の除外を作る            | DEV  | open | -    |
| 3   | 導入・テスト・説明を直す                      | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
