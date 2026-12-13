---
specdojo:
  id: prj-0001:pjr-94d8-contract-testing-policy-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T10:29:03Z"
  due_on: "2026-12-16"
  completed_at: "2026-12-13T11:31:18Z"
  conclusion: Contract-Based Testing のテスト方針の型 cbt-policy（rulebook・sample）を cli feature/kata に作った。3 回目の型の grade で rulebook 100・sample 98 の pass（minor 2 件は後続の型の整備で扱う）
  derived_from:
    - PJR-ZQB8
---

# PJR-94D8 Contract-Based Testing のテスト方針の型（rulebook・sample）を作る

## 1. 概要

PJR-878A で、工程別の 13 種類の試験の型を Contract-Based Testing の考え方で組み直すと決めた。残りの型（契約一覧・契約の整合性の確認・smoke・テストの実装）の間で用語や考え方がずれないよう、先に土台となるテスト方針の型（rulebook と sample）を作り、定義と用語を固める。

## 2. 入力

- PJR-878A の決定（2026-12-13、indie 承認）に従う: Contract-Based Testing を全体の名前にする（確立した 1 つの方法論ではないことを書く）。契約は Beugnard ほかの 4 階層（構文・振る舞い・同期・サービスの品質）。受入はシナリオの契約のテスト（ATDD・BDD、Specification by Example）で、契約そのものの妥当性は人が確かめる。非機能はサービスの品質の契約。探索的テストは契約の書き足しにつなげる。V 字モデルの対応表は作らず用語の対応だけ書く
- 利用者の方針（2026-12-13、indie）: 独自の概念は極力作らない。下位の用語は新しく作らず、既存の用語に出典を付ける。自動テスト（vitest）を前提に、コンパクトで分かりやすくする
- 作る場所: cli リポジトリの feature/kata。今の工程別の 13 種類の型は、この項目では変えない（deprecated にするのは PJR-ZQB8 の後の段）

## 3. 完了条件

- cli リポジトリの `docs/ja/specdojo/rulebooks/` と `docs/ja/specdojo/samples/` に、テスト方針の型の rulebook と sample が新しく作られている。ID は今の型（`tsp-index` など）と重ならず、選んだ ID と理由が対応結果に書かれている。
- rulebook に Contract-Based Testing の定義が 1 文で書かれ、既存の方法論を組み合わせる SpecDojo の呼び方であり、確立した 1 つの方法論ではないことが書かれている。
- 契約の分け方が、Beugnard ほかの 4 階層（構文・振る舞い・同期・サービスの品質）と、自分が保証する契約（guarantee）・相手に前提とする契約（assumption）で書かれ、それぞれに出典がある。新しい下位の用語を作っていない。
- 確かめる段の順（契約の整合 → 自分が保証する契約のテスト → 相手に前提とする契約のテスト → シナリオの契約のテスト → smoke）と、各段の関門の条件が書かれている。Contract Testing（Pact など）が「相手に前提とする契約のテスト」の段に当たることが書かれている。
- 受入をシナリオの契約のテストとし、契約そのものの妥当性（validation）は人が契約の整合の段で確かめることが書かれている。
- 非機能をサービスの品質の契約として扱い、commit ごとに流せないテストは頻度だけを分けること、探索的テストは見つかったことを契約の書き足しにつなげることが書かれている。
- ケースの正本はテストコードとし、文書にケースの一覧を書き写さないことが書かれている。
- V 字モデルの工程との対応表は作らず、用語の対応が数行で書かれている。
- rulebook と sample がそれぞれ空白を除いて 5,000 字以内に収まっている。
- 親の検証（`npm run lint:md`・`npm run validate:schema` を含む）が通る。
- 型そのもの（rulebook と sample の組）の grade は、run の後にオーケストレーターが流し、pass を確かめる（executor は行わない）。

2 回目（2026-12-13 の型の grade、run 94d8-kata-20261213 の指摘への手直し）:

- rulebook の「契約の整合」の段の関門に、両立性・詳細化・版の間の後方互換の確認結果が合格であることが入り、判定に使う検査の結果または確認の記録が指定されている。
- rulebook の ID の規則が、`local_id` を `cbt-policy` とし、プロジェクトの文書では `<project-id>:cbt-policy`、プロダクトの文書では `cbt-policy` を使うと、ドキュメント ID およびファイル命名標準に合わせて区別している。
- rulebook の「位置づけと用語定義」の章に規則（対応表を作らない・下位の用語を作らない）を置かず、禁止事項へ集めている。全体方針の同じ意味の記述を除いている。
- sample の契約の分け方と段が、参照先の CLI 仕様（clis-sample）が使う本部の API（商品マスタの取得・売上の登録）の契約を、保証・前提と正本とともに扱っている。または、この sample が扱う範囲と別の方針への接続を明示している。売上の登録の受付の確認と、受付の結果が分からないときの扱いを確かめる段が分かる。
- sample の印刷コマンドの 30 秒の上限について、呼び出し元が保証すること（子プロセスと子孫の終了、結果が分からないときの自動の再試行の停止）と、それを確かめる段が書かれている。
- sample の関門に、receipt-print の版の制約への適合が入っている。
- sample の smoke と環境の方針に、検証用のデータの領域または接続の設定、試験の取引の識別と後処理（または参照先）が書かれている。
- rulebook と sample が grade の数え方で 5,000 字以内に収まっている。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

3 回目（2026-12-13 の型の grade、run 94d8-kata-r2-20261213 の指摘への手直し）:

- rulebook の「契約の整合」の段の関門で、シナリオの契約の妥当性は「妥当と判断した確認の記録がある」ことを条件とし、不適合または判断の保留の記録では関門を通さないと書かれている。
- sample の本部の API の 429 の扱いが、本部の側の前提（429 と Retry-After を返す）と、CLI の側の保証（自動の再送を止め、指定の秒数の後に店番の操作で再送する）に分けて書かれ、後者を確かめる段が分かる。
- sample の smoke の道筋が「本部の受付の確認 → 会計の確定 → 印字 → 記録の照合」の順になっている。
- rulebook と sample が grade の数え方で 5,000 字以内に収まっている。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

1. PJR-878A の決定内容と関連ドキュメントの出典、今の `tsp-index`・`utc-index`・`itc-index`・`imp-test` の rulebook を読み、引き継ぐ内容（自動テストの範囲、ケースの正本、テストコードの共通規則）を選ぶ。
2. rulebook の書き方の標準と既存の rulebook の形に合わせて、テスト方針の rulebook を書く。
3. 架空の小さな対象（例: 外部の API を呼ぶ CLI）で、rulebook に沿った sample を書く。
4. 選んだ ID・引き継いだ内容・引き継がなかった内容とその理由を対応結果に書く。

## 5. 対応結果

実施内容（2026-12-13、executor。cli リポジトリの task worktree で編集）:

- 成果物: `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`（`specdojo:cbt-policy-rulebook`）と `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`（`specdojo:cbt-policy-sample`）を新しく作った。どちらも `status: draft`、`deliverable_type`・`type` は `test`、recipe と template は `undecided`。
- 付随の変更: rulebook を追加すると `src/docs/viewpoint-document-kinds-check.ts` の検証が判断の漏れを報告するため、`cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `vp-ba-business-value` と `vp-arc-single-responsibility` の `confirmed_default` に `specdojo:cbt-policy-rulebook` を足した（どちらも既定どおり適用する判断。index ではなく 1 つの主題の文書のため、単一責務の観点の除外には入れない）。
- 選んだ ID と理由: `cbt-policy`。`cbt` は Contract-Based Testing の頭字語で、今の型（`tsp`・`utc`・`itc`・`etc`・`stc`・`atc`・`trc`・`imp-test`）と cli の docs の既存の ID のどれとも重ならない（grep で確認）。`tsp-<term>` は今の `tsp-index` の分割方針の名前の空間なので避けた。後続の型（契約一覧・契約の整合性の確認・smoke・テストの実装）も `cbt-<term>` で並べられる。
- 完了条件との対応: 定義の 1 文と「既存の方法論を組み合わせる SpecDojo の呼び方で、確立した 1 つの方法論ではない」は rulebook の全体方針。4 階層と保証・前提は用語定義（出典つき）と本文要件の契約の分け方。段の順・関門の既定・Contract Testing（Pact など）が相手に前提とする契約のテストの段に当たることは本文要件の段と関門。受入＝シナリオの契約のテストと、妥当性（validation）は人が契約の整合の段で確かめることは段と関門・人が確かめるもの。非機能＝サービスの品質の契約と頻度だけを分けることは契約の分け方・段と関門、探索的テストを契約の書き足しにつなげることは人が確かめるもの。ケースの正本はテストコードで書き写さないことは全体方針と禁止事項。V 字モデルは対応表を作らず、用語の対応の 4 行だけを置いた。
- 大きさ（空白を除く。grade の大きさの指標 `countSizeCharacters` と同じく、frontmatter と表の区切り行を除いて数えた）: rulebook 4,629 字、sample 2,223 字。表の区切り行と frontmatter も含めたファイル全体では rulebook 5,514 字・sample 3,190 字で、rulebook は全体の数え方では 5,000 字を超える。
- sample の題材: 個票の作業内容は「例: 外部の API を呼ぶ CLI」としていたが、[[specdojo:sample-authoring-standard|Sample 記述標準]] が共通の業務文脈（駄菓子屋きぬや）以外の題材を禁じるため、きぬやの販売管理 CLI と外部コマンド `receipt-print`（既存の CLI 仕様・印刷コマンド連携仕様の sample）を対象にした。外部を呼ぶ CLI という形は同じである。

引き継いだ内容:

- [[specdojo:tsp-index-rulebook|テスト戦略・方針 作成ルール]] から: ケースと具体値の正本はテストコード・結果の正本はテストのレポートで、文書にケースを書き写さないこと。関門（入口／出口条件）を pass / fail で決められる形で書くこと。人が確かめるもの（自動化しないもの）とその理由。テストダブルの選択の考え方（相手の契約の確認には実物や検証機を使う）。
- 単体テストカタログの型（`utc-index`）の「単体テスト共通の境界/依存の扱い」から: 外部の API・サービスをテストダブルで制御する考え方。テスト方針には、手の内でない型を直接テストダブルにしない（Only mock types you own）と、相手の契約の記録でテストダブルと実物を突き合わせることだけを置いた。

引き継がず、後続の型へ回した内容:

- `utc-index`・`itc-index` の「テストコードの共通規則」（`describe` に観点名、テスト名に条件と期待値、`skip`・`todo` の扱い、JUnit XML のレポート）と、依存ごと（DB・時刻・乱数・ファイル）のテストダブルの使い分け: vitest の書き方の決まりで、PJR-878A の組み直しの範囲の表でテストの実装の型に移すとしたため。テスト方針の rulebook では「テスト名＝契約」に当たる記述を sample の「シナリオ名をテスト名にする」の 1 か所に留めた。

引き継がなかった内容と理由:

- テストレベルの一覧・レベルごとの入口／出口条件の表・観点/条件設計の共通原則（定義粒度・分類・判定軸）: PJR-878A の決定どおり工程で分けず、段と契約の階層に置き換えたため。観点の立て方は後続の契約一覧の型で扱う。
- 不具合管理方針・品質メトリクス: 契約と段の定義に直接かからず、5,000 字に収めるため。要るなら後続の型か改訂で足す。
- `<level>c-<term>` をテストコードとレポートから生成する仕組み: ケースの一覧そのものを文書に持たない方針にしたため。
- `imp-test`: 変更要求のテストへの影響調査の型で、テストコードの共通規則は持っていなかった。テスト方針から引き継ぐ内容はない。

残課題・次の作業:

- 型そのもの（rulebook と sample の組）の grade は、run の後にオーケストレーターが流して pass を確かめる（executor は行わない）。
- 大きさの数え方: 上記のとおり grade の指標の数え方では 5,000 字以内だが、表の区切り行を含めると rulebook は超える。個票の完了条件の「空白を除いて」がどちらを指すかを、close の前にオーケストレーターが確かめる。全体の数え方なら、用語定義の表を短くするなどで削る。
- 成果物カタログ・成果物リファレンス（`deliverables-reference`）・track への登録と、今の 13 種類を deprecated にする作業は、この項目の範囲外（PJR-ZQB8 の後の段）。
- 用語定義の出典は書誌情報（著者・題名・年）で書いた。URL は PJR-878A の関連ドキュメントにある。

2 回目の実施内容（2026-12-13、executor。run 94d8-kata-20261213 の型の grade の指摘への手直し）:

- rulebook の「段と関門」: 契約の整合の段の関門を「両立性・詳細化・後方互換が合格（型検査・schema 検証・schema の差分検査の失敗 0 件、検査で測れないものは確認の記録あり）、妥当性の確認の記録あり」にした。
- rulebook の「ファイル命名・ID規則」: `local_id` を `cbt-policy` とし、`id` はプロジェクトの文書で `<project-id>:cbt-policy`、プロダクトの文書で `cbt-policy` と分けた（[[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]] のプロダクト文書・プロジェクト文書の ID に合わせた）。
- rulebook の規則の置き場: 「用語の対応」の「対応表は作らない」と、位置づけの「契約を書き写さず」を除き、禁止事項の行を「V 字モデルの工程との対応表や、工程ごとの章を立てる」に改めた。全体方針から、禁止事項と同じ意味の「下位の用語を新しく作らない」「ケースの一覧を書き写さない」を除いた（ケースの正本はテストコードとする文は全体方針に残した）。
- sample の契約の分け方: 表を「保証（販売管理 CLI）・前提（本部 API）・前提（`receipt-print`）」の 3 列にし、本部 API の商品マスタの取得・売上の登録の契約（schema、同じ取引 ID の再送の 409、未登録の 400、429 の `Retry-After`）を足した。正本は概要と表の前の文で、保証は BAC・SAC・CLI 仕様、前提は相手ごとの I/F 仕様（[[specdojo:ifx-api-sample|本部売上登録API]]、`ifx-api-kinuya-products.yaml`、[[specdojo:ifx-cmd-sample|レシート印刷コマンド連携仕様]]）と示した。`based_on` に `specdojo:ifx-api-sample` を足した。
- sample の段: 売上の登録の受付の確認（201・409）と結果不明（500・応答の欠落）の保持と再送の停止は自分が保証する契約のテスト、本部の応答そのものは相手に前提とする契約のテストで確かめると書いた。結果不明のときの受付照会は本部 API で未決のため、メモに _UNDECIDED_ として足した（[[specdojo:clis-sample|販売管理 CLI 仕様]] のメモと同じ扱い）。
- sample の 30 秒の上限: 同期・保証の行に「30 秒を超えたら子プロセスと子孫を終了し、自動の再試行を止めて印字結果不明とする」（印刷コマンド連携仕様の `timeout_action`）を書き、自分が保証する契約のテストで終わらない `receipt-print` の代役を起動して確かめると書いた。
- sample の関門: 契約の整合の段に「`receipt-print` の版が `>=1.0.0 <2.0.0` に入る」と、本部 API の OpenAPI の差分検査を足した。
- sample の環境: 検証環境と smoke は `config/store-config.yaml` の検証用の設定で本部の検証用の店舗に接続し、試験の取引は取引番号の連番 `9000` 以降で識別して終えたら消す（手順の正本は架空参照名 `kinuya-test-data-runbook`）と書いた。連番の範囲と参照名は sample のための架空の取り決めである。
- 大きさ（grade の数え方。frontmatter と表の区切り行を除き空白を除く。frontmatter の分は見積もりで引いた）: rulebook 約 4,670 字、sample 約 2,950 字で、どちらも 5,000 字以内。
- 表の列の揃え: sandbox から prettier を実行できなかったため、手直しした表は揃えていない。commit 時の hook（`lefthook.yml` の prettier `--write`）が整形する。markdownlint の表の揃えの規則（MD060）は cli では無効である。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

3 回目の実施内容（2026-12-13、executor。run 94d8-kata-r2-20261213 の型の grade の指摘への手直し）:

- rulebook の「段と関門」: 契約の整合の段の関門の妥当性の条件を「シナリオの契約を妥当と判断した確認の記録がある（不適合・判断の保留の記録では通さない）」にした。sample の関門も「BAC-01〜BAC-03 を店主代表が妥当と判断した記録がある」に合わせた。
- sample の 429 の扱い: 同期の行で、本部 API の前提を「利用制限のときは未受付として 429 と `Retry-After`（秒数）を返す」、CLI の保証を「429 では自動の再送を止め、`Retry-After` の秒数の後に店番の操作で同じ取引 ID を再送する」に分けた（[[specdojo:ifx-api-sample|本部売上登録API]] の 429 の説明に合わせた）。保証は自分が保証する契約のテストの段、前提（429 と `Retry-After` を返すこと）は相手に前提とする契約のテストの段で確かめると、段と関門の表に書いた。
- sample の smoke: 道筋を「本部の受付の確認 → 会計の確定 → 印字 → 記録の照合」の順にした。
- 大きさ（grade の数え方。frontmatter と表の区切り行を除き空白を除く）: rulebook 4,687 字、sample 3,043 字で、どちらも 5,000 字以内。
- 表の列の揃え: sandbox から prettier を実行できなかったため、手直しした表は揃えていない。commit 時の hook（prettier `--write`）が整形する。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（試験の型を Contract-Based Testing の考え方で組み直すか。決定の根拠）
- [[specdojo:tsp-index-rulebook|テスト戦略・方針 作成ルール]]（引き継ぎ元の今の型）
- [[specdojo:sample-authoring-standard|Sample 記述標準]]（sample の題材の根拠）
- 新しい型: `specdojo:cbt-policy-rulebook`・`specdojo:cbt-policy-sample`（cli リポジトリ。まだ project の参照先には入っていないためインラインコードで書く）
