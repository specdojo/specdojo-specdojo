---
specdojo:
  id: prj-0001:pjr-18qb-i18n-draft-review-11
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
  registered_at: "2026-12-22T22:42:21Z"
  completed_at: "2026-12-23T06:53:40Z"
  conclusion: 第 11 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-18QB draft の英語版を別の agent がレビューする（第 11 組／18）

## 1. 概要

opus が訳した第 11 組の 16 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 11 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 16 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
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
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                                                |
| --- | ---------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------- |
| 1   | 16 件を原文と 1 文ずつ（表はセルごと）照合して直す         | DEV  | done | 1 回目の試行は 2 件の途中で利用上限により中断。再開後に 16 件すべてを照合し直した   |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す       | DEV  | done | 直した箇所は「対応結果」の表と件数のとおり                                          |
| 3   | 日本語の残り・章の名前・訳語（用語集・翻訳標準）を確かめる | DEV  | done | 責任分界・一次対応の訳語と、運用手順の見出しを直した                                |
| 4   | 決まりの案と原文の側の食い違いを書く                       | DEV  | done | 「決まりの案」「原文の側の食い違い」に記載                                          |
| 5   | 整形と、構造の検査・lint                                   | DEV  | done | Prettier は 16 件に実行済み。構造の検査と lint は親の検証に任せた（申し送りに記載） |

## 5. 対応結果

### 5.1. 実施範囲

完了条件の 16 件すべてについて、日本語の原文と英語版の全文を 1 文ずつ（表はセルごとに）照合し、続けて英語だけで通読した。図とコードブロックは 16 件のどれにもない。直した箇所は原文と照合し直した。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、保護された設定、範囲の外の文書は変えていない。一時ファイルは作っていない。

以下のパスは `cli:docs/en/specdojo/` からの相対パスである。変更がなかったのは `rulebooks/nfr-usability-rulebook.md` の 1 件で、残りの 15 件を変更した。

### 5.2. 意味・強さ・範囲の誤り

| 文書                                   | 原文（場所・抜粋）                                                | 直す前                                                                       | 直した訳                                                                                       | 種類                                 |
| -------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| `samples/nfr-usability-sample.md`      | `nfr-usb-001` 介助なしで会計確定まで終えた被験者数                | participants who got as far as finalizing the checkout without help          | participants who finished through finalizing the checkout without help                         | 動作（到達ではなく完了）             |
| `samples/nfr-usability-sample.md`      | `nfr-usb-006` 対象画面の外の業務のため                            | because it is an operation outside the target screens                        | because it is a business operation outside the target screens                                  | 意味（操作ではなく業務）             |
| `rulebooks/opd-rulebook.md`            | 全体方針 分冊しない運用ドメインは `opd-index` に書く              | Write operations domains that are not separated in `opd-index`.              | For operations domains that are not separated, write them in `opd-index`.                      | 範囲（書く場所の係り先）             |
| `rulebooks/opd-rulebook.md`            | ファイル命名・ID規則 配置は `opd-index` と同じく                  | As for `opd-index`, the recommended location                                 | As with `opd-index`, the recommended location                                                  | 意味（「について」ではなく「同じ」） |
| `samples/opd-access-control-sample.md` | 緊急権限 延長 1 回だけ 24 時間延ばせる                            | the `PO` may extend it once by 24 hours                                      | the `PO` may extend it by 24 hours, only once                                                  | 数値（上限が 1 回であること）        |
| `samples/opd-index-sample.md`          | 変更管理 変更の種類ごとに承認が要るかと、戻す条件を示す           | shows who approves each type of change, and the conditions for reverting it  | shows, for each type of change, whether approval is needed and the conditions for reverting it | 意味（承認者ではなく承認の要否）     |
| `samples/opd-index-sample.md`          | バックアップ・リストア方針 締め直しを待たず                       | without waiting for the closing to be done                                   | without waiting for the closing to be redone                                                   | 動作（やり直しの抜け）               |
| `samples/opd-monitoring-sample.md`     | 測定元と通知の手段 何から測り                                     | elaborates what is measured                                                  | elaborates what the measurement is taken from                                                  | 意味（測る対象ではなく測定元）       |
| `samples/opr-batch-sample.md`          | 障害対応手順 開店前に締め直した記録と比べる。締め直せなければ     | the record of the closing done before opening. If the closing cannot be done | the record of the closing redone before opening. If the closing cannot be redone               | 動作（やり直しの抜け）               |
| `samples/opr-batch-sample.md`          | 再実行の前提の確認 データ不整合の可能性がない                     | Data inconsistency is not possible                                           | There is no possible data inconsistency                                                        | 強さ（不可能の断定になっていた）     |
| `samples/opr-batch-sample.md`          | 再実行上限と上限到達時 `opr-index` の「バッチ再実行・失敗時対応」 | “Batch re-execution and handling of failures” of `opr-index`                 | “Batch reruns and handling of failures” of `opr-index`                                         | 章の名前（参照先の英語の見出し）     |

### 5.3. 訳語と見出しの直し

用語集と、参照先の英語版の見出しに合わせた直しである。

| 対象                                                                                                                                                      | 原文                                                                                                               | 直す前                                                                                                                                                                            | 直した訳                                                                                                                                                                           | 根拠                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `rulebooks/opd-rulebook.md`、`rulebooks/opd-index-rulebook.md`、`samples/opd-index-sample.md`、`opd-access-control-sample.md`、`opd-monitoring-sample.md` | 責任分界、体制・責任分界                                                                                           | responsibility boundaries、Organization and responsibility boundaries                                                                                                             | demarcation of responsibilities、Organization and demarcation of responsibilities                                                                                                  | 用語集（型の記述）の `englishName`。`responsibility boundary` は別の語「責任境界」の訳                              |
| `rulebooks/opr-rulebook.md`、`templates/opr-template.md`、`samples/opr-*.md` の 4 件                                                                      | 一次対応、問い合わせ一次対応手順                                                                                   | First-line handling、First-line inquiry handling procedure                                                                                                                        | First response、First-response procedures for inquiries                                                                                                                            | 用語集（型の記述）の `englishName`                                                                                  |
| OPD の 3 件（`opd-index-rulebook.md`、`opd-index-sample.md`、`opd-monitoring-sample.md`）と OPR の 4 件（rulebook、template、backup-restore、batch）      | 初動、初動目標                                                                                                     | first response、First response target                                                                                                                                             | initial response、Initial response target                                                                                                                                          | 一次対応を first response にしたため、同じ表・同じ文に並ぶ初動と訳し分けた（_ASSUMPTION_: 初動は用語集に無い）      |
| `templates/opr-template.md` と `samples/opr-*.md` の 4 件の見出し、`rulebooks/opr-rulebook.md` の記述ガイドの節名                                         | 障害対応手順、アラート対応手順、バックアップ確認・リストア手順、バッチ再実行・失敗時対応、アカウント付与・剥奪手順 | Incident response procedure、Alert handling procedure、Backup check and restore procedure、Batch re-execution and handling of failures、Account granting and revocation procedure | Incident response procedures、Alert handling procedures、Backup check and restore procedures、Batch reruns and handling of failures、Procedures for granting and revoking accounts | 同じ template から作る別の組の英語版（`opr-index-sample.md`、`opr-incident-sample.md` など 4 件）の見出しに合わせた |
| `samples/opr-batch-sample.md` の全文と H1、`rulebooks/opr-rulebook.md`、`templates/opr-template.md`、`samples/opr-backup-restore-sample.md`               | 再実行                                                                                                             | re-execution、re-execute、Operations Procedure (Batch Re-Execution)                                                                                                               | rerun、Operations Procedure (Batch Reruns)                                                                                                                                         | 見出しの語と本文の語をそろえた。H1 は `opr-index-sample.md` の wikilink の表示名と同じになった                      |

### 5.4. 読みやすさだけの直しの件数

| 文書                                        | 件数 |
| ------------------------------------------- | ---- |
| `rulebooks/nfr-security-safety-rulebook.md` | 0    |
| `samples/nfr-security-safety-sample.md`     | 0    |
| `rulebooks/nfr-usability-rulebook.md`       | 0    |
| `samples/nfr-usability-sample.md`           | 0    |
| `rulebooks/opd-rulebook.md`                 | 1    |
| `samples/opd-access-control-sample.md`      | 6    |
| `samples/opd-incident-management-sample.md` | 2    |
| `rulebooks/opd-index-rulebook.md`           | 1    |
| `samples/opd-index-sample.md`               | 2    |
| `samples/opd-monitoring-sample.md`          | 0    |
| `rulebooks/opr-rulebook.md`                 | 1    |
| `templates/opr-template.md`                 | 0    |
| `samples/opr-access-control-sample.md`      | 1    |
| `samples/opr-backup-restore-sample.md`      | 2    |
| `samples/opr-batch-sample.md`               | 0    |
| `samples/opr-change-sample.md`              | 2    |

`nfr-security-safety` の 2 件の 0 件は、再開後の件数である。1 回目の試行が rulebook の 8 行と sample の 1 行を直しており、再開後の全文の照合ではその結果に直す箇所がなかった。1 回目の直しの扱いは「申し送り」に書く。

### 5.5. 確かめた結果

- 日本語の残り: 16 件に日本語は残っていない。`rulebooks/opr-rulebook.md` のファイル名の例（バッククォートの中の値）だけは、翻訳標準の「訳さないもの」に従って日本語のまま英語の説明を添えてある。
- 章の名前: 16 件が名前を挙げる章を、英語版のある参照先の見出しと照合した。`nfr-index-rulebook.md` の “Links to related documents”、`cbt-contracts-sample.md` の “Quality of service”、`cbt-policy-sample.md` の “What people check”、`opd-index-sample.md` の各章、`opr-backup-restore-sample.md` の “Restoration”、`opr-change-sample.md` の変更種別 “Update of the app version” は一致する。食い違っていた `opr-index-sample.md` の “Batch reruns and handling of failures” は直した。
- wikilink の表示名: 参照先の英語版の H1 と照合し、食い違いはなかった。
- 規則の強さ: 必須・禁止・推奨・任意の訳し分けに誤りはなかった。

### 5.6. 決まりの案

2 件以上の文書にあった同じ種類の誤りから、次の案を出す。翻訳標準と用語集は変えていない。

- 翻訳標準の「強さと言い回し」に「〜し直す（締め直す・取り直す・やり直す）」を足す。訳は `redo`・`re-`・`again` などとし、やり直しであることを落とさない。`opd-index-sample.md` と `opr-batch-sample.md` で「締め直し」が `done` になっていた。
- 用語集（型の記述）の「責任分界」に、「責任境界（`responsibility boundary`）と訳し分ける」という注記を足す。OPD の 5 件で取り違えていた。
- 用語集（型の記述）に「初動」（`initial response`）を足し、「一次対応」（`first response`）と訳し分ける。OPR の作成ルールと template では、同じ表に「初動目標」と「一次対応」が並ぶ。
- 用語集（型の記述）に、運用の語を足す。この組と、別の組が訳した `opr-index-sample.md` などで訳が割れている。この組 / 別の組の順に、棚卸しは account audit / account inventory、緊急権限は emergency access / emergency permissions、取得日は backup date / capture date、誤検知は false detection / false positive、暫定対応は provisional handling / interim response、死活は up/down status / liveness、連絡帳は message book / contact notebook、分冊は separate document / separate volume、閉店は closing time / close of business、アカウントの停止は suspend / deactivate である。
- 翻訳標準の「変えない構造と検査」か運用ルールに、「同じ template から作る文書の見出しは、template の英語版の見出しと同じ文字列にする」を足す。OPR の完成例 7 件のうち、この組の 4 件と別の組の 3 件で見出しが違っていた。

### 5.7. 原文の側の食い違い

直さずに一覧にする。

- `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md` の「ファイル命名・ID規則」は、`specdojo:docs-structure-guide` の表示名を「ドキュメント構造ガイド」と書く。`opd-rulebook.md` と `opd-index-rulebook.md` は同じ ID を「ドキュメント構成ガイド」と書く。
- `cli:docs/ja/specdojo/samples/opd-index-sample.md` の「変更管理」の導入文は「承認が要るか」を示すと書くが、表の列は「承認者」で、どの行にも承認者がある。
- `cli:docs/ja/specdojo/samples/opr-access-control-sample.md`・`opr-backup-restore-sample.md`・`opr-batch-sample.md` は「夜間バックアップ」と書き、`opd-index-sample.md`・`opd-monitoring-sample.md` は同じ監視対象を「閉店後のバックアップ」と書く。

### 5.8. 申し送り

- 1 回目の試行が直した `rulebooks/nfr-security-safety-rulebook.md`（8 行）と `samples/nfr-security-safety-sample.md`（1 行）は、直す前の文面をこの実行から読めなかった（product リポジトリの `git diff` は executor に許可されていない）。このため、この 2 件の原文・直す前・直した訳の対比を表に書けていない。今の文面は原文と全文を照合し直し、誤りがないことを確かめた。今の文面から読み取れる 1 回目の直しは、「認可逸脱」の `Authorization deviation`（用語集の「逸脱」）、「権限外」の `without permission`、「つけ」の `sales on credit` である。直す前の文面は、orchestrator が cli の `git diff` で確かめる。
- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は、親の検証（`cli:test-docs`、`cli:lint-md-changed`、`cli:lint-fm-changed`）に任せた。executor は 16 件に Prettier だけを実行した。用語の警告の一覧は orchestrator が流して見る。
- OPR の見出しのうち「手順適用範囲・前提」は、この組が “Scope of application and premises of the procedures”、別の組の 4 件（`opr-index-sample.md`、`opr-incident-sample.md`、`opr-monitoring-sample.md`、`opr-support-sample.md`）が “Scope and premises of the procedures” のままである。用語集の「適用範囲」は `scope of application` なので、この組は変えなかった。別の組のレビューでどちらかにそろえる。
- `references/deliverables-reference.md`（範囲の外）は、`opd-index` の章を小文字の言い換えで並べており、初動を `first response`、体制を `team structure` と書く。章の名前の引用ではないため直していないが、初動を `initial response` にしたこの組と語が違う。
- 完成例の H1 は、この組が “Kinuya Candy Shop Sales Management System: Operations Procedure (…)” とコロンを入れ、別の組の `opr-index-sample.md` などはコロンを入れない。wikilink の表示名には影響しない。
- 「決まりの案」の運用の語は、この組の中ではそろっているが、別の組とは割れたままである。用語集に足した後に、両方の組を合わせて直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR SpecDojo の文書と型を英語化する（英語版 第 2 段）]]
- [[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W 直した英語版を、訳した agent と別の種類の agent がレビューする]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:opd-index-rulebook|運用方針・設計 全体構成 作成ルール]]
- [[specdojo:opr-rulebook|運用手順 作成ルール]]
