---
specdojo:
  id: prj-0001:pjr-3288-contribution-policy-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-18T23:19:01Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-CTQ6
---

# PJR-3288 README・CONTRIBUTING・PR テンプレートに、issue だけを受ける方針を書く

## 1. 概要

PJR-CTQ6 の決定を、cli の README（日英）・CONTRIBUTING・PR テンプレートに反映する。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含め、実行まで行う。

## 3. 完了条件

- PJR-CTQ6 の決定に従い、cli の `README.md` と `README.ja.md` の「Issue と Pull Request を歓迎します」を、「Issue を歓迎します。Pull Request は今は受け付けていません。変更の提案は Issue でお願いします」の趣旨に直し、理由を一言添える（配るものが agent への指示であるため）。日英で同じ内容にする。
- `CONTRIBUTING.md` の冒頭に、貢献の方針の章を足す（issue で受けるもの、issue の書き方、PR を受けない理由、セキュリティの報告は非公開で）。今の開発環境の説明の章は残し、章番号をそろえる。
- `.github/PULL_REQUEST_TEMPLATE.md` の先頭に、外からの PR は受け付けていないことと issue への案内を書く。管理者のリリースの PR（`tools/release/publish.mjs` が `--body` で作るもの）の流れを変えない。今の確認の欄は残す。
- `docs/` の samples の中の PR の記述は、架空のプロジェクトの例なので変えない。specdojo-vscode には同じ文が無いことを確かめ、対応結果に書く。
- `npm run -s lint:md` を通す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
