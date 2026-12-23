---
specdojo:
  id: prj-0001:pjr-h4wb-i18n-draft-translate-11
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
  registered_at: "2026-12-22T22:40:48Z"
  completed_at: "2026-12-23T06:53:23Z"
  conclusion: 第 11 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-H4WB draft の文書と型を英訳する（第 11 組／18）

## 1. 概要

draft の英訳のうち第 11 組の 16 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 16 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-usability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/opd-rulebook.md`
  - `cli:docs/en/specdojo/samples/opd-access-control-sample.md`
  - `cli:docs/en/specdojo/samples/opd-incident-management-sample.md`
  - `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/opd-index-sample.md`
  - `cli:docs/en/specdojo/samples/opd-monitoring-sample.md`
  - `cli:docs/en/specdojo/rulebooks/opr-rulebook.md`
  - `cli:docs/en/specdojo/templates/opr-template.md`
  - `cli:docs/en/specdojo/samples/opr-access-control-sample.md`
  - `cli:docs/en/specdojo/samples/opr-backup-restore-sample.md`
  - `cli:docs/en/specdojo/samples/opr-batch-sample.md`
  - `cli:docs/en/specdojo/samples/opr-change-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                       |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 第 11 組の 16 件を英訳する                   | DEV  | done | `cli:docs/en/specdojo/` に rulebook 5 件・sample 10 件・template 1 件を新規作成            |
| 2   | 原文との構造・リンク・日本語の残りを照合する | DEV  | done | 見出し・表の行・リンクのある行の数を grep で照合し、全件一致。構造の検査は親の検証に任せる |

## 5. 対応結果

完了条件の 16 件の英語版を、`status: draft` で `cli:docs/en/specdojo/` に作り、prettier で整形した。`specdojo-docs-lint` は executor から起動できなかったため、構造の error と用語の warning は確かめていない。error は親の検証の `test:docs`、用語の warning は orchestrator が確かめる。

### 5.1. 日本語を残した箇所

- `opr-rulebook` の「File naming and IDs」のファイル名 2 つ（`運用手順.md`・`運用手順-障害対応.md`）だけに残した。日本語ファイル名を使う場合の実例であり、英語の説明を添えた。
- rulebook がバッククォートで示す表の列名と定型句（`内容`、`本書の範囲外` など）は、英語の template・sample の列名や記入文と一致させるため、英語にした。

### 5.2. 用語集に無い語

| 語                                 | 訳                                                                          | 場所                                         |
| ---------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------- |
| 認可逸脱 / アクセス主体            | authorization breach / access subject                                       | `nfr-security-safety-rulebook`               |
| 例外運用 / 代替統制                | exception management / compensating control                                 | `nfr-security-safety` の rulebook・sample    |
| 棚卸し（権限）                     | account audit                                                               | `nfr-security-safety`・`opd`・`opr` の各文書 |
| 緊急権限                           | emergency access                                                            | 同上                                         |
| 権限区分（店番・管理・運用・保守） | permission category（shopkeeping・administration・operations・maintenance） | 権限・アカウントの sample                    |
| 付与 / 剥奪                        | granting / revocation                                                       | `opd`・`opr` の各文書                        |
| 補足 / 具体化（差分の種類）        | addition / elaboration                                                      | `opd` の各文書                               |
| 責任分界 / 当番                    | responsibility boundaries / on-call duty                                    | `opd-index` の rulebook・sample              |
| 初動 / 一次連絡                    | first response / initial contact                                            | `opd`・`opr` の各文書                        |
| 切り分け                           | isolating the cause                                                         | 同上                                         |
| 一次対応 / 暫定対応 / 恒久対応     | first-line / provisional / permanent handling                               | `opr` の各文書                               |
| 死活（の監視）                     | up/down status（monitoring）                                                | `opd-index`・`opd-monitoring` の sample      |
| 誤検知                             | false detection                                                             | `opd-monitoring`・`opr` の各文書             |
| 周知                               | announcement                                                                | `opd-incident-management` ほか               |
| 紙の販売控え / 紙の控え            | paper shop copy / paper copy                                                | `opd`・`opr` の sample                       |
| 連絡帳 / 点検ノート                | message book / inspection notebook                                          | 同上                                         |
| 開店前点検 / 月次点検              | pre-opening inspection / monthly inspection                                 | 同上                                         |
| 夜間バックアップ / 世代 / 取得日   | nightly backup / generation / backup date                                   | `opr-backup-restore`・`opr-batch` の sample  |
| 復元演習                           | restoration drill                                                           | 同上                                         |
| 上限到達 / 見送り（再実行）        | limit reached / skip                                                        | `opr-batch-sample`                           |
| 習熟時間 / 誤操作率                | time to proficiency / operation error rate                                  | `nfr-usability` の rulebook・sample          |

「見送り」は、その取得日の取得をやめる意味で、後で行う意味が無いため、翻訳標準の `defer` ではなく `skip` とした。

### 5.3. 英語版がまだ無い参照先

次の文書の英語版を作るときは、見出しをこの訳に合わせるか、違う訳にした場合はこの組の参照を直す。

| 参照先                                                                                                                                                     | 参照に使った章の名前                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `nfr-index-rulebook`                                                                                                                                       | “Links to related documents”                                                                                         |
| `opr-index-sample`                                                                                                                                         | “Batch re-execution and handling of failures”。ほかの章は引用符なしで、`opr-template` の英語の見出しに合わせて呼んだ |
| `nfr-index-sample`・`nfr-availability-sample`・`nfr-operations-sample`・`opr-incident-sample`・`opr-monitoring-sample`・`opr-support-sample`・`uis-sample` | 章の名前は挙げていない（表示名または ID だけ）                                                                       |

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]: 訳の決まり
- [[prj-0001:pjr-jnat-i18n-draft-translate-12|第 12 組の英訳]]: `opr` の残りの文書の見出しと訳語をそろえる相手
