---
specdojo:
  id: prj-0001:xer-pjr-a0hr-20261228t172127z-94c88af0
  type: exec-result
  task_id: PJR-A0HR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-A0HR/20261228T172127Z-94c88af0/plan.md
  started_at: "2026-12-28T17:24:04.459Z"
  completed_at: "2026-12-28T17:39:18.443Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- cli の events.ts・event-merge.ts・history.ts を修正し、未知の欄を表示・集計から除外して一度警告し、追記・マージでは値を保持するようにした。新規記帳の検査は厳格に維持。回帰テスト22件、日英リファレンス、翻訳元ハッシュ、個票を更新した。全件テスト・型検査・lint は親 runner に委ねる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/register/event-merge.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/register/history.ts`: 変更
- `cli:tests/src/register/events-unknown-fields.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: 登録簿の未知の欄名を警告して読み込みを続け、表示・集計から除外し、追記・マージでは値を保持する。従来版の挙動は変わらないため、新しい欄を記帳する版への更新時には、同じ登録簿を共有する利用者の CLI を揃える旨を「移行の注意」に記載する。版を上げる際にオーケストレーターが記入する。個票の対応結果にも記載済み。
- カタログ検証は終了コード0。変更していない参照先の文書が見つからない旨と、rulebook に宣言されていないサンプルの警告が出た。個票の対応結果にも記載済み。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が存在しない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-A0HR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-A0HR` | `cli`      | `hotfix/0.22.4`    | `feature/register-events-unknown-field-tolerance` | merged    | not applicable | `058ab883cb6e7f6dd37a7bbb03ba7e380ce3dc82` | 2026-12-28T17:39:47.476Z |
| `prj-0001:PJR-A0HR` | `vscode`   | `develop`          | `feature/register-events-unknown-field-tolerance` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T17:39:47.476Z |

<!-- markdownlint-enable MD013 -->
