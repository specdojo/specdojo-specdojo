---
specdojo:
  id: prj-0001:pjr-rs77-kata-confirm-review-cbt
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T23:54:56Z"
  due_on: null
  completed_at: "2026-12-28T00:37:27Z"
  conclusion: 契約テストの型 5 種のうち、テスト方針と導通テストは確定してよく、残り 3 種は小さな直しの後に確定できることがわかった。直しは別の項目で行う
  commit_type: docs
  commit_scope: kata
---

# PJR-RS77 契約テストの型 5 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `cbt-policy`・`cbt-contracts`・`cbt-consistency`・`cbt-smoke`・`cbt-test-code`
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]
- 前の採点の結果: project の実行記録の `grade/results/cli` のフォルダ。読むだけで、変えない

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに、次の 3 つのどれかに判定し、1〜2 文の理由を付けてある。
  - 確定してよい: 直しが要らないか、確定の後で直しても利用者が困らない。
  - 直してから確定: 直す場所（ファイルと行）と、直し方の案がある。
  - indie が決める: 選ぶことがある。選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表と、直すことの一覧がある。型の要点（何を書く型か、主な決まり）を、indie が確定を判断できるように型ごとに 2〜3 文で書いてある。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                                                                              |
| --- | ---------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | 型 5 種の 20 ファイルを全文読む          | DEV  | done | 起票時の雛形の行（再現を試す）を、この項目の作業に書き換えた。rulebook・recipe・sample・template を型ごとに読んだ |
| 2   | 参照の実在と検査の道具の読み方を確かめる | DEV  | done | 起票時の雛形の行（直してテストを足す）を書き換えた。調べるだけの項目のため、型とコードは変えていない              |
| 3   | 対応結果にまとめる                       | DEV  | done | 型ごとの判定の表、直すことの一覧、型の要点を「対応結果」に書いた                                                  |

## 5. 対応結果

### 5.1. 実施内容

- 対象の 5 つの型の rulebook・recipe・sample・template（計 20 ファイル、約 2,500 行）を全文読んだ。変えたのはこの個票だけで、型の文書・コード・`status` は変えていない。
- 参照の実在を実物で確かめた。確かめたのは、`specdojo test-docs generate`、sample が指す文書 ID 16 件、`ifx-cmd-sample` のキー 8 件、`ifx-api-sample` の `createSale` の応答コード、`clis-sample`・`opr-incident-sample`・`opr-rulebook`・`nfr-performance-rulebook`・`sac-rulebook` の見出し、`nfr-sec-*`・`nfr-avl-*`・`nfr-usb-*`・`SAC-PERF-*`・`BAC-*` の項目 ID、命名標準の `cbt-` の行、schema の `type: test` である。実在しない参照は無かった。
- 型が決める表の書き方を、それを読む道具（`cli:src/test-docs/cbt/` と `cli:src/test-docs/tags.ts`・`requirements.ts`）の読み方と突き合わせた。節・列・値の名前（`概要`・`契約一覧`・`道筋`、`自分`・`相手`、4 階層、`母集団`・`外す`・`すべて`、段の括弧の頻度）は一致した。食い違いは「直すことの一覧」の 1 と 3 の 2 件である。
- 前の採点の結果（20 件、すべて pass）は読むだけにした。「直すことの一覧」の 2 の後半は、`cbt-consistency-sample` の採点の minor の指摘 F006 と同じ箇所で、今の sample にも残っている。

### 5.2. 型ごとの判定

| 型                | 判定           | 理由                                                                                                                                                                                        |
| ----------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cbt-policy`      | 確定してよい   | 4 つの文書の間と隣の型との間に矛盾が無く、段の名前・章・`local_id` は後続の 4 つの型と道具が使う形のままでよい。sample の頻度の欄の小さなずれは、確定の後に直しても利用者は困らない。       |
| `cbt-contracts`   | 直してから確定 | 「正本」の列の文書の書き方が rulebook に無く、rulebook の良い例のとおりに書くと、道具が箇所のコードスパンを文書として読む。直すのは rulebook と template の各 1 か所である。                |
| `cbt-consistency` | 直してから確定 | sample が自分の rulebook の決まり（相手の行ごとに両立性の行かメモ）を満たさず、テスト方針の sample の関門の条件に当たる行も無い。直すのは sample だけで、章・列・値の名前は今のままでよい。 |
| `cbt-smoke`       | 確定してよい   | 道筋の表の列と「テストの置き場」の 2 つのコードスパンが、rulebook・sample・道具でそろっている。template の小さな差は、確定の後に直しても利用者は困らない。                                  |
| `cbt-test-code`   | 直してから確定 | 要求の ID の tag に書く文書 ID が短い ID であることが rulebook に無く、project の文書で修飾つきの ID を書くと別の文書として読まれる。tag はテストコード全体に広がるため、確定の前に書く。   |

「indie が決める」に当たる型は無い。tag の文書 ID の形だけは、後から変えるとテストコードの書き直しになるため、「直すことの一覧」の 3 に選択肢とお勧めを添えた。

### 5.3. 直すことの一覧

1. `cbt-contracts`: 「正本」の列の文書の書き方を決まりに書く。
   - 場所: `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md` の 81 行（列の表の「正本」）と 114〜116 行（良い例）、`cli:docs/ja/specdojo/templates/cbt-contracts-template.md` の 42 行。
   - 事実: 道具は、セルの wikilink を文書とし、wikilink が無ければ先頭のコードスパンを文書とする（`cli:src/test-docs/cbt/contracts.ts` の 88〜108 行）。良い例の「印刷コマンド連携仕様 `streams.stdout`」「可用性要件 `nfr-avl-004`」は文書が地の文のため、`streams.stdout` や `nfr-avl-004` が文書として読まれ、`unknown-source` になる。要求の文書では項目との対応も切れ、テストの無い要求に数えられる。sample は wikilink で書いてあり正しい。
   - 直し方の案: 81 行に「文書は wikilink で書く。wikilink にできない未同梱の文書は、先頭のコードスパンにファイル名か ID を書く。箇所はその後ろに書く」を足す。良い例の文書を wikilink の形に直す。template の 42 行の案内に「文書は wikilink」を足す。あわせて 84 行に「置き場はコードスパン 1 つ」を足すとよい（例はすべてそう書いてあり、こちらは急がない）。
2. `cbt-consistency`: sample に、抜けている突き合わせの行を足す。
   - 場所: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md` の 32〜38 行（確かめ方の一覧）、44〜47 行（人の確認の記録）、55〜58 行（メモ）。
   - 事実 1: `cli:docs/ja/specdojo/samples/cbt-policy-sample.md` の 41 行は、契約の整合の関門に「呼出順序・再送条件・時間切れの扱いの突き合わせの不整合 0 件を記録している」を置く。整合性の確認の sample には、この突き合わせの行も記録の置き場も無く、57 行は時間切れについて「行を置かない」と書く。rulebook の「位置づけ」は、関門を本書の各行の結果と確認の記録で決めるとしている。
   - 事実 2: 契約一覧の sample の相手の行「印刷の引数の渡し方」（`files.inputs`）と「印刷の同時起動」（`execution.max_parallel`）に、両立性の行もメモも無い。rulebook の 70 行と 95 行の決まりに合わない。
   - 直し方の案: 確かめ方の一覧に、印刷コマンド連携仕様の `files.inputs`・`execution.max_parallel`・`execution.timeout_seconds` および売上 API の `429`・`500` と、販売管理 CLI 仕様の印刷の頼み方・再送の扱いとの行を足す。種類は `両立性`、手段は `文書間の照合`、合否は「不整合 0 件の確認の記録がある（呼ぶ順番と時間の約束は schema に現れず、検査で測れない）」、契機は「正本の変更時」、置き場は `records/contract-review/` とする。人の確認の記録に同じ突き合わせの行を足し、57 行のメモを消す。テスト方針の sample の 41 行の頻度「commit ごと」は、「版の互換は正本の変更時、配置する版は配置のたび」を添えてそろえる。
   - 別の案: テスト方針の sample の 41 行から突き合わせの条件を消し、整合性の確認の sample のメモに 2 行を足す。行が減るぶん、「検査で測れない突き合わせ」の手本が sample から無くなるため、勧めない。
3. `cbt-test-code`: tag に書く文書 ID の形を決まりに書く。
   - 場所: `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md` の 70 行（書式）と 72 行（数え方）、`cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md` の 102 行。
   - 事実: 道具は tag を `@req:<文書>:<項目>` と、任意の `:<下位の項目>` に分け、文書に `:` を許さない（`cli:src/test-docs/tags.ts` の 6 行）。文書は、`specdojo.id` の最後の `:` より後ろの短い ID か、設定の `requirements[].id` で引く（`cli:src/test-docs/requirements.ts` の 72 行）。rulebook は `<要求文書ID>` としか書かず、契約一覧の母集団の表は修飾つきの ID の wikilink で書くため、project の文書で `@req:prj-0001:bac-checkout:BAC-01` と書きやすい。これは文書 `prj-0001`、項目 `bac-checkout` と読まれ、存在しない要求文書の失敗になる。下位の項目を tag にどう書くかも、72 行からは分からない。
   - 直し方の案: 70 行に「`<要求文書ID>` は、`specdojo.id` から `<project-id>:` や `specdojo:` を除いた短い ID とする。短い ID が重なる文書は、道具の設定で別の ID を決める」と、下位の項目の書式 `@req:<要求文書ID>:<項目ID>:<下位の項目ID>`（例: `@req:bac-checkout:BAC-01:C-01`）を足す。recipe の 102 行の括弧にも「短い ID」を足す。
   - 選択肢: A は今の短い ID のまま決まりに書く。B は修飾つきの ID も tag に書けるよう道具と書式を変える。お勧めは A である。sample とコマンドリファレンスが既に短い ID で書かれ、道具は重なりを設定の `id` で解ける。B は書式の区切りを変えることになり、既にある tag を書き直すことになる。

### 5.4. 型の要点

- `cbt-policy`（テスト方針）: 何を契約として確かめ、どの関門を通れば先へ進めるかを決める文書で、範囲に 1 本置く。契約を 4 階層（構文・振る舞い・同期・サービスの品質）と自分・相手の組で分け、5 つの段（契約の整合 → 自分の契約 → 相手の契約 → シナリオの契約 → 導通テスト）ごとに、レポートから合否を決められる関門の条件と頻度を書く。関門の例外、運用中に測る契約、人が確かめるものの 3 種類の扱いもここで決め、ほかの 4 つの型はこの用語と段に従う。
- `cbt-contracts`（契約一覧）: 確かめる契約を相手・接点ごとの節の表に 1 行ずつ並べる索引である。行は契約・自分か相手か・階層・正本・確かめること・段・テストの置き場の 7 列で、独自の契約 ID は付けず正本の ID で識別する。「概要」の母集団の表で、要求の全項目を `母集団` か `外す` に分け、外したものは「対象外と担保先」に担保先を書く。この表と「契約」の列の名詞句を、道具がテストと照合する。
- `cbt-consistency`（契約の整合性の確認）: 契約の整合の段を、突き合わせごとの確かめ方まで具体にする文書である。行は 2 つの正本の組で、種類（`両立性`・`詳細化`・`後方互換`・`妥当性`）と手段を 1 つずつ持ち、検査で測れる手段を先に選ぶ。人の判断は、妥当・不適合・保留を版と根拠つきで残し、対象の版に妥当の記録があるときだけ関門を通す。
- `cbt-smoke`（導通テスト）: 配置した環境で通しで確かめる最小の道筋と、その関門・環境・データを決める文書である。道筋は主な業務の成果ごとに最短の 1 本とし、分岐・異常・境界・目標値は前の段に任せる。`skip`・未実行・再実行で通ったテストを合格に数えず、失敗したときの扱いと証跡を書く。道筋はテスト名で識別し、「テストの置き場」にファイルと最上位の `describe` の名前を書く。
- `cbt-test-code`（テストの実装）: テストコードと、人が行うテストの記録の書き方を決める文書である。最上位の `describe` を契約一覧の「契約」の名詞句に合わせ、その行の置き場 1 か所に置く。要求の ID の tag（`@req:<要求文書ID>:<項目ID>`）はシナリオの契約のテストにだけ付ける。ケースの技法、代役の種類、相手の契約の記録、止め方とレポートの形、人が行うテストの結果（`合格`・`不合格`・`未実施`・`保留`）の数え方も決める。

### 5.5. 確定の後に直せること

次は、書く人が間違える・矛盾・後から変えると困る、のどれにも当たらないため、判定に入れていない。

- `cbt-smoke-template` と `cbt-test-code-template` は、未確定の事項が無いとき「メモ / 将来課題」の表を「なし」に置き換えると案内し、ほかの 3 つの template は章ごと削除すると案内する。rulebook はどれも任意の章としており、どちらの書き方も決まりに合う。
- `cbt-contracts-sample` に、売上 API の `401`・`403` の行も、載せない理由も無い。
- `cbt-test-code-sample` の CI の検査は、架空の `npm run check:test-placement` で書いてある。同じ照合は `specdojo test-docs generate` が行う。
- 内部の部品のテストの置き場は、テストの実装の文書の行と、道具の設定の `internal_tests` の 2 か所に書くことになる。そろえることは、型には書かれていない。

### 5.6. 成果物と残課題

- 成果物: この個票の「作業内容」「対応結果」「関連ドキュメント」。
- 残課題: 「直すことの一覧」の 3 件を直すかは indie が決める。直す場合は、別の項目で `cli` の型の文書を直す。`ready` への変更は、その後に indie が行う。

## 6. 関連ドキュメント

- 型の文書: [[specdojo:cbt-policy-rulebook]]、[[specdojo:cbt-contracts-rulebook]]、[[specdojo:cbt-consistency-rulebook]]、[[specdojo:cbt-smoke-rulebook]]、[[specdojo:cbt-test-code-rulebook]] と、それぞれの recipe・sample・template。
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]、[[specdojo:sample-authoring-standard]]、[[specdojo:template-authoring-standard]]、[[specdojo:kata-guide]]。
- 道具の読み方: `cli:src/test-docs/cbt/contracts.ts`、`cli:src/test-docs/cbt/smoke.ts`、`cli:src/test-docs/cbt/match.ts`、`cli:src/test-docs/tags.ts`、`cli:src/test-docs/requirements.ts`、[[specdojo:command-reference-deliverables]]。
- 前の採点の結果: `docs/ja/projects/prj-0001/execution/grade/results/cli/` の `specdojo.cbt-*.yaml`（20 件）。
