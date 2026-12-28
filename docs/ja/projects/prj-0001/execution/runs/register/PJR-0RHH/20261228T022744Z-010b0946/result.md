---
specdojo:
  id: prj-0001:xer-pjr-0rhh-20261228t022744z-010b0946
  type: exec-result
  task_id: PJR-0RHH
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0RHH/20261228T022744Z-010b0946/plan.md
  started_at: "2026-12-28T02:36:48.006Z"
  completed_at: "2026-12-28T03:08:37.042Z"
  agent: terra-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- 日英の rulebook、sample、template を更新し、影響調査の列名と切替計画の見出しをそろえ、対象名の規則を修正しました。`ifx-msg` の sample は変更していません。
- 英語版の日本語ファイル名例を英語表記に直し、対応するテストの許可項目を削除しました。指定テストと変更ファイルの整形確認、差分の空白確認は通過しました。
- runner 検証では `test-integration` がタイムアウトで失敗しました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 英語版の見出し表記を `cop` に合わせました。
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: 影響調査の列名を更新しました。
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: 影響調査の列名を更新しました。
- `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/en/specdojo/rulebooks/opd-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/en/specdojo/rulebooks/opr-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`: 見出しを更新しました。
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/en/specdojo/samples/cop-index-sample.md`: 見出し表記を更新しました。
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: 影響調査の列名を更新しました。
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: 影響調査の列名を更新しました。
- `cli:docs/en/specdojo/samples/opr-access-control-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/opr-backup-restore-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/opr-batch-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/opr-change-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/opr-incident-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/opr-monitoring-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/opr-support-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/en/specdojo/samples/otp-index-sample.md`: 見出しを更新しました。
- `cli:docs/en/specdojo/templates/opr-template.md`: 運用手順 template の構成と見出しを整えました。
- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 見出し表記を `cop` に合わせました。
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 影響調査の列名とサマリ見出しを更新しました。
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 影響調査の列名とサマリ見出しを更新しました。
- `cli:docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/mtp-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/opd-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: 見出しを更新しました。
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/stc-index-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: 対象名の規則を更新しました。
- `cli:docs/ja/specdojo/samples/cop-index-sample.md`: 見出し表記を更新しました。
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: 影響調査の列名とサマリ見出しを更新しました。
- `cli:docs/ja/specdojo/samples/imp-operations-sample.md`: 影響調査の列名とサマリ見出しを更新しました。
- `cli:docs/ja/specdojo/samples/opr-access-control-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/opr-backup-restore-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/opr-batch-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/opr-change-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/opr-incident-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/opr-monitoring-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/opr-support-sample.md`: 運用手順の分冊の責務と命名を明確にしました。
- `cli:docs/ja/specdojo/samples/otp-index-sample.md`: 見出しを更新しました。
- `cli:docs/ja/specdojo/templates/opr-template.md`: 運用手順 template の構成と見出しを整えました。
- `cli:tests/docs/specdojo/english-docs-japanese.test.ts`: 英語版で削除した日本語ファイル名例に対する不要な許可項目を削除しました。

## 3. 申し送り

- CHANGELOG の Fixed 文案: 影響調査・切替・運用の型の列名、見出し、対象名の規則と sample の矛盾を修正した。既存の影響調査と切替計画は新しい列名・見出しに合わせる必要がある。対象名の規則の変更自体は既存 ID の改名を求めない。
- recipe の要否は後続の判断に委ね、不足する template は型の確定後に追加する。前回のカタログ検証は警告付きで終了コード 0。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が定義されていない。）

## 4. 進め方

計画と executor evidence に基づき、変更ファイルごとの要約と検証状況を整理しました。
