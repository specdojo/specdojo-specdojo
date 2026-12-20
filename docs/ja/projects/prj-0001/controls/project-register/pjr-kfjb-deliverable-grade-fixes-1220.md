---
specdojo:
  id: prj-0001:pjr-kfjb-deliverable-grade-fixes-1220
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2026-12-19T23:30:13Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T01:36:30Z"
  conclusion: needs-work の成果物 6 件を手直しし、5 件が grade で pass になった。tsd-docs-site-hosting の F007 は未決事項の表で応えたものとして例外扱いにした（indie の承認）。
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

- 2 回目（2026-12-20 の grade し直しの結果）: stsd-deliverable と sch-strategy-launch は pass。ifx-index（76 点）の F008・F017（major）は、rulebook が求める連携ごとの確認者と合意対象が各連携の項目から読めないという指摘なので、各連携の項目の近くに書く形に直し、先頭のコメントとの重複は除く。tsd-docs-site-hosting（89 点）の F007（major）は、完了条件のライセンス・版の方針、CI/CD・テスト環境の参照、ライブラリ選定の参照を本文に書くか、未充足なら未決事項として明示する。minor は直さない。pm-members はオーケストレーターが反映済みなので触らない。ifx-cmd-github-cli は採点の出力が読めなかったため、オーケストレーターが採点し直す。

## 4. 作業内容

| No  | 作業                              | 担当 | 状態 | メモ                                                                      |
| --- | --------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | cli の product 文書 4 件の手直し  | PM   | done | major と明らかな誤りを直した                                              |
| 2   | sch-strategy-launch.yaml の手直し | PM   | done | scope 外の `sch-*` を除いた                                               |
| 3   | pm-members の直す案の作成         | PM   | done | 保護のため直さず案を記録                                                  |
| 4   | 静的検査（親の runner が実行）    | PM   | open | `npm run lint:md` などは親の検証で実行するため、executor では流していない |
| 5   | 5 件の grade し直し               | PM   | open | grade はオーケストレーターが統合の後に流す                                |
| 6   | 2 回目の手直し（ifx-index・tsd）  | PM   | done | F008・F017・F007 を直した。5.2.1 に記録                                   |

## 5. 対応結果

### 5.1. 実施内容

- tsd-docs-site-hosting: F018（major）採用設定の表に「理由・制約」を足し、「対象・用途」を rulebook に合わせて「適用範囲」にした。F002・F003・F005・F006・F022 は章「未決事項」（事項・影響・担当・次の作業）にまとめた。F016（major）は選定の理由と可用性が未決である点を足した。F021 は用語を DNS・配信に統一した。F012 は図をなぞる段落を縮めた。F013 は `docs.specdojo.org` の確認を足した。F017・F020 も直した。
- ifx-index: F005・F013（major）は末尾のコメントを、連携ごとの確認者と合意対象（Role code）に置き換えた。F008・F014・F003・F004・F016 は同じ場所で統合した。F012 は成果物の差分と実行記録の一致を合否の基準にした。
- ifx-cmd-github-cli: F002・F005（major）は、未決事項の解消の作業単位・担当 Role code・判断者を足し、`timeout_seconds` と `max_parallel` が未決の理由と決める時点を書いた。F008 は PATH-07 の重複を縮め、F015 は `_UNDECIDED_` に統一した。
- stsd-deliverable: F003（major）の `_TODO_` を `_UNDECIDED_` にした（実装の確認が未了で、事実を確かめられないため）。
- sch-strategy-launch: F002・F007（major）と F001・F003・F005・F006 は、scope 外の `sch-*`（`sch-milestones`・`sch-track-launch`・`sch-strategy-launch`・`sch-defaults`）を `owner_rules` と `initial_state` から除いた。F008 は ARC の項目を 1 つにまとめた。F004 は設計方針のコメントを phase の `description` へ寄せた。文字列の値（`task_suffix` など）は書き換えていない。`npx specdojo exec validate --project prj-0001` は通った（警告のみ）。

### 5.2. 大きさ（`wc -c`）

| 文書                  | 修正前 | 修正後 | 上限（110%） |
| --------------------- | ------ | ------ | ------------ |
| tsd-docs-site-hosting | 20536  | 22573  | 22589        |
| ifx-index             | 5831   | 6005   | 6414         |
| ifx-cmd-github-cli    | 8555   | 9129   | 9410         |
| stsd-deliverable      | 9126   | 9151   | 10038        |
| sch-strategy-launch   | 17315  | 15767  | 19046        |

### 5.2.1. 2 回目の手直し（grade し直しの指摘）

- ifx-index（F008・F017、major）: 末尾の共通コメントを廃し、確認者と合意対象（Role code）を各連携の項目の末尾コメントへ移した。先頭コメントとの重複は残していない。大きさは 5718 バイト（上限 6414）。
- tsd-docs-site-hosting（F007、major）: 章「未決事項」に、ライセンス・版の方針、CI/CD・テスト環境の参照、ライブラリ選定の参照の 3 行を足した。いずれも決まっていないため未決として明示した。表の幅を狭めて大きさは 21917 バイト（上限 22589）。
- minor は直していない。pm-members はオーケストレーターが反映済みのため触れていない。ifx-cmd-github-cli はオーケストレーターが採点し直す。

### 5.3. 直さなかった指摘

- tsd-docs-site-hosting の F001・F004・F007・F008・F009・F011・F014・F015・F019・F023: minor。事実が確かめられず（可用性の目標値、Role code の割り当て、監視と連絡の導線）、大きさの上限にも収まらないため。
- ifx-index の F006（`based_on` が空）・F007・F009・F010・F015: minor。上位文書の特定と実装範囲の決定が要るため。
- ifx-cmd-github-cli の F003・F004・F006・F007・F009〜F014・F016・F017: minor。値の決定と公式表との照合が要るため。
- stsd-deliverable の F001・F002: minor。依存先の整理が要るため。
- sch-strategy-launch の F009: `ready` は維持した（是正済みのため）。
- pm-members（85 点・指摘 8）: 保護された設定のため直していない。

### 5.4. pm-members の直す案（保護のため未反映）

オーケストレーターが 2026-12-20 の grade（night-deliv-1220、85 点・指摘 8 件）から作った案。保護された設定のため反映していない。

- 対象の指摘: major の F002・F007（agent と stage_role を前提にする規則が、人の名簿だけを扱う rulebook の禁止事項と矛盾する）、F004（agent の設定の再掲が rules の約半数）、F005（agent の実行設定が人の名簿の責務を越える）。
- 案 1: `rules` から agent の規則 4 行を外す。外すのは「汎用 agent の roles は空配列」「起動コマンドは exec-defaults の command_template から解決」「command を上書きする場合も認証情報を書かない」「type: agent のメンバーは全員 stage_role を持つ」の 4 行。
- 案 2: 外した行の代わりに、参照の 1 行を足す。文案は「agent の定義・起動コマンド・stage_role は `.specdojo/agent-members.yaml` と `.specdojo/exec-defaults.yaml` を正とし、この名簿には書かない。」。
- 残す行: Schedule の owner、`--by` の nickname、roles の意味、agent の支援範囲と人の PO の最終承認、公開文書に個人情報を書かない、の 5 行。最終承認の行は人の責務の境界なので残す。
- minor の F001・F003・F006・F008 は、案 1・2 の後に grade し直して残っていれば扱う。
- 大きさ: 修正前 2,928 バイト。案のとおりなら約 2,300 バイトに減る見込み。

### 5.5. CHANGELOG に書く事項

なし（文書の手直しで、製品の挙動に影響しない）。

### 5.6. 申し送り

- `sch-track-launch.yaml` は戦略より古い。`specdojo schedule build --track launch --force` で作り直す（track は直接編集しない）。
- grade の再実行、`npm run validate:schema:yaml`、`npm run lint:fm` は親の検証とオーケストレーターが行う。

オーケストレーターの確かめ（2026-12-20）: 2 回の直しを cli の develop に取り込み、grade し直した。ifx-index（94）・ifx-cmd-github-cli（98）・stsd-deliverable（97）・sch-strategy-launch（97）・pm-members（97、オーケストレーターが feature/prj-0001/pm-members-rules で反映し develop に取り込み済み）が pass。tsd-docs-site-hosting は needs-work 89 のまま。残る major の F007（ライセンス・版の方針、CI/CD・テスト環境の参照、ライブラリ選定の参照）は、本文の「10. 未決事項」の表に担当と次の作業つきで明示済みで、採点し直し 2 回とも同じ文面で返ったため採点の読み落としと判断した。例外として、F007 は未決事項の表で応えたものとし、pass を待たずに close する（indie の承認、2026-12-20）。sch-strategy-launch の変更で launch の track のタスク 183 件の担当・依存が変わらないことを確かめた。

## 6. 関連ドキュメント

- [[tsd-docs-site-hosting]]
- [[ifx-index]]
- [[ifx-cmd-github-cli]]
- [[stsd-deliverable]]
- [[prj-0001:sch-strategy-launch]]
