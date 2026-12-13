---
specdojo:
  id: prj-0001:pjr-sv9h-pm-qmp-catalog-depends
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-13T14:21:11Z"
  due_on: "2026-12-14"
  completed_at: "2026-12-13T14:26:05Z"
  conclusion: pm-quality-management-plan の depends_on に成功基準・受入基準を足し、catalog validate の error を無くした
  derived_from:
    - PJR-ZQB8
---

# PJR-SV9H pm-quality-management-plan の based_on と depends_on の食い違いを直す

## 1. 概要

catalog validate が、pm-quality-management-plan の based_on の prj-success-criteria-and-acceptance-criteria が depends_on の推移閉包に無いと error にするため、カタログか文書の based_on を直して検査を通す

## 2. 入力

- 2026-12-13 夜、PJR-1D7Y の catalog validate で見つかった。develop でも同じ error が出るため、1D7Y の変更とは別に前からある（pm-quality-management-plan の `based_on` を上位の文書に合わせた手直しの後と思われる）

## 3. 完了条件

- `npx specdojo catalog validate --project prj-0001` の `pm-quality-management-plan` の error（based_on の `prj-0001:prj-success-criteria-and-acceptance-criteria` が depends_on の推移閉包に無い）が無くなる。
- 直し方は、品質管理計画が成功基準・受入基準を根拠にすることが正しければ `dct-project-management.yaml` の `pm-quality-management-plan` の `depends_on` に成功基準・受入基準の文書を足す（カタログの参照の書式に従う）。根拠でなければ文書の frontmatter の `based_on` から外す。どちらにしたかと理由を対応結果に書く。
- ほかの成果物・カタログの項目は変えない。
- 親の検証が通る。`CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業                                                                                                     | 担当 | 状態 | メモ                                             |
| --- | -------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------ |
| 1   | `dct-project-management.yaml` の `pm-quality-management-plan` の `depends_on` に成功基準・受入条件を足す | DEV  | done | catalog validate で該当 error が消えたことを確認 |

## 5. 対応結果

`dct-project-management.yaml` の `pm-quality-management-plan` の `depends_on` に `prj-success-criteria-and-acceptance-criteria` を追加した。本文が成功基準・受入条件を合格基準の正としており `based_on` は正しいため、文書側は変えずカタログ側を直した。`npx specdojo catalog validate --project prj-0001` で該当 error が無いことを確認した。残課題なし。

## 6. 関連ドキュメント

- [[prj-0001:pm-quality-management-plan]]
- [[prj-0001:prj-success-criteria-and-acceptance-criteria]]
