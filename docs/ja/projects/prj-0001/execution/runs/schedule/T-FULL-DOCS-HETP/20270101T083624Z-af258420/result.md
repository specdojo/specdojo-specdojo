---
specdojo:
  id: prj-0001:xer-t-full-docs-hetp-20270101t083624z-af258420
  type: exec-result
  task_id: T-FULL-DOCS-HETP
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-HETP/20270101T083624Z-af258420/plan.md
  started_at: "2027-01-01T08:36:40.176Z"
  completed_at: "2027-01-01T08:52:25.465Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:cop-specdojo-operations
---

# Edit Result

## 1. 実施内容

- カットオーバー計画の分冊 `cop-specdojo-operations.md` を新規に下書きした。当日のタイムライン、止まる活動の範囲、GO1・GO2 の確かめ方、切戻し、当日の体制と連絡の経路を記述し、共通事項は `cop-index` への参照にした。
- 分単位の値は実測が無いため記号と不等式で示し、`_UNDECIDED_` とした。
- executor の検査では、対象文書への prettier による整形と markdownlint が通り、`catalog validate` はエラー 0 件だった（警告は未作成の他文書と廃止済みの文書に関するもの）。runner の検査は、適用対象が成功し、それ以外は非適用だった。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/cop-specdojo-operations.md`: ソーシャルハックデー中心の運営から SpecDojo ベース運営へ切り替えるカットオーバー計画の下書きを新規に作成した。当日のタイムライン、止まる活動の範囲、GO1・GO2 の確かめ方、切戻し、当日の体制と連絡の経路を記述した。共通事項は `cop-index` を参照し、未確定の分数は記号と不等式で示して `_UNDECIDED_` とした。

## 3. 申し送り

- 進め方の記録: 対象成果物は未作成で、人が記入した `_CONTEXT_:` の指示は無かったため、template を骨組みにして rulebook・sample・`cop-index`・`mip-index`・`mtp-index`・`imp-operations`・`imp-interface`・`imp-business`・`cdfd-jibungoto-planet` を根拠に書いた。外部の調査は行っていない。
- 未決（`PM` が実測で埋め、`PO` が T の前日までに確認）: 当日タイムラインの分数。`cop-index` の `G`・`B`・`J`・`E` に加え、本書で `S`・`D`・`W`・`R`・`H`・`K` を足した。満たすべき不等式と、根拠にするリハーサルの実測を本書に示した。
- 未決（`PO` が準備の開始前に決定）: 進行役・`OPS`・`PO` が当日欠けたときの代わりの人。また、対象利用者を見直すワークショップと公開直前の動作テストを T に重ねないことは `_ASSUMPTION_` であり、`PO` の確認が要る。
- 本書で提案した運用（既存の決定ではない）: 開催記録の控え欄、切替開始の版の commit の控え、記入と照合の担当の分離、照合中の登録簿への追加の停止、当日 3 回の進捗の報告。`PO` は下書きの確認時に採否を判断する。
- 後続の見直し: `cop-index` は本書を未作成の分冊とし、現時点の手順を本書に置くと書いている。次の改訂で、関連ドキュメントのリンク化と、手順 5〜8 と本書の重なりの整理が要る。`mtp-index` も、業務シナリオ 2・4 を本書の手順 1〜10 とロールバック手順に合わせ、`S`・`D`・`W`・`R`・`H`・`K` を実測の対象に加える。
- 後続の見直し: `imp-interface` は、切替日の後に開催記録へ戻す判断の基準と手順を本書で決めるとしている。基準は `cop-index`（GO2 不合格、または負担の上限超過）に従い、手順は本書で示した。記録の漏れだけでは戻さず、`mip-index` の代替手順（補記と集中支援の延長）に従う扱いにしたため、`imp-interface` の担当が整合を確かめる。
- 型の気づき 1: `specdojo:cop-rulebook` の「本文要件」と「禁止事項」は分単位の時刻を必須とするが、実測前の下書きで値が無い場合の書き方が無い。直し方の案: 記号と不等式、値の根拠、決める人と期限を示して `_UNDECIDED_` とする書き方を認め、template にもその例を足す。
- 型の気づき 2: `specdojo:cop-rulebook` の「周知」は停止時間・影響範囲を求めるが、活動は止めず記録の方法だけが変わる切替で、止まるものと止まらないものを示す場所が無い。直し方の案: 任意の表「活動・操作 / 当日の扱い / 期間」を「周知」の章に足す。
- 後始末: 一時スクリプト `/tmp/cop-fix/fix.mjs` の作成は許可されず、書き込みは行われていない。作業用のファイルは残していない。
- 適用外の検証: `npm run validate:history-links`（executor が変更したのは `060-migration-planning/cop-specdojo-operations.md` だけで、個票・plan・result を変更していないため）

## 4. 進め方と型の適用

draft の進め方で作成した。対象成果物は未作成で、人が記入した `_CONTEXT_:` の指示は無かったため、template を骨組みにした。根拠は rulebook、sample、`cop-index`、`mip-index`、`mtp-index`、`imp-operations`、`imp-interface`、`imp-business`、`cdfd-jibungoto-planet` とした。外部の調査は行っていない。実測の無い分数は値を作らず、記号と不等式で示した。開催記録の控え欄や記入と照合の担当の分離などの運用は、本書での提案であり既存の決定ではない。未決事項と後続の見直しは「申し送り」に示す。
