---
specdojo:
  id: prj-0001:pjr-sqmz-onboarding-coordinator-flow
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T07:35:00Z"
  derived_from:
    - PJR-T9Q7
  depends_on:
    - PJR-H908
    - PJR-7JPW
---

# PJR-SQMZ 統括の有無で分けた導入を、onboarding の skill・brief・ガイドに入れる

## 1. 概要

統括を使うかを最初に 1 問で聞き、それぞれに要る準備だけを通しで終えられるようにする

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- onboarding の skill の文案が、早い段階で「1 つの project だけか、複数を統括でまとめるか」を 1 問で聞く。迷うときは統括なしを勧め、後から足す手順を示す。
- 統括なしの流れに、統括の質問・設定・ファイルが出てこない。
- 統括ありの流れが、子の項目で作ったコマンドだけで進み、設定や権限を手で書く手順が無い。
- project の設定は `main` に置く。最初の導入では土台と一緒に 1 回で書き、運用中に足すときは `main` から切ったブランチで直して利用者が取り込む。どちらの手順も書いてある。
- 公開の範囲と `sync` の質問は 1 回だけで、PJR-KP46 の順番に合う。
- `orchestrator brief` が、宣言した project のうち用意の終わっていないものを数え、残りの準備を次の一手に出す。統括を宣言していない設定の表示は変わらない。
- Git ブランチ運用標準、統括の設計ガイド、クイックスタートガイドが、決定した 3 点に合っている。
- 2 通りの導入を通しで流す確かめは、統合の後にオーケストレーターが行う（PJR-T9Q7 の作業 6）。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。
- ガイドとリファレンスは、日本語版と英語版の両方を直す。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）は変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
