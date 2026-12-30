---
specdojo:
  id: prj-0001:pjr-hx49-docs-dev-server-host
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T11:35:04Z"
  due_on: null
  derived_from:
    - PJR-TC9R
---

# PJR-HX49 文書サイトの開発用サーバーの待ち受けを、Vite の重大な警告に合わせて見直す

## 1. 概要

外から届く開発用サーバーで任意のコードが動くという Vite の警告があり、docs:dev が全部の接続元を受け付けるため

## 2. 入力

- 2026-12-30 の npm audit が、Vite 6.4.5 以下に <https://github.com/advisories/GHSA-p4f5-76q4-ffq7>（critical）を示した。この時点では自動で直せる版が無い。影響の有無はまだ確かめていない
- このリポジトリの docs:dev は --host 0.0.0.0 で起動する。公開の文書サイトは組み立て済みの静的なファイルのため、開発用サーバーは使わない

## 3. 完了条件

- 警告の対象の条件と、入っている Vite の版・起動の仕方を突き合わせ、影響があるかを根拠とともに書いている
- 影響がある場合は、開発用サーバーを外から届かない待ち受けにする、または版を上げる案があり、コンテナの外のブラウザーから見られることを確かめている
- 配布する雛形と `@specdojo/docs-site` に同じ起動の仕方があるかを確かめ、直す範囲を書いている

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 影響を確かめ、直し方の案を作る       | DEV  | open | -    |
| 2   | 承認を得て直し、表示と待ち受けを試す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
