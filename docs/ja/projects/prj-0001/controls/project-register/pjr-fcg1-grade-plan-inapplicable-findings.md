---
specdojo:
  id: prj-0001:pjr-fcg1-grade-plan-inapplicable-findings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T06:36:06Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T08:42:58Z"
  conclusion: 採点の指示から、適用外の観点の前回の指摘を除き、除いたことを警告と採点の結果に残すようにした
  commit_type: fix
  commit_scope: grade
---

# PJR-FCG1 採点の指示に適用外の観点の古い指摘が混ざり、採点が確定しない

## 1. 課題内容

前回の指摘に今は適用しない観点のものが残ると、採点の agent がその観点でも答え、検査に落ちて結果が確定しない

## 2. 入力

- 2026-12-26 に command-reference-grade の採点が 3 回とも、適用外の観点 vp-ux-user-flow を返して確定しなかった
- その回の指示では、観点の一覧に vp-ux-user-flow は無く、前回の指摘の 2 件にだけ載っていた（採点の実行 g1226-kata3）

## 3. 影響範囲

| 観点         | 影響                                                                                 |
| ------------ | ------------------------------------------------------------------------------------ |
| スコープ     | 前回の指摘に、今は適用しない観点のものが残る文書の採点                               |
| スケジュール | 採点をやり直しても同じ理由で落ち、その文書の採点が進まない                           |
| コスト       | 落ちるたびに採点の agent の枠を使う                                                  |
| 品質         | 古い採点の結果が残る。command-reference-grade は 2026-12-26 の時点で採点できていない |
| 関係者       | 採点を流す人、採点の結果で直す文書を選ぶ人                                           |

## 4. 対応方針

| 項目     | 内容                                                                                                             |
| -------- | ---------------------------------------------------------------------------------------------------------------- |
| 原因     | 採点の指示に前回の指摘を載せるとき、今の文書に適用する観点かを見ていない。agent が古い観点でも答え、検査に落ちる |
| 対応策   | 前回の指摘から、今は適用しない観点のものを除く（勧め）。除かずに「適用外」と書いて渡す案もある                   |
| 依存事項 | なし                                                                                                             |
| 完了条件 | 下の一覧のとおり                                                                                                 |

- 採点の指示に前回の指摘を載せるとき、今の文書に適用しない観点の指摘が混ざらない。適用する観点の前回の指摘は、今までどおり載る。
- 除いた指摘があったことを、採点する人が後から確かめられる。
- 前回の指摘に適用外の観点が含まれる場合のテストがある。
- 直した版で `command-reference-grade` の文書を採点し、結果が確定する。採点の実行と確認はオーケストレーターが行う。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 5. 対応結果

### 5.1. 解決内容

- 採点の指示に載せる前回の指摘を、応答の検査が受け付ける観点（`agentViewpoints`）のものに限った。指示と検査が同じ観点の選び方を使うため、適用範囲の変更や観点の廃止の後も食い違わない（`cli:src/grade/previous-findings.ts`・`cli:src/grade/plan.ts`）。
- 適用外の観点の指摘を除いたことは、次の 2 か所で確かめられる。
  - 採点の結果の `previous_findings.not_applicable` に、観点ごとの件数を残す（`cli:src/grade/apply.ts`、`grade-result.schema.yaml`）。任意の項目なので、以前の結果もそのまま読める。
  - `grade plan`・`grade apply`・`grade run` が、観点・severity・指摘の文を標準エラーに警告する。`grade run` の警告は、結果を記録するときに出る。
- コマンドリファレンス（grade）の日本語版と英語版に同じ説明を足し、翻訳元のハッシュを更新した。

### 5.2. 判断した点

- 「適用外」と書いて渡す案は採らなかった。観点の名前が指示に残り、agent がまた答えるおそれがあるため。
- 適用外の指摘と同じ文が別の観点で出たときは、新しい指摘として扱い、severity を引き継がない。採点者に示していないため。
- CLI が機械的に検査する観点（`vp-arc-document-structure`）の指摘も示さないことにした。適用する観点だが agent が答えると同じ検査で落ち、残っていれば検査が改めて指摘する。除いた件数には数えない。
- `--without-previous-findings` を付けた採点では、前回の指摘を何も示さないため、件数も警告も出さない。

### 5.3. 確認結果

- `cli:tests/src/grade/previous-findings.test.ts` に、適用外の指摘が混ざる場合のテストを 5 件足した（指示に載らない、記録と警告、同じ文の扱い、機械的な検査の観点、`grade plan` の警告）。
- `npx vitest run tests/src/grade tests/src/review/grade.test.ts` は 501 件すべて通った。型検査・lint・全件のテストは親の検証で確かめる。
- `command-reference-grade` の採点は未実施。統合の後にオーケストレーターが、`--without-previous-findings` を付けずに採点し、結果が確定することと、`previous_findings.not_applicable` に `vp-ux-user-flow` が残ることを確かめる。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: 再採点の指示に、今の文書に適用しない観点の前回の指摘が混ざり、採点が `unknown or non-applicable viewpoint` で確定しないことがあったのを直した。除いた指摘は標準エラーに警告し、観点ごとの件数を grade result の `previous_findings.not_applicable` に残す。

### 5.5. オーケストレーターの確認と、原因の訂正（2026-12-26）

- 直した版で、落ちたときと同じ `--target kata` を指定して `command-reference-grade` を採点し、結果が確定した（pass、86 点）。`previous_findings.not_applicable` に `vp-ux-user-flow: 2` が残った。結果は使い捨ての作業ツリーに作り、このリポジトリの採点の記録には入れていない。0.21.0 が知らない項目を含むためである。
- 起票のときの原因の説明は足りなかった。この文書はこれまで `--target deliverable` で採点しており、オーケストレーターが誤って `--target kata` を指定したことが引き金だった。成果物の採点の指摘が、型の採点の指示に混ざった。直しは、対象の指定を変えたときにも、観点の適用範囲が変わったときにも効く。
- 同じ誤りで、2026-12-26 の採点のうちガイドとリファレンスの 12 件が `--target kata` で記録されている。`--target deliverable` で採点し直す。

## 6. 関連ドキュメント

- [[specdojo:command-reference-grade|CLI コマンドリファレンス（grade）]]
- PJR-BQXF（前回の指摘の再掲を引用で確かめる仕組みと `previous_findings` を入れた項目）
