---
specdojo:
  id: prj-0002:pjr-z6nm-lp-english-version
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-22T22:39:30Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-25T11:58:30Z"
  conclusion: LP の英語版（/en/）を、日本語版と同じ構成で作り、レビューを経て公開した
  derived_from:
    - prj-0001:PJR-CYHR
---

# PJR-Z6NM landing page の英語版を作る

## 1. 概要

landing page の全ページの英語版を、prj-0001 の用語集・翻訳標準とレビューの手順（opus が訳し fable が確かめる）で作る

## 2. 入力

- 2026-12-23 に indie が、prj-0001 の用語集の共有・翻訳標準・opus の翻訳と fable の確認など、prj-0001 の手法を伝えて依頼するよう指示した。進め方は landing page に合わせて prj-0002 の側で変えてよい
- 用語集: `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`（`term` が日本語、`englishName` が訳）。landing page にだけ出る語は訳を決めて一覧にし、用語集に足す案として prj-0001 へ返す
- 翻訳標準: `cli:docs/ja/specdojo/standards/translation-standard.md`。訳した文書の例は `cli:docs/en/specdojo/`
- `cli` は `../specdojo-cli` のことで、`feature/v0.20.0-i18n` ブランチの版を使う。2026-12-23 の時点では push していないため、手元で `git -C ../specdojo-cli show 'feature/v0.20.0-i18n:<path>'` で読む。prj-0002 の設定に `cli` の宣言が無いので、宣言を足すか写しを使うかを着手の前に決める
- 用語集と翻訳標準は prj-0001:PJR-V7G0 で訳語をそろえ直している最中のため、その直しが入った版を使う
- 手順 1: 訳す前に用語を決める。売り文句など人の判断が要る語は、案を付けて利用者に確かめる。後で語を変えると直す量が増える
- 手順 2: 1〜2 ページを試しに訳して利用者に見てもらい、その後に残りを訳す
- 手順 3: 訳すのは `opus-executor`、レビューは `fable-executor` とし、別の項目に分ける。利用上限で同じ agent に替わらないよう `--on-rate-limit stop` を付ける
- 手順 4: レビューは、原文との 1 文ずつの照合（主体・動作・強さ・条件・例外・数値・範囲・抜け・足しすぎ）、英語だけの通読、直した差分の原文との再照合の順に行い、意味の誤りは原文・直す前・直した訳を表に残す。元の手順は prj-0001:PJR-480W、実例は prj-0001:PJR-EG5Q
- 手順 5: 最後に、日本語の残り（画像の文字・代替テキスト・title と description を含む）・訳語のばらつき・リンク切れを全ページで機械的に調べる
- 確かめること: 日本語版と英語版を行き来でき、日本語版の表示は変わらない。機能の範囲や約束の強さが日本語版と同じで、足していない。整形・lint・型検査・ビルドが通る
- 売り文句は 1 文ずつの直訳にこだわらず、約束の中身を変えない範囲で自然な英語にする
- SpecDojo の英語の文書は、ready の 135 件の英訳とレビューが終わり、draft を続けて訳している。まだ公開していないため、英語版から文書へのリンクの扱いと公開の時期を利用者と決める
- 仕分け（2026-12-23、collab-a）: 優先度の案は medium（今は medium）。理由: 着手する。担当 BA、期限 2026-12-31。cli の宣言の扱いと、英語版から文書へのリンク・公開の時期は着手の前に決める

## 3. 完了条件

- specdojo-lp に英語版のページ（`/en/`）があり、日本語版の 11 の節（Hero から Closing まで）のすべてに対応する英語の節がある。
- 英語版の `html` の `lang` が `en` で、title・description・画像の代替テキストが英語である。
- 日本語版と英語版のヘッダーに言語の切り替えがあり、互いに行き来できる。
- 日本語版の表示は、言語の切り替えを足した部分を除いて変わらない。統合の前後の build の出力の差分で確かめる。
- 英語版の訳語は、prj-0001 の用語集の `englishName` にそろえる。用語集に無い LP だけの語は訳語の一覧にして対応結果に残し、prj-0001 へ用語集に足す案として返す。
- 英語版は、機能の範囲・約束の強さ・条件・数値が日本語版と同じで、日本語版に無いことを足していない。売り文句は、約束の中身を変えない範囲で自然な英語にしてよい。これは fable-executor のレビューの記録（原文との 1 文ずつの照合の結果と、意味の誤りの「原文・直す前・直した訳」の表）で確かめる。
- 全ページを機械的に調べ、英語版に日本語の文字が残っていないこと、訳語のばらつきとリンク切れが無いことを確かめる。
- 英語版から文書へのリンクは、英語の文書（`https://docs.specdojo.org/en/`）へ向け、「(Japanese)」は添えない。0.20.0 で英語の文書が公開され、PJR-BQAT で決めた「英語の文書の公開まで」の条件を満たしたため（2026-12-24）。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。executor には流させない。
- specdojo-lp の `CHANGELOG.md` は項目では変えず、追加する行の区分と文案を個票の対応結果に書く。
- 公開（Cloudflare への反映）はこの項目に含めない。PJR-BQAT で待つと決めた英語の文書の公開は 2026-12-24 に済んだ。英語版の公開は、残りの節の訳とレビューが終わった後に行う。

## 4. 作業内容

| No  | 作業                                                                      | 担当           | 状態 | メモ                                                                 |
| --- | ------------------------------------------------------------------------- | -------------- | ---- | -------------------------------------------------------------------- |
| 1   | 着手の前の 2 点（用語集の参照の仕方、文書へのリンクと公開の時期）を決める | PO             | done | PJR-BQAT で indie が決めた（1-C、2-A と 2-C）                        |
| 2   | LP の語の訳語の一覧を作り、売り文句は案を付けて利用者に確かめる           | BA             | done | 訳語の一覧を対応結果に記録した。売り文句 12 文は collab-a が確かめた |
| 3   | Hero と Problems を試しに訳し、利用者に見てもらう                         | opus-executor  | done | PJR-ZH97。利用者が試訳を確かめた                                     |
| 4   | 残りの節を訳す                                                            | opus-executor  | done | PJR-ZJKM。init の言語の指定は No.5 で直す                            |
| 5   | 原文と 1 文ずつ照合してレビューする                                       | fable-executor | done | PJR-58BC                                                             |
| 6   | 全ページを機械的に調べ、close の前に実物で確かめる                        | BA             | done | 対応結果の「公開の前の確かめ」                                       |
| 7   | LP だけの語の訳語を、用語集に足す案として prj-0001 へ返す                 | BA             | done | prj-0001:PJR-PE0W                                                    |

## 5. 対応結果

作業 No.2 の結果（2026-12-23）。参照した版: specdojo-cli `feature/v0.20.0-i18n`（afe34db、PJR-V7G0 の直しを含む）の用語集 `gl-*.yaml`、翻訳標準、英訳済みの概要ガイド。

### 5.1. 訳語の一覧（用語集の訳語にそろえる語）

| LP の語                              | 訳                                                    | 用語集                   |
| ------------------------------------ | ----------------------------------------------------- | ------------------------ |
| register（登録簿）                   | register                                              | gl-common                |
| 台帳                                 | ledger                                                | gl-register              |
| 個票                                 | register ticket                                       | gl-register              |
| 起票する                             | file（filing）                                        | gl-common                |
| 登録項目                             | register item                                         | gl-register              |
| 完了条件                             | done criteria                                         | gl-quality               |
| 成果物                               | deliverable                                           | gl-common                |
| 成果物カタログ                       | deliverable catalog                                   | gl-common                |
| オーケストレーター                   | orchestrator                                          | gl-execution             |
| 型（Kata）                           | kata（見出しは Kata）                                 | gl-common                |
| 技（Waza）                           | Waza（初出で technique を補う）                       | gl-kata                  |
| 流（Ryu）                            | Ryu（初出で approach を補う）                         | gl-kata                  |
| 品質評価                             | quality assessment                                    | gl-quality               |
| 人の名簿                             | human member roster                                   | gl-setup                 |
| ニックネーム                         | member nickname                                       | gl-setup                 |
| 文書サイト・ドキュメントサイト       | documentation site                                    | gl-setup                 |
| 実行記録                             | execution record                                      | gl-common                |
| 種類名・状態名・コマンド・オプション | 訳さない（todo・decision・open・`--depends-on` など） | 翻訳標準「訳さないもの」 |

用語集の別名に当たるが、LP では一般の意味で使っている語（用語集の訳を当てない）:

| LP の語                 | LP での意味                                        | 訳                  |
| ----------------------- | -------------------------------------------------- | ------------------- |
| 記録（する）            | 一般の記録。note の種類ではない                    | record              |
| 作業                    | 一般の作業。todo の種類を指すときだけ todo         | work                |
| 判断                    | 一般の判断。decision の種類を指すときだけ decision | decision / judgment |
| 保留（question の説明） | 判断を後に回す。waiting の状態ではない             | put off / defer     |
| 導入（する）            | npm で入れる                                       | install             |

### 5.2. 訳語の一覧（英訳済みの文書で決まっていて、用語集に無い語）

用語集に足す案として、作業 No.7 で prj-0001 へ返す。

| LP の語                            | 訳                                            | 出典                      |
| ---------------------------------- | --------------------------------------------- | ------------------------- |
| 理解の負債                         | comprehension debt                            | 概要ガイド・docs/en/index |
| 継続的仕様工学（CSpE）             | Continuous Specification Engineering (CSpE)   | 概要ガイド                |
| 道場                               | dojo                                          | 概要ガイド                |
| Spec道（仕様道）                   | Spec-Dō (the way of specification)            | 概要ガイド                |
| 記して、形にして、磨き続ける。     | Record, give it form, and keep sharpening it. | 概要ガイド                |
| 記して／形にして／磨き続ける（段） | Record / Give it form / Keep sharpening       | 概要ガイド                |

### 5.3. 訳語の一覧（LP だけの売り文句）

| No  | LP の文                                                             | 採った訳                                                                   | 見送った案                                                                     |
| --- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| C1  | 人類最大の借金、理解の負債                                          | Humanity's greatest debt: comprehension debt                               | The biggest debt we carry: comprehension debt                                  |
| C2  | はじめよう、Spec道（仕様道）                                        | Begin your Spec-Dō (the way of specification)                              | Start on the way of specification: Spec-Dō                                     |
| C3  | AI は、つくる速度を変えた。では、私たちは理解し続けられるだろうか。 | AI has changed how fast we build. Can we keep understanding what we build? | AI changed the speed of making. Can our understanding keep up?                 |
| C4  | 速くつくるだけでは、未来に残らない                                  | Building fast alone leaves nothing for the future                          | Building fast is not enough to last                                            |
| C5  | 人が理解し、AI が実行する                                           | People understand, AI executes                                             | People understand; AI does the work                                            |
| C6  | AI がつくる。人が理解する。判断と成果を、次につなぐ。               | AI builds. People understand. Decisions and results carry forward.         | AI makes. People understand. Pass decisions and results on to what comes next. |
| C7  | 会話は流れても、判断は残せる。                                      | Conversations move on. Decisions can stay.                                 | The chat scrolls away; the decision remains.                                   |
| C8  | 一度きりの文書化から、継続的な理解の維持へ。                        | From one-off documentation to understanding that is kept up continuously.  | From documenting once to keeping understanding alive.                          |
| C9  | 既存の道具と、競うよりつなぐ                                        | Connect with your existing tools rather than compete                       | Work with the tools you already use                                            |
| C10 | 作り方も、磨いていく                                                | Sharpening how things are made, too                                        | We keep sharpening the craft as well                                           |
| C11 | 未来の誰かが、理解できるように                                      | So that someone in the future can understand                               | For whoever comes next                                                         |
| C12 | その返済は、今日の小さな記録から始められます。                      | You can start paying it down today, with one small record.                 | Paying it down starts with a small record today.                               |

- 売り文句の 12 文は、2026-12-23 に collab-a が「採った訳」の列のとおりと確かめた。
- C1 の注記（「人類最大の借金」は比喩であり、実証的に比べた主張ではない）は、英語版でも同じ強さで残す。

### 5.4. 訳語の一覧（画面の部品の語）

試訳（作業 No.3）で利用者に見てもらって確かめる。

| LP の語                                      | 訳                                                          |
| -------------------------------------------- | ----------------------------------------------------------- |
| いま使える                                   | Available now                                               |
| 一部提供・拡充中                             | Partly available, expanding                                 |
| これから                                     | What's next                                                 |
| 次の一歩                                     | Next steps                                                  |
| よくある質問                                 | FAQ                                                         |
| 補足／ほかの道具との違い                     | More details / How it differs from other tools              |
| 会話で始める／コマンドで始める（参考）       | Start with a conversation / Start with commands (reference) |
| ドキュメント                                 | Docs                                                        |
| SpecDojo を始める／GitHub で見る             | Get started with SpecDojo / View on GitHub                  |
| plan モード                                  | plan mode                                                   |
| 協働者                                       | collaborator                                                |
| register の 1 周                             | One cycle of the register                                   |
| 日本語の文書へのリンクの添え書き（PJR-BQAT） | (Japanese)                                                  |

- この一覧は、用語集へ足すまでの作業の記録である。訳語の正本は用語集とし、5.2 と 5.3 の語は作業 No.7 で用語集に足す案として返す。

### 5.5. 0.20.0 の公開に合わせた訳語の見直し（2026-12-24）

利用者の承認を得て、公開された英語の文書と用語集（specdojo-cli の `v0.20.0`）にそろえた。上の一覧と違う場合はこの節に従う。

- C4「速くつくるだけでは、未来に残らない」は、公開された SpecDojo Philosophy の見出しに合わせて改めた。
- 「引き継ぎ」は handoff、「前提」は premise と訳す。
- 用語集と翻訳標準は、`feature/v0.20.0-i18n` ではなく `v0.20.0` のタグの版を使う。

### 5.6. レビューの後に利用者が確かめたこと（2026-12-25）

- 「目的に合った流れで成果物を育てていきます」の「流れ」は「流」の意味であり、訳は Ryu のままとする。
- 英語のページの文字の大きさ（本文を一段大きくした版）は、このままでよい。

### 5.7. 公開の前の確かめ（orchestrator、2026-12-25）

specdojo-lp の `develop`（097e78d）で確かめた。

- `format:check`・`lint:md`・`lint:ts`・`typecheck`・`build` がすべて通った。
- 日本語と英語のページで、要素の並びと数が一致した。英語のページに日本語の文字は残っておらず、`lang`・title・description・画像の代替テキストも英語である。
- ページ内のリンクはすべて移動先がある。英語のページから文書へのリンク 7 件は、すべて英語の文書へ向いている。外へのリンクは、公開前の <https://specdojo.org/en/> を除いてすべて開けた。
- 日本語のページは、利用者の承認で「目的に合った流れで」を「目的に合った流で」に直した。ほかの内容はレビューの前と同じである。
- `CHANGELOG.md` は、公開済みの行を公開日の節（2026-12-20、2026-12-25）へ移し、英語のページの 2 行と「流」の 1 行を `Unreleased` に書いた。
- 用語集に無い訳語は、理解の負債・継続的仕様工学（CSpE）・道場・Spec道（仕様道）の 4 語を prj-0001:PJR-PE0W として返した。売り文句と画面の部品の語は、用語ではないため対象に含めていない。

### 5.8. 公開の記録（orchestrator、2026-12-25）

- 利用者の承認を得て specdojo-lp の `develop` を push し、Pull Request を作って `main` へマージした（<https://github.com/specdojo/specdojo-lp/pull/9>、ef11b27）。
- 公開の後に <https://specdojo.org/en/> と <https://specdojo.org> を開いた。どちらの HTML も、公開の前に確かめた build と同じだった。CSS と画像も読み込める。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
