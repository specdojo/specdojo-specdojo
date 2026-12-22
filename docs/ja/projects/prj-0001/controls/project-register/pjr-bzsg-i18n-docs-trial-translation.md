---
specdojo:
  id: prj-0001:pjr-bzsg-i18n-docs-trial-translation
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
  registered_at: "2026-12-22T03:47:26Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T04:40:29Z"
  conclusion: 入口の文書 4 件・CDFD の型の 1 組・Schedule と保管場所の rulebook の計 10 件を英語に訳し（draft）、迷った訳 18 語と用語集に無い語を一覧にした。
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-PSFY
---

# PJR-BZSG 文書と型の試しの訳を 10 件作る

## 1. 概要

入口の文書 4 件・CDFD の型の 1 組・よく使う rulebook 2 件を英語に訳し、強さの突き合わせと構造の検査を通して、indie が訳の質を確かめる材料をそろえる

## 2. 入力

- indie の依頼（2026-12-22）: 文書と型の英語化（PJR-CYHR）を、対訳表と照合の検査、試しの訳 10 件から進める
- indie の判断（2026-12-22）: 対訳表は用語集に集約する

## 3. 完了条件

- 試しの訳として、次の 10 件の英語版を `cli:docs/en/` の同じ相対パス・同じ `specdojo.id` で作る。元の文書の版を `translated_from` に記録する。
  - 入口: コマンドリファレンスの索引、`exec-operation-guide`、`register-operation-guide`（登録簿の運用ガイド）、`ryu-guide`。
  - 型の 1 組: CDFD の rulebook・recipe・template・sample（`cdfd-rulebook`・`cdfd-recipe`・`cdfd-template` と、対応する sample 1 件）。
  - 残り 2 件: 英語版がまだ無い rulebook のうち、よく使われる 2 件を選び、選んだ理由を対応結果に書く。
- 訳語は用語集（`gl-*.yaml` の `englishName`）と、PJR-PSFY で作った翻訳の決まりに従う。用語集に無い語が要るときは、訳さずに対応結果に挙げる（用語集を変えるのは別の項目）。
- PJR-PSFY で作った構造の検査が、10 件すべてで通る。
- rulebook の必須・禁止・推奨の強さ（must・must not・should など）が原文と変わっていないことを、訳した agent とは別の agent（reporter でよい）が 1 文ずつ突き合わせ、結果を対応結果に書く。
- 文書サイト（`docs:build`）で英語版が読めることは、親の検証で確かめる。
- 訳の質は indie が確かめる。この項目の完了は、確かめる材料（10 件の一覧と、迷った訳の一覧）がそろったことで判断する。
- 原文（日本語）は変えない。範囲の外の文書と保護された設定は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                            | 担当                      | 状態 | メモ                                                                    |
| --- | ----------------------------------------------- | ------------------------- | ---- | ----------------------------------------------------------------------- |
| 1   | 残り 2 件の rulebook を選ぶ                     | DEV                       | done | `sch-rulebook`・`sld-rulebook`                                          |
| 2   | 10 件を英語に訳し、`translated_from` を記録する | DEV                       | done | -                                                                       |
| 3   | 10 件の構造の検査・整形・lint を通す            | DEV                       | done | error 0 件                                                              |
| 4   | 迷った訳と、用語集に無い語の一覧を作る          | DEV                       | done | 対応結果に記載                                                          |
| 5   | 規則の強さを 1 文ずつ原文と突き合わせる         | reporter または別の agent | open | 訳した agent とは別の agent が行う決まりのため、executor は行っていない |
| 6   | `docs:build` で英語版が読めることを確かめる     | 親の検証                  | open | executor の範囲の外。親の検証で行う                                     |

## 5. 対応結果

### 5.1. 訳した 10 件

いずれも `cli:docs/en/specdojo/` の下に、原文と同じ相対パス・同じ `specdojo.id` で置いた。`status` は人が確かめる前のため `draft` とした。原文は変えていない。

| No  | 区分              | 英語版                               |
| --- | ----------------- | ------------------------------------ |
| 1   | 入口              | `references/command-reference.md`    |
| 2   | 入口              | `guides/exec-operation-guide.md`     |
| 3   | 入口              | `guides/register-operation-guide.md` |
| 4   | 入口              | `guides/ryu-guide.md`                |
| 5   | CDFD の型         | `rulebooks/cdfd-rulebook.md`         |
| 6   | CDFD の型         | `recipes/cdfd-recipe.md`             |
| 7   | CDFD の型         | `templates/cdfd-template.md`         |
| 8   | CDFD の型         | `samples/cdfd-sample.md`             |
| 9   | よく使う rulebook | `rulebooks/sch-rulebook.md`          |
| 10  | よく使う rulebook | `rulebooks/sld-rulebook.md`          |

9 と 10 は、英語版の無い rulebook のうち、参照の出現数が多い順に 2 件を選んだ（`sch-rulebook` 228 件、`sld-rulebook` 215 件。次は `dct-rulebook` 173 件、`bps-rulebook` 151 件）。`cli:docs/ja` と `docs/ja/projects/prj-0001`（`runs` と `project-register` を除く）の Markdown と YAML で、`specdojo:<name>-rulebook` の出現を数えた。

### 5.2. 検査の結果

- 構造の検査は、10 件とも error 0 件で、版の記録も今の原文と一致した。CLI の直接の実行は承認待ちになったため、同じ検査を呼ぶ `cli:tests/docs/specdojo/translations.test.ts` で確かめた。
- 同じテストに、今の原文から訳した英語版に構造の error があれば失敗する確認を加えた。
- 用語の警告は残っている。CDFD の「完了条件」「完了」と `ryu-guide` の「タスクの目的」は、用語集の語と意味が違うため、別の訳にした（「迷った訳」の一覧）。

### 5.3. 用語集に無く、訳さずに残した語

- プロセス領域（CDFD の 4 件）: 見出しと本文に日本語のまま残した。候補は process area。
- 守破離・守・破・離（`ryu-guide`）: 日本語のまま残した。候補は Shu-Ha-Ri。

### 5.4. 迷った訳

| 原文                       | 今の訳                                             | 迷った点                                                                                        | 文書                                                                 |
| -------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 完了条件                   | completion condition                               | 用語集の done criteria はタスク・成果物の条件を指す。ここは業務プロセスが終わる条件のため分けた | CDFD の 4 件                                                         |
| 完了                       | completion など                                    | 用語集の done は状態の名前。ここは業務の完了を指す                                              | `cdfd-sample`                                                        |
| タスクの目的               | purpose of the task                                | 用語集の intent ではなく、一般の「目的」と読んだ                                                | `ryu-guide`                                                          |
| 流・技・技のガイド         | Ryu・Waza・Waza Guide                              | 既にある英語の `pjr-rulebook` は `ryu-guide` を Practice Guide と表示しており、そろっていない   | `ryu-guide`                                                          |
| 必須性・選択               | requirement level・Selectable                      | Optional では「任意」と区別できない                                                             | CDFD の 4 件                                                         |
| 受け渡し                   | handover                                           | 引き継ぎの handoff と分けた                                                                     | CDFD の 4 件                                                         |
| 全体概要                   | CDFD overview                                      | 何の全体かを補った                                                                              | CDFD の 4 件                                                         |
| 起点イベント               | starting event                                     | trigger とする案もある                                                                          | CDFD の 4 件                                                         |
| 縦の線                     | vertical line                                      | UML の lifeline とする案もある                                                                  | CDFD の 4 件                                                         |
| 確定                       | settle                                             | finalize・confirm とする案もある                                                                | CDFD の 4 件・運用ガイド 2 件・`ryu-guide`・`sld-rulebook`           |
| 商品台帳                   | product ledger                                     | 図の識別子は `product_master`                                                                   | `cdfd-sample`                                                        |
| 店主代表                   | shop owner representative                          | 用語集に従ったが、既にある英語版には別の訳がある                                                | `cdfd-sample`・`cdfd-rulebook`                                       |
| 記帳                       | record-keeping（名詞）・record（動詞）             | 名詞は用語集に従い、動詞は読みやすさから record とした                                          | 運用ガイド 2 件                                                      |
| 保管場所一覧・保管場所定義 | Storage Location List・Storage Location Definition | 二つの区別が英語で伝わるか                                                                      | `sld-rulebook`                                                       |
| 削除可否の区分             | Not deletable・Conditionally deletable・Deletable  | 区分名として自然か                                                                              | `sld-rulebook`                                                       |
| 論点                       | point at issue                                     | issue は登録項目の種別と紛れる                                                                  | `cdfd-rulebook`・`cdfd-template`・`sld-rulebook`・`ryu-guide`        |
| PO 留保事項                | matters reserved for the PO                        | 直訳に近い                                                                                      | `register-operation-guide`                                           |
| 雛形                       | skeleton・template                                 | 型の template と紛れる所は skeleton とした                                                      | `exec-operation-guide`・`ryu-guide`・`cdfd-rulebook`・`sld-rulebook` |

### 5.5. 残っていること

- 規則の強さの突き合わせは、まだ行っていない。訳した agent とは別の agent が行い、結果をここに書く。
- `docs:build` で英語版が読めることは、まだ確かめていない。
- 訳の質と、上の二つの一覧の判断は indie が行う。
- `references/command-reference.md` の節へのリンクは、リンク先に英語版が無いため日本語の見出しを指す。リンク先を訳すときに直す。

### 5.6. CHANGELOG に書く事項

- Added: 文書と型の英語版 10 件（コマンドリファレンスの索引、exec と登録簿の運用ガイド、`ryu-guide`、CDFD の rulebook・recipe・template・sample、`sch-rulebook`、`sld-rulebook`）を追加した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 起票の元（文書と型の英語化）
- [[prj-0001:pjr-psfy-i18n-docs-glossary-check]]: 翻訳の決まりと構造の検査
- [[specdojo:translation-standard]]: 訳し方の決まり
- [[gl-kata]]: 型の用語（用語集）
