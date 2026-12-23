---
specdojo:
  id: prj-0001:xer-pjr-62w3-20261223t230500z-f772aa3e
  type: exec-result
  task_id: PJR-62W3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-62W3/20261223T230500Z-f772aa3e/plan.md
  started_at: "2026-12-23T23:05:11.566Z"
  completed_at: "2026-12-23T23:13:37.562Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 規模 large の組を medium + sysd-index・ifx-index・cbt-policy・cbt-contracts・trc-requirements-to-specs にし、atc-index・dmd-index・mip-index は full だけに残した。日英の雛形・規模の表・固定テストを合わせ、init の説明とカタログ作成の plan の文に full を足した。単体テスト・型検査・lint は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/dct-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-test-specs-template.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-migration-planning-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`: 変更
- `cli:src/commands/init.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:tests/src/catalog/catalog-sizes.test.ts`: 変更

## 3. 申し送り

- cbt-contracts は、テストの雛形の「テスト（Contract-Based Testing）」の群で cbt-policy の次に置き、`depends_on` は cbt-policy とした。理由は、rulebook が契約一覧をテスト方針に基づく文書とし、契約の分け方と段をテスト方針に従って書くと定めているため。
- CHANGELOG に書く事項（変更）: 成果物カタログの規模 large に契約一覧（cbt-contracts）を足し、非推奨の atc-index と、移行用の mip-index・dmd-index を外した。3 つは full に残る。移行があるときは mip-index と dmd-index を個別に足す（PJR-62W3）。
- CHANGELOG に書く事項（移行の注意）: large で作ったカタログは自動では変わらない。`catalog scaffold --force` は、外した文書が消えるファイルを書き直さずエラーにする。
- CHANGELOG に書く事項（修正）: `init --catalog` の説明と、カタログ作成の plan が示す規模に full を足した（PJR-62W3）。
- 雛形から作ったカタログが規模ごとに `catalog validate` を通ることは、親の検証の単体テスト（`cli:tests/src/catalog/catalog-sizes.test.ts`）で確かめる。
- 一時ファイル `tmp/edit62w3.py`（project の worktree、commit の対象外）は、削除が許可されず残っている。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links がない。個票の参照は wikilink とインラインコードだけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-62W3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-62W3` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-62W3` | merged    | not applicable | `fe2b259e6e491d91b049340db1add615bbd4e0f3` | 2026-12-23T23:14:20.750Z |
| `prj-0001:PJR-62W3` | `vscode`   | `develop`              | `exec/prj-0001-PJR-62W3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T23:14:20.750Z |

<!-- markdownlint-enable MD013 -->
