---
specdojo:
  id: prj-0001:pjr-94d8-contract-testing-policy-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T10:29:03Z"
  due_on: "2026-12-16"
  derived_from:
    - PJR-ZQB8
---

# PJR-94D8 Contract-Based Testing のテスト方針の型（rulebook・sample）を作る

## 1. 概要

PJR-878A で、工程別の 13 種類の試験の型を Contract-Based Testing の考え方で組み直すと決めた。残りの型（契約一覧・契約の整合性の確認・smoke・テストの実装）の間で用語や考え方がずれないよう、先に土台となるテスト方針の型（rulebook と sample）を作り、定義と用語を固める。

## 2. 入力

- PJR-878A の決定（2026-12-13、indie 承認）に従う: Contract-Based Testing を全体の名前にする（確立した 1 つの方法論ではないことを書く）。契約は Beugnard ほかの 4 階層（構文・振る舞い・同期・サービスの品質）。受入はシナリオの契約のテスト（ATDD・BDD、Specification by Example）で、契約そのものの妥当性は人が確かめる。非機能はサービスの品質の契約。探索的テストは契約の書き足しにつなげる。V 字モデルの対応表は作らず用語の対応だけ書く
- 利用者の方針（2026-12-13、indie）: 独自の概念は極力作らない。下位の用語は新しく作らず、既存の用語に出典を付ける。自動テスト（vitest）を前提に、コンパクトで分かりやすくする
- 作る場所: cli リポジトリの feature/kata。今の工程別の 13 種類の型は、この項目では変えない（deprecated にするのは PJR-ZQB8 の後の段）

## 3. 完了条件

- cli リポジトリの `docs/ja/specdojo/rulebooks/` と `docs/ja/specdojo/samples/` に、テスト方針の型の rulebook と sample が新しく作られている。ID は今の型（`tsp-index` など）と重ならず、選んだ ID と理由が対応結果に書かれている。
- rulebook に Contract-Based Testing の定義が 1 文で書かれ、既存の方法論を組み合わせる SpecDojo の呼び方であり、確立した 1 つの方法論ではないことが書かれている。
- 契約の分け方が、Beugnard ほかの 4 階層（構文・振る舞い・同期・サービスの品質）と、自分が保証する契約（guarantee）・相手に前提とする契約（assumption）で書かれ、それぞれに出典がある。新しい下位の用語を作っていない。
- 確かめる段の順（契約の整合 → 自分が保証する契約のテスト → 相手に前提とする契約のテスト → シナリオの契約のテスト → smoke）と、各段の関門の条件が書かれている。Contract Testing（Pact など）が「相手に前提とする契約のテスト」の段に当たることが書かれている。
- 受入をシナリオの契約のテストとし、契約そのものの妥当性（validation）は人が契約の整合の段で確かめることが書かれている。
- 非機能をサービスの品質の契約として扱い、commit ごとに流せないテストは頻度だけを分けること、探索的テストは見つかったことを契約の書き足しにつなげることが書かれている。
- ケースの正本はテストコードとし、文書にケースの一覧を書き写さないことが書かれている。
- V 字モデルの工程との対応表は作らず、用語の対応が数行で書かれている。
- rulebook と sample がそれぞれ空白を除いて 5,000 字以内に収まっている。
- 親の検証（`npm run lint:md`・`npm run validate:schema` を含む）が通る。
- 型そのもの（rulebook と sample の組）の grade は、run の後にオーケストレーターが流し、pass を確かめる（executor は行わない）。

## 4. 作業内容

1. PJR-878A の決定内容と関連ドキュメントの出典、今の `tsp-index`・`utc-index`・`itc-index`・`imp-test` の rulebook を読み、引き継ぐ内容（自動テストの範囲、ケースの正本、テストコードの共通規則）を選ぶ。
2. rulebook の書き方の標準と既存の rulebook の形に合わせて、テスト方針の rulebook を書く。
3. 架空の小さな対象（例: 外部の API を呼ぶ CLI）で、rulebook に沿った sample を書く。
4. 選んだ ID・引き継いだ内容・引き継がなかった内容とその理由を対応結果に書く。

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
