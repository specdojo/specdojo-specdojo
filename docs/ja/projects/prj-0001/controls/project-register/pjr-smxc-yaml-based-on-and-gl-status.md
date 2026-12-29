---
specdojo:
  id: prj-0001:pjr-smxc-yaml-based-on-and-gl-status
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T06:46:41Z"
  due_on: "2026-12-30"
---

# PJR-SMXC YAML の参照先の検査と用語集の status の必須化をエラーで入れる

## 1. 概要

独立した YAML の文書の based_on も Markdown と同じ範囲で検査してエラーにし、用語集の schema で status を必須にする。どちらも v1 のまま 0.23.0 で入れ、移行の注意とお知らせを書く。

## 2. 入力

- indie の決定（2026-12-29）。警告ではなくエラーにする。schema は v1 のまま変える。根拠の決まりは、schema の版の標準に足す「1.0 までの決まり」（同時に起票した確定の項目で足す）である。
- catalog validate の `based_on` の検査は、今は Markdown の Frontmatter だけを読む。ルートにメタ情報を持つ YAML と、`x-spec-meta` に持つ YAML の両方を読む。範囲の決まりは Markdown と同じにし、直し方（カタログの `depends_on` へ足すもの）をエラーに出す。
- 用語集の schema は `cli:docs/specdojo/schemas/v1/gl.schema.yaml` にある。`status` の無い用語集は、1 行を足せば直る。
- 移行のお知らせは `cli:templates/notices/` に足す。用語集は `status` の無いものだけに出るのが望ましいが、条件で書けなければ用語集があることを条件にし、手順で確かめさせる。

## 3. 完了条件

- 範囲の外を指す YAML の based_on で catalog validate がエラーになり、文書・参照先・直し方が出る。範囲の内側では通る
- `status` の無い用語集が schema の検査でエラーになり、同梱の用語集はすべて通る
- 移行のお知らせがあり、対象と直し方が分かる。変更履歴の「移行の注意」に書く文案が対応結果にある
- ドキュメントメタ情報標準の、検査の範囲の説明が日英とも実装に合う
- 上の検査のテストがある。検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                                     | 担当 | 状態 | メモ |
| --- | -------------------------------------------------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | `cli:src/catalog/` と `cli:docs/specdojo/schemas/v1/gl.schema.yaml` を直す                               | DEV  | open | -    |
| 2   | `cli:templates/notices/` と `cli:docs/ja/specdojo/standards/document-metadata-standard.md`、英語版を直す | DEV  | open | -    |
| 3   | 手元の 3 つのプロジェクトで検査を流し、違反の件数を数える                                                | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
