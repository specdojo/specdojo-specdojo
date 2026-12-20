---
specdojo:
  id: prj-0001:pjr-grww-kata-undecided-recipe-template
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  owner: BA
  registered_at: "2026-12-19T23:30:49Z"
  due_on: "2026-12-24"
---

# PJR-GRWW recipe・template が undecided の rulebook 34 件の扱いを決める

## 1. 概要

recipe または template を undecided のままにしている rulebook 34 件について、作る・not-needed にするを決めて rulebook に反映する。

## 2. 入力

- 対象: atc・atc-index・cnd-mermaid・cop-index・cpd-mermaid・cxd-mermaid・dmd・dmd-index・etc・etc-index・imp-business・imp-data・imp-interface・imp-test・itc・itc-index・mip-index・mtp・nfr-index・nfr-integrity・nfr-maintainability・nfr-operations・nfr-performance・nfr-reliability・nfr-security-safety・nfr-usability・otp-index・pm-orchestrator-playbook・sac・stc・sysd・tsp-index・utc・utc-index。
- 12/20 の見直しの報告では 24 件と伝えたが、数え直すと 34 件だった。
- ready の rulebook に draft の sample が付く組（tsd-index・tsd）も、合わせて揃える。

## 3. 完了条件

- 個票の入力に挙げた rulebook 34 件について、recipe と template のそれぞれを「作る」か「not-needed」にするかの案を、理由と合わせて個票の対応結果に表で書く。判断の基準（成果物を作る手順や雛形が利用者の役に立つか、似た rulebook の扱い）も対応結果に書く。
- 案は indie の承認を得てから rulebook に反映する。承認の前に rulebook を変えない。
- 承認された「not-needed」は、該当する rulebook の recipe・template の欄を `not-needed` に直す。「作る」としたものは、作る todo の候補として対応結果に並べ、この項目では作らない。
- ready の rulebook に draft の sample が付く組（tsd-index・tsd）について、どちらに揃えるかの案を同じ表に書き、承認されたら揃える。
- 検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema:rulebook-enums`、`npm run check:kata-column` を通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く（影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
