---
specdojo:
  id: prj-0001:pjr-grww-kata-undecided-recipe-template
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: BA
  registered_at: "2026-12-19T23:30:49Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T01:29:47Z"
  conclusion: undecided の rulebook 34 件のうち 31 件の欄を not-needed または既存の型の参照に確定した。dmd・sac・mtp は作ると決め、todo に引き継いだ。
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

- 承認（indie、2026-12-20）: 対応結果の案の表のとおり反映する。両方 not-needed の 26 件、既存参照へ直す 3 件（cnd-mermaid・cpd-mermaid・cxd-mermaid）、pm-orchestrator-playbook の recipe を not-needed、sysd の sample を not-needed。作る候補の dmd・sac・mtp の 3 件は、オーケストレーターが別の todo として起票するので、この項目では欄を変えない（undecided のまま）。tsd-index・tsd の揃え方は PJR-97PP に移したので、この項目では扱わない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                    |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------- |
| 1   | 34 件の現状と近い rulebook の扱いを調べる    | BA   | done | `cli:docs/ja/specdojo/rulebooks/` を grep で確認        |
| 2   | recipe・template ごとの案を表にまとめる      | BA   | done | 対応結果の表                                            |
| 3   | tsd-index・tsd の揃え方の案を書く            | BA   | done | 対応結果                                                |
| 4   | indie の承認を得る                           | BA   | done | 2026-12-20 に承認済み（完了条件の承認の項）             |
| 5   | 承認された not-needed を rulebook に反映する | BA   | done | `cli:docs/ja/specdojo/rulebooks/` の 31 件を直した      |

## 5. 対応結果

### 5.1. 判断の基準

- 成果物を作る手順（recipe）や雛形（template）が、利用者が書くときに迷う点を減らすかで判断する。
- 似た rulebook の扱いに揃える。一覧だけの index は `tsd-index`、実装の写しは `imp-operations`、非機能は `nfr-availability` を前例にした（いずれも recipe・template が `not-needed`）。
- 非推奨（`deprecated`）の rulebook は新しく作る意味が無いので `not-needed`。
- recipe・template が既にある型は、欄を既存の id へ直す（作り直さない）。

### 5.2. 案の表

数え直し: 個票の 34 件は、recipe か template の少なくとも一方が `undecided` のもの 33 件と、sample 欄だけが `undecided` の `sysd` の合計。`pm-orchestrator-playbook` は recipe だけが `undecided`。

| rulebook                   | 状態       | recipe の案                       | 理由                                                | template の案                                            | 理由                                            |
| -------------------------- | ---------- | --------------------------------- | --------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------- |
| `atc`                      | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `atc-index`                | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `etc`                      | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `etc-index`                | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `itc`                      | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `itc-index`                | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `stc`                      | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `utc`                      | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `utc-index`                | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `tsp-index`                | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `imp-test`                 | deprecated | not-needed                        | 非推奨で新規作成の対象外                            | not-needed                                               | 同左                                            |
| `cnd-mermaid`              | draft      | 既存参照（`specdojo:cnd-recipe`） | recipe が既にあり、rulebook の欄に参照が無いだけ    | 既存参照（`specdojo:cnd-template`）                      | template が既にある                             |
| `cpd-mermaid`              | draft      | 既存参照（`specdojo:cpd-recipe`） | recipe が既にあり、rulebook の欄に参照が無いだけ    | 既存参照（`specdojo:cpd-template`）                      | template が既にある                             |
| `cxd-mermaid`              | draft      | 既存参照（`specdojo:cxd-recipe`） | recipe が既にあり、rulebook の欄に参照が無いだけ    | 既存参照（`specdojo:cxd-template`）                      | template が既にある                             |
| `cop-index`                | draft      | not-needed                        | 一覧だけの文書。tsd-index と同じ扱い                | not-needed                                               | 雛形が要るほどの構造が無い                      |
| `dmd-index`                | draft      | not-needed                        | 一覧だけの文書。tsd-index と同じ扱い                | not-needed                                               | 雛形が要るほどの構造が無い                      |
| `mip-index`                | draft      | not-needed                        | 一覧だけの文書。tsd-index と同じ扱い                | not-needed                                               | 雛形が要るほどの構造が無い                      |
| `nfr-index`                | draft      | not-needed                        | 一覧だけの文書。tsd-index と同じ扱い                | not-needed                                               | 雛形が要るほどの構造が無い                      |
| `otp-index`                | draft      | not-needed                        | 一覧だけの文書。tsd-index と同じ扱い                | not-needed                                               | 雛形が要るほどの構造が無い                      |
| `dmd`                      | draft      | 作る（候補）                      | データモデル記述は手順で迷うため役に立つ            | 作る（候補）                                             | 章構成の雛形が役に立つ                          |
| `sac`                      | draft      | 作る（候補）                      | 受入基準の導き方に手順が要る                        | 作る（候補）                                             | 章構成の雛形が役に立つ                          |
| `mtp`                      | draft      | 作る（候補）                      | 移行計画の作り方に手順が要る                        | 作る（候補）                                             | 章構成の雛形が役に立つ                          |
| `imp-business`             | draft      | not-needed                        | imp-operations と同じ扱い（実装の写しで手順が薄い） | not-needed                                               | 同左                                            |
| `imp-data`                 | draft      | not-needed                        | imp-operations と同じ扱い（実装の写しで手順が薄い） | not-needed                                               | 同左                                            |
| `imp-interface`            | draft      | not-needed                        | imp-operations と同じ扱い（実装の写しで手順が薄い） | not-needed                                               | 同左                                            |
| `nfr-integrity`            | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `nfr-maintainability`      | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `nfr-operations`           | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `nfr-performance`          | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `nfr-reliability`          | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `nfr-security-safety`      | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `nfr-usability`            | draft      | not-needed                        | nfr-availability と同じ扱い                         | not-needed                                               | 同左                                            |
| `pm-orchestrator-playbook` | draft      | not-needed                        | 運用メモは単一で、手順は rulebook に書いてある      | 変更なし（`specdojo:pm-orchestrator-playbook-template`） | 既にある                                        |
| `sysd`                     | draft      | 変更なし（not-needed）            | recipe は既に not-needed。undecided は sample 欄    | 変更なし（not-needed）                                   | sample 欄の扱いは indie の判断（not-needed 案） |

案の集計: 両方 `not-needed` にする 26 件、既存参照へ直す 3 件（`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid`）、作る候補 3 件（`dmd`・`sac`・`mtp`）、欄 1 つだけを扱う 2 件（`pm-orchestrator-playbook`・`sysd`）。

### 5.3. 作る todo の候補

- `dmd` の recipe と template。
- `sac` の recipe と template。
- `mtp` の recipe と template。
- いずれもこの項目では作らない。承認後に別の todo として起票する。

### 5.4. tsd-index・tsd の揃え方

- 現状: rulebook は `ready`、sample（`specdojo:tsd-index-sample`・`specdojo:tsd-sample`）は `draft`。
- 案: sample を採点して `ready` に上げる。`ready` への昇格は人間のみが行うため、indie の承認と昇格を待つ。
- 代案: sample が仕上がるまで rulebook を `draft` に戻す。rulebook を使う側が影響を受けるため推奨しない。
- 承認前なので、どちらも変えていない。

### 5.5. 実施状況

- 承認（2026-12-20）後に `cli:docs/ja/specdojo/rulebooks/` を直した。
  - 両方 `not-needed` にした 26 件、既存参照へ直した 3 件（`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid`）、`pm-orchestrator-playbook` の recipe と `sysd` の sample を `not-needed` にした。
  - `dmd`・`sac`・`mtp` は承認のとおり `undecided` のまま。`tsd-index`・`tsd` は PJR-97PP で扱う。
  - 該当 rulebook に `undecided` が残らないことを grep で確認した。
- 検査: `npm run validate:schema:rulebook-enums` は通った。`npm run check:kata-column` は `deliverables-reference.md` が古いと出た。生成物なので直さず、`specdojo build --only index` での再生成を親の検証か commit の hook に委ねる（agent は実行できなかった）。`lint:md`・`lint:fm` は親の検証で実行する。
- 申し送り: `dmd`・`sac`・`mtp` の recipe・template を作る別 todo の起票はオーケストレーターが行う。

### 5.6. CHANGELOG に書く事項

区分「変更」: 「recipe・template が undecided だった rulebook の欄を not-needed または既存参照に確定」。

オーケストレーターの確かめ（2026-12-20）: cli の feature/prj-0001/kata-undecided-recipe-template を develop に取り込み、develop で check:kata-column（Up to date）と validate:schema:rulebook-enums が通った。recipe・template が undecided の rulebook は dmd・mtp・sac の 3 件だけで、作る todo（PJR-89BF・PJR-W2Q3・PJR-72KS）に引き継いだ。lint:md・lint:fm は親の検証で通っている。tsd-index・tsd の揃え方は PJR-97PP に移した。

## 6. 関連ドキュメント

- [[specdojo:pjr-rulebook]]
- [[specdojo:tsd-index-rulebook]]
- [[specdojo:tsd-rulebook]]
