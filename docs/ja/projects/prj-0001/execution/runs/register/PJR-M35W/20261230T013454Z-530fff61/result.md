---
specdojo:
  id: prj-0001:xer-pjr-m35w-20261230t013454z-530fff61
  type: exec-result
  task_id: PJR-M35W
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M35W/20261230T013454Z-530fff61/plan.md
  started_at: "2026-12-30T01:35:06.220Z"
  completed_at: "2026-12-30T01:51:27.095Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- 伏せ字処理の入口を `redactSensitiveText` にそろえ、端末の制御コードを除いてから伏せ字にするよう変更した。証跡の要約、最終メッセージ、差分の要約、停止理由、および各種ログに適用し、`integrate.log` への追記も `appendRecordLog` に統一した。先頭または末尾が途中で切れた秘密鍵を伏せる自動テストを追加した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 実行結果ガイドの英語版に、伏せ字処理の対象範囲と端末制御コードの扱いを追記した。
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 実行結果ガイドの日本語版に、伏せ字処理の対象範囲と端末制御コードの扱いを追記した。
- `cli:src/exec/evidence.ts`: 証跡の要約などで、制御コード除去後に伏せ字を適用する処理に変更した。
- `cli:src/exec/parent-validation.ts`: 親の検証ログの記録に共通の伏せ字処理を適用した。
- `cli:src/exec/protected-diff-redaction.ts`: 保護された設定の提案差分に対する伏せ字処理を更新した。
- `cli:src/exec/repo-integration.ts`: `integrate.log` への追記を共通の記録処理に置き換えた。
- `cli:src/exec/validation-metrics.ts`: 検証ログの記録に共通の伏せ字処理を適用した。
- `cli:src/exec/worktree-ops-commit.ts`: 実行ログへの記録を共通の伏せ字処理にそろえた。
- `cli:src/shared/git.ts`: Git 関連ログの記録に共通の伏せ字処理を適用した。
- `cli:src/shared/record-paths.ts`: 記録テキストを制御コード除去後に伏せ字化する共通処理を整えた。
- `cli:src/shared/text.ts`: 端末制御コードの除去と、途中で切れた秘密鍵の伏せ字処理を追加・更新した。
- `cli:tests/src/shared/text.test.ts`: テキスト処理の制御コード除去と秘密鍵の伏せ字についてテストを追加した。
- `cli:tests/src/exec/record-redaction-order.test.ts`: 実行記録の伏せ字処理順序とログへの適用を確認するテストを追加した。

## 3. 申し送り

- CHANGELOG の文案（CHANGELOG は変えていない）: 「実行の記録とログで、端末の制御コードを含む出力や途中で切れた秘密鍵も伏せ字にするようにした。保存するログには制御コードを残さない。」
- ログの制御コードは残さず除くと決めた。残すと伏せる値を確実に見分けられず、ログを読むのは人の目・検索・agent で、色や位置の指定は要らないため。
- PJR-A13V の `cli:src/exec/validation-evidence.ts` は、この作業の起点の commit に無かったため変えていない。両方が入った後も動作は正しい見込みだが、制御コードの除去と秘密鍵の処理が重なるため、`redactRecordText` だけを呼ぶ形にまとめられる。
- 直す前に保存した記録は変わらない。共有や公開の前に、伏せ字になっていない値が残っていないかを確かめる。
- 途中で切れた秘密鍵は、どこまでが鍵か決められないときに、その出力の終わりか、runner が中ほどを省いた印までを伏せる。その範囲にあるほかの文も読めなくなるが、stdout と stderr は別々に伏せるため、もう一方の出力は残る。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に `validate:history-links` が無い。個票の参照は wikilink とインラインコードだけで書いた）

## 4. 進め方

伏せ字処理を共通の入口に集約し、呼び出し元で制御コード除去と伏せ字の順序を個別に管理しない構成にした。合成値を使った自動テストを追加し、関連する単体テスト、型検査、整形、カタログ検証を実施した。runner の検証では型検査、関連単体テスト、Markdown 検査などが通過した一方、関連する統合テストは `worktree-ops.integration.test.ts` の期待値不一致で失敗した。
