---
specdojo:
  id: prj-0001:pjr-jr7e-missing-history-links-script
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T08:33:38Z"
  completed_at: "2026-12-31T11:12:18Z"
  conclusion: 共通の設定に検査の script を足し、4 つの project で通ることを確かめた
  derived_from:
    - PJR-H908
---

# PJR-JR7E Markdown の決まりが案内する validate:history-links が、このリポジトリに無い

## 1. 課題内容

共通の指示文が npm run validate:history-links を案内しているが、specdojo-specdojo の package.json にこの script が無い。executor が未実行と報告し、検証の失敗として run が止まることがある

## 2. 入力

- 2026-12-31 に PJR-H908 の run が、executor validation failed or not run: npm run validate:history-links で止まった。実装と親の検証は通っていた
- script は specdojo-cli の package.json にはある。リポジトリを分けたときに、指示文だけが両方に残った
- main に置く共通の設定のため、0.23.3 への更新・Dev Container の直しと同じ Pull Request に入れるのがよい

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

次を満たしたら完了とする。

- `specdojo-specdojo` で `npm run validate:history-links` が動く、または `.github/instructions/markdown.instructions.md` の案内が、このリポジトリで動くコマンドになっている。
- 直しは `main` から切ったブランチで行い、差分を indie が承認し、Pull Request で取り込んである。各 project の `develop` にも入っている。
- 個票を変えた項目の `exec run --register` が、この検査を理由に止まらない。

## 5. 対応結果

- 共通の設定に `validate:history-links` を足し、2026-12-31 に `main` と、prj-0001・0003・0004・0005 の `develop` に入れた（`3f2f3ae86`）。
- 足した検査で、PJR-NJJY の URL の書き方の違反が 1 件見つかったので直した。その後、4 つの project で検査が通ることを確かめた。
- prj-0002 には、その project の作業の中で `main` を取り込んだときに入る。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
