---
specdojo:
  id: prj-0001:pjr-jnat-i18n-draft-translate-12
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
  registered_at: "2026-12-22T22:40:53Z"
  completed_at: "2026-12-23T06:53:57Z"
  conclusion: 第 12 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-JNAT draft の文書と型を英訳する（第 12 組／18）

## 1. 概要

draft の英訳のうち第 12 組の 12 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 12 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/samples/opr-incident-sample.md`
  - `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/opr-index-sample.md`
  - `cli:docs/en/specdojo/samples/opr-monitoring-sample.md`
  - `cli:docs/en/specdojo/samples/opr-support-sample.md`
  - `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`
  - `cli:docs/en/specdojo/samples/otp-sample.md`
  - `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/otp-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-orchestrator-playbook-sample.md`
  - `cli:docs/en/specdojo/templates/pm-orchestrator-playbook-template.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当       | 状態 | メモ                                                                             |
| --- | -------------------------------- | ---------- | ---- | -------------------------------------------------------------------------------- |
| 1   | 12 件の英訳                      | DEV (opus) | done | 完了条件の 12 件を新しく作った                                                   |
| 2   | 訳語・章名・訳し残しの確認と記録 | DEV (opus) | done | 用語集に無い語と、英語版のない参照先を対応結果に記録                             |
| 3   | 整形・Markdown lint              | DEV (opus) | done | 12 件に Prettier と `markdownlint` を流した                                      |
| 4   | 構造の検査                       | DEV (opus) | open | executor は `translation-structure` を流せない。親の検証と orchestrator に任せる |

## 5. 対応結果

### 5.1. 実施内容

- 完了条件の 12 件を英訳した。`status` は draft、`translated_from` の `source_hash` は今の原文の SHA-256 である。
- 日本語は残っていない（ひらがな・カタカナ・漢字・全角記号を検索して 0 件）。
- 構造は手元の代わりの確認として、行数の差が `translated_from` の追加と英語名の行の省略の分だけであることと、wikilink の ID の並びが原文と同じことを確かめた（wikilink は、下の「英語版のない参照先」に関わる 7 件が対象）。
- 日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、設定は変えていない。

### 5.2. 用語集に無い語

次の表は用語集への追加の候補であり、訳語の正本ではない。`opr` は運用手順の 5 件、`otp` は運用切替計画の 4 件、`playbook` は運用メモの 3 件を指す。

| 語                                 | 訳                                                                         | 場所         |
| ---------------------------------- | -------------------------------------------------------------------------- | ------------ |
| 分冊                               | separate volume                                                            | `opr`・`otp` |
| 切り分け                           | isolation                                                                  | `opr`・`otp` |
| 初動                               | initial action                                                             | `opr`・`otp` |
| 暫定対応 / 恒久対応                | interim response / permanent response                                      | `opr`        |
| 誤検知                             | false positive                                                             | `opr`        |
| 死活（の監視）                     | liveness (monitoring)                                                      | `opr`        |
| 再実行 / 再取得                    | rerun / new capture                                                        | `opr`        |
| 復元演習                           | restoration drill                                                          | `opr`        |
| 棚卸し（アカウント）               | account inventory                                                          | `opr`        |
| 権限区分（店番・運用・保守・管理） | permission category (shopkeeping, operations, maintenance, administration) | `opr`        |
| 緊急権限                           | emergency permissions                                                      | `opr`        |
| 紙の販売控え                       | paper shop copies of sales（2 回目以降は paper shop copies）               | `opr`        |
| つけの新規記録 / つけの返済        | new credit entries / credit repayments                                     | `opr`        |
| 連絡帳                             | contact notebook                                                           | `opr`        |
| 課題管理                           | issue management                                                           | `opr`        |
| 運用切替計画                       | Operations Transition Plan                                                 | `otp`        |
| 初期増員体制                       | initial reinforced staffing                                                | `otp`        |
| 当番・当番表                       | on duty・duty roster                                                       | `otp`        |
| 正本切替                           | switch of the authoritative source                                         | `otp`        |
| 並行記録                           | parallel recording                                                         | `otp`        |
| 店番メモ                           | shopkeeping memo                                                           | `otp`        |
| 問合せ記録                         | inquiry record                                                             | `opr`・`otp` |
| ハイパーケア終了報告               | hypercare end report                                                       | `otp`        |
| 運用メモ（オーケストレーター）     | playbook                                                                   | `playbook`   |
| 本体（指示の本文）                 | core instructions                                                          | `playbook`   |
| 回避策                             | workaround                                                                 | `playbook`   |
| 落とし穴                           | pitfall                                                                    | `playbook`   |
| 癖                                 | quirk                                                                      | `playbook`   |

「照合」は、紙の控えや復元したデータとシステムの記録を突き合わせる業務では reconciliation、記録や条件を比べるだけのところでは compare とした。前者は英語版の `cbt-policy-sample.md` が引く章名に合わせた。

### 5.3. 英語版のない参照先

次の参照先は、この worktree に英語版がない。ID は原文のまま保ち、表示名は英語版の成果物リファレンスの名前に合わせた。英語版ができた時に、表示名と章名を照合し直す。

| ID                                        | 参照する文書                                                                         | 照合し直す章名・内容                          |
| ----------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------- |
| `specdojo:opd-index-sample`               | `opr` の sample 4 件                                                                 | 問い合わせ運用方針（inquiry handling policy） |
| `specdojo:opd-monitoring-sample`          | `opr-index-sample.md`・`opr-monitoring-sample.md`                                    | なし（表示名だけ）                            |
| `specdojo:opd-incident-management-sample` | `opr-incident-sample.md`・`opr-index-sample.md`・`opr-monitoring-sample.md`          | なし（表示名だけ）                            |
| `specdojo:opd-access-control-sample`      | `opr-incident-sample.md`・`opr-index-sample.md`                                      | 権限区分の名前と、できる操作・できない操作    |
| `specdojo:opr-access-control-sample`      | `opr-incident-sample.md`・`opr-index-sample.md`・`opr-support-sample.md`             | 緊急停止・緊急権限の手順の名前                |
| `specdojo:opr-backup-restore-sample`      | `opr-index-sample.md`                                                                | “Restoration”、“Drill”                        |
| `specdojo:opr-batch-sample`               | `opr-incident-sample.md`・`opr-index-sample.md`・`opr-monitoring-sample.md`          | なし（表示名だけ）                            |
| `specdojo:opr-change-sample`              | `opr-index-sample.md`・`opr-support-sample.md`・`pm-orchestrator-playbook-sample.md` | なし（表示名だけ）                            |

`specdojo:opr-rulebook` の英語版もない。`opr` の sample の章名は、できた時に照合し直す。

### 5.4. 原文の側の論点

- `otp-rulebook.md` の「日本語の表示名は H1 に書く」は言語に依る決まりである。訳は原文のとおり Japanese display name とした。

### 5.5. 申し送り

- 構造の検査（`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は executor の環境で流せなかった。親の検証と orchestrator に任せる。
- 一時ファイル `tmp/jnat/terms.mjs`（project の worktree、commit の対象外）は、削除が許可されず残っている。

## 6. 関連ドキュメント

- [[prj-0001:pjr-yqzp-i18n-draft-review-12|draft の英語版を別の agent がレビューする（第 12 組／18）]]
- [[specdojo:translation-standard|翻訳標準]]
