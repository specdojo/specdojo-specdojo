---
specdojo:
  id: prj-0001:pjr-c73q-i18n-draft-translate-10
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
  registered_at: "2026-12-22T22:40:43Z"
  completed_at: "2026-12-23T06:52:46Z"
  conclusion: 第 10 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-C73Q draft の文書と型を英訳する（第 10 組／18）

## 1. 概要

draft の英訳のうち第 10 組の 18 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 18 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/recipes/mtp-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`
  - `cli:docs/en/specdojo/samples/mtp-sample.md`
  - `cli:docs/en/specdojo/templates/mtp-template.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-availability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-operations-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-performance-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                                    | 担当         | 状態 | メモ                                           |
| --- | ----------------------------------------------------------------------- | ------------ | ---- | ---------------------------------------------- |
| 1   | 翻訳標準・用語集・既存の英訳を確かめ、18 件の訳語をそろえる             | DEV          | done | -                                              |
| 2   | 18 件を英訳し、原文と突き合わせて直す                                   | DEV          | done | 移行テスト計画 4 件、非機能要件 14 件          |
| 3   | 整形し、見出し・表・箇条書きの数、`source_hash`、日本語の残りを確かめる | DEV          | done | -                                              |
| 4   | 構造の検査と lint、用語の警告の確認                                     | orchestrator | open | 親の検証（`cli:test-docs` など）と合わせて行う |

## 5. 対応結果

- 完了条件に挙げた 18 件の英語版を作った。`status` は draft、`specdojo.id` は原文と同じで、`translated_from` に原文の `source_hash` と日付 2026-12-23 を入れた。日本語の原文と範囲の外の文書は変えていない。一時ファイルは残していない。
- 日本語を残した箇所は無い。型が決める列名（`要件ID`・`基準` など）と要件 ID の `<連番>` も、英語版の完成例の列名に合わせて英語にした。英語版の型と完成例で列名を一致させるためである。
- 原文の題名のすぐ下にある英語名の行は、翻訳標準と既存の英訳に合わせて省いた。
- 構造の検査（`translation-structure`）は、この実行環境では承認が要るため流せなかった。見出し・表の行・箇条書きの数が原文と一致することだけを、数えて確かめた。

用語集に無い語は次のとおり訳した。

| 語                         | 訳                                            | 場所                         |
| -------------------------- | --------------------------------------------- | ---------------------------- |
| 差異／差分                 | discrepancy／difference                       | `mtp-*`                      |
| 許容差・期待値             | tolerance・expected value                     | `mtp-*`                      |
| 合否基準・判定者           | pass/fail criteria・judged by                 | `mtp-*`、`nfr-*`             |
| 転記用の表                 | copying sheet                                 | `mtp-sample`                 |
| 停止許容時間・許容停止時間 | allowable downtime                            | `mtp-*`、`nfr-*`             |
| 切り分け・一次切り分け     | isolation・first isolation                    | `nfr-maintainability-*` など |
| 切り戻し                   | rollback                                      | `nfr-maintainability-*`      |
| 稼働率・冗長化             | operating rate・redundancy                    | `nfr-availability-*`         |
| 死活監視                   | liveness monitoring                           | `nfr-operations-sample` など |
| 通信断・瞬断               | loss of communication・momentary interruption | `nfr-*` の完成例             |
| 整合性境界・整合性チェック | consistency boundary・consistency check       | `nfr-integrity-*`            |
| 監査証跡・監査ログ         | audit trail・audit log                        | `nfr-integrity-*`            |
| 改ざん検知                 | detection of tampering                        | `nfr-integrity-*`            |
| 会計確定                   | checkout finalization                         | `nfr-*` の完成例             |
| 紙の販売控え               | paper shop copy of the sale                   | `nfr-*` の完成例             |
| 訓練・演習                 | drill                                         | `nfr-*`                      |
| 青色申告                   | blue-form tax return                          | `nfr-integrity-sample`       |

英語版がまだ無い参照先は次のとおり。表示名は仮の訳なので、英語版ができたら題名と照らす。

- `mip-index-sample`、`opd-index-sample`、`opd-monitoring-sample`、`opd-incident-management-sample`
- `opr-incident-sample`、`opr-backup-restore-sample`、`opr-monitoring-sample`、`opr-change-sample`
- `sac-sample`、`nfr-security-safety-sample`、`nfr-usability-sample`
- 章の名前を挙げているのは `opr-incident-sample` の「停止・切替とロールバックの判断」だけで、`nfr-availability-sample` で “Decisions on stopping, switching, and rollback” と訳した。

原文で気付いた点が 2 つある。原文は変えず、訳は原文のままにした。

- `nfr-integrity-sample` は ACD-D03 を「前提条件」と呼ぶが、参照先と `nfr-reliability-sample` では依存関係である。
- `nfr-operations-rulebook` と `nfr-performance-rulebook` は、完成例が本文要件の章に揃っていないと書いているが、今の完成例は揃って見える。

## 6. 関連ドキュメント

- 根拠: [[specdojo:translation-standard]]
- 追跡先: [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]
