---
specdojo:
  id: prj-0001:pjr-g6fs-doc-grade-standards
  type: project
  status: deprecated
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: rejected
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-16T14:43:03Z"
  due_on: null
  completed_at: "2026-12-16T14:54:58Z"
  conclusion: PJR-VD9B に置き換え、schedule の track doc-grade-1216 で文書ごとに進める
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: standards
---

# PJR-G6FS standard 15 件と philosophy 1 件を grade し、指摘を直す

## 1. 概要

ほかの文書の採点の物差しになる standard を先に採点して直す。決まりの意味は変えない

## 2. 入力

- 2026-12-16、indie が、epic を起票して grade から手直しまでを一気に進めること、Claude だけでなく agy も使うことを依頼した。push とリリースは含まない

## 3. 完了条件

- 次の文書の grade の指摘を直している。指摘の正本は、project のリポジトリの `docs/ja/projects/prj-0001/execution/grade/results/cli/` にある、文書ごとの記録（`specdojo.<文書名>.yaml`）の `findings` とする。実行の前にオーケストレーターが採点を済ませる。
  - `document-metadata-standard`
  - `exec-human-finalize-standard`
  - `git-branching-standard`
  - `guide-authoring-standard`
  - `id-and-file-naming-standard`
  - `job-definition-standard`
  - `people-and-organization-definition-standard`
  - `philosophy-authoring-standard`
  - `recipe-authoring-standard`
  - `reference-authoring-standard`
  - `rulebook-authoring-standard`
  - `sample-authoring-standard`
  - `schema-versioning-standard`
  - `standard-authoring-standard`
  - `template-authoring-standard`
  - `needs-to-implementation-philosophy`
- `blocker` と `major` はすべて直す。`minor` は、直す箇所に関わるものと、事実の誤り・リンク切れ・用語の食い違いだけを直す。`pass` で `major` のない文書は変えない。
- 指摘をうのみにせず、実装・ほかの正本と照らして正しいかを確かめる。誤った指摘は直さず、理由を対応結果に書く。
- 文書が定める決まり（必須・禁止・許可値・手順・コマンドの動き・責任の分担）の意味を変えない。決まりを変えないと解けない指摘は、直さずに対応結果の「判断が要る指摘」に、文書・指摘・選択肢を書く。
- 本文の分量を増やして解かない。同じ説明は正本への参照にし、直した後の分量が前より大きく増える文書は理由を書く。
- 文書の ID・ファイル名・`status` は変えない。見出しの名前を変えたら、名前で参照している箇所も直す。
- 対応結果に、文書ごとの、直した指摘・直さなかった指摘と理由の表がある。
- 直すのは cli の `docs/ja/specdojo/` の上の文書と、見出しの参照の直しだけとする。実装・テスト・型・英語の翻訳・`CHANGELOG.md` は変えない。試行のファイルを残さない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。再採点は run の後にオーケストレーターが流し、verdict が `pass` であることで判定する。

## 4. 作業内容

| No  | 作業                                                     | 担当               | 状態 | メモ |
| --- | -------------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 対象の文書を grade する                                  | オーケストレーター | open | -    |
| 2   | 完了条件の手直しをする                                   | DEV                | open | -    |
| 3   | 直した文書を grade し直し、差分を読んで develop へ入れる | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
