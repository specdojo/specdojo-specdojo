---
specdojo:
  id: prj-0001:xer-t-full-docs-otp-index-020-20270101t083454z-10cfc50b
  type: exec-result
  task_id: T-FULL-DOCS-otp-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-otp-index-020/20270101T083454Z-10cfc50b/plan.md
  started_at: "2027-01-01T08:35:07.397Z"
  completed_at: "2027-01-01T08:40:58.339Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:otp-index
---

# Edit Result

## 1. 実施内容

- 運用切替計画（ハイパーケア含む）`otp-index` の下書きを新規に作成しました。rulebook の必須 11 章を埋め、frontmatter の `status` は `draft` のままです。
- 体制・監視・問合せ・障害対応・クローズ条件は、移行計画、カットオーバー計画、移行テスト計画、影響調査（運用）を根拠にしています。
- 担当者、連絡手段、一部の上限や保存期限は未決です。PM の提案値は PO の確認が要り、文書間の食い違い 2 件とあわせて申し送りに記載しています。
- runner の検証は、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` がすべて passed でした。executor の整形、markdownlint、カタログ検証も passed です。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/otp-index.md`: 運用切替計画の下書きを新規作成しました。切替後のハイパーケアの共通方針を定め、体制、監視、問合せ、障害対応、クローズ条件などの必須 11 章を記述しています。適用範囲は月 1 回のソーシャルハックデーと開催日の間の運営です。開催ごとの当番表、記録方法、終了の手順は、未作成の分冊 `prj-0001:otp-hypercare` を参照する形にしています。

## 3. 申し送り

- 進め方と型の適用: 人が記入した文脈（`_CONTEXT_`）と brief は無く、調査・選定の委任は無いものとして扱った。外部の情報は使っていない。otp-index の rulebook・sample・template を適用し、recipe は未宣言（MISSING）のため使っていない。`based_on` は `depends_on` の推移閉包にある cop-index・mip-index・mtp-index の 3 件とし、閉包に無い imp-operations は本文のリンクだけにした。
- 先行文書から引き継いだ案: ハイパーケア期間（T の後の開催 3 回分）、応答目標、「開催記録だけにある決定と残作業が 0 件」の終了条件は mip-index による。点検の時期（開催日の 1 週間前）、止まった実行の扱い、情報の混入 0 件、点検の引き継ぎは imp-operations による。重大度の高・中・低は cop-index による。
- PM の提案として置いた値（PO が T の前日までに確認）: P1〜P3 とエスカレーションの期限、P1・P2 の未解決 0 件と P3 の条件、復元の合格条件、クローズ後の担当・優先度・手順の置き場の承認を終了条件に含めること、終了の判断者を PO とすること、2 回延長しても満たさない場合に PO が扱いを決めること。
- 未決事項（決める役割）: 各役割を受け持つ人と代わりの人（PO）、窓口のチャンネルと不通時の連絡方法（PM）、作業時間の上限（PO）、止まった実行の初動の上限（PO）、管理用リポジトリの持ち方 PJR-2BA6（PO）、管理用リポジトリと元記録の保存期限（PO）、終了報告の置き場（PM）。
- 文書間の食い違い 1: カタログの overview は Schedule・登録簿・routine の安定稼働を対象とするが、imp-operations は Schedule を見送り、routine を手で流す代替としている。本文は imp-operations に合わせ、有効にすると PO が決めたときに監視と手順を足すと書いた。後続の otp-hypercare の overview も同じ前提のため、カタログの文言を直すかを PM が判断する。
- 文書間の食い違い 2: imp-operations の「切替後 3 回目」と、mip-index の「T の後の開催 3 回分」は数え方が違い得る。本文は T を 1 回目と数えて前者を T+2 回とする `_ASSUMPTION_` を置いた。BA が T の前に確かめ、必要なら両文書の表現をそろえる。
- 後続の作業: otp-hypercare に開催ごとの当番表・点検と問合せの記録方法・終了の手順を置く。mip-index・cop-index・mtp-index は otp-index を未作成と書いているため、磨き込みのときにリンクへ直す。今回は対象外のため変更していない。
- 型の気づき 1: specdojo:otp-index-rulebook の「本文要件」と template の「権限/アカウント移行」は、旧システムのアカウントがあることを前提とする。旧が会議体や共有の記録で、権限の設定を確かめられない移行では「旧」の列を埋めにくい。直し方の案: 旧の権限を確かめられない場合は、確かめられた使い方と不明であることを書いてよい、と rulebook に足す。
- 型の気づき 2: specdojo:otp-index-rulebook と template には、切替の終了報告から受け取る物と不足時の扱い（運用引継ぎ）を書く章・欄が無い。カタログの `done_criteria` は運用引継ぎを求めるため、今回は「概要（index）」に書いた。直し方の案: 「初期増員体制」か「概要（index）」の受入条件と template に、引継ぎで受け取る物の欄を足す。
- 適用外の検証: `npm run validate:history-links`（個票・plan・result を変更していないため）

## 4. 進め方と型の適用

人が記入した文脈（`_CONTEXT_`）と brief は無いため、調査・選定の委任は無いものとして扱いました。外部の情報は使っておらず、本文へ反映した元の指示もありません。型は `otp-index` の rulebook、sample、template を適用し、recipe は未宣言のため使っていません。`based_on` は `depends_on` の推移閉包にある `cop-index`、`mip-index`、`mtp-index` の 3 件とし、閉包に無い `imp-operations` は本文のリンクだけにしました。 先行文書から引き継いだ案の出典は次のとおりです。ハイパーケア期間（T の後の開催 3 回分）、応答目標、「開催記録だけにある決定と残作業が 0 件」の終了条件は `mip-index` によります。点検の時期（開催日の 1 週間前）、止まった実行の扱い、情報の混入 0 件、点検の引き継ぎは `imp-operations` によります。重大度の高・中・低は `cop-index` によります。 PM の提案として置いた値（PO が T の前日までに確認）は、P1〜P3 とエスカレーションの期限、P1・P2 の未解決 0 件と P3 の条件、復元の合格条件、クローズ後の担当・優先度・手順の置き場の承認を終了条件に含めること、終了の判断者を PO とすること、2 回延長しても満たさない場合に PO が扱いを決めることです。 未決事項と決める役割は次のとおりです。各役割を受け持つ人と代わりの人（PO）、窓口のチャンネルと不通時の連絡方法（PM）、作業時間の上限（PO）、止まった実行の初動の上限（PO）、管理用リポジトリの持ち方 PJR-2BA6（PO）、管理用リポジトリと元記録の保存期限（PO）、終了報告の置き場（PM）です。
