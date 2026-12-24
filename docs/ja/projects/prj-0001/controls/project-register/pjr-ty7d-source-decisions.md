---
specdojo:
  id: prj-0001:pjr-ty7d-source-decisions
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:19:42Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T00:07:24Z"
  conclusion: J1〜J21 のうち対象の 18 件を日英で直し、文書の言語の読み替えの決まりをドキュメントメタ情報標準に置いた
  derived_from:
    - PJR-D78F
---

# PJR-TY7D 日本語の原文の論点 21 件を、決めた案のとおりに直す

## 1. 概要

英訳のレビューで残った論点 J1〜J21 を、indie が認めたお勧めのとおりに日英の両方で直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。2026-12-24 に indie が、PJR-D78F の対応結果「indie の判断が要るもの」の J1〜J21 を、お勧めのとおりに進めると決めた。

- J1〜J21 を、お勧めのとおりに直してある。お勧めが「今のまま」「型を手直しするときに決める」のもの（J10・J18）は変えない。J4 は「試用を止めない」側にそろえる。
- J19〜J21 は案 A（文書の言語で読み替える共通の決まりを 1 か所に置く）とする。置き場は `cli:docs/ja/specdojo/standards/` の合う標準から選び、理由を書く。「日本語名」「です・ます体」「日本語の commit の文」などを英語の成果物でどう読み替えるかが 1 つの表で分かり、rulebook・採点の観点・標準の該当する文から参照できる。文書の言語は、型は `kata_locale`、CLI が書く文は `output_locale` で決まることと、成果物の本文の言語を書く人がどう決めるかを書く。
- 各論点について、直した文書と箇所を表で書く。同じ食い違いがほかの文書にあれば、そこも直す。
- 日本語版と英語版の両方が同じ意味で、英語版の `translated_from` が今の原文に合う。
- PJR-FRAW・PJR-VBKC の「原文の側の気づき」のうち、文の意味が前後から決まるものも直す。決まらないものは一覧に残す。
- きぬやの会計の完成例（`kinuya-accounting-` で始まる文書）の食い違い C-01〜C-12 は、別の項目 PJR-QF2V で直すので触れない。J15 は PJR-QF2V に任せる。
- 用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せる。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                            | 担当 | 状態 | メモ                                               |
| --- | ----------------------------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | J1〜J9・J11〜J14・J16・J17 を日英で直す         | DEV  | done | J10・J18 は変えず、J15 は PJR-QF2V に任せた        |
| 2   | J19〜J21 の共通の決まりを標準に置き、参照を張る | DEV  | done | ドキュメントメタ情報標準の「文書の言語と読み替え」 |
| 3   | PJR-FRAW・PJR-VBKC の気づきを直す               | DEV  | done | 残すものは「残した気づき」に書いた                 |
| 4   | 英語版の `translated_from` を今の原文に合わせる | DEV  | done | 41 件。原文の整形の後に計算した                    |

## 5. 対応結果

J1〜J21 のうち、変えないと決めた J10・J18 と PJR-QF2V に任せた J15 を除く 18 件を、日英の両方で直した。整形と markdownlint は通った。翻訳の構造の検査と単体テストは流していない（「検査と残り」に書いた）。

### 5.1. 論点ごとに直した箇所

パスは `cli:docs/<ja|en>/specdojo/` からの相対で書く。断りのないものは日英の両方を直した。

| 論点 | 文書と箇所                                                                                                                                                                                                                                                         | 直した内容                                                                                         |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| J1   | `guides/orchestrator-operation-guide.md`、`cli:templates/antigravity/README.md`、`cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`                                                                                                        | 設定を生成した版と同じ版の `specdojo` を使うと書いた。後の 2 つは日本語版だけの文書                |
| J2   | `samples/bds-sample.md`「例外と注意事項」                                                                                                                                                                                                                          | 表の状況に当たるときは、表の扱いを優先すると書いた                                                 |
| J3   | `samples/gl-sample.yaml` の `tm-inventory-handling-category`                                                                                                                                                                                                       | 仕入れの方針（継続補充・期間限定・試験導入）の区分と定義した                                       |
| J4   | `samples/pm-plan-sample.md` の開始ゲートと運用前の準備、`samples/pm-quality-management-plan-sample.md` の人気商品の行                                                                                                                                              | 初期受入と店頭試用を止めない側にそろえた                                                           |
| J5   | `samples/sysd-index-sample.md`「関連ドキュメント導線」と未決事項、`samples/sysd-critical-flows-sample.md` の概要・「正本と変更影響」・SU-01、`samples/sysd-cross-cutting-policy-sample.md` の scp-IDM-001、`samples/cxd-sample.md` の `REL-03` と本部 API 契約の行 | 実在する完成例を「未作成」「未同梱」とした記述を、リンクと「例を参照可能」に直した                 |
| J6   | `samples/sysd-cross-cutting-policy-sample.md` の概要、確認群の表、記録先の表、未決事項の表                                                                                                                                                                         | template の列にそろえた。対象外を表にし、「担当」「判断者・担当」の列を外し、記録先を 4 行に分けた |
| J7   | `samples/tsd-sample.md` の採用値の見直しの節                                                                                                                                                                                                                       | 見出しと用語を「見直し条件」にそろえた                                                             |
| J8   | `exec-templates/` の `xep-bootstrap`・`xep-rulebook-maintenance`・`xep-recipe-maintenance`・`xep-sample-maintenance`・`xep-template-maintenance`                                                                                                                   | 後の grade で確かめ、そのタスクでは grade を起動しないと書いた                                     |
| J9   | `philosophy/specdojo-philosophy.md` の英語の定義                                                                                                                                                                                                                   | discipline を field、artifacts を deliverables にした                                              |
| J11  | `rulebooks/dmd-index-rulebook.md` の題名                                                                                                                                                                                                                           | 索引の作成ルールと分かる題名にし、`dmd-rulebook` と区別した                                        |
| J12  | `rulebooks/imp-operations-rulebook.md`・`rulebooks/imp-data-rulebook.md`「対応方針」、`samples/imp-data-sample.md` の対応方針の表                                                                                                                                  | 「完了条件」を必須の列に加え、書き方と例を足した。運用の完成例には既にある                         |
| J13  | `samples/otp-index-sample.md` の権限の検証方法                                                                                                                                                                                                                     | 「それぞれのアカウントで」と書いた                                                                 |
| J14  | `samples/otp-sample.md`（3 か所）、`samples/otp-index-sample.md`、`samples/mip-index-sample.md`                                                                                                                                                                    | 「閉店後までに」を「閉店後の日次締めまでに」にした                                                 |
| J16  | `samples/sysd-critical-flows-sample.md` の SU-02                                                                                                                                                                                                                   | 廃止した種別の略号を「内部・外部結合テスト全件」にした                                             |
| J17  | `samples/prj-comparison-of-alternatives-sample.md` のコストの判定基準                                                                                                                                                                                              | 「少なくとも一方が80%超」にした                                                                    |
| J19  | `exec-templates/xp-common-conventions-template.md`                                                                                                                                                                                                                 | 型の置き場を `docs/<locale>/specdojo/` にした                                                      |
| J20  | `standards/git-branching-standard.md`「commit メッセージ規約」                                                                                                                                                                                                     | 要約と body を `output_locale` の言語で書くとし、共通の決まりへリンクした                          |
| J21  | `standards/document-metadata-standard.md`「文書の言語と読み替え」（新設）と、次の節の参照元                                                                                                                                                                        | 言語の決まり方の表と、読み替えの表を置いた                                                         |

### 5.2. 読み替えの決まりの置き場と参照元

置き場は [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] にした。すべての成果物に共通する原則の正本であり、多くの rulebook が「共通の運用」として既に参照しているため、読み手が新しい入口を覚えずに着ける。翻訳標準は訳すときの決まりで、初めから英語で書く成果物を扱わず、今回は変えない条件でもあるため選ばなかった。

成果物の本文の言語は、依頼か登録簿の指定、同じ project の既存の成果物の言語、`output_locale` の順に見て書く人が決めるとした。

参照は次の文に足した。

- rulebook 14 件と recipe 1 件: `cpd-mermaid`・`cnd-mermaid`・`cxd-mermaid`・`dct-index`・`dct`・`bes-index`・`ifx-file`・`stsd-mermaid`・`stsd`・`cdsd`・`ccd-mermaid`・`bdd`・`otp`・`dmd` の日本語名などの指定と、recipe の `prj-overview` の原則名。1 つの文書に同じ指定が何度もあるときは、代表の 1 か所に足した。
- 標準 7 件: guide・philosophy・reference・standard・rulebook・recipe の作成標準と、`git-branching-standard`。
- 採点の観点: `defaults/pm-review-viewpoints.yaml` の `vp-ux-language-consistency` と `vp-qe-omissions-consistency`。

### 5.3. 変えなかった箇所と理由

| 箇所                                                                           | 理由                                                         |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| J5 のうち `kinuya-nfr-index`・`kinuya-stsd-sale`・`kinuya-opd-monitoring` など | 似た完成例はあるが、タブレット版や商品の個品など題材が違う   |
| J6 の「本書を使う判断」の節                                                    | rulebook が、誰がどの判断に使うかを必須としている            |
| J12 の `imp-test-rulebook`                                                     | 非推奨で、後継へ移る文書のため                               |
| J14 の `mtp-sample` の「閉店後まで」                                           | リハーサルの実施日の期限で、日次締めとは別の意味のため       |
| J19 の `docs/ja/projects/`・`docs/ja/product/`                                 | 設定リファレンスのとおり、置き場は言語の設定で切り替わらない |
| 非推奨の rulebook、日本語のファイル名を例外として許すだけの rulebook           | 参照は足していない。共通の表で読み替えが分かる               |

### 5.4. 残した気づき

PJR-FRAW の気づきは、上の J8・J19 と PJR-D78F で直し終えた。PJR-VBKC の気づきのうち、`xep-cross-deliverable-check-template` の「確かめること」の文は日本語版を直した（英語版は正しかった）。次の 1 件が残る。

- `kinuya-accounting-prj-fact-ledger-sample` の F-08「売上は現金だけ」: `kinuya-accounting-` の文書のため、PJR-QF2V で扱う。

### 5.5. CHANGELOG に書く事項

- 日本語以外で書く成果物のために、「日本語名」「です・ます体」などの読み替えの決まりをドキュメントメタ情報標準に加えた。rulebook・作成標準・共通レビュー観点から参照する。
- commit の文の言語を `output_locale` に合わせると標準に書いた。
- 影響調査（データ・運用）の rulebook で、「対応方針」に「完了条件」の列を必須にした。既にある文書は、次に改訂するときに列を足す。
- 完成例と実行の雛形の、食い違いと古い記述を直した。

### 5.6. 検査と残り

- 直した文書の `prettier --check` と markdownlint が通った。日英の表の行数は、表を変えた主な 10 文書で一致した。
- オーケストレーターに任せるもの: cli での `specdojo-docs-lint translation-structure` と `specdojo index stale-translations`。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- 論点の一覧: [[prj-0001:pjr-d78f-source-findings-from-translation|PJR-D78F]]
- 原文の気づきの出どころ: [[prj-0001:pjr-fraw-i18n-exec-templates-review|PJR-FRAW]]、[[prj-0001:pjr-vbkc-i18n-develop-1224-review|PJR-VBKC]]
- きぬやの会計の完成例の食い違い: [[prj-0001:pjr-qf2v-kinuya-set-contradictions|PJR-QF2V]]
- 読み替えの決まりの正本: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
