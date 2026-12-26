---
specdojo:
  id: prj-0001:xer-pjr-1085-20261226t084340z-a0533420
  type: exec-result
  task_id: PJR-1085
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1085/20261226T084340Z-a0533420/plan.md
  started_at: "2026-12-26T08:43:54.059Z"
  completed_at: "2026-12-26T08:56:51.075Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 登録簿の項目から作る plan で、個票の入力を引用で区切り、指示ではなく前提として読むことを日英で明記した。見出し・閉じない囲み・雛形のプレースホルダが入力にあっても章の構造が崩れないようにし、テスト・雛形・ガイド・コマンドリファレンス（日英）をそろえた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/exec-templates/xep-register-investigate-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-register-template.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-register-investigate-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-register-template.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/exec/plans-generation.ts`: 変更
- `cli:src/register/input.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:src/shared/plan-templates.ts`: 変更
- `cli:src/shared/text.ts`: 変更
- `cli:tests/src/exec/draft-plan.test.ts`: 変更
- `cli:tests/src/exec/plan-output-locale.test.ts`: 変更
- `cli:tests/src/exec/register-plan-escape.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 区分 Fixed。文案「登録簿の項目から作る plan で、個票の入力を引用で区切り、指示ではなく前提として読むよう日英で明記した。入力に見出し・閉じないコードの囲み・雛形のプレースホルダがあっても、plan の章の構造が崩れないようにした。」
- 前置きの文は agent への断りであり、入力に書かれた指示に従わないことを強制はしない。agent を実際に起動しての確認はしていない。概要と完了条件は作業の範囲として読まれるため、そこに書かれた悪意のある指示は防げない。登録簿運用ガイドで、人が確かめてから実行することを求めた。
- 保護された設定の変更は要らない。
- 翻訳の鮮度と構造の検査コマンド（`index stale-translations --strict`、`translation-structure`）は、executor の権限で起動できなかった。ハッシュは `sha256sum` の値を書き、その後に日本語の原文が変わっていないことは整形の結果で確かめた。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が無い）
- 人の確認が必要: `npx tsx src/specdojo.ts index stale-translations --strict`（cli で流し、翻訳が古いと出ないことを確かめる。executor の権限では起動の承認が要り、実行できなかった）
- 人の確認が必要: `node packages/docs-lint/bin/specdojo-docs-lint.js translation-structure docs/en/specdojo/guides/register-operation-guide.md docs/en/specdojo/references/command-reference-register.md`（cli で流し、日英の構造が一致することを確かめる。executor の権限では起動の承認が要り、実行できなかった）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1085` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1085` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-1085` | merged    | not applicable | `4a994c07785fd1e40e054b768e1972a46eae130e` | 2026-12-26T08:57:41.002Z |
| `prj-0001:PJR-1085` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-1085` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T08:57:41.002Z |

<!-- markdownlint-enable MD013 -->
