---
specdojo:
  id: prj-0001:pjr-v7g0-i18n-terms-unify
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T22:37:18Z"
  completed_at: "2026-12-22T23:01:39Z"
  conclusion: 承認された訳語と決まりを用語集・翻訳標準に入れ、訳した文書に当てた。
  derived_from:
    - PJR-CYHR
---

# PJR-V7G0 英訳の用語をそろえ、用語集・翻訳標準・訳した文書に当てる

## 1. 概要

レビューで見つかった訳語のばらつきを、indie が確かめた案で用語集と翻訳標準に入れ、訳した全文書を直す

## 2. 入力

- 2026-12-23 に indie が、引き継ぎ・店舗・来店客・退避・責任配置・逸脱のトリガー・必須の訳の案を承認した
- 翻訳標準に足す決まりは、英訳 12 組のレビュー（PJR-G3AD から PJR-2PTP）の「翻訳標準・用語集への追加案」から選んだ
- draft 192 件の英訳は、この項目が入った後に始める

## 3. 完了条件

cli の `feature/v0.20.0-i18n` で直す。日本語の原文のうち直してよいのは、用語集と翻訳標準だけである。

- 用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例の語は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に次の訳が入り、ほかの項目の説明と食い違わない。
  - 引き継ぎ・引き継ぎメモ: handoff（動詞は hand off）。handover は「引渡し」だけに使う。
  - 店舗: shop。`store` はファイル名などの識別子だけに残す。店の中の「店舗」の完成例の語として `gl-sample.yaml` に置く。
  - 来店客: visitor（`gl-sample.yaml`）。用語集の顧客（customer）とは分ける。
  - 退避: ファイルや作業中の変更を別の場所へ移すなら move aside、データの写しを取るなら backup / back up。evacuation は使わない。
  - 責任配置: assignment of responsibilities。
  - 逸脱のトリガー: deviation trigger（用語集にある訳を、訳した文書へ当てる）。
  - 入口: entry point。
  - 対象者: 情報を伝える相手は intended audience のまま。事故や変更の影響を受ける人は affected people と、説明に書く。
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）に次の決まりが入っている。今ある決まりと重なるものは、足さずにそこへ例を足す。
  - 「共通の項目の型・許可値・必須は…を正本とする」の「必須」は、for which fields are required の形で訳す。文書の `status` と紛れる required status は使わない。
  - 「追加・削除・変更」は add / remove / change と訳し、削除を reduce にしない。
  - 原文に無い具体化をしない（「端末」を tablet にする、原文に無い算出方法や処理順を補う、など）。
  - 疑問詞が 3 つ以上重なる文は、並べた問いに分けて訳す。
  - 陥りやすい誤りを指す「〜しやすい」は、勧めに読める It is easy to … にしない。
  - バッククォートの中の値は、日本語でもそのまま残し、英語の説明を添える。
  - 成果物の「完成条件」は「完了条件」と同じ done criteria、業務プロセスのものは completion condition とする。
- `cli:docs/en/` の全文書に上の訳と決まりが当たっている。原文と照合し、文脈が違う箇所（別の意味の handover・store など）は一括で置き換えずに残し、理由を対応結果に書く。required status・evacuat・trigger of deviation・placement of responsibilit の検索が 0 件である（別の意味で残すものは理由を書く）。
- 見出しを変えたときは、その章の名前を挙げているほかの英語の文書も同じ文字列に直してある。
- 直した語ごとに、直した文書の件数と残した箇所を対応結果に書く。1 件ずつの説明は要らない。
- ほかの日本語の原文・`CHANGELOG.md`・保護された設定は変えない。英語版の `translated_from` は変えない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）と、登録簿の英語の表示のテスト（`cli:tests/src/register/register-locale.test.ts`）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                           |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------- |
| 1   | 用語集と完成例の用語集に訳を入れる           | DEV  | done | `gl-kata.yaml`・`gl-sample.yaml`。`gl-register.yaml` と `gl-execution.yaml` は元から合っていたので変えていない |
| 2   | 翻訳標準に決まりを足す                       | DEV  | done | 今ある決まりと重なるものは、そこへ例を足した                                                                   |
| 3   | 訳した文書を原文と照らして直す               | DEV  | done | `cli:docs/en/`                                                                                                 |
| 4   | 整形・用語集の構造の確認と、残りの検索をする | DEV  | done | 翻訳の構造と登録簿の英語の表示のテストは通った。リポジトリ全体の lint は親の検証で確かめる                     |

## 5. 対応結果

用語集・完成例の用語集・翻訳標準に訳と決まりを入れ、`cli:docs/en/` の文書に当てた。一つの文書を複数の語で数えている。

| 語・決まり                                 | 直した文書 | 残した箇所と理由                                                                                                                                                                                           |
| ------------------------------------------ | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 引き継ぎ（handoff）                        | 32 件      | 物・情報の引渡しや受け渡しを指す handover / hand over は残した（CDFD・SF の各文書、`bds-rulebook`、`tsd-recipe` など）。未決事項を登録簿へ引き継ぐ carry over、受け手から見た take over / inherit も残した |
| 引渡し（handover）                         | 1 件       | `ifx-index-rulebook` の見出しは原文が引渡しなので、handoff から handover へ直した                                                                                                                          |
| 店舗（shop）                               | 15 件      | 販売控えの store copy を shop copy にした。データストアの store、動詞の store、`store-config.yaml` などの識別子は残した                                                                                    |
| 来店客（visitor）                          | 3 件       | なし。customer は顧客の訳として残した                                                                                                                                                                      |
| 退避（move aside / backup）                | 8 件       | 外部の媒体へ写しを取る箇所の backup と、処理を切り替える意味の fall back は残した                                                                                                                          |
| 責任配置（assignment of responsibilities） | 2 件       | なし。`cpd-rulebook` の「責務の配置」は置き場所の意味なので、where each responsibility is placed に直した（別に 1 件）                                                                                     |
| 逸脱のトリガー（deviation trigger）        | 3 件       | なし                                                                                                                                                                                                       |
| 入口（entry point）                        | 2 件       | 「変更の入口」の where to start a change と、出口と対になる entry は残した                                                                                                                                 |
| 対象者（affected people）                  | 0 件       | 事故の影響を受ける人は元から affected people、情報を伝える相手は intended audience だった                                                                                                                  |
| 必須（for which fields are required）      | 2 件       | なし                                                                                                                                                                                                       |
| 追加・削除・変更（add / remove / change）  | 0 件       | 削除を reduce にした箇所は無かった。残る reduce は原文が縮小・削減・減少のもの                                                                                                                             |
| 原文に無い具体化                           | 1 件       | `sld-sample` の再起動に補っていた tablet を外した。ほかの tablet は原文がタブレットのもの                                                                                                                  |
| 疑問詞が重なる文                           | 15 件      | when が「〜とき」の意味の文と、疑問詞が 2 つの文は残した                                                                                                                                                   |
| 陥りやすい誤り（It is easy to …）          | 10 件      | easily missed など誤りだと読める言い方と、よい意味の easy は残した                                                                                                                                         |
| 完成条件（done criteria）                  | 1 件       | なし                                                                                                                                                                                                       |

- `required status`・`evacuat`・`trigger of deviation`・`placement of responsibilit` の検索は 0 件である。
- 見出しを変えた箇所について、その名前を挙げている英語の文書に古い文字列が残っていないことを検索で確かめた。
- 用語集の「退避」の `tm-kata-evacuation` は、訳ではなく安定した ID なので変えていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]
- [[prj-0001:pjr-g3ad-i18n-ready-review-01]]
- [[prj-0001:pjr-2ptp-i18n-ready-review-12]]
- [[specdojo:translation-standard]]
- [[specdojo:gl-sample]]
- 用語集の本体: `cli:docs/ja/product/010-business-specs/060-glossary/gl-kata.yaml`（ID は `gl-kata`）
