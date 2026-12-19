---
specdojo:
  id: prj-0001:xer-pjr-pwqj-20261219t014028z-6df31932
  type: exec-result
  task_id: PJR-PWQJ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PWQJ/20261219T014028Z-6df31932/plan.md
  started_at: "2026-12-19T01:41:50.331Z"
  completed_at: "2026-12-19T01:50:34.613Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:typecheck, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 更新処理を `@specdojo/update` に委譲し、配布ファイルの確認を本体に残す変更を実施しました。親 runner の型検査と単体テストは失敗しており、詳細は検証結果として保持されます。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 更新方法を `@specdojo/update` を使う手順に変更しました。
- `cli:docs/ja/specdojo/references/command-reference.md`: コマンドリファレンスの更新処理の説明を、更新道具への委譲に合わせました。
- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: Schema 版管理標準の更新手順を `@specdojo/update` を使う形に変更しました。
- `cli:src/commands/update.ts`: `specdojo update` のコマンド処理を更新道具へつなぐよう変更しました。
- `cli:src/update/command.ts`: 更新道具の起動に関するコマンド処理を追加・変更しました。
- `cli:src/update/run.ts`: 更新の実行処理を更新道具への委譲に合わせて変更しました。
- `cli:src/update/system.ts`: 更新処理のシステム依存部分を変更しました。
- `cli:tests/src/notice/notice.test.ts`: お知らせ表示に関するテストを変更しました。
- `cli:tests/src/update/run.test.ts`: 更新実行処理のテストを変更しました。
- `cli:tests/src/update/command.test.ts`: 更新コマンド処理のテストを追加しました。

## 3. 申し送り

- 型検査・単体テスト・統合テストなど指定済みの検証は親 runner が実行する。result は編集していない。
- 責務の境界: 版取得・CHANGELOG 表示・導入前の移行判定・導入は更新の道具が担当。本体は配布物の比較・対話・適用・記録とお知らせの表示を担当する。
- リリースノートと CHANGELOG の冒頭に「0.18.x から上げるときは `npx @specdojo/update` を流してください。」を掲載する。詳細な文案は個票の「CHANGELOG に書く事項」に記載済み。
- カタログ検証は終了コード 0。設定先で参照文書が見つからない警告があり、統合先での確認を引き継ぐ。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がない。）

## 4. 進め方

実装と関連文書を更新し、整形、文書 lint、カタログ検証を実施しました。型検査と関連単体テストは親 runner で失敗しました。個票の更新、検証結果、カタログ警告に関する executor の申し送りは runner が別途保持します。
