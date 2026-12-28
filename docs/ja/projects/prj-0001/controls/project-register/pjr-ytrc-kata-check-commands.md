---
specdojo:
  id: prj-0001:pjr-ytrc-kata-check-commands
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: ARC
  registered_at: "2026-12-28T07:31:55Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T11:18:33Z"
  conclusion: 型が挙げる検査コマンドを、利用者のリポジトリで動く npx のコマンドと、ドキュメントメタ情報標準のバリデーションへの参照に直した。0.23.0 に入る。
  derived_from:
    - PJR-XZMX
---

# PJR-YTRC 型の本文が挙げる検査コマンドを、利用者のリポジトリで動く形に直す

## 1. 概要

rulebook と recipe の本文に、SpecDojo 本体でしか動かない `npm run lint:fm` などが残っている。標準とガイドと同じ形にそろえる。

## 2. 入力

- 標準とガイドは PJR-XZMX で直した。見つかっているのは recipe 2 件（`bps-recipe`・`sac-recipe`）と rulebook 13 件（`cdfd-rulebook`・`prj-overview-rulebook` など）
- 入れる版は 0.23.0。型の確定の前に行う

## 3. 完了条件

- `cli:docs/ja/specdojo/` の型（rulebook・recipe・sample・template）で、`npm run` の検査コマンドを挙げる箇所を洗い出し、利用者のリポジトリで動く形か、ドキュメントメタ情報標準の `バリデーション` への参照に直してある。SpecDojo のリポジトリでだけ使うと断ってある箇所は変えない
- 直した箇所と変えなかった箇所を、対応結果に一覧で書いてある
- 確定済み（`ready`）の型は、この文だけを直す
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                    | 担当 | 状態 | メモ                                      |
| --- | --------------------------------------- | ---- | ---- | ----------------------------------------- |
| 1   | 型の `npm run` の検査コマンドの洗い出し | ARC  | done | rulebook・recipe・sample・template が対象 |
| 2   | 日本語版の修正                          | ARC  | done | rulebook 22 件・recipe 2 件               |
| 3   | 英語版の修正と翻訳元ハッシュの更新      | ARC  | done | rulebook 20 件・recipe 2 件               |

## 5. 対応結果

`cli:docs/ja/specdojo/` と `cli:docs/en/specdojo/` の型を直した。Markdown の記法と Frontmatter などの検査は [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の `バリデーション` への参照にし、同章に無い図の検査と描画の確認は `npx specdojo-docs-lint mermaid`・`npx specdojo-docs-lint d2`・`npx specdojo-docs-site build .` にした。各文の該当箇所と、英語版の `translated_from` 以外は変えていない。

### 5.1. 直した箇所

ファイル名の `-rulebook.md`・`-recipe.md` は省く。

- 参照へ置き換えた rulebook: `atc-index`、`bps`、`cdfd`、`cdfd-overview`、`cop`、`cop-index`、`imp-interface`、`mtp`、`opd-index`、`opr-index`、`otp`、`prj-overview`、`sac`、`tml`。`cdfd`・`cdfd-overview` の図の検査は `npx` のコマンドにした。
- `npx` のコマンドへ置き換えた rulebook: `cdfd-d2`、`cdfd-d2-sequence`、`cdfd-mermaid`、`cdfd-mermaid-sequence`、`cnd-mermaid`、`cpd-mermaid`、`cxd`、`ifd-mermaid`。
- 参照へ置き換えた recipe: `bps`、`sac`。
- `atc-index` と `tml` は英語版が無いため、日本語版だけを直した。

### 5.2. 変えなかった箇所

| 箇所                                                                                                                                        | 理由                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `pm-roles-rulebook` の `npm run validate:schema:file`                                                                                       | SpecDojo 開発リポジトリで使うと断ってある            |
| `cdr-rulebook` の `npm run typecheck`                                                                                                       | 利用者のリポジトリに定義するコマンドの記入例         |
| sample の `npm run`（`cbt-test-code`・`cdr`・`job-sequence`・`pm-orchestrator-playbook`・`sysd-cross-cutting-policy`・`sysd-index`・`tsd`） | 架空のリポジトリが定義するコマンド                   |
| `nfr-maintainability-rulebook` の `lint:fm`                                                                                                 | `npm run` の形でない検査名の言及で、完了条件の範囲外 |
| `bdd-rulebook`・`ifx-api-rulebook`・`ifx-msg-rulebook`・`dct-project-management-template.yaml` の `validate:schema`                         | 同上                                                 |

### 5.3. CHANGELOG に書く事項

型（rulebook・recipe）が挙げる検査を、SpecDojo 本体でしか動かない `npm run` のコマンドから、利用者のリポジトリで実行できる `npx` のコマンドと、ドキュメントメタ情報標準の `バリデーション` への参照に直した（日本語版と英語版）。

### 5.4. 残課題

- `npm run` を使わない `lint:fm`・`validate:schema` の言及（上の表の下 2 行）を直すかは未決定。直す場合は別の項目にする。

## 6. 関連ドキュメント

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]: 置き換え先の `バリデーション`
- [[specdojo:docs-editing-guide|ドキュメント編集ガイド]]: 文書の検査と文書サイトのコマンド
