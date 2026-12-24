---
specdojo:
  id: prj-0001:pjr-93pn-fix-exec-locks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:18:29Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-EWG0
---

# PJR-93PN ロック・stash・hook の失敗の取り違えを直す

## 1. 概要

監査で見つかった、統合のロックの二重取得、他人の stash の取り込み、hook の失敗の誤判定を直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。指摘の詳しい内容（場所・条件・直し方の案）は、登録簿の監査の個票の表にある。

監査の個票は PJR-EWG0 である。

- No 6: 統合に使う `scheduler.lock` を、ほかの長いロックと同じく heartbeat つきにし、生きている持ち主のロックを取り上げない。取り上げと解放で持ち主を確かめる。待ちの上限を、正常な統合の長さに合わせる。
- No 4: 自分が作った stash だけを apply・drop する。`git stash push` が何も保存しなかったときと、間に別の stash が積まれたときに、他人の stash に触れない。
- No 7: hook の失敗を index.lock の取り合いと誤って判定しない。hook の出力に index.lock の文字があっても、やり直さずに hook の失敗として返す。本当の取り合いは今までどおり待つ。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
