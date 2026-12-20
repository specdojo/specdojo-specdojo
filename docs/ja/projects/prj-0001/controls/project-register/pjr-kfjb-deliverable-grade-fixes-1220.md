---
specdojo:
  id: prj-0001:pjr-kfjb-deliverable-grade-fixes-1220
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: PM
  registered_at: "2026-12-19T23:30:13Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: cli:lint-md-changed"
---

# PJR-KFJB 12/20 夜の grade で needs-work の成果物を手直しする

## 1. 概要

12/20 夜の grade（night-deliv-1220）で needs-work になった成果物 6 件（cli の product 文書 4 件、prj-0001 の pm-members と sch-strategy-launch）を指摘で手直しし、grade し直す。

## 2. 入力

- cli の product: tsd-docs-site-hosting（76 点・指摘 23）、ifx-index（81・16）、ifx-cmd-github-cli（83・17）、stsd-deliverable（96・3）。
- prj-0001: pm-members.yaml（85・8）、schedule/sch-strategy-launch.yaml（88・9）。sch-strategy は道具で書き直したら schema の検査で文字列の型を確かめる。pm-members は保護に当たるかを確かめてから直す。

## 3. 完了条件

- 直す範囲: 個票の入力に挙げた needs-work の成果物 6 件について、2026-12-20 の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の product 文書 4 件（tsd-docs-site-hosting・ifx-index・ifx-cmd-github-cli・stsd-deliverable）と、prj-0001 の `docs/ja/projects/prj-0001/schedule/sch-strategy-launch.yaml` とする。
- prj-0001 の pm-members（人の名簿）は保護された設定のため直さない。直す案を個票の対応結果に書き、pipeline では報告の `handoff` にも書く。反映は利用者の承認のもとで行う。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110% とする。
- 内容は今の実装と設定の事実に合わせ、無い機能や決まっていない値を書かない。事実が確かめられない点は `_UNDECIDED_` で残し、対応結果に理由を書く。
- sch-strategy-launch.yaml は、文字列の値（`task_suffix` など）が数値に変わっていないことを schema の検査で確かめる。specdojo-specdojo で `npx specdojo exec validate --project prj-0001` を通す。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema:yaml` を通す。specdojo-specdojo で `npm run lint:md:changed` を通す。
- 修正後に 5 件を grade し直し、verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く（影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
