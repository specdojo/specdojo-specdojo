---
specdojo:
  id: prj-0001:pjr-zsh6-fix-silent-pass
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:18:53Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-FJVR
---

# PJR-ZSH6 検査と報告が、対象の見落としを合格にする不具合を直す

## 1. 概要

監査で見つかった、対象を黙って飛ばす・0 件で成功する・project の選び方が違う・書き間違えた依存を捨てる問題を直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。指摘の詳しい内容（場所・条件・直し方の案）は、登録簿の監査の個票の表にある。

監査の個票は PJR-FJVR である。

- No 1: 日本語など ASCII でない名前の Markdown も、`lint:md:changed` と `lint:fm:changed` の対象になる。git の `core.quotePath` の値によらない。
- No 11: 指定した対象が 0 件のとき、`yaml-schema --modeline` と `history-links` はエラーにし、`--allow-empty` を渡したときだけ通す。このリポジトリと `cli:templates/` の配布の設定で、今 0 件で通っている使い方があれば一覧にし、止まらないように合わせる。保護された設定に直しが要れば、案を対応結果に書く。
- No 2・No 10: 読めないカタログ・採点結果・Frontmatter を黙って飛ばさない。`trace stale`・`trace touched`・`grade` の対象探しは、飛ばした数とファイル名と理由を報告に出し、壊れたカタログは終了コードで分かるようにする。1 件の壊れた採点結果で全体を止めない。
- No 3: project を指定しないときの選び方を、`--project`・`SPECDOJO_PROJECT`・`current_project`・先頭の順にそろえる。catalog・schedule・build・dashboard を含む。
- No 8: `cross_domain_dependencies` の `dependent`・`requires` が対象に無いとき、`schedule build` をエラーにする。別の track や完了済みで外した成果物を指す正しい書き方は通す。
- No 4 は PJR-V6AS（要再確認）で直っている範囲を確かめ、残りがあれば対応結果に書く。直さない。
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
