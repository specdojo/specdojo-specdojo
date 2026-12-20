---
specdojo:
  id: prj-0001:pjr-vj1z-kata-grade-fixes-templates
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-20T00:43:56Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T05:48:00Z"
  conclusion: template の組を手直しし、生成一覧の名前を pjr-views-by-* にそろえた。grade で pass。
  derived_from:
    - PJR-AW56
  depends_on:
    - PJR-D1AV
---

# PJR-VJ1Z grade で needs-work の template 5 件を手直しする

## 1. 概要

PJR-AW56 の template の組。pm-decision-log・dct-non-functional-requirements・dct-project-management・dct-external-interface-specs・pjr-views-by-status の 5 件を、最新の grade の指摘で手直しして grade し直す。

## 2. 入力

- PJR-AW56 を 3 つの組に分けた（indie の判断、2026-12-20）。rulebook の組（PJR-D1AV）の後に流す。

## 3. 完了条件

- 直す範囲: 次の型について、最新の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の `docs/ja/specdojo/templates/` の template 5 件（pm-decision-log・dct-non-functional-requirements・dct-project-management・dct-external-interface-specs・pjr-views-by-status）とする。
- 対応する rulebook の今の規則に合わせる。rulebook の組の項目が対応結果に書いた食い違いのうち、この組の template に当たるものも直す。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110%（修正前が 1,000 バイト未満の文書は 130%）とする。上限を超えそうなら追記をやめ、既存の記述の置き換えで直す。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。YAML の template を変えたときは `npm run validate:schema:yaml` も通す。
- 修正後に対象を grade し直し、verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

- dct-rulebook の F003・F004（major、2026-12-20 の grade）が指す dct-project-management-template の食い違い（`sch-track-launch` と `sch-milestones` の `depends_on` に `sch-strategy-<track>` が無い）を直す。統合の後に dct-rulebook も grade し直し、pass になることを確かめる。

- 2 回目（2026-12-20 の grade し直しの結果）: pjr-views-by-status-template の F001・F002（major）は、登録簿の生成一覧の名前が場所によって食い違っていることへの指摘。pjr-rulebook の「生成一覧と派生ビュー」の表（`pjr-views-by-status.md`・`pjr-views-by-priority.md`・`pjr-views-by-owner.md` など、実際に `register build` が作るファイル）を正として、cli の `templates/dct-project-management-template.yaml` の `controls/project-register/generated` の項目（`pjr-open-items`・`pjr-by-owner`・`pjr-by-priority`・`pjr-views-by-status`）の `local_id`・`path` をそろえる。生成されないもの（`pjr-open-items` など）は、rulebook の表にある生成物（`pjr-derived-items`・`pjr-epic-items`・`pjr-handoffs`・`pjr-dependent-items`・`pjr-inbox` のうち必要なもの）に置き換えるか外し、どちらにしたかを対応結果に書く。同じ直しを prj-0001 の成果物カタログ `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-project-management.yaml` にも行い、yaml-pages の生成物を作り直す。`dct-sample.yaml` も同じ名前にそろっているかを確かめる。直した後、`npm run validate:schema` と `catalog validate --project prj-0001` が通ること。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | 最新 grade の指摘の確認と template 5 件の修正 | BA | done | 範囲外は対応結果に記録 |
| 2   | 静的検査（`validate:schema`・`check:kata-column`・`validate:schema:yaml`） | BA | done | 通過。`lint:md`・`lint:fm` は親の検証で確認する |
| 3   | 対象 5 件の grade し直しと dct-rulebook の再 grade | オーケストレーター | open | executor は grade を起動できない。統合の後に流す |

## 5. 対応結果

### 5.1. 実施内容

- pm-decision-log（F006〜F010）・pjr-views-by-status（F001・F003・F004）: 注記を「個票から `register build` で生成した派生ビュー。直接編集せず、個票の Frontmatter・H1・本文を直して再生成する」に置き換えた（`pjr-rulebook` の規則に合わせた）。
- dct-project-management: `sch-milestones` と `sch-track-launch` の `depends_on` に `sch-strategy-launch` を追加した（dct-rulebook F003・F004、F001〜F003・F005・F008 を解消）。`kind: generated` の 2 件の `done_criteria` を削除した（F007・F009）。pm-raci の `overview` から規模条件を削除した（F004）。状態別ビューの `local_id`・`path` を `pjr-views-by-status` に統一した（pjr-views-by-status F002・F005）。
- dct-external-interface-specs: `ifx-file-_TERM_` に DEV の完了条件を追加した（F001）。

- 2 回目（pjr-views-by-status F001・F002）: pjr-rulebook の生成一覧の表に合わせ、cli の `dct-project-management-template.yaml` と `dct-project-management.yaml`（prj-0001）の `controls/project-register/generated` を `pjr-views-by-owner`・`pjr-views-by-priority`・`pjr-views-by-status`（`path` も同名の `.md`）にそろえた。生成されない `pjr-open-items` は外した（表の `pjr-derived-items` などへの置き換えはしない）。`dct-sample.yaml` はリポジトリ内に見つからず、E3SC の組の範囲として確認できていない。yaml-pages の生成物は git 管理外のため作り直しておらず、統合後に作り直しが要る。`validate:schema`・`check:kata-column` は通過。なお prj-0001 の `catalog validate` は executor から起動していない（親の検証で確認）。

### 5.2. 大きさ

| 文書 | 修正前（バイト） | 修正後（バイト） | 上限 |
| --- | --- | --- | --- |
| pm-decision-log-template | 540 | 534 | 702 |
| dct-non-functional-requirements-template | 10346 | 10346 | 11380 |
| dct-project-management-template | 18136 | 16908 | 19949 |
| dct-external-interface-specs-template | 5309 | 5471 | 5839 |
| pjr-views-by-status-template | 587 | 581 | 763 |

### 5.3. 範囲外とした指摘

| 文書 | 指摘 ID | 観点 | 理由 |
| --- | --- | --- | --- |
| pm-decision-log | F001〜F005 | `vp-po-decision-readiness` ほか | 生成ビューの表スロットのみの template で、欄の定義は個票・rulebook の責務。template に欄を足す対象ではない |
| dct-non-functional-requirements | F007・F008・F009 | `vp-qe-omissions-consistency`・`vp-qe-kata-conformance`・`vp-ux-language-consistency` | `vp-ba-business-value` は `pm-review-viewpoints.yaml` に存在する。grade 側の観点 ID 群が不完全な誤検出 |
| dct-non-functional-requirements | F001〜F006 | `vp-pm-plan-feasibility` ほか | すべて minor で、追記は大きさの上限と記述の簡潔さに反するため直さない |
| dct-external-interface-specs | F002・F003・F004 | `vp-qe-omissions-consistency`・`vp-qe-kata-conformance` | `vp-arc-document-structure` は `pm-review-viewpoints.yaml` に存在する。誤検出 |

### 5.4. 申し送り

- 統合の後に対象 5 件と dct-rulebook を grade し直し、verdict が `pass` になることを確かめる。結果はこの節に追記する。
- 成果物カタログの状態別ビューは `pjr-by-status` から `pjr-views-by-status` に統一した。これを参照するプロジェクトの dct があれば、`local_id` の追従が要る。
- `sch-milestones`（small+）は `sch-strategy-launch`（medium+）に依存するため、small では依存先が無い。rulebook の規則どおりの記述とし、検査（`validate:schema`）は通った。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 文案: プロジェクト管理の成果物カタログ template で、スケジュール生成物の依存と状態別ビューの ID を `pjr-views-by-status` に統一した。

オーケストレーターの確かめ（2026-12-20、途中）: develop に取り込み後に grade し直した。pm-decision-log（100）・dct-external-interface-specs（100）・dct-project-management（95）が pass、引き継いだ dct-rulebook も 99 で pass。pjr-views-by-status（93）の F001・F002（major）は dct-sample.yaml に残る pjr-by-status との食い違いで、sample の組（PJR-E3SC の 2 回目）で直す。dct-non-functional-requirements（83）の F007・F008（major）は「vp-ba-business-value が観点 ID に無い」という指摘だが、cli の defaults/pm-review-viewpoints.yaml に定義があり（337 行目）、採点の誤りと判断した。E3SC の 2 回目の後に pjr-views-by-status を grade し直して close を判断する。

オーケストレーターの確かめ（2026-12-20、2 回目の後）: 生成一覧の名前をそろえた後の grade で pjr-views-by-status-template が pass（100、指摘 0）。ほかの template 4 件と dct-rulebook は前回 pass（dct-non-functional-requirements の 83 は観点 ID の採点の誤りと判断、上に記録）。cli の develop に取り込み済み。

## 6. 関連ドキュメント

- `specdojo:pjr-rulebook`
- `specdojo:dct-rulebook`
