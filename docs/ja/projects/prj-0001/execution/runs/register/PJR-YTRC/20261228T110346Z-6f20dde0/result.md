---
specdojo:
  id: prj-0001:xer-pjr-ytrc-20261228t110346z-6f20dde0
  type: exec-result
  task_id: PJR-YTRC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YTRC/20261228T110346Z-6f20dde0/plan.md
  started_at: "2026-12-28T11:06:52.068Z"
  completed_at: "2026-12-28T11:15:26.741Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 型の本文で npm run の検査コマンドを挙げていた日本語版 rulebook 22 件・recipe 2 件と英語版 22 件を、ドキュメントメタ情報標準の バリデーション への参照か npx のコマンドに直し、翻訳元ハッシュを更新した。個票の作業内容と対応結果（直した箇所・変えなかった箇所の一覧、CHANGELOG に書く事項）を記入した。CHANGELOG・保護された設定・status は変えていない。検査は完了条件に従い親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/bps-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/sac-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bps-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-d2-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-overview-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cnd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cxd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sac-rulebook.md`: 変更
- `cli:docs/ja/specdojo/recipes/bps-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/sac-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-overview-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cnd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cxd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mtp-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sac-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tml-rulebook.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 型（rulebook・recipe）が挙げる検査を、SpecDojo 本体でしか動かない `npm run` のコマンドから、利用者のリポジトリで実行できる `npx` のコマンドと、ドキュメントメタ情報標準の `バリデーション` への参照に直した（日本語版と英語版）。
- `npm run` の形でない `lint:fm`（`nfr-maintainability-rulebook`）と `validate:schema`（`bdd-rulebook`・`ifx-api-rulebook`・`ifx-msg-rulebook`・`dct-project-management-template.yaml`）の言及は、完了条件の範囲外として変えていない。直す場合は別の項目にする。
- 個票の入力は対象を rulebook 13 件としていたが、洗い出しでは 22 件だった（recipe は 2 件で一致）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YTRC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YTRC` | `cli`      | `feature/next-0230` | `feature/kata-check-commands` | merged    | not applicable | `72c57562caac0fce5abdf445b5fea26ee8321682` | 2026-12-28T11:15:59.624Z |
| `prj-0001:PJR-YTRC` | `vscode`   | `develop`           | `feature/kata-check-commands` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T11:15:59.624Z |

<!-- markdownlint-enable MD013 -->
