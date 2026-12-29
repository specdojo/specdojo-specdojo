---
specdojo:
  id: prj-0001:pjr-2ska-english-docs-content-lint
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
  registered_at: "2026-12-29T06:46:29Z"
  due_on: "2026-12-30"
  block_reason: "executor reported incomplete: `cli:.remarkrc.yaml` は保護された設定で executor は編集できず、英語版はまだ検査の対象になっていない。変更案を個票に記載した。schema と文書を `grep` で突き合わせた範囲では違反は 0 件（標準 16、ガイド 34、リファレンス 12、考え方 2）で、英語の文書は変更していない。変更したファイルは…"
---

# PJR-2SKA 英語版の標準と本文の構成も検査の対象にする

## 1. 概要

英語版の標準の Frontmatter と、英語版のガイド・リファレンス・考え方の本文の構成が検査されていない。日本語版と同じ検査をかけ、見つかった違反を直す。

## 2. 入力

- specdojo-cli の `.remarkrc.yaml` は、`docs/en/specdojo/standards/` の Frontmatter の規則と、英語版のガイド・リファレンス・考え方の content schema の対応を持たない。英語の content schema は `docs/en/specdojo/schemas/v1/` にある。
- 検査を緩めて通さない。英語の文書の側を日本語版に合わせて直す。
- 利用者へ配る設定の雛形にも同じ抜けがあれば、対応結果に書く。直すと既存の利用者の検査に新しく落ちるため、この項目では変えない。

## 3. 完了条件

- 英語版の標準の Frontmatter と、英語版のガイド・リファレンス・考え方の本文の構成が検査の対象になっている
- 見つかった違反の件数と直した内容が対応結果にある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                      | 担当 | 状態 | メモ      |
| --- | ----------------------------------------- | ---- | ---- | --------- |
| 1   | `cli:.remarkrc.yaml` に英語版の対応を足す | DEV  | done | -         |
| 2   | `cli:docs/en/specdojo/` の違反を直す      | DEV  | done | 違反 0 件 |

## 5. 対応結果

`cli:.remarkrc.yaml` に英語版の対応を足し、0.23.0 のブランチへ取り込んだ（indie が差分を承認、2026-12-29）。保護された設定のため、executor の案をもとにオーケストレーターが反映した。

- 本文の構成: ガイド・リファレンス・考え方の英語版に、英語の content schema を当てた。
- Frontmatter: 標準・リファレンス・考え方の英語版を足した。リファレンスと考え方は、同じ抜けのため一緒に足した。
- `npm run lint:fm` の違反は 0 件で、文書の直しは無い。区切り線と文書の種類の誤りをわざと入れ、どちらも見つかることを確かめた。
- 利用者へ配る `.remarkrc.yaml` の雛形は無い。文書編集ガイドの設定例は日本語版のガイドだけを対象にしており、変えていない。
- CHANGELOG に書く事項は無い（specdojo-cli の文書だけの検査）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
