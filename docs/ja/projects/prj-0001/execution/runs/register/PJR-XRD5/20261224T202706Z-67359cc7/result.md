---
specdojo:
  id: prj-0001:xer-pjr-xrd5-20261224t202706z-67359cc7
  type: exec-result
  task_id: PJR-XRD5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XRD5/20261224T202706Z-67359cc7/plan.md
  started_at: "2026-12-24T20:27:18.743Z"
  completed_at: "2026-12-24T20:31:19.688Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- コマンドリファレンスの「安定度の区分」に、変更をどの版で出すかの分け方を日英とも足し、個票の対応結果を書いた。コードと CHANGELOG.md は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更

## 3. 申し送り

- 扱いが読み取れないもの 1: stable の不具合の直し。「stable にかかわる変更」を文字どおり読むとマイナーになるが、cli:SECURITY.md は最新のマイナーの系列でセキュリティの修正を出すとし、0.19.1・0.19.2 では stable のコマンドの不具合もパッチで直している。文書には書き足していない。indie が扱いを決める。
- 扱いが読み取れないもの 2: experimental への新しい機能（オプションの追加など）。「オプションの変更」と読めばパッチ、「新しい機能」と読めばマイナーになる。indie が扱いを決める。
- 扱いが読み取れないもの 3: experimental の設定や文書のキーの変更を、名前・オプション・出力の変更と同じに扱うか。indie が扱いを決める。
- 上の 3 点が決まったら、コマンドリファレンスの「安定度の区分」の同じ箇所に日英とも足す。
- 英語版の構造の検査 specdojo-docs-lint translation-structure は、コマンドの承認が必要で executor では流せなかった。同じ検査の処理を使う tests/docs/specdojo/translations.test.ts が親の検証 cli:test-docs に含まれるため、その結果で確かめる。
- CHANGELOG に書く事項（変更）: CLI のコマンドリファレンスの「安定度の区分」に、変更をどの版で出すかの分け方を書きました。experimental の不具合の直しと、名前・オプション・出力の変更はパッチでも出します（後者は変更履歴に書きます）。stable にかかわる変更と新しい機能は、マイナーで出します（PJR-XRD5）。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XRD5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XRD5` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-XRD5` | merged    | not applicable | `3f35a8659d4e7969443e704adb47249b34ada3c0` | 2026-12-24T20:32:00.227Z |
| `prj-0001:PJR-XRD5` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-XRD5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T20:32:00.227Z |

<!-- markdownlint-enable MD013 -->
